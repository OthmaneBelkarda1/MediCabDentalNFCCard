import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { loadToothMesh } from './loadToothMesh'
import type { ToothMeshData } from './toothGeometry'

export interface PointerState {
  /** Normalised pointer position over the hero, -1..1. */
  x: number
  y: number
  /** Angular velocity impulse added on tap (decays). */
  spin: number
}

export interface ToothSceneProps {
  pointer: MutableRefObject<PointerState>
  /** Render loop runs only while the hero is visible. */
  active: boolean
  reducedMotion: boolean
  colors: { material: string; accent: string; accentLight: string }
  /** Called after the first frame with the tooth is rendered. */
  onReady?: () => void
  /** Deterministic still frame (used to render the poster image). */
  still?: boolean
}

const isSmallScreen = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

/** Soft elliptical contact shadow — a gradient texture, far cheaper than a shadow map. */
function useShadowTexture() {
  return useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')!
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(0,4,14,0.85)')
    g.addColorStop(0.35, 'rgba(0,4,14,0.45)')
    g.addColorStop(1, 'rgba(0,4,14,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

function Tooth({ data, pointer, reducedMotion, colors, onReady, still }: Omit<ToothSceneProps, 'active'> & { data: ToothMeshData }) {
  const group = useRef<THREE.Group>(null)
  const shadow = useRef<THREE.Mesh>(null)
  const angle = useRef(-0.55) // same angle as the poster → seamless cross-fade
  const smooth = useRef({ x: 0, y: 0 })
  const readyFired = useRef(false)
  const shadowTex = useShadowTexture()

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3))
    geo.setAttribute('normal', new THREE.BufferAttribute(data.normals, 3))
    geo.setIndex(new THREE.BufferAttribute(data.indices, 1))
    // Enamel → root gradient: bright porcelain crown, slightly warmer roots.
    const enamel = new THREE.Color(colors.material)
    const root = enamel.clone().lerp(new THREE.Color('#d9c7a8'), 0.45)
    const tmp = new THREE.Color()
    const col = new Float32Array(data.positions.length)
    for (let i = 0; i < data.positions.length; i += 3) {
      const y = data.positions[i + 1]
      const t = Math.min(1, Math.max(0, (0.05 - y) / 0.9))
      tmp.copy(enamel).lerp(root, t * t * (3 - 2 * t))
      col[i] = tmp.r
      col[i + 1] = tmp.g
      col[i + 2] = tmp.b
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    geo.computeBoundingSphere()
    return geo
  }, [data, colors.material])

  useEffect(() => () => geometry.dispose(), [geometry])

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        vertexColors: true,
        roughness: 0.2,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        sheen: 0.6,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color(colors.accentLight),
        specularIntensity: 0.9,
        ior: 1.55,
        envMapIntensity: 1.35,
      }),
    [colors.accentLight],
  )
  useEffect(() => () => material.dispose(), [material])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const dt = Math.min(delta, 1 / 20)
    const t = state.clock.elapsedTime
    const p = pointer.current

    // Damped pointer follow.
    const follow = 1 - Math.exp(-dt * 3.2)
    smooth.current.x += (p.x - smooth.current.x) * follow
    smooth.current.y += (p.y - smooth.current.y) * follow

    // Tap impulse decays smoothly.
    p.spin *= Math.exp(-dt * 2.2)
    if (!reducedMotion && !still) angle.current += dt * 0.32 + p.spin * dt

    const float = reducedMotion || still ? 0 : Math.sin(t * 0.9) * 0.09
    g.position.y = 0.12 + float
    g.rotation.y = angle.current + smooth.current.x * 0.55
    g.rotation.x = 0.22 - smooth.current.y * 0.22
    g.rotation.z = -0.07 + (reducedMotion || still ? 0 : Math.sin(t * 0.6) * 0.035)

    if (shadow.current) {
      const s = 1 - float * 1.4
      shadow.current.scale.set(2.6 * s, 1.15 * s, 1)
      ;(shadow.current.material as THREE.MeshBasicMaterial).opacity = 0.55 - float * 1.2
    }

    if (!readyFired.current) {
      readyFired.current = true
      // Wait one more frame so the first visible frame is fully lit.
      requestAnimationFrame(() => onReady?.())
    }
  })

  return (
    <>
      <group ref={group}>
        <mesh geometry={geometry} material={material} />
      </group>
      <mesh ref={shadow} position={[0, -1.32, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.55} toneMapped={false} />
      </mesh>
    </>
  )
}

