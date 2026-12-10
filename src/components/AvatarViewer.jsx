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
    const DBG = window.location.search.includes('debug');
    if (DBG) document.title = 'DBG effect-start';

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
    // 注视点高度随模型真实尺寸走，换模型不用手调
    const view = { headY: 1.35 };

    loader.load(
      '/avatar/artnh-new.vrm',
      (gltf) => {
        if (disposed) return;
        if (window.location.search.includes('debug')) document.title = 'DBG loaded-model';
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

        // 朝向：VRM 1.0 的模型面朝 +Z，相机也在 +Z，本身正对镜头，不需要旋转。
        // 之前多转了 180° 才看到后脑勺。以后换模型若发现是背面，把 FLIP_FACING 改 true。
        const FLIP_FACING = false;
        if (FLIP_FACING) vrm.scene.rotation.y = Math.PI;
        const gltfJson = gltf.parser?.json || {};
        if (!gltfJson.extensions?.VRMC_vrm && !FLIP_FACING) {
          // VRM 0.x 由 three-vrm 内部对齐，这里不再叠加旋转
        }

        root.add(vrm.scene);

        // 摆姿势：模型默认是 T-pose，要放成自然站姿。
        // 关键是「分摊」——肩 0.18 + 上臂 0.85 + 前臂 0.12，单根骨头一口气转 1.2 会把腋下蒙皮扯开。
        const pose = (name, x, y, z) => {
          const bone = vrm.humanoid?.getNormalizedBoneNode(name);
          if (!bone) return;
          if (x !== undefined) bone.rotation.x = x;
          if (y !== undefined) bone.rotation.y = y;
          if (z !== undefined) bone.rotation.z = z;
        };
        pose('leftShoulder', 0, 0, -0.18);
        pose('rightShoulder', 0, 0, 0.18);
        pose('leftUpperArm', 0.04, 0, -0.82);
        pose('rightUpperArm', 0.04, 0, 0.82);
        pose('leftLowerArm', 0, 0, -0.12);
        pose('rightLowerArm', 0, 0, 0.12);

        // 取景：优先用骨骼世界坐标定身高（蒙皮网格的包围盒不可信），
        // 缩放到 1.7 米站高后落到地面，相机用固定机位 —— 换模型也不会切头。
        try {
          vrm.scene.updateMatrixWorld(true);

          let headN = null;
          let footN = null;
          vrm.scene.traverse((o) => {
            if (!o.isBone) return;
            if (!headN && /head/i.test(o.name) && !/eyebrow|facee/i.test(o.name)) headN = o;
            if (!footN && /foot|toebase/i.test(o.name)) footN = o;
          });

          let h = 0;
          let groundY = 0;
          if (headN && footN) {
            const hy = headN.getWorldPosition(new THREE.Vector3()).y;
            const fy = footN.getWorldPosition(new THREE.Vector3()).y;
            h = Math.abs(hy - fy) / 0.86; // 头骨到脚踝约占身高的 86%
            groundY = fy;
          }

          // 骨骼找不到才退回包围盒（会略不准，但不会崩）
          if (!(h > 0.05)) {
            const box = new THREE.Box3().setFromObject(vrm.scene);
            h = box.getSize(new THREE.Vector3()).y;
            groundY = box.min.y;
          }

          let s = h > 0.05 ? 1.7 / h : 1;
          if (!isFinite(s) || s <= 0) s = 1;
          vrm.scene.scale.multiplyScalar(s);
          vrm.scene.position.y -= groundY * s;

          const vFov = (camera.fov * Math.PI) / 180;
          const dist = (1.7 / (2 * Math.tan(vFov / 2))) * 1.35;
          camera.position.set(0, 0.95, dist);
          camera.lookAt(0, 0.85, 0);
          view.headY = 1.52;
          lookTarget.position.set(0, 1.52, dist * 0.9);

          if (typeof window !== 'undefined' && window.location.search.includes('debug')) {
            document.title = `DBG h=${h.toFixed(3)} s=${s.toFixed(3)} head=${!!headN} foot=${!!footN} camZ=${dist.toFixed(2)}`;
          }
        } catch (e) {
          console.error('[avatar] fit failed', e);
        }

        if (vrm.lookAt) vrm.lookAt.target = lookTarget;

        if (window.location.search.includes('debug')) document.title = 'DBG ready';
        setReady(true);
        setProgress(1);
      },
      (evt) => {
        if (evt.total) setProgress(evt.loaded / evt.total);
      },
      (err) => {
        if (window.location.search.includes('debug'))
          document.title = 'DBG load-error ' + (err && err.message ? err.message.slice(0, 40) : '');
        setFailed(true);
      }
    );

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (vrm) {
        // 注视目标跟随指针（驱动眼球）
        lookTarget.position.x += (pointer.x * 0.9 - lookTarget.position.x) * 0.08;
        lookTarget.position.y += (view.headY - pointer.y * 0.55 - lookTarget.position.y) * 0.08;

        // 头也转过去：只靠眼球看不出效果，加头部跟随才读得出来
        const headBone = vrm.humanoid?.getNormalizedBoneNode('head');
        const neckBone = vrm.humanoid?.getNormalizedBoneNode('neck');
        if (headBone) {
          headBone.rotation.y += (pointer.x * 0.34 - headBone.rotation.y) * 0.06;
          headBone.rotation.x += (pointer.y * 0.16 - headBone.rotation.x) * 0.06;
          headBone.rotation.z += (-pointer.x * 0.06 - headBone.rotation.z) * 0.06;
        }
        if (neckBone) {
          neckBone.rotation.y += (pointer.x * 0.12 - neckBone.rotation.y) * 0.05;
          neckBone.rotation.x += (pointer.y * 0.06 - neckBone.rotation.x) * 0.05;
        }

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
          <p className="font-mono text-[11.5px] tracking-[0.25em] text-white/40 uppercase">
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
