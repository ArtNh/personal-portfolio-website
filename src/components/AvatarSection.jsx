import { useState, useCallback, useRef, useEffect, Suspense, lazy } from 'react';

// three.js 约 1MB，按需加载：只有滚到这一屏才拉取
const AvatarViewer = lazy(() => import('./AvatarViewer'));

const hints = [
  { k: 'DRAG', cn: '拖动旋转', desc: '按住左右拖动，松手自动回正' },
  { k: 'LOOK', cn: '视线跟随', desc: '鼠标移动，角色会看向指针' },
  { k: 'CLICK', cn: '点击签名', desc: '轻点角色，播放签名动画' },
];

const specs = [
  ['FORMAT', 'VRM 1.0'],
  ['MATERIAL', 'MToon'],
  ['DRIVER', 'VTubeStudio'],
  ['RUNTIME', 'three.js / WebGL'],
];

export default function AvatarSection() {
  const [showSign, setShowSign] = useState(false);
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined'
  );
  const frameRef = useRef(null);
  // 手机端直接给静帧，连 3D 代码块都不下载
  const [isMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const openSign = useCallback(() => setShowSign(true), []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || inView) return;

    // 双保险：滚到附近就挂载；没滚到也最多等 2.5 秒就挂载，
    // 避免 IntersectionObserver 不触发时整块 3D 永远显示占位图。
    const timer = setTimeout(() => setInView(true), 2500);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [inView]);

  return (
    <section id="avatar" className="relative z-[52] py-20 sm:py-24 bg-[#0b0b0c] overflow-hidden">
      {/* 底纹与边线 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c8102e]/70 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* 头部 */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 bg-[#c8102e] animate-pulse" />
              <span className="font-mono text-[12px] tracking-[0.25em] text-white/35 uppercase">
                PERSONA // SELF-BUILT CHARACTER
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-4xl tracking-tight uppercase text-white leading-none">
              04 AVATAR /{' '}
              <span className="font-serif italic font-light lowercase text-[#c8102e]">虚拟形象</span>
            </h2>
            <div className="w-16 h-[1px] bg-[#c8102e] mt-5" />
            <p className="mt-4 max-w-xl font-mono text-[12px] tracking-[0.18em] uppercase text-white/30">
              ARTNH / 用 Blender 做出来、在浏览器里活着的那一个我
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* 3D 视口 */}
          <div className="lg:col-span-7">
            <div
              ref={frameRef}
              className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] border border-white/10 bg-[#0f0f11] overflow-hidden"
            >
              {/* 四角标 */}
              <span data-avatar-ui className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-white/20 z-20 pointer-events-none" />
              <span data-avatar-ui className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-white/20 z-20 pointer-events-none" />
              <span data-avatar-ui className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-white/20 z-20 pointer-events-none" />
              <span data-avatar-ui className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-white/20 z-20 pointer-events-none" />

              {/* 脚下接触阴影，避免人物悬空 */}
              <div data-avatar-ui className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[46%] h-[26px] rounded-[100%] bg-white/[0.07] blur-xl pointer-events-none" />

              {inView && !isMobile ? (
                <Suspense
                  fallback={
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="font-mono text-[11.5px] tracking-[0.25em] text-white/30 uppercase">
                        INITIALIZING 3D…
                      </p>
                    </div>
                  }
                >
                  <AvatarViewer onSignature={openSign} />
                </Suspense>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="/avatar/portrait3d.png" alt="ArtNh" className="w-full h-full object-contain opacity-60" />
                </div>
              )}

              {/* 视口角标文字 */}
              <div data-avatar-ui className="absolute top-4 left-4 z-20 pointer-events-none flex items-center gap-1.5">
                <span className="w-1 h-1 bg-[#c8102e]" />
                <span className="font-mono text-[11.5px] tracking-[0.18em] text-white/45 uppercase">
                  LIVE / REAL-TIME
                </span>
              </div>
              <span data-avatar-ui className="absolute top-4 right-4 z-20 font-mono text-[11.5px] tracking-[0.18em] text-white/30 uppercase pointer-events-none">
                VRM 1.0
              </span>
              <span data-avatar-ui className="absolute bottom-4 left-4 z-20 font-mono text-[11.5px] tracking-[0.18em] text-white/25 uppercase pointer-events-none">
                ARTNH.vrm · VRM 1.0
              </span>

              {/* 签名动画覆盖层 */}
              {showSign && (
                <div className="absolute inset-0 z-30 bg-black flex items-center justify-center">
                  <video
                    src="/avatar/sign.mp4"
                    autoPlay
                    playsInline
                    onEnded={() => setShowSign(false)}
                    className="w-full h-full object-contain"
                  />
                  <button
                    onClick={() => setShowSign(false)}
                    className="absolute top-3 right-3 px-3 py-1.5 border border-white/20 bg-black/60 font-mono text-[11.5px] tracking-[0.18em] text-white/60 hover:text-white hover:border-[#c8102e] transition-colors cursor-pointer"
                  >
                    CLOSE / 关闭
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 说明 */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="font-mono text-[11.5px] tracking-[0.2em] text-white/30 uppercase mb-3">
              SELF PORTRAIT / 自画像
            </p>
            <h3 className="font-sans font-black text-4xl sm:text-5xl tracking-tighter text-white leading-none mb-5">
              ArtNh
            </h3>

            <p className="text-[12.5px] leading-[1.9] font-light text-white/55 mb-4">
              这是我自己的虚拟形象：VRoid 起稿，Blender 里改模与材质，导出 VRM 1.0。
              它既是我的个人标识，也是我日常用来直播、接单沟通的那张脸。
            </p>
            <p className="text-[12.5px] leading-[1.9] font-light text-white/45 mb-8">
              这里展示的不是一段预渲染视频——是同一个模型，通过 WebGL 在你的浏览器里实时渲染出来的。
              头发与衣摆由弹簧骨驱动，视线会跟着你的鼠标走。
            </p>

            {/* 交互提示 */}
            <div className="space-y-3 mb-8">
              {hints.map((h, i) => (
                <div key={h.k} className="flex items-start gap-3 group">
                  <span className="font-mono text-[11.5px] tracking-[0.15em] text-[#c8102e] pt-[3px] w-4 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-[11.5px] font-bold text-white/85">
                      {h.cn}
                      <span className="ml-2 font-mono text-[11.5px] tracking-[0.15em] text-white/25">
                        {h.k}
                      </span>
                    </p>
                    <p className="text-[13px] font-light text-white/35 mt-0.5">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 规格 */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-6 border-t border-white/10">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-white/25 uppercase mb-1">{k}</p>
                  <p className="font-mono text-[12.5px] text-white/70 tracking-wide">{v}</p>
                </div>
              ))}
            </div>

            <button
              onClick={openSign}
              className="mt-8 self-start px-5 py-2.5 bg-[#c8102e] hover:bg-[#a50d26] text-white font-mono text-[12px] font-bold tracking-[0.2em] uppercase transition-colors cursor-pointer"
            >
              PLAY SIGNATURE / 播放签名
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
