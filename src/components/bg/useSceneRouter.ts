import { useEffect, useState } from 'react'

export type ActiveScene = 'ambient' | 'whale'

type Listener = (scene: ActiveScene, progress: number) => void

const listeners = new Set<Listener>()
let currentScene: ActiveScene = 'ambient'
let currentProgress = 0

export function setActiveScene(s: ActiveScene, progress = 0) {
  const sceneChanged = s !== currentScene
  const progressChanged = progress !== currentProgress
  if (!sceneChanged && !progressChanged) return
  currentScene = s
  currentProgress = progress
  listeners.forEach((fn) => fn(s, progress))
}

export function getActiveScene() {
  return { scene: currentScene, progress: currentProgress }
}

export function useActiveScene() {
  const [state, setState] = useState<{ scene: ActiveScene; progress: number }>({
    scene: currentScene,
    progress: currentProgress,
  })
  useEffect(() => {
    const handler: Listener = (scene, progress) => setState({ scene, progress })
    listeners.add(handler)
    return () => {
      listeners.delete(handler)
    }
  }, [])
  return state
}
