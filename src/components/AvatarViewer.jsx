import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';

/**
 * 浏览器内实时渲染 VRM 1.0 虚拟形象
 * - 鼠标注视：lookAt 目标跟随指针
 * - 拖动旋转：水平方向拖拽绕 Y 轴
 * - 呼吸 / 眨眼：程序化 idle 动画
 * - 点击：触发签名动画（由父组件处理）
 */
export default function AvatarViewer({ onSignature }) {
  const mountRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // 移动端不做 3D，直接给静态图（省流量与电量）
  const [isMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  // WebGL 能力在渲染期一次性判定，避免在 effect 里同步 setState
  const [webglOk] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || isMobile || !webglOk) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.cursor = 'grab';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(25, width / height, 0.1, 20);
    camera.position.set(0, 0.96, 4.18);
    camera.lookAt(0, 0.84, 0);

    // 灯光：主光偏右前，冷色轮廓光从背后勾边
    scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2a33, 1.5));
    const key = new THREE.DirectionalLight(0xfff4e8, 1.15);
    key.position.set(1.6, 2.4, 2.2);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7fb2ff, 1.0);
    rim.position.set(-2.0, 1.6, -1.8);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const lookTarget = new THREE.Object3D();
    lookTarget.position.set(0, 1.35, 2.4);
    scene.add(lookTarget);

    const pointer = { x: 0, y: 0 };
    const drag = { active: false, startX: 0, lastX: 0, yaw: 0, targetYaw: 0, moved: 0 };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        drag.lastX = e.clientX;
        drag.moved += Math.abs(dx);
        drag.targetYaw = Math.max(-0.85, Math.min(0.85, drag.targetYaw + dx * 0.006));
      }
    };
    const onPointerDown = (e) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.startX = e.clientX;
      drag.moved = 0;
      renderer.domElement.style.cursor = 'grabbing';
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onPointerUp = () => {
      if (!drag.active) return;
      drag.active = false;
      renderer.domElement.style.cursor = 'grab';
      if (drag.moved < 6) onSignature?.();
      // 松手后缓慢回正
      drag.targetYaw = 0;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
      drag.active = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const el = renderer.domElement;
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointerleave', onPointerLeave);

    // 加载
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    let vrm = null;
    let raf = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let blinkTimer = 1.5;
    let blinkPhase = 0;

    loader.load(
      '/avatar/artnh.vrm',
      (gltf) => {
        if (disposed) return;
        vrm = gltf.userData.vrm;

        try {
          VRMUtils.removeUnnecessaryVertices(gltf.scene);
          VRMUtils.combineSkeletons(gltf.scene);
        } catch {
          /* 不同版本 API 差异，忽略即可 */
        }

        vrm.scene.traverse((obj) => {
          obj.frustumCulled = false;
        });

        // VRM 1.0 默认面向 +Z，与相机同侧，无需翻转
        root.add(vrm.scene);

        // 由 T-pose 摆成自然站姿：手臂下垂、手肘微屈
        const pose = (name, x, y, z) => {
          const bone = vrm.humanoid?.getNormalizedBoneNode(name);
          if (!bone) return;
          if (x !== undefined) bone.rotation.x = x;
          if (y !== undefined) bone.rotation.y = y;
          if (z !== undefined) bone.rotation.z = z;
        };
        pose('leftUpperArm', 0.05, 0, -1.18);
        pose('rightUpperArm', 0.05, 0, 1.18);
        pose('leftLowerArm', 0, 0, -0.16);
        pose('rightLowerArm', 0, 0, 0.16);

        if (vrm.lookAt) vrm.lookAt.target = lookTarget;

        setReady(true);
        setProgress(1);
      },
      (evt) => {
        if (evt.total) setProgress(evt.loaded / evt.total);
      },
      () => setFailed(true)
    );

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (vrm) {
        // 注视目标跟随指针
        lookTarget.position.x += (pointer.x * 0.9 - lookTarget.position.x) * 0.08;
        lookTarget.position.y += (1.35 - pointer.y * 0.55 - lookTarget.position.y) * 0.08;

        // 呼吸：轻微起伏 + 肩线摆动
        const breath = Math.sin(t * 1.25) * 0.012;
        const chest = vrm.humanoid?.getNormalizedBoneNode('chest');
        const spine = vrm.humanoid?.getNormalizedBoneNode('spine');
        if (chest) chest.rotation.x = breath * 0.6;
        if (spine) spine.rotation.z = Math.sin(t * 0.9) * 0.012;

        // 眨眼
        blinkTimer -= delta;
        const em = vrm.expressionManager;
        if (em) {
          if (blinkTimer <= 0 && blinkPhase === 0) {
            blinkPhase = 1;
            blinkTimer = 0.11;
          } else if (blinkPhase === 1 && blinkTimer <= 0) {
            blinkPhase = 0;
            blinkTimer = 2.2 + Math.random() * 3.2;
          }
          em.setValue('blink', blinkPhase === 1 ? 1 : 0);
        }

        vrm.update(delta);
      }

      // 拖拽 + 微幅自转
      drag.yaw += (drag.targetYaw - drag.yaw) * 0.08;
      root.rotation.y = drag.yaw + Math.sin(t * 0.45) * 0.055;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointerleave', onPointerLeave);
      if (vrm) {
        VRMUtils.deepDispose(vrm.scene);
      }
      renderer.dispose();
      if (el.parentNode) el.parentNode.removeChild(el);
    };
  }, [onSignature, isMobile, webglOk]);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="absolute inset-0" />

      {/* 加载进度 */}
      {!ready && !failed && !isMobile && webglOk && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none">
          <p className="font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase">
            LOADING VRM {Math.round(progress * 100)}%
          </p>
          <div className="w-32 h-[1px] bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#c8102e] transition-[width] duration-200"
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* 降级：静态图（移动端 / WebGL 不可用） */}
      {(failed || isMobile || !webglOk) && (
        <div className="absolute inset-0 flex items-end justify-center">
          <img
            src="/avatar/portrait3d.png"
            alt="ArtNh"
            className="h-full w-auto object-contain opacity-95"
          />
        </div>
      )}
    </div>
  );
}
