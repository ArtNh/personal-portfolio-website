import React from 'react';

export default function BackgroundArchitecture() {
  // 采用全 SVG 矢量图设计，呈现高精度、高可见度的精密建筑测绘线稿
  // z-0 放置于最底层，pointer-events-none 禁用鼠标交互
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      



      {/* 4. 全局浮动贯穿线（横纵无限微动轴线） */}
      {/* 顶部横向流光虚线 */}
      <div className="absolute top-[30%] left-0 w-full h-[2px] opacity-20">
        <svg className="w-full h-full" fill="none">
          <line 
            x1="0" 
            y1="1" 
            x2="3000" 
            y2="1" 
            stroke="#0ea5e9" 
            strokeWidth="0.8" 
            strokeDasharray="15,10" 
            className="animate-blueprint-flow" 
          />
        </svg>
      </div>

      {/* 底部横向流光虚线 */}
      <div className="absolute bottom-[25%] left-0 w-full h-[2px] opacity-15">
        <svg className="w-full h-full" fill="none">
          <line 
            x1="0" 
            y1="1" 
            x2="3000" 
            y2="1" 
            stroke="#c8102e" 
            strokeWidth="0.8" 
            strokeDasharray="20,15" 
            className="animate-blueprint-flow" 
            style={{ animationDirection: 'reverse', animationDuration: '3s' }}
          />
        </svg>
      </div>

      {/* 垂直浮动测绘基准线 */}
      <div className="absolute left-[20%] top-0 w-[2px] h-full opacity-15 animate-bg-arch-flow-h" style={{ transformOrigin: 'left' }}>
        <svg className="w-full h-full" fill="none">
          <line 
            x1="1" 
            y1="0" 
            x2="1" 
            y2="3000" 
            stroke="#64748b" 
            strokeWidth="0.5" 
            strokeDasharray="4,8" 
          />
        </svg>
      </div>

      <div className="absolute right-[25%] top-0 w-[2px] h-full opacity-15 animate-bg-arch-flow-h" style={{ transformOrigin: 'right', animationDelay: '4s' }}>
        <svg className="w-full h-full" fill="none">
          <line 
            x1="1" 
            y1="0" 
            x2="1" 
            y2="3000" 
            stroke="#c8102e" 
            strokeWidth="0.5" 
            strokeDasharray="12,6" 
          />
        </svg>
      </div>

    </div>
  );
}
