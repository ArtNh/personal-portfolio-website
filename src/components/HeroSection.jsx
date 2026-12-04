import React from 'react';
import { CrosshairIcon, AxesIcon, SectionIcon, SpongeIcon, ScaleIcon, CornerMark } from './SvgIcons';

export default function HeroSection() {
  const steps = [
    { icon: <CrosshairIcon className="w-4 h-4 text-[#c8102e]" />, title: 'SITE DIAGNOSIS', cnTitle: '问题诊断', desc: '基于空间大数据的微气候与人群流线诊断' },
    { icon: <AxesIcon className="w-4 h-4 text-[#c8102e]" />, title: 'ELASTIC RESILIENCE', cnTitle: '韧性对应', desc: '平急转换装配模数与雨洪海绵调蓄' },
    { icon: <SectionIcon className="w-4 h-4 text-[#c8102e]" />, title: 'SPATIAL TRANSLATION', cnTitle: '空间转译', desc: '向居民低门槛、日常可感知空间的转译' },
    { icon: <SpongeIcon className="w-4 h-4 text-[#c8102e]" />, title: 'SUSTAINABILITY', cnTitle: '可持续设计', desc: '干法装配节点与免专人长效运维' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden select-none bg-transparent">
      

      {/* 四角裁切标 */}
      <CornerMark position="top-left" />
      <CornerMark position="top-right" />
      <CornerMark position="bottom-left" />
      <CornerMark position="bottom-right" />

      {/* 测绘仪器刻度浮动线 (四角偏置对齐) */}
      <div className="absolute top-16 left-12 text-[8px] font-mono tracking-widest leading-relaxed pointer-events-none opacity-80 text-slate-500 bg-slate-50/50 border border-slate-100 rounded px-2.5 py-1">
        <span className="text-[#c8102e] mr-1">■</span> GRID REF: SLU-A2201 | LOC: 33.0763° N， 107.0325° E
      </div>
      <div className="absolute top-16 right-12 text-[8px] font-mono tracking-widest leading-relaxed pointer-events-none opacity-80 text-slate-500 bg-slate-50/50 border border-slate-100 rounded px-2.5 py-1 text-right">
        SCALE: 1:250 @ A1 | DWG NO: AR-00
      </div>

      {/* 2. 核心格网大布局 (不对称列结构) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center flex-grow mt-12 mb-8">
        
        {/* 左侧大列 (7格) - 极简排版与学术说明 */}
        <div className="lg:col-span-7 text-left space-y-6 flex flex-col justify-center">
          
          {/* 精致的设计师名签 */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse"></span>
            <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase">
              ARCHIVE NO. 2201 // CUI JIN-LIN // PORTFOLIO
            </span>
          </div>

          {/* 巨幅主标题：瑞士画册风非对称混排 */}
          <h1 className="tracking-tighter leading-none select-none flex flex-col">
            <span className="font-sans font-black text-6xl sm:text-8xl tracking-tight text-slate-900 uppercase">
              SPATIAL
            </span>
            <span className="font-serif italic font-light text-4xl sm:text-6xl text-[#c8102e] -mt-1 sm:-mt-2">
              Rationalism.
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-slate-400 mt-4 pl-[0.1em] block">
              空间理性主义 / SPATIAL × MOTION · 崔金林
            </span>
          </h1>

          {/* 身份说明微型条 */}
          <div className="flex items-center gap-3 px-3 py-1.5 rounded border border-slate-200/80 bg-slate-50/40 backdrop-blur-[1px] font-mono text-[9px] sm:text-[10px] tracking-widest text-slate-600 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-ping"></span>
            <span>陕西理工大学艺术学院环境设计专业毕业生</span>
          </div>

          {/* 设计哲学卡片（改造成一个像“图纸总说明”的左侧细线侧边栏） */}
          <div className="relative border-l border-slate-200 pl-6 py-1 max-w-2xl">
            {/* 顶角和底角测绘标记点 */}
            <div className="absolute top-0 -left-[3px] w-[5px] h-[5px] bg-[#c8102e] rounded-full"></div>
            <div className="absolute bottom-0 -left-[3px] w-[5px] h-[5px] bg-[#c8102e] rounded-full"></div>
            <span className="mono-label text-[8px] text-[#c8102e] block mb-2 font-bold uppercase tracking-widest">
              PHILOSOPHICAL STATEMENT / 核心设计哲学
            </span>
            <p className="font-serif text-sm leading-relaxed italic text-slate-600">
              “我做的事只有一件：<strong className="text-slate-900 font-normal not-italic border-b border-[#c8102e]/40 pb-[2px]">把模糊的问题翻译成看得见的东西</strong>。空间里，它变成气候、人流与可停留的角落；影像里，它变成光从哪儿来、颜色压在哪一段、镜头怎么走。前者交给图纸与装配节点落地，后者交给 Blender 让它动起来——工具一直在换，判断标准没变：每一个元素都要对叙事负责。”
            </p>
          </div>

          {/* 按钮动作组 */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="group px-6 py-3 rounded bg-slate-900 hover:bg-[#c8102e] text-white font-mono text-[10px] font-bold tracking-widest transition-all duration-500 flex items-center justify-center gap-2 shadow-sm"
            >
              INDEX_OF_PROJECTS / 作品索引
              <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#about"
              className="px-6 py-3 rounded font-mono text-[10px] font-semibold tracking-widest border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-center transition-all duration-300 shadow-sm"
            >
              CURRICULUM_VITAE / 个人简历
            </a>
          </div>

        </div>

        {/* 右侧列 (5格) - 交互式三维柱网桁架蓝图盘 (分层 GPU 合成加速架构) */}
        <div className="lg:col-span-5 w-full flex justify-center items-center relative min-h-[350px]">
          
          {/* 开启 will-change 的 3D 加速外壳容器，隔离重绘 */}
          <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center select-none text-slate-400" style={{ willChange: 'transform' }}>
            
            {/* 叠层一：逆时针慢速旋转的外廓刻度盘 (改用往复平滑摆动扫描，消除重置突变) */}
            <div className="absolute inset-0 animate-surveyor-oscillate pointer-events-none" style={{ willChange: 'transform' }}>
              <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.4">
                <circle cx="100" cy="100" r="95" strokeWidth="0.4" strokeDasharray="2, 6" />
                <circle cx="100" cy="100" r="91" strokeWidth="0.2" />
                {/* 四向主要精密刻度 */}
                <line x1="100" y1="4" x2="100" y2="9" stroke="#c8102e" strokeWidth="0.8" />
                <line x1="100" y1="191" x2="100" y2="196" stroke="#0ea5e9" strokeWidth="0.8" />
                <line x1="4" y1="100" x2="9" y2="100" stroke="#64748b" strokeWidth="0.6" />
                <line x1="191" y1="100" x2="196" y2="100" stroke="#64748b" strokeWidth="0.6" />
                {/* 极其细小的分度线 */}
                <circle cx="100" cy="100" r="82" strokeDasharray="0.5, 3" strokeWidth="0.5" />
              </svg>
            </div>

            {/* 叠层二：流光特效、立方体网格、静态分析线及测量参数 */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.4">
                {/* 流光流动特效环：改用往复式 dashoffset 动画，彻底打消瞬时跳变 */}
                <circle
                  cx="100"
                  cy="100"
                  r="74"
                  stroke="#0ea5e9"
                  strokeWidth="0.5"
                  strokeDasharray="8, 25"
                  className="animate-blueprint-flow-oscillate"
                  style={{ transformOrigin: '100px 100px', transform: 'rotate(15deg)' }}
                />
                <circle
                  cx="100"
                  cy="100"
                  r="66"
                  stroke="#c8102e"
                  strokeWidth="0.4"
                  strokeDasharray="4, 30"
                  className="animate-blueprint-flow-oscillate"
                  style={{ transformOrigin: '100px 100px', transform: 'rotate(-35deg)' }}
                />

                {/* 三维轴测立方体网格线 (象征理性柱网) - 超细线 */}
                <g className="opacity-60">
                  <polygon points="100,52 141.6,76 141.6,124 100,148 58.4,124 58.4,76" stroke="#64748b" strokeWidth="0.4" />
                  <line x1="100" y1="100" x2="100" y2="148" stroke="#64748b" strokeWidth="0.4" />
                  <line x1="100" y1="100" x2="141.6" y2="76" stroke="#64748b" strokeWidth="0.4" />
                  <line x1="100" y1="100" x2="58.4" y2="76" stroke="#64748b" strokeWidth="0.4" />
                  {/* 精细对角线拉撑 */}
                  <line x1="100" y1="52" x2="141.6" y2="124" stroke="#c8102e" strokeWidth="0.3" strokeDasharray="1, 3" />
                  <line x1="100" y1="148" x2="58.4" y2="76" stroke="#0ea5e9" strokeWidth="0.3" strokeDasharray="1, 3" />
                </g>

                {/* 放射状日照视线分析线 & 比例刻度尺 */}
                <g className="opacity-30">
                  <path d="M 100,100 L 20,130" stroke="#64748b" strokeWidth="0.3" strokeDasharray="2, 2" />
                  <path d="M 100,100 L 180,130" stroke="#64748b" strokeWidth="0.3" strokeDasharray="2, 2" />
                  <path d="M 100,100 L 100,15" stroke="#c8102e" strokeWidth="0.4" strokeDasharray="3, 3" />
                </g>

                {/* 精准的靶心定位点 */}
                <circle cx="100" cy="100" r="3.5" stroke="#c8102e" strokeWidth="0.5" fill="#ffffff" />
                <circle cx="100" cy="100" r="1" fill="#c8102e" />
                
                {/* 测量文字标签 */}
                <text x="105" y="44" fontSize="4" fontFamily="monospace" fill="#c8102e" opacity="0.8">▽ 512.38m</text>
                <text x="145" y="74" fontSize="3.8" fontFamily="monospace" fill="#64748b" opacity="0.8">X=107.03</text>
                <text x="145" y="80" fontSize="3.8" fontFamily="monospace" fill="#64748b" opacity="0.8">Y=33.07</text>
                <text x="45" y="152" fontSize="3.5" fontFamily="monospace" fill="#64748b" opacity="0.7" transform="rotate(-30 45 152)">R=45m</text>
                <text x="15" y="104" fontSize="4.0" fontFamily="monospace" fill="#0ea5e9" opacity="0.8">SCALE 1:250</text>
              </svg>
            </div>

            {/* 叠层三：顺时针慢速旋转的指北指针 (改用往复摆动微调，杜绝跳跃) */}
            <div className="absolute inset-0 animate-needle-oscillate pointer-events-none" style={{ willChange: 'transform' }}>
              <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.4">
                {/* 指针上半部 - 镂空测绘红细线 */}
                <polygon points="100,58 102.5,100 97.5,100" stroke="#c8102e" strokeWidth="0.5" fill="none" />
                <line x1="100" y1="58" x2="100" y2="100" stroke="#c8102e" strokeWidth="0.4" />
                <circle cx="100" cy="72" r="1.2" fill="#c8102e" />
                
                {/* 指针下半部 - 镂空蓝图蓝细线 */}
                <polygon points="100,142 102.5,100 97.5,100" stroke="#0ea5e9" strokeWidth="0.5" fill="none" />
                <line x1="100" y1="100" x2="100" y2="142" stroke="#0ea5e9" strokeWidth="0.4" />
                <circle cx="100" cy="128" r="1.2" fill="#0ea5e9" />
              </svg>
            </div>

          </div>

          {/* 指南针悬浮外标标高，与背景网格完美衬托 */}
          <div className="absolute bottom-6 right-6 font-mono text-[6.5px] text-slate-400 opacity-50 text-right pointer-events-none">
            <p>AXONOMETRIC DRAWING // SYSTEM_OK</p>
            <p>REF_POINT: 100.00, 100.00, 0.00</p>
          </div>
        </div>

      </div>

      {/* 3. 底部过渡区：标尺过渡线与四阶思考卡片组 */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full z-10 mt-auto">
        
        {/* 标尺过渡线 */}
        <div className="w-full my-6 flex items-center justify-center opacity-30 text-slate-400">
          <ScaleIcon className="w-36 h-5" />
        </div>

        {/* 紧凑版四阶路径卡片组 (Swiss-Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-5 rounded border border-slate-200 bg-white/60 hover:bg-slate-50/80 hover:border-slate-400 transition-all duration-300 text-left relative group cursor-default shadow-sm"
            >
              {/* 卡片顶部高亮红线 (Hover 时向两侧伸展) */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-[#c8102e] scale-x-0 group-hover:scale-x-100 transition-transform origin-center duration-500"></div>
              
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded bg-slate-50 border border-slate-100 group-hover:bg-[#c8102e]/5 group-hover:border-[#c8102e]/20 transition-all duration-300">
                  {step.icon}
                </div>
                <span className="font-mono text-[8px] text-slate-400 group-hover:text-[#c8102e] transition-colors duration-300">
                  PHASE_0{idx + 1}
                </span>
              </div>
              
              <p className="mono-label text-[8px] text-[#c8102e] font-semibold mb-1 tracking-wider">
                {step.title}
              </p>
              <h3 className="font-display font-extrabold text-xs mb-1.5 text-slate-800">
                {step.cnTitle}
              </h3>
              <p className="text-[10.5px] leading-relaxed font-light text-slate-500">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
