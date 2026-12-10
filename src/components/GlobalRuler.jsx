import React from 'react';

export default function GlobalRuler() {
  // 采用 absolute 随页面滚动，生成 70 个刻度段以覆盖整个长滚动页面的总高度 (70 * 120px = 8400px)
  const ticks = Array.from({ length: 70 });

  return (
    /* 🎯 保持 z-[51] 的超高层级穿透导航栏 white 背景，同时定位改回 absolute 随网页高度滚动 */
    <div className="absolute inset-y-0 left-0 right-0 pointer-events-none z-[51] overflow-hidden hidden xl:block" style={{ contain: 'paint' }}>
      
      {/* 1. 左侧贯穿全站的极细厘米刻度尺 */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-slate-200/50 flex flex-col items-center">
        {ticks.map((_, idx) => (
          <div
            key={idx}
            className="w-4 flex flex-col items-start justify-start font-mono text-[9px] text-slate-400/80"
            style={{ height: '120px' }}
          >
            {/* 刻度数值标签 */}
            <div className="flex items-center gap-1 -mt-1.5 bg-white py-0.5 pr-1.5 select-none">
              <span className={`w-1.5 ${ idx % 10 === 0 ? 'h-2 animate-bounceTick' : idx % 5 === 0 ? 'h-1.5' : 'h-[1px]' }`} style={{ backgroundColor: (idx % 10 === 0 ? '#c8102e' : idx % 5 === 0 ? '#0ea5e9' : '#64748b') }}></span>
              <span>{(idx * 1.2).toFixed(1)}</span>
            </div>
            
            {/* 精细毫米刻度平铺 (15px 循环线) */}
            <div
              className="w-[5px] h-[105px] mt-1 opacity-35"
              style={{
                backgroundImage: 'repeating-linear-gradient(to bottom, #64748b 0px, #64748b 1px, transparent 1px, transparent 15px)',
              }}
            />
          </div>
        ))}
      </div>

      {/* 2. 右侧贯穿全站的极细厘米刻度尺 */}
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-slate-200/50 flex flex-col items-center">
        {ticks.map((_, idx) => (
          <div
            key={idx}
            className="w-4 flex flex-col items-end justify-start font-mono text-[9px] text-slate-400/80"
            style={{ height: '120px' }}
          >
            {/* 刻度数值标签 */}
            <div className="flex items-center gap-1 -mt-1.5 bg-white py-0.5 pl-1.5 select-none flex-row-reverse">
              <span className={`w-1.5 ${ idx % 10 === 0 ? 'h-2 animate-bounceTick' : idx % 5 === 0 ? 'h-1.5' : 'h-[1px]' }`} style={{ backgroundColor: (idx % 10 === 0 ? '#c8102e' : idx % 5 === 0 ? '#0ea5e9' : '#64748b') }}></span>
              <span>{(idx * 1.2).toFixed(1)}</span>
            </div>
            
            {/* 精细毫米刻度平铺 */}
            <div
              className="w-[5px] h-[105px] mt-1 opacity-35"
              style={{
                backgroundImage: 'repeating-linear-gradient(to bottom, #64748b 0px, #64748b 1px, transparent 1px, transparent 15px)',
              }}
            />
          </div>
        ))}
      </div>

    </div>
  );
}
