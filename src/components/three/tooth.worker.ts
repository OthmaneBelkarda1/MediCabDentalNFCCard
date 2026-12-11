/// <reference lib="webworker" />
import { buildToothMesh } from './toothGeometry'

self.onmessage = (event: MessageEvent<{ cell: number }>) => {
  const mesh = buildToothMesh(event.data.cell)
  ;(self as unknown as DedicatedWorkerGlobalScope).postMessage(mesh, [
    mesh.positions.buffer,
    mesh.normals.buffer,
    mesh.indices.buffer,
  ])
}