/**
 * Photo-studio environment map, baked once with PMREM from a handful of
 * emissive "softboxes" (the Lightformer technique) — no HDR file to download.
 */
function StudioEnvironment({ accent, accentLight }: { accent: string; accentLight: string }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const studio = new THREE.Scene()
    studio.background = new THREE.Color('#05080f')
    const panels: { color: string; intensity: number; pos: [number, number, number]; rot: [number, number, number]; scale: [number, number]; ring?: boolean }[] = [
      // Large overhead softbox
      { color: '#ffffff', intensity: 2.4, pos: [0, 5, 1], rot: [Math.PI / 2, 0, 0], scale: [8, 4] },
      // Vertical white strips → long elegant highlights
      { color: '#ffffff', intensity: 1.7, pos: [-4.5, 1, 2], rot: [0, Math.PI / 2.4, 0], scale: [1.2, 7] },
      { color: '#ffffff', intensity: 0.9, pos: [4.5, 0.5, 2.5], rot: [0, -Math.PI / 2.4, 0], scale: [0.8, 6] },
      // Brand-blue bounce and ice-blue rim ring
      { color: accent, intensity: 2.2, pos: [5, -1, -2], rot: [0, -Math.PI / 2, 0], scale: [6, 4] },
      { color: accentLight, intensity: 1.6, pos: [-2, 2, -6], rot: [0, 0, 0], scale: [4, 4], ring: true },
      // Soft neutral fill from the floor
      { color: '#dfe7f2', intensity: 0.5, pos: [0, -4, 2], rot: [-Math.PI / 2, 0, 0], scale: [8, 4] },
    ]
    const disposables: { dispose: () => void }[] = []
    for (const p of panels) {
      const geo = p.ring ? new THREE.RingGeometry(0.5, 1, 64) : new THREE.PlaneGeometry(1, 1)
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
        side: THREE.DoubleSide,
        toneMapped: false,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...p.pos)
      mesh.rotation.set(...p.rot)
      mesh.scale.set(p.scale[0], p.scale[1], 1)
      mesh.lookAt(0, 0, 0)
      studio.add(mesh)
      disposables.push(geo, mat)
    }
    const pmrem = new THREE.PMREMGenerator(gl)
    const target = pmrem.fromScene(studio, 0.02)
    scene.environment = target.texture
    pmrem.dispose()
    disposables.forEach((d) => d.dispose())
    return () => {
      scene.environment = null
      target.dispose()
    }
  }, [gl, scene, accent, accentLight])
  return null
}

/** Studio lighting: key, rims and a baked environment for reflections. */
function Studio({ accent, accentLight }: { accent: string; accentLight: string }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 5, 4]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-1, 0.5, 6]} intensity={0.9} color="#fff8ee" />
      <directionalLight position={[-4, 1.5, -3]} intensity={2.4} color={accentLight} />
      <directionalLight position={[4, -1, -2]} intensity={1.2} color={accent} />
      <StudioEnvironment accent={accent} accentLight={accentLight} />
    </>
  )
}

function FrameLoopController({ active }: { active: boolean }) {
  const { invalidate } = useThree()
  useEffect(() => {
    if (active) invalidate()
  }, [active, invalidate])
  return null
}

export default function ToothScene(props: ToothSceneProps) {
  const { active, colors, still } = props
  const [data, setData] = useState<ToothMeshData | null>(null)
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio || 1, isSmallScreen() ? 1.75 : 2))

  useEffect(() => {
    let alive = true
    loadToothMesh(isSmallScreen() ? 0.045 : 0.036).then((d) => alive && setData(d))
    return () => {
      alive = false
    }
  }, [])

  return (
    <Canvas
      dpr={dpr}
      frameloop={active || still ? 'always' : 'never'}
      camera={{ position: [0, 0.6, 7.3], fov: 30, near: 0.1, far: 50 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: !!still,
        toneMapping: THREE.NeutralToneMapping,
      }}
      onCreated={({ camera }) => camera.lookAt(0, -0.05, 0)}
      style={{ touchAction: 'pan-y' }}
      aria-hidden
    >
      <FrameLoopController active={active} />
      <PerformanceMonitor onDecline={() => setDpr(1)} flipflops={2} />
      <Studio accent={colors.accent} accentLight={colors.accentLight} />
      {data && <Tooth {...props} data={data} />}
    </Canvas>
  )
}
