import React, { useEffect, useRef, useState } from 'react';

interface CharacterCanvasProps {
  onTrackingUpdate?: (data: {
    angleDeg: number;
    frameIndex: number;
    isDeadzone: boolean;
    compassLabel: string;
    fps: number;
  }) => void;
  className?: string;
}

export const CharacterCanvas: React.FC<CharacterCanvasProps> = ({
  onTrackingUpdate,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Loaded images refs to avoid re-renders during 60 FPS loop
  const framesRef = useRef<HTMLImageElement[]>([]);
  const centerImageRef = useRef<HTMLImageElement | null>(null);
  const isLoadedRef = useRef<boolean>(false);

  // Tracking state refs (mutated directly in RAF loop)
  const cursorRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const currentAngleRef = useRef<number>(0); // Current smoothed angle (radians)
  const isDeadzoneRef = useRef<boolean>(true); // Start in center eye-contact mode
  const lastTimeRef = useRef<number>(performance.now());
  const frameCountRef = useRef<number>(0);
  const fpsRef = useRef<number>(60);

  // React state for initial loading progress
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  // Shortest path circular angular interpolation
  const lerpAngle = (current: number, target: number, factor: number): number => {
    let diff = target - current;
    // Normalize difference to [-PI, PI] to take shortest circular path
    while (diff < -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    return current + diff * factor;
  };

  // Convert angle (radians [0, 2*PI)) to compass direction string
  const getCompassLabel = (angleRad: number, isCenter: boolean): string => {
    if (isCenter) return 'DIRECT EYE CONTACT (CENTER)';
    const deg = ((angleRad * 180) / Math.PI + 360) % 360;
    if (deg >= 337.5 || deg < 22.5) return 'RIGHT (0°)';
    if (deg >= 22.5 && deg < 67.5) return 'DOWN-RIGHT (45°)';
    if (deg >= 67.5 && deg < 112.5) return 'DOWN (90°)';
    if (deg >= 112.5 && deg < 157.5) return 'DOWN-LEFT (135°)';
    if (deg >= 157.5 && deg < 202.5) return 'LEFT (180°)';
    if (deg >= 202.5 && deg < 247.5) return 'UP-LEFT (225°)';
    if (deg >= 247.5 && deg < 292.5) return 'UP (270°)';
    return 'UP-RIGHT (315°)';
  };

  // Preload all 64 frames + center.webp
  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = 64;
    const totalToLoad = totalFrames + 1; // 64 frames + 1 center
    const framesArray: HTMLImageElement[] = [];

    const handleSingleLoaded = () => {
      loadedCount++;
      const progress = Math.round((loadedCount / totalToLoad) * 100);
      setLoadProgress(progress);
      if (loadedCount >= totalToLoad) {
        framesRef.current = framesArray;
        isLoadedRef.current = true;
        setIsReady(true);
      }
    };

    // Preload 64 directional frames
    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const padded = i.toString().padStart(2, '0');
      img.src = `/frames/frame_${padded}.webp`;
      img.onload = handleSingleLoaded;
      img.onerror = () => {
        console.error(`Failed to load frame_${padded}.webp`);
        handleSingleLoaded();
      };
      framesArray[i] = img;
    }

    // Preload center frame
    const centerImg = new Image();
    centerImg.src = '/frames/center.webp';
    centerImg.onload = () => {
      centerImageRef.current = centerImg;
      handleSingleLoaded();
    };
    centerImg.onerror = () => {
      console.error('Failed to load center.webp');
      handleSingleLoaded();
    };

    return () => {
      // Cleanup image handlers if unmounted early
      framesArray.forEach(img => {
        img.onload = null;
        img.onerror = null;
      });
      centerImg.onload = null;
      centerImg.onerror = null;
    };
  }, []);

  // Mouse & Touch Movement Listeners
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      cursorRef.current = {
        x: e.clientX,
        y: e.clientY,
        active: true,
      };
    };

    const handlePointerLeave = () => {
      // When cursor leaves viewport, smoothly trigger center pose after short pause
      cursorRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  // 60 FPS requestAnimationFrame render loop with zero ghosting & lerpAngle
  useEffect(() => {
    let animationFrameId: number;

    const render = (time: number) => {
      // FPS measurement
      frameCountRef.current++;
      if (time - lastTimeRef.current >= 1000) {
        fpsRef.current = frameCountRef.current;
        frameCountRef.current = 0;
        lastTimeRef.current = time;
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d', { alpha: false }); // false for maximum draw performance & zero ghosting

      if (canvas && ctx && isLoadedRef.current) {
        const rect = canvas.getBoundingClientRect();

        const containerRatio = rect.width / rect.height;
        const nativeRatio = 1280 / 720;

        let scale: number;
        let renderedX: number;
        let renderedY: number;

        if (containerRatio > nativeRatio) {
          scale = rect.width / 1280;
          renderedX = rect.left;
          renderedY = rect.top + (rect.height - 720 * scale) / 2;
        } else {
          scale = rect.height / 720;
          renderedX = rect.left + (rect.width - 1280 * scale) / 2;
          renderedY = rect.top;
        }

        // Character face center coordinates inside 1280x720 video:
        // x ~ 627.2px (49.0% width), y ~ 273.6px (38.0% height)
        const faceScreenX = renderedX + 627.2 * scale;
        const faceScreenY = renderedY + 273.6 * scale;

        let targetAngle = currentAngleRef.current;
        let isDeadzone = true;

        if (cursorRef.current.active) {
          const dx = cursorRef.current.x - faceScreenX;
          const dy = cursorRef.current.y - faceScreenY;
          const distance = Math.hypot(dx, dy);

          // Deadzone calculation: 12% screen radius
          const screenDimension = Math.min(window.innerWidth, window.innerHeight);
          const deadzoneRadius = screenDimension * 0.12;

          if (distance < deadzoneRadius) {
            isDeadzone = true;
          } else {
            isDeadzone = false;
            // Angle in radians [-PI, PI] relative to face center
            targetAngle = Math.atan2(dy, dx);
          }
        } else {
          // Inactive cursor defaults to center eye contact
          isDeadzone = true;
        }

        isDeadzoneRef.current = isDeadzone;

        // Ultra-smooth shortest-path angular lerp with fast 0.26 factor (~35ms reaction)
        if (!isDeadzone) {
          currentAngleRef.current = lerpAngle(currentAngleRef.current, targetAngle, 0.26);
        }

        // Map smoothed angle to 0..63 frame index
        // Angle in [0, 2*PI)
        let normAngle = currentAngleRef.current;
        while (normAngle < 0) normAngle += 2 * Math.PI;
        while (normAngle >= 2 * Math.PI) normAngle -= 2 * Math.PI;

        const frameIndex = Math.round((normAngle / (2 * Math.PI)) * 64) % 64;

        // Choose EXACTLY ONE crisp frame to draw at 100% opacity
        const targetImage = isDeadzone
          ? centerImageRef.current
          : framesRef.current[frameIndex];

        if (targetImage && targetImage.complete) {
          // Draw directly at 100% opacity, no alpha blending, zero ghosting
          ctx.drawImage(targetImage, 0, 0, canvas.width, canvas.height);
        }

        // Emit telemetry update for parent HUD / compass
        if (onTrackingUpdate) {
          const deg = Math.round(((normAngle * 180) / Math.PI + 360) % 360);
          onTrackingUpdate({
            angleDeg: deg,
            frameIndex,
            isDeadzone,
            compassLabel: getCompassLabel(normAngle, isDeadzone),
            fps: fpsRef.current,
          });
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [onTrackingUpdate]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-[#c20c08] select-none ${className}`}
      style={{
        // Strictly avoid perspective, rotateX, rotateY
        transform: 'none',
      }}
    >
      {/* Loading Screen Overlay */}
      {!isReady && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#c20c08] text-white">
          <div className="w-16 h-16 border-2 border-white/20 border-t-white rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-2">
            Preloading 64 High-Res Frames
          </p>
          <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-150"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <span className="text-[10px] text-white/50 mt-1 font-mono">{loadProgress}%</span>
        </div>
      )}

      {/* 1280x720 Native Resolution Canvas (Zero CSS 3D Transforms) */}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="w-full h-full object-cover pointer-events-none"
        style={{
          backgroundColor: '#c20c08',
          // Strictly adhere to constraint 1: rock-solid motionless body, no 3D transforms
          transform: 'none',
        }}
      />
    </div>
  );
};
