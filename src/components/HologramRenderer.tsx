/**
 * Three.js 기반 홀로그램 렌더링 컴포넌트
 *
 * PRD 요구사항:
 * - Three.js를 사용한 홀로그램 렌더링
 * - 전체 화면 캔버스
 * - TDS Slider로 밝기 조절
 * - 리워드 광고로 프리미엄 테마 잠금 해제
 *
 * 📚 참고:
 * - Three.js 공식 문서: https://threejs.org/docs/
 * - 홀로그램 예제: https://lusion.co/about
 * - PRD의 홀로그램 Shader 코드 참고
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HologramRendererProps {
  themeId: string;
  brightness?: number; // 0 ~ 1
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

/**
 * 홀로그램 렌더러 컴포넌트
 *
 * 💡 구현 힌트:
 * 1. Three.js Scene, Camera, Renderer 설정
 * 2. PRD의 Shader 코드를 ShaderMaterial로 변환
 * 3. requestAnimationFrame으로 애니메이션 루프 구현
 * 4. 컴포넌트 언마운트 시 리소스 정리 필수
 */
export function HologramRenderer({
  themeId,
  brightness = 1.0,
  onLoad,
  onError,
}: HologramRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!canvasRef.current) return;

    try {
      // 📝 TODO: Three.js 초기화
      const canvas = canvasRef.current;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);

      sceneRef.current = scene;
      cameraRef.current = camera;
      rendererRef.current = renderer;

      // 📝 TODO: PRD의 Shader 코드를 활용한 홀로그램 구현
      // Shader 코드는 PRD.md의 63~94번 줄 참고
      /*
       * PRD 참고 코드:
       * - mainImage 함수의 로직을 Fragment Shader로 변환
       * - getRotYMat 함수를 GLSL로 변환
       * - iResolution, iDate 등의 uniform 변수 설정
       */

      const geometry = new THREE.PlaneGeometry(2, 2);

      // ⚠️ 중요: 실제 Shader 코드 구현 필요
      const material = new THREE.ShaderMaterial({
        uniforms: {
          iTime: { value: 0 },
          iResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
          // 📝 TODO: 추가 uniform 변수들
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          // 📝 TODO: PRD의 Shader 코드를 여기에 구현
          uniform float iTime;
          uniform vec2 iResolution;
          varying vec2 vUv;

          void main() {
            // 임시 그라디언트 (실제로는 PRD의 Shader 코드 사용)
            vec3 color = vec3(vUv.x, vUv.y, 0.5 + 0.5 * sin(iTime));
            gl_FragColor = vec4(color, 1.0);
          }
        `,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      camera.position.z = 1;

      // 애니메이션 루프
      let animationId: number;
      const animate = (time: number) => {
        animationId = requestAnimationFrame(animate);

        // Shader의 시간 업데이트
        if (material.uniforms.iTime) {
          material.uniforms.iTime.value = time * 0.001; // 밀리초를 초로 변환
        }

        renderer.render(scene, camera);
      };

      animate(0);
      setIsLoading(false);
      onLoad?.();

      // 창 크기 변경 핸들러
      const handleResize = () => {
        if (!camera || !renderer) return;

        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);

        if (material.uniforms.iResolution) {
          material.uniforms.iResolution.value.set(window.innerWidth, window.innerHeight);
        }
      };

      window.addEventListener('resize', handleResize);

      // 정리 함수
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);

        // ⚠️ 중요: 메모리 누수 방지를 위한 리소스 정리
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    } catch (error) {
      console.error('홀로그램 렌더링 오류:', error);
      setIsLoading(false);
      onError?.(error as Error);
    }
  }, [themeId]);

  // 밝기 조절
  useEffect(() => {
    if (!sceneRef.current) return;

    // 📝 TODO: 밝기에 따라 Shader의 색상 조정
    // Shader uniform에 brightness 값 전달
  }, [brightness]);

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
      {isLoading && (
        <div
          style={{
            position: 'absolute', 
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
          }}
        >
          로딩 중...
        </div>
      )}
    </div>
  );
}

/**
 * 📝 TODO: 테마 시스템 구현
 *
 * PRD 요구사항:
 * - 사용자별 테마 추천
 * - 프리미엄 테마 (예: 은하수 테마)
 * - 리워드 광고로 잠금 해제
 *
 * 구현 방향:
 * 1. 테마별로 다른 Shader 코드 또는 uniform 값 사용
 * 2. 프리미엄 테마는 잠금 상태 관리
 * 3. 광고 시청 후 임시 또는 영구 잠금 해제
 */

/**
 * 📝 TODO: 밝기 조절 UI (TDS Slider)
 *
 * PRD 요구사항: TDS Slider로 밝기 조절
 *
 * 사용 예시:
 * import { Slider } from '@toss/tds-mobile';
 *
 * <Slider
 *   value={brightness}
 *   onChange={setBrightness}
 *   min={0}
 *   max={1}
 *   step={0.1}
 * />
 */
