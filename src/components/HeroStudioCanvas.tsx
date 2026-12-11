import { useEffect, useRef } from 'react';
import {
  CameraPresetId,
  LightingPresetId,
  StudioSceneController,
  mountHeroStudioScene,
} from '../three/HeroStudioScene';

interface HeroStudioCanvasProps {
  cameraPreset: CameraPresetId;
  lightingPreset: LightingPresetId;
  autoOrbit: boolean;
}

export function HeroStudioCanvas({
  cameraPreset,
  lightingPreset,
  autoOrbit,
}: HeroStudioCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<StudioSceneController | null>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const ctrl = mountHeroStudioScene(el);
    controllerRef.current = ctrl;
    return () => {
      ctrl.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setCameraPreset(cameraPreset);
  }, [cameraPreset]);

  useEffect(() => {
    controllerRef.current?.setLightingPreset(lightingPreset);
  }, [lightingPreset]);

  useEffect(() => {
    controllerRef.current?.setAutoOrbit(autoOrbit);
  }, [autoOrbit]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-auto"
    />
  );
}
