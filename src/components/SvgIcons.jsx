import React from 'react';

// 指北针符号 (Compass & Orientation)
export const CompassIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="12" cy="12" r="9" strokeDasharray="2,2" />
    <circle cx="12" cy="12" r="6" />
    <path d="M12 2v20M2 12h20" strokeWidth="0.8" />
    <path d="M12 6l3 6h-6l3-6z" fill="currentColor" />
    <text x="11.2" y="5.2" fontSize="3" fontFamily="monospace" fill="currentColor" stroke="none">N</text>
  </svg>
);

// 三维笛卡尔直角坐标轴 (3D Cartesian Axes)
export const AxesIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    {/* Z 轴 (垂直) */}
    <path d="M12 12V3m0 0l-2 2.5M12 3l2 2.5" />
    {/* X 轴 (右下) */}
    <path d="M12 12l8 4.5m0 0l-2.5.5m2.5-.5l-.5-2.5" />
    {/* Y 轴 (左下) */}
    <path d="M12 12l-8 4.5m0 0l.5-2.5m-.5 2.5l2.5.5" />
    {/* 空间立方体虚线投影 */}
    <path d="M8 8.5l4-2.5 4 2.5-4 2.5-4-2.5z" strokeDasharray="1.5,1.5" strokeWidth="0.8" />
    <path d="M8 8.5v5l4 2.5v-5M16 8.5v5l-4 2.5" strokeDasharray="1.5,1.5" strokeWidth="0.8" />
  </svg>
);

// 空间剖面立方体 (Section / Elevation)
export const SectionIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    {/* 基础线框立方体 */}
    <rect x="4" y="6" width="10" height="10" />
    <rect x="10" y="8" width="10" height="10" strokeDasharray="2,2" />
    <path d="M4 6l6 2M14 6l6 2M4 16l6 2M14 16l6 2" />
    {/* 剖切面斜线 */}
    <path d="M2 18L22 4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 13.5l1.5 1.5M19.5 9l1.5 1.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// 十字瞄准准星 (Crosshair & Alignment)
export const CrosshairIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6M12 17v6M1 12h6M17 12h6" />
    <path d="M12 7a5 5 0 00-5 5M12 17a5 5 0 005-5" strokeDasharray="2,2" />
    <circle cx="12" cy="12" r="0.5" fill="currentColor" />
  </svg>
);

// 建筑水准标高符号 (Timeline / Elevation Spot)
export const TimelineIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    {/* 标高倒三角 */}
    <path d="M6 14h12l-6-6-6 6z" fill="none" />
    <path d="M12 8v12M4 20h16" />
    <circle cx="12" cy="14" r="1.5" fill="currentColor" />
    <path d="M8 4h8" strokeWidth="0.8" />
  </svg>
);

// 测绘标尺刻度 (Scale Rulers)
export const ScaleIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M2 12h20M2 8v8M22 8v8" />
    <path d="M6 10v4M10 9v6M14 10v4M18 9v6" strokeWidth="1" />
    <path d="M4 11v2M8 11v2M12 11v2M16 11v2M20 11v2" strokeWidth="0.6" />
    <text x="9" y="7" fontSize="3" fontFamily="monospace" fill="currentColor" stroke="none">1:250</text>
  </svg>
);

// 生态海绵流动 (Eco Water Flow)
export const SpongeIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    {/* 正弦波流动线 */}
    <path d="M2 8c4-3 6 3 10 0s6-3 10 0" />
    <path d="M2 12c4-3 6 3 10 0s6-3 10 0" strokeDasharray="1.5,1.5" />
    <path d="M2 16c4-3 6 3 10 0s6-3 10 0" />
    {/* 流向小箭头 */}
    <path d="M21 8l-1.5-1M21 8l-1 1.5M11 12l-1.5-1" strokeWidth="1" />
    {/* 圆形过滤介质 */}
    <circle cx="6" cy="12" r="1" stroke="none" fill="currentColor" />
    <circle cx="16" cy="14" r="0.8" stroke="none" fill="currentColor" />
  </svg>
);

// 极简邮件信箱线框
export const MailIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

// 极简电话听筒线框
export const PhoneIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M5 3h3l2 5-2 1.5a10 10 0 004.5 4.5l1.5-2 5 2v3c0 1-1 2-2 2A15 15 0 013 5c0-1 1-2 2-2z" />
  </svg>
);

// 经纬定位十字
export const MapPinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M12 2v20M2 12h20" strokeWidth="0.8" strokeDasharray="1,1" />
    <circle cx="12" cy="12" r="4" />
    <rect x="10.5" y="10.5" width="3" height="3" fill="currentColor" />
  </svg>
);

// 十字标记准星装饰，用于网页四角装饰 (Crop Mark corner decoration)
export const CornerMark = ({ position = "top-left" }) => {
  const classes = {
    'top-left': 'top-4 left-4 border-t border-l',
    'top-right': 'top-4 right-4 border-t border-r',
    'bottom-left': 'bottom-4 left-4 border-b border-l',
    'bottom-right': 'bottom-4 right-4 border-b border-r'
  };
  return (
    <div className={`absolute w-3 h-3 pointer-events-none opacity-20 dark:opacity-40 border-slate-400 dark:border-slate-700 ${classes[position] || ''}`} />
  );
};
