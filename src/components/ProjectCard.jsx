import React, { useRef, useState } from 'react';

// 极简制图箭头 (Drawing Arrow) - 增加 Hover 时的偏移与亮色过渡
const ArrowIcon = () => (
  <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-slate-400 group-hover:text-[#c8102e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
);

export default function ProjectCard({ project, onClick }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y });

    // 计算 3D 偏转度数 (最大偏转 6 度，比 10 度更细腻高级)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = -((y - centerY) / centerY) * 6;
    const rotY = ((x - centerX) / centerX) * 6;
    
    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  // 1. 获取各个项目主图的渐变背景
  const getGradientClass = (id) => {
    const gradients = {
      '01': 'from-emerald-950 via-teal-900 to-slate-900',
      '02': 'from-orange-950 via-amber-900 to-slate-900',
      '03': 'from-indigo-950 via-purple-900 to-slate-900',
      '04': 'from-slate-900 via-slate-950 to-slate-900',
    };
    return gradients[id] || 'from-slate-700 to-slate-900';
  };

  // 2. 根据项目 ID 渲染专门设计的“精密工程图解 SVG”挂件，呼应项目真实主题
  const renderBlueprintOverlay = (id) => {
    switch (id) {
      case '01': // 韧性城市/海绵生态
        return (
          <svg className="absolute inset-0 w-full h-full text-white/10 pointer-events-none group-hover:text-white/20 transition-colors duration-500" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            {/* 水流径流织补网 */}
            <path d="M 0,50 Q 25,20 50,50 T 100,50" strokeDasharray="2, 2" />
            <path d="M 0,60 Q 30,35 60,65 T 100,60" />
            <circle cx="50" cy="50" r="12" strokeDasharray="1, 1" />
            <circle cx="50" cy="50" r="4" stroke="#c8102e" strokeWidth="0.75" />
            <line x1="50" y1="35" x2="50" y2="65" strokeDasharray="1, 1" />
          </svg>
        );
      case '02': // 适老化建筑/无障碍
        return (
          <svg className="absolute inset-0 w-full h-full text-white/10 pointer-events-none group-hover:text-white/20 transition-colors duration-500" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            {/* 坡屋顶与无障碍台阶标高 */}
            <polygon points="10,80 50,30 90,80" />
            <line x1="50" y1="30" x2="50" y2="80" strokeDasharray="1, 1" />
            <line x1="20" y1="85" x2="80" y2="85" strokeWidth="0.75" />
            {/* 标高 ▽ 符号 */}
            <path d="M 50,30 L 45,22 L 55,22 Z" fill="#c8102e" fillOpacity="0.3" stroke="#c8102e" strokeWidth="0.5" />
          </svg>
        );
      case '03': // 枯水山亭/地形对话
        return (
          <svg className="absolute inset-0 w-full h-full text-white/10 pointer-events-none group-hover:text-white/20 transition-colors duration-500" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            {/* 心学草书折线步道与等高线 */}
            <path d="M 10,20 L 45,30 L 35,65 L 85,75" strokeWidth="0.75" />
            <path d="M 15,15 C 35,30 55,20 85,35" strokeDasharray="2, 2" />
            <path d="M 10,75 C 40,85 60,65 90,80" strokeDasharray="2, 2" />
            <rect x="40" y="25" width="10" height="10" stroke="#c8102e" strokeWidth="0.75" />
            <line x1="40" y1="25" x2="50" y2="35" stroke="#c8102e" />
          </svg>
        );
      case '04': // 先锋酒吧/商业照度
        return (
          <svg className="absolute inset-0 w-full h-full text-white/10 pointer-events-none group-hover:text-white/20 transition-colors duration-500" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            {/* 照度扇形视锥与酒吧爆炸盒子 */}
            <path d="M 50,20 L 20,80 A 40,40 0 0,0 80,80 Z" />
            <circle cx="50" cy="50" r="18" strokeDasharray="2, 1" />
            <line x1="50" y1="20" x2="50" y2="80" strokeDasharray="1, 2" />
            <circle cx="50" cy="20" r="3" fill="#c8102e" stroke="none" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
      className={`group relative rounded-none border p-6 flex flex-col justify-between h-[390px] overflow-hidden cursor-pointer preserve-3d transition-all duration-300 bg-white border-slate-200 shadow-sm hover:border-[#c8102e]/45 hover:shadow-[0_12px_35px_rgba(200,16,46,0.05)] color-block`}
    >
      {/* 1. 瑞士裁切角标 (Hover 时亮起测绘红色) */}
      <div className="absolute top-2.5 left-2.5 w-2 h-2 border-t border-l border-slate-500/20 group-hover:border-[#c8102e]/70 transition-colors duration-300"></div>
      <div className="absolute top-2.5 right-2.5 w-2 h-2 border-t border-r border-slate-500/20 group-hover:border-[#c8102e]/70 transition-colors duration-300"></div>
      <div className="absolute bottom-2.5 left-2.5 w-2 h-2 border-b border-l border-slate-500/20 group-hover:border-[#c8102e]/70 transition-colors duration-300"></div>
      <div className="absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r border-slate-500/20 group-hover:border-[#c8102e]/70 transition-colors duration-300"></div>

      {/* 2. 鼠标跟随发光体 (升级为极柔和的蓝图灰蓝冷色光，清爽不显脏) */}
      {isHovered && (
        <div
          className="absolute pointer-events-none rounded-full blur-3xl opacity-20 transition-opacity duration-300 bg-sky-400 w-44 h-44 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${glowPos.x}px`,
            top: `${glowPos.y}px`,
          }}
        />
      )}

      {/* 顶部：项目分类与序号 */}
      <div className="flex items-center justify-between relative z-10">
        <span className="px-2.5 py-0.5 rounded-none font-mono text-[8px] font-bold uppercase tracking-wider border bg-slate-50 border-slate-200 text-slate-500 flex items-center gap-1.5 transition-colors group-hover:border-[#c8102e]/20 group-hover:bg-[#c8102e]/5">
          <span className="w-1 h-1 rounded-full bg-slate-400 group-hover:bg-[#c8102e] transition-colors"></span>
          {project.category}
        </span>
        <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-[#c8102e] group-hover:opacity-100 transition-all duration-300">
          DWG_0{project.id}
        </span>
      </div>

      {/* 中部：精制项目主视觉区 (高精细蓝图制图面板) */}
      <div className="relative w-full h-36 my-4 rounded-none overflow-hidden flex items-center justify-center relative z-10 border border-slate-200 bg-slate-900">
        
        {/* 背景彩色渐变 */}
        <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(project.id)} opacity-80 group-hover:scale-105 transition-transform duration-700`}></div>
        
        {/* 覆盖网格线 (稍微加深以突显蓝图纸质感) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:8px_8px] opacity-70"></div>
        
        {/* 渲染对应项目独创的 SVG 挂件 */}
        {renderBlueprintOverlay(project.id)}

        {/* 覆盖一层极薄的暖灰渐变，模拟真实晒图纸张 */}
        <div className="absolute inset-0 bg-orange-500/5 mix-blend-multiply pointer-events-none"></div>

        {/* 提示文案 */}
        <div className="text-center px-4 relative z-10 select-none">
          <p className="font-display text-xs sm:text-sm text-white/95 font-bold tracking-wider drop-shadow-md">
            {project.title.split(' | ')[0]}
          </p>
          <p className="font-mono text-[8px] text-white/50 mt-1.5 uppercase tracking-widest">
            SCALE 1:250 / ELEVATION DETAIL
          </p>
        </div>
      </div>

      {/* 底部：标题与点击详情 (Hover 时核心字亮红) */}
      <div className="relative z-10 space-y-3">
        <div>
          <h3 className="font-display font-black text-base text-slate-800 line-clamp-1 mb-1 transition-colors group-hover:text-slate-950">
            {project.title.split(' | ')[0]}
          </h3>
          <p className="text-[10px] leading-relaxed font-light text-slate-400 line-clamp-2">
            {project.tagline}
          </p>
        </div>

        {/* 点击引导，Hover 时文字亮红且箭头滑动 */}
        <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-slate-500 group-hover:text-[#c8102e] transition-colors duration-300 tracking-widest uppercase pt-1">
          <span>READ_SCHEME_LOGIC / 查看设计逻辑</span>
          <ArrowIcon />
        </div>
      </div>
    </div>
  );
}
