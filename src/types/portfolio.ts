export interface SceneInfo {
  id: string;
  number: string;
  title: string;
  category: string;
  scrollRange: [number, number]; // [start %, end %]
}

export interface SoundState {
  muted: boolean;
  initialized: boolean;
}

export interface TelemetryData {
  fps: number;
  scrollProgress: number;
  activeScene: number;
  activeSceneTitle: string;
  mouse: { x: number; y: number };
  systemStatus: 'INITIALIZING' | 'OPTIMAL' | 'RECONSTRUCTING' | 'VERIFYING' | 'CONVERGING';
}

export interface CursorState {
  text: string;
  variant: 'default' | 'explore' | 'enter' | 'build' | 'glitch';
  visible: boolean;
}
