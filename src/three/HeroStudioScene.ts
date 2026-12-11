import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type CameraPresetId = 'stage' | 'center' | 'orbital';
export type LightingPresetId = 'academy-blue' | 'cyan-lab' | 'gold-executive';

interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  stage: { position: [0, 3.2, 9.8], target: [0, 1.35, 0] },
  center: { position: [0, 2.05, 5.1], target: [0, 1.45, 0.45] },
  orbital: { position: [6.8, 4.9, 6.4], target: [0, 1.15, 0] },
};

// Module-scope reusable scratch objects (zero GC in render loop)
const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scaleVec = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _euler = new THREE.Euler();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
  grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.3)');
  grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStudioFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0d1838';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(96, 165, 250, 0.28)';
  ctx.lineWidth = 1.5;
  const step = size / 8;
  for (let i = 0; i <= 8; i++) {
    const pos = i * step;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(34, 211, 238, 0.42)';
  for (let x = 0; x <= 8; x++) {
    for (let y = 0; y <= 8; y++) {
      ctx.beginPath();
      ctx.arc(x * step, y * step, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  return tex;
}

function createOctagonShape(radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const sides = 8;
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

export interface StudioSceneController {
  setCameraPreset: (preset: CameraPresetId) => void;
  setLightingPreset: (preset: LightingPresetId) => void;
  setAutoOrbit: (enabled: boolean) => void;
  dispose: () => void;
}

export function mountHeroStudioScene(container: HTMLElement): StudioSceneController {
  const isSoftwareGl = detectSoftwareGl();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const width = Math.max(container.clientWidth || window.innerWidth, 320);
  const height = Math.max(container.clientHeight || window.innerHeight, 320);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d1838);
  scene.fog = new THREE.FogExp2(0x0d1838, 0.028);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
  camera.position.set(...CAMERA_PRESETS.stage.position);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmremGenerator.dispose();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * 0.24;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minAzimuthAngle = -Math.PI * 0.35;
  controls.maxAzimuthAngle = Math.PI * 0.35;
  controls.target.set(...CAMERA_PRESETS.stage.target);
  controls.update();

  // Lighting Rig: Warm key + luminous Hemisphere fill + dual cyan/royal rim lights
  const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x0f1d3d, 1.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.1);
  keyLight.position.set(5.5, 9.5, 6.5);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 28;
  const d = 7;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const rimLeft = new THREE.PointLight(0x2563eb, 18, 22, 1.6);
  rimLeft.position.set(-5.8, 3.6, -2.5);
  scene.add(rimLeft);

  const rimRight = new THREE.PointLight(0x22d3ee, 16, 22, 1.6);
  rimRight.position.set(5.8, 3.8, -2.5);
  scene.add(rimRight);

  const goldAccentLight = new THREE.PointLight(0xf59e0b, 6, 16, 1.8);
  goldAccentLight.position.set(0, 4.4, 2.2);
  scene.add(goldAccentLight);

  // Track resources for clean unmount disposal
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [envTex];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Shared Materials (varied roughness/metalness across adjacent parts)
  const darkObsidianMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x091024,
      roughness: 0.72,
      metalness: 0.25,
    })
  );
  const brushedTitaniumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      roughness: 0.22,
      metalness: 0.88,
      anisotropy: 0.7,
    })
  );
  const brushedGoldMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      roughness: 0.18,
      metalness: 0.94,
      anisotropy: 0.8,
    })
  );
  const electricGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.4,
    })
  );
  const cyanGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 2.4,
      roughness: 0.15,
      metalness: 0.35,
    })
  );
  const crystalCoreMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
      roughness: 0.1,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 0.86,
    })
  );

  // Studio Reflective Grid Floor
  const floorTex = createStudioFloorTexture(renderer.capabilities.getMaxAnisotropy());
  textures.push(floorTex);
  const floorGeo = trackGeo(new THREE.PlaneGeometry(46, 46));
  const floorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.38,
      metalness: 0.45,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    })
  );
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = !isSoftwareGl;
  scene.add(floor);

  const shadowTex = createRadialShadowTexture();
  textures.push(shadowTex);
  const contactShadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    })
  );

  // Composite 6-Part Pedestal Builder (bottom-center pivot at y = 0)
  function buildPedestal(radius: number, heightScale: number, isCenter: boolean): THREE.Group {
    const group = new THREE.Group();

    const shadowGeo = trackGeo(new THREE.PlaneGeometry(radius * 3.1, radius * 3.1));
    const shadowPlane = new THREE.Mesh(shadowGeo, contactShadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.015;
    group.add(shadowPlane);

    const baseShape = createOctagonShape(radius);
    const baseGeo = trackGeo(
      new THREE.ExtrudeGeometry(baseShape, {
        depth: 0.16 * heightScale,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.04,
        bevelSegments: 2,
      })
    );
    baseGeo.rotateX(-Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, brushedTitaniumMat);
    baseMesh.position.y = 0.03;
    baseMesh.castShadow = !isSoftwareGl;
    baseMesh.receiveShadow = !isSoftwareGl;
    group.add(baseMesh);

    const glowRingGeo = trackGeo(new THREE.TorusGeometry(radius * 0.92, 0.022, 12, 48));
    glowRingGeo.rotateX(Math.PI / 2);
    const glowRing = new THREE.Mesh(glowRingGeo, isCenter ? cyanGlowMat : electricGlowMat);
    glowRing.position.y = 0.22 * heightScale;
    group.add(glowRing);

    const deckShape = createOctagonShape(radius * 0.84);
    const deckGeo = trackGeo(
      new THREE.ExtrudeGeometry(deckShape, {
        depth: 0.12 * heightScale,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.03,
        bevelSegments: 2,
      })
    );
    deckGeo.rotateX(-Math.PI / 2);
    const deckMesh = new THREE.Mesh(deckGeo, darkObsidianMat);
    deckMesh.position.y = 0.23 * heightScale;
    deckMesh.castShadow = !isSoftwareGl;
    deckMesh.receiveShadow = !isSoftwareGl;
    group.add(deckMesh);

    const trimRingGeo = trackGeo(new THREE.TorusGeometry(radius * 0.72, 0.016, 10, 48));
    trimRingGeo.rotateX(Math.PI / 2);
    const trimRing = new THREE.Mesh(trimRingGeo, isCenter ? brushedGoldMat : brushedTitaniumMat);
    trimRing.position.y = 0.375 * heightScale;
    group.add(trimRing);

    return group;
  }

  // Three Instructor Stage Pedestals (Left, Center slightly forward, Right)
  const centerPedestal = buildPedestal(1.55, 1.2, true);
  centerPedestal.position.set(0, 0, 0.55);
  scene.add(centerPedestal);

  const leftPedestal = buildPedestal(1.22, 0.92, false);
  leftPedestal.position.set(-2.75, 0, -0.35);
  scene.add(leftPedestal);

  const rightPedestal = buildPedestal(1.22, 0.92, false);
  rightPedestal.position.set(2.75, 0, -0.35);
  scene.add(rightPedestal);

  // Architectural Studio Backdrop Archway (Composite multi-part curved beam)
  const archGroup = new THREE.Group();
  archGroup.position.set(0, 0, -3.6);
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-5.6, 0, 0),
    new THREE.Vector3(-4.5, 4.1, 0),
    new THREE.Vector3(0, 5.2, -0.3),
    new THREE.Vector3(4.5, 4.1, 0),
    new THREE.Vector3(5.6, 0, 0),
  ]);
  const archTubeGeo = trackGeo(new THREE.TubeGeometry(archCurve, 48, 0.11, 10, false));
  const archMesh = new THREE.Mesh(archTubeGeo, brushedTitaniumMat);
  archGroup.add(archMesh);

  const innerArchGeo = trackGeo(new THREE.TubeGeometry(archCurve, 48, 0.035, 8, false));
  const innerArchMesh = new THREE.Mesh(innerArchGeo, electricGlowMat);
  innerArchMesh.position.z = 0.11;
  archGroup.add(innerArchMesh);
  scene.add(archGroup);

  // Composite 6-Part Floating 3D Tool Cores
  function buildToolCore(scale: number, useGoldAccent: boolean): THREE.Group {
    const core = new THREE.Group();
    const jewelGeo = trackGeo(new THREE.OctahedronGeometry(0.36 * scale, 0));
    const jewel = new THREE.Mesh(jewelGeo, crystalCoreMat);
    core.add(jewel);

    const innerGeo = trackGeo(new THREE.IcosahedronGeometry(0.18 * scale, 0));
    const inner = new THREE.Mesh(innerGeo, useGoldAccent ? brushedGoldMat : cyanGlowMat);
    core.add(inner);

    const ring1Geo = trackGeo(new THREE.TorusGeometry(0.56 * scale, 0.025 * scale, 12, 40));
    const ring1 = new THREE.Mesh(ring1Geo, brushedTitaniumMat);
    ring1.rotation.x = Math.PI * 0.35;
    core.add(ring1);

    const ring2Geo = trackGeo(new THREE.TorusGeometry(0.68 * scale, 0.016 * scale, 10, 44));
    const ring2 = new THREE.Mesh(ring2Geo, useGoldAccent ? brushedGoldMat : electricGlowMat);
    ring2.rotation.y = Math.PI * 0.4;
    core.add(ring2);

    // 4 precision corner node caps
    const nodeGeo = trackGeo(new THREE.BoxGeometry(0.08 * scale, 0.08 * scale, 0.08 * scale));
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, cyanGlowMat);
      node.position.set(Math.cos(angle) * 0.56 * scale, 0, Math.sin(angle) * 0.56 * scale);
      core.add(node);
    }
    return core;
  }

  const leftCore = buildToolCore(0.85, false);
  leftCore.position.set(-4.35, 2.55, -0.8);
  scene.add(leftCore);

  const rightCore = buildToolCore(0.85, true);
  rightCore.position.set(4.35, 2.65, -0.8);
  scene.add(rightCore);

  const topCore = buildToolCore(0.62, true);
  topCore.position.set(0, 4.35, -2.1);
  scene.add(topCore);

  // InstancedMesh Particle Field (140 glowing data nodes)
  const particleCount = 140;
  const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
  const particleMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.78,
    })
  );
  const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
  const particleBaseData: {
    x: number;
    y: number;
    z: number;
    speed: number;
    phase: number;
    scale: number;
  }[] = [];

  const palette = [new THREE.Color(0x3b82f6), new THREE.Color(0x22d3ee), new THREE.Color(0xf59e0b)];
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.5;
    const radius = 3.2 + Math.random() * 8.5;
    const x = Math.cos(angle) * radius;
    const y = 0.4 + Math.random() * 5.2;
    const z = Math.sin(angle) * radius - 1.5;
    const scale = 0.6 + Math.random() * 1.15;
    particleBaseData.push({
      x,
      y,
      z,
      speed: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      scale,
    });
    _vec3A.set(x, y, z);
    _euler.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    _quat.setFromEuler(_euler);
    _scaleVec.setScalar(scale);
    _mat4.compose(_vec3A, _quat, _scaleVec);
    particles.setMatrixAt(i, _mat4);
    particles.setColorAt(i, palette[i % 11 === 0 ? 2 : i % 2]);
  }
  particles.instanceMatrix.needsUpdate = true;
  if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
  particles.computeBoundingSphere();
  particles.frustumCulled = false;
  scene.add(particles);

  // Camera transition state
  let targetCamPos = new THREE.Vector3(...CAMERA_PRESETS.stage.position);
  let targetLookAt = new THREE.Vector3(...CAMERA_PRESETS.stage.target);
  let transitionActive = false;
  let autoOrbit = !prefersReducedMotion && !isSoftwareGl;

  const onControlsStart = () => {
    transitionActive = false;
  };
  controls.addEventListener('start', onControlsStart);

  // Resize observer
  const handleResize = () => {
    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 320);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', handleResize);

  // WebGL context loss safety
  const onContextLost = (e: Event) => {
    e.preventDefault();
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let frameId = 0;
  let disposed = false;
  const timer = new THREE.Timer();
  timer.connect(document);

  function afterDraw(cb: () => void) {
    if (disposed) return;
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 6);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 6);
  }

  function tick(timestamp?: number) {
    if (disposed) return;
    timer.update(timestamp);
    const delta = Math.min(timer.getDelta(), 0.1);
    const elapsed = timer.getElapsed();

    if (autoOrbit && !prefersReducedMotion) {
      leftCore.rotation.y += delta * 0.65;
      leftCore.position.y = 2.55 + Math.sin(elapsed * 1.4) * 0.22;

      rightCore.rotation.y -= delta * 0.62;
      rightCore.position.y = 2.65 + Math.cos(elapsed * 1.35) * 0.22;

      topCore.rotation.y += delta * 0.5;
      topCore.rotation.x = Math.sin(elapsed * 0.7) * 0.18;

      if (!transitionActive) {
        const sway = Math.sin(elapsed * 0.35) * 1.35;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x + sway, 2.2, delta);
      }

      // Update floating instanced particles cleanly with zero allocations
      for (let i = 0; i < particleCount; i++) {
        const p = particleBaseData[i];
        const yOffset = Math.sin(elapsed * p.speed + p.phase) * 0.32;
        _vec3A.set(p.x, p.y + yOffset, p.z);
        _euler.set(elapsed * 0.35 * p.speed, elapsed * 0.45 * p.speed, 0);
        _quat.setFromEuler(_euler);
        _scaleVec.setScalar(p.scale);
        _mat4.compose(_vec3A, _quat, _scaleVec);
        particles.setMatrixAt(i, _mat4);
      }
      particles.instanceMatrix.needsUpdate = true;
    }

    if (transitionActive) {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x, 5.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamPos.y, 5.2, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamPos.z, 5.2, delta);
      controls.target.x = THREE.MathUtils.damp(controls.target.x, targetLookAt.x, 5.2, delta);
      controls.target.y = THREE.MathUtils.damp(controls.target.y, targetLookAt.y, 5.2, delta);
      controls.target.z = THREE.MathUtils.damp(controls.target.z, targetLookAt.z, 5.2, delta);

      _vec3B.copy(camera.position).sub(targetCamPos);
      if (_vec3B.lengthSq() < 0.002) {
        transitionActive = false;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  tick();

  return {
    setCameraPreset(preset: CameraPresetId) {
      const cfg = CAMERA_PRESETS[preset];
      targetCamPos.set(...cfg.position);
      targetLookAt.set(...cfg.target);
      transitionActive = true;
    },
    setLightingPreset(preset: LightingPresetId) {
      if (preset === 'academy-blue') {
        (scene.background as THREE.Color).setHex(0x0d1838);
        if (scene.fog) scene.fog.color.setHex(0x0d1838);
        hemiLight.color.setHex(0x7dd3fc);
        hemiLight.intensity = 1.35;
        rimLeft.color.setHex(0x2563eb);
        rimLeft.intensity = 22;
        rimRight.color.setHex(0x38bdf8);
        rimRight.intensity = 20;
        goldAccentLight.intensity = 6;
        electricGlowMat.color.setHex(0x3b82f6);
        electricGlowMat.emissive.setHex(0x2563eb);
      } else if (preset === 'cyan-lab') {
        (scene.background as THREE.Color).setHex(0x091e38);
        if (scene.fog) scene.fog.color.setHex(0x091e38);
        hemiLight.color.setHex(0x67e8f9);
        hemiLight.intensity = 1.55;
        rimLeft.color.setHex(0x06b6d4);
        rimLeft.intensity = 28;
        rimRight.color.setHex(0x22d3ee);
        rimRight.intensity = 28;
        goldAccentLight.intensity = 2;
        electricGlowMat.color.setHex(0x22d3ee);
        electricGlowMat.emissive.setHex(0x06b6d4);
      } else {
        (scene.background as THREE.Color).setHex(0x161936);
        if (scene.fog) scene.fog.color.setHex(0x161936);
        hemiLight.color.setHex(0xfde68a);
        hemiLight.intensity = 1.45;
        rimLeft.color.setHex(0xf59e0b);
        rimLeft.intensity = 26;
        rimRight.color.setHex(0xfbbf24);
        rimRight.intensity = 26;
        goldAccentLight.intensity = 24;
        electricGlowMat.color.setHex(0xfbbf24);
        electricGlowMat.emissive.setHex(0xd97706);
      }
    },
    setAutoOrbit(enabled: boolean) {
      autoOrbit = enabled;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      timer.dispose();
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlsStart);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
