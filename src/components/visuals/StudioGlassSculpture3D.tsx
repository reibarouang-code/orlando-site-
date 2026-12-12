import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface StudioGlassSculpture3DProps {
  className?: string;
  interactive?: boolean;
}

const SOFTWARE_GL_PATTERN = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

function detectSoftwareWebGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (!debugInfo) return false;
    const unmaskedRenderer = String(
      gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? ''
    );
    return SOFTWARE_GL_PATTERN.test(unmaskedRenderer);
  } catch {
    return false;
  }
}

export function StudioGlassSculpture3D({
  className = '',
  interactive = true,
}: StudioGlassSculpture3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL(renderer);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isSoftwareGl ? 1.05 : 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 180);
    const height = Math.max(container.clientHeight, 180);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.1, 7.35);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = isSoftwareGl ? 0.45 : 0.72;
    roomEnv.dispose();

    // Iluminação monocromática fria de estúdio (zero tons de cobre)
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.3);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(3.2, 4.0, 3.8);
    const rimLight = new THREE.PointLight(0xe4e4e7, 1.65, 14);
    rimLight.position.set(-3.4, -2.0, 2.8);
    scene.add(ambientLight, keyLight, rimLight);

    // Escultura composta em grupo (5 sub-peças articuladas)
    const rootGroup = new THREE.Group();
    const gimbalGroup = new THREE.Group();
    const outerOrbitGroup = new THREE.Group();

    const coreGeometry = new THREE.IcosahedronGeometry(0.96, 0);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: isSoftwareGl ? 0x16161b : 0x0b0b10,
      roughness: isSoftwareGl ? 0.14 : 0.09,
      metalness: isSoftwareGl ? 0.25 : 0.06,
      transmission: isSoftwareGl ? 0 : 0.92,
      thickness: isSoftwareGl ? 0 : 1.5,
      ior: 1.52,
      transparent: isSoftwareGl,
      opacity: isSoftwareGl ? 0.48 : 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: isSoftwareGl ? 1.0 : 1.45,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);

    const innerRingGeometry = new THREE.TorusGeometry(1.24, 0.017, 18, 72);
    const innerRingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1c1c22,
      metalness: 0.8,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.2,
    });
    const innerRingMesh = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
    innerRingMesh.rotation.set(Math.PI / 3.4, -0.4, 0);

    const gimbalRingGeometry = new THREE.TorusGeometry(1.52, 0.022, 22, 88);
    const gimbalRingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.3,
    });
    const gimbalRingMesh = new THREE.Mesh(gimbalRingGeometry, gimbalRingMaterial);
    gimbalRingMesh.rotation.set(-Math.PI / 4.2, 0.25, 0);

    const outerOrbitGeometry = new THREE.TorusGeometry(1.78, 0.011, 18, 96);
    const outerOrbitMaterial = new THREE.MeshStandardMaterial({
      color: 0xf4f4f5,
      metalness: 0.88,
      roughness: 0.2,
      envMapIntensity: 1.2,
    });
    const outerOrbitMesh = new THREE.Mesh(outerOrbitGeometry, outerOrbitMaterial);
    outerOrbitMesh.rotation.set(Math.PI / 2.2, 0.55, 0.2);

    const satelliteGeometry = new THREE.SphereGeometry(0.052, 18, 18);
    const satelliteMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.96,
      roughness: 0.1,
      envMapIntensity: 1.4,
    });

    const sat1 = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
    sat1.position.set(1.52, 0, 0);
    const sat2 = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
    sat2.position.set(-1.52, 0, 0);
    const sat3 = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
    sat3.position.set(0, 1.78, 0);

    gimbalGroup.add(gimbalRingMesh, sat1, sat2);
    outerOrbitGroup.add(outerOrbitMesh, sat3);
    rootGroup.add(coreMesh, innerRingMesh, gimbalGroup, outerOrbitGroup);
    rootGroup.rotation.set(0.24, -0.36, 0.08);
    scene.add(rootGroup);

    let isInView = true;
    let isTabVisible =
      typeof document === 'undefined'
        ? true
        : document.visibilityState === 'visible';
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let rafId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !mountRef.current) return;
      const w = Math.max(mountRef.current.clientWidth, 180);
      const h = Math.max(mountRef.current.clientHeight, 180);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleResize())
        : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', handleResize, { passive: true });

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) {
                isInView = entry.isIntersecting;
                if (isInView && !prefersReducedMotion && rafId === 0) {
                  scheduleNextTick();
                }
              }
            },
            { threshold: 0.02 }
          )
        : null;
    intersectionObserver?.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible && isInView && !prefersReducedMotion && rafId === 0) {
        scheduleNextTick();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onPointerMove = (event: PointerEvent) => {
      if (!interactive || !isFinePointer || prefersReducedMotion) return;
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetPointerX = nx * 0.24;
      targetPointerY = ny * 0.18;
    };
    if (interactive && isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      currentPointerX += (targetPointerX - currentPointerX) * 0.06;
      currentPointerY += (targetPointerY - currentPointerY) * 0.06;

      coreMesh.rotation.y = elapsed * 0.28 + currentPointerX;
      coreMesh.rotation.x = Math.sin(elapsed * 0.4) * 0.16 + currentPointerY;

      innerRingMesh.rotation.z = elapsed * 0.19;
      gimbalGroup.rotation.y = -elapsed * 0.16 + currentPointerX * 0.65;
      gimbalGroup.rotation.x = Math.cos(elapsed * 0.35) * 0.12 + currentPointerY * 0.5;
      outerOrbitGroup.rotation.z = elapsed * 0.11;
      outerOrbitGroup.rotation.y = elapsed * 0.08;

      renderer.render(scene, camera);
    };

    const afterDraw = (fn: () => void) => {
      const gl = renderer.getContext();
      if (
        !isSoftwareGl ||
        typeof WebGL2RenderingContext === 'undefined' ||
        !(gl instanceof WebGL2RenderingContext)
      ) {
        rafId = window.requestAnimationFrame(fn);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        rafId = window.requestAnimationFrame(fn);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = gl.clientWaitSync(sync, 0, 0);
        if (status === gl.WAIT_FAILED || status !== gl.TIMEOUT_EXPIRED) {
          gl.deleteSync(sync);
          rafId = window.requestAnimationFrame(fn);
        } else {
          window.setTimeout(poll, 4);
        }
      };
      poll();
    };

    const tick = () => {
      rafId = 0;
      if (disposed || !isInView || !isTabVisible) return;
      renderFrame(performance.now());
      scheduleNextTick();
    };

    const scheduleNextTick = () => {
      if (disposed || prefersReducedMotion || !isInView || !isTabVisible) return;
      afterDraw(tick);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      renderFrame(startTime);
      scheduleNextTick();
    }

    return () => {
      disposed = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);

      coreGeometry.dispose();
      coreMaterial.dispose();
      innerRingGeometry.dispose();
      innerRingMaterial.dispose();
      gimbalRingGeometry.dispose();
      gimbalRingMaterial.dispose();
      outerOrbitGeometry.dispose();
      outerOrbitMaterial.dispose();
      satelliteGeometry.dispose();
      satelliteMaterial.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] ${className}`}
      >
        <div className="h-16 w-16 rotate-45 rounded-xl border border-white/25 bg-white/[0.05]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="studio-glass-sculpture-3d"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
