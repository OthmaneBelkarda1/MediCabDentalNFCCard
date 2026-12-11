import type { ToothMeshData } from './toothGeometry'

let pending: Promise<ToothMeshData> | undefined

/**
 * Generates the tooth mesh off the main thread (Web Worker), falling back to
 * the main thread if workers are unavailable. Result is memoised.
 */
export function loadToothMesh(cell: number): Promise<ToothMeshData> {
  pending ??= new Promise<ToothMeshData>((resolve, reject) => {
    const fallback = () =>
      import('./toothGeometry').then((m) => resolve(m.buildToothMesh(cell)), reject)
    try {
      const worker = new Worker(new URL('./tooth.worker.ts', import.meta.url), { type: 'module' })
      worker.onmessage = (e: MessageEvent<ToothMeshData>) => {
        resolve(e.data)
        worker.terminate()
      }
      worker.onerror = () => {
        worker.terminate()
        fallback()
      }
      worker.postMessage({ cell })
    } catch {
      fallback()
    }
  })
  return pending
}
