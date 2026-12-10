import React, { useState, useEffect, useRef } from 'react';

export default function ClickEffect() {
  const [clicks, setClicks] = useState([]);
  // 用于记录最近几次产生的样式索引，避免短时间内连续出现同一种大类
  const recentStylesRef = useRef([]);

  useEffect(() => {
    const handleClick = (e) => {
      const id = Date.now() + Math.random();
      const x = e.clientX;
      const y = e.clientY;

      // 1. 样式去重随机：从 16 种大类样式中随机选取，且保证不与最近 3 次相同
      let styleType = Math.floor(Math.random() * 16);
      let attempts = 0;
      while (recentStylesRef.current.includes(styleType) && attempts < 10) {
        styleType = Math.floor(Math.random() * 16);
        attempts++;
      }
      // 更新最近样式记录
      recentStylesRef.current = [styleType, ...recentStylesRef.current.slice(0, 2)];

      // 2. 随机尺寸缩放 (0.7 ~ 1.3)，让动效有大有小
      const randomScale = (0.7 + Math.random() * 0.6).toFixed(2);

      // 3. 随机整体旋转角度 (0 ~ 360 度)，让结构线、标尺、剖面呈现不同的倾斜斜率
      const randomRotation = Math.floor(Math.random() * 360);

      // 4. 随机颜色搭配方案 (0: 混搭, 1: 测绘红/墨灰, 2: 蓝图青/墨灰, 3: 纯极简墨黑)
      const colorScheme = Math.floor(Math.random() * 4);

      // 5. 随机文字标注漂移方向
      const labelAngles = [
        { dx: 18, dy: -12, adx: 28, ady: -28 },  // 右上
        { dx: 18, dy: 12, adx: 28, ady: 28 },    // 右下
        { dx: -70, dy: -12, adx: -80, ady: -28 }, // 左上
        { dx: -70, dy: 12, adx: -80, ady: 28 },   // 左下
      ];
      const labelDir = labelAngles[Math.floor(Math.random() * labelAngles.length)];

      // 6. 生成随机测绘专业标注文字
      let labelText = '';
      switch (styleType) {
        case 0: {
          const randomLon = (107.0325 + (Math.random() - 0.5) * 0.005).toFixed(4);
          const randomLat = (33.0763 + (Math.random() - 0.5) * 0.005).toFixed(4);
          labelText = `LOC: ${randomLat}°N, ${randomLon}°E`;
          break;
        }
        case 1:
          labelText = `AZIMUTH: N ${Math.floor(Math.random() * 360)}°E`;
          break;
        case 2:
          labelText = `GRID MOD: ${[900, 1200, 1500, 1800, 3000][Math.floor(Math.random() * 5)]}mm`;
          break;
        case 3:
          labelText = `ELEV: ${(512.38 + (Math.random() - 0.5) * 4).toFixed(2)}m`;
          break;
        case 4:
          labelText = `RADIAL: R=${(10 + Math.random() * 30).toFixed(1)}m / θ=45°`;
          break;
        case 5:
          labelText = `SECTION ${['A-A\'', 'B-B\'', '1-1\'', '2-2\''][Math.floor(Math.random() * 4)]}`;
          break;
        case 6:
          labelText = `COL GRID: ${['A-1', 'B-3', 'C-2', 'D-4'][Math.floor(Math.random() * 4)]}`;
          break;
        case 7:
          labelText = `GOLDEN RATIO: φ ≈ 1.618`;
          break;
        case 8:
          labelText = `AXONOMETRIC: ISO_PROJ`;
          break;
        case 9:
          labelText = `CONTOUR: H=${(5 + Math.floor(Math.random() * 15)) * 10}m`;
          break;
        case 10:
          labelText = `SOLAR: JUN 22 / 12:00`;
          break;
        case 11:
          labelText = `AXES: X/Y/Z_SYS`;
          break;
        case 12:
          labelText = `SUPPORT: HINGED / Rx=0`;
          break;
        case 13:
          labelText = `FLOW: V_MAX=${(1.2 + Math.random() * 2).toFixed(1)}m/s`;
          break;
        case 14:
          labelText = `SCALE: 1:${[50, 100, 200, 500][Math.floor(Math.random() * 4)]}`;
          break;
        case 15:
          labelText = `FIDUCIAL TARGET: OK`;
          break;
        default:
          labelText = 'SYS: OK';
      }

      const newClick = { id, x, y, styleType, labelText, randomScale, randomRotation, colorScheme, labelDir };
      setClicks((prev) => [...prev.slice(-3), newClick]); // 同屏最多 4 个，避免狂点堆动画

      // 延长动画生命周期至 2.5 秒，匹配拉长后的 CSS 缓慢渐隐时间
      setTimeout(() => {
        setClicks((prev) => prev.filter((c) => c.id !== id));
      }, 2500);
    };

    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[54] overflow-hidden">
      {clicks.map((click) => {
        const { styleType, labelText, randomScale, randomRotation, colorScheme, labelDir } = click;

        // 根据随机色彩体系，动态计算颜色
        const redColor = colorScheme === 2 ? '#64748b' : colorScheme === 3 ? '#1a1a1a' : '#c8102e';
        const blueColor = colorScheme === 1 ? '#64748b' : colorScheme === 3 ? '#1a1a1a' : '#0ea5e9';
        const grayColor = colorScheme === 3 ? '#1a1a1a' : '#64748b';
        const strokeGray = colorScheme === 3 ? '#1a1a1a' : '#94a3b8';

        return (
          <div
            key={click.id}
            className="absolute"
            style={{ left: click.x, top: click.y }}
          >
            {/* 🎯 每次点击在鼠标精确焦点原点呈现的红色测绘点 (应用到所有样式，不受外层旋转和缩放的变形影响) */}
            <div
              className="absolute w-1.5 h-1.5 rounded-full z-10 animate-arch-center-dot"
              style={{ backgroundColor: redColor }}
            ></div>

            {/* 随机外层包裹器：赋予其随机的大小缩放和初始旋转斜率 */}
            <div
              style={{
                transform: `scale(${randomScale}) rotate(${randomRotation}deg)`,
                transformOrigin: 'center center',
              }}
              className="absolute flex items-center justify-center"
            >
              {/* ==================== 样式 0：十字定位与直角 ==================== */}
              {styleType === 0 && (
                <>
                  <div className="absolute w-[1px] bg-slate-400/40 -translate-x-1/2 -translate-y-1/2 animate-arch-line-v"></div>
                  <div className="absolute h-[1px] bg-slate-400/40 -translate-x-1/2 -translate-y-1/2 animate-arch-line-h"></div>
                  <div className="absolute border rounded-full w-14 h-14 -translate-x-1/2 -translate-y-1/2 animate-arch-ring" style={{ borderColor: `${blueColor}4d` }}></div>
                  <div className="absolute border border-dashed border-slate-400/20 rounded-full w-24 h-24 -translate-x-1/2 -translate-y-1/2 animate-arch-ring-dashed"></div>
                  <div className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 animate-arch-corners">
                    <div className="absolute top-0 left-0 w-2.5 h-[1px]" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute top-0 left-0 w-[1px] h-2.5" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute top-0 right-0 w-2.5 h-[1px]" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute top-0 right-0 w-[1px] h-2.5" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute bottom-0 left-0 w-2.5 h-[1px]" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute bottom-0 left-0 w-[1px] h-2.5" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-[1px]" style={{ backgroundColor: `${grayColor}99` }}></div>
                    <div className="absolute bottom-0 right-0 w-[1px] h-2.5" style={{ backgroundColor: `${grayColor}99` }}></div>
                  </div>
                </>
              )}

              {/* ==================== 样式 1：指北针与测绘盘 ==================== */}
              {styleType === 1 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-compass w-20 h-20 flex items-center justify-center">
                  <svg className="absolute w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${grayColor}50` }}>
                    <circle cx="50" cy="50" r="45" />
                    <circle cx="50" cy="50" r="38" strokeDasharray="2, 2" />
                    <line x1="50" y1="5" x2="50" y2="10" /><line x1="50" y1="90" x2="50" y2="95" />
                    <line x1="5" y1="50" x2="10" y2="50" /><line x1="90" y1="50" x2="95" y2="50" />
                  </svg>
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" strokeWidth="1">
                    <path d="M12 2L15 12H9L12 2Z" fill={redColor} stroke={redColor} />
                    <path d="M12 22L15 12H9L12 22Z" fill={grayColor} stroke={grayColor} />
                    <circle cx="12" cy="12" r="1" fill="#ffffff" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 2：三角钢桁架结构 ==================== */}
              {styleType === 2 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-truss w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" strokeWidth="0.75">
                    <polygon points="50,22 20,74 80,74" stroke={grayColor} />
                    <line x1="50" y1="22" x2="50" y2="74" stroke={strokeGray} />
                    <line x1="35" y1="48" x2="50" y2="74" stroke={strokeGray} />
                    <line x1="65" y1="48" x2="50" y2="74" stroke={strokeGray} strokeDasharray="1,1" />
                    <circle cx="50" cy="22" r="2.5" stroke={redColor} fill="#ffffff" strokeWidth="1" />
                    <circle cx="20" cy="74" r="2" stroke={grayColor} fill="#ffffff" />
                    <circle cx="80" cy="74" r="2" stroke={grayColor} fill="#ffffff" />
                    <path d="M47,50h6 M50,47v6" stroke={redColor} strokeWidth="1" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 3：高度标高与水平尺 ==================== */}
              {styleType === 3 && (
                <>
                  <div className="absolute bottom-0 -translate-x-1/2 w-6 h-6 animate-arch-line-v">
                    <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" strokeWidth="1">
                      <polygon points="12,24 4,8 20,8" fill={`${redColor}26`} stroke={redColor} />
                      <line x1="12" y1="2" x2="12" y2="8" stroke={redColor} strokeDasharray="1,1" />
                    </svg>
                  </div>
                  <div className="absolute top-0 -translate-x-1/2 w-44 h-6 animate-arch-ruler-line flex items-start overflow-hidden">
                    <div className="absolute w-full h-[1px] top-0" style={{ backgroundColor: `${blueColor}80` }}></div>
                    <div className="absolute w-full flex justify-between px-1 text-[4px] font-mono mt-[1px]" style={{ color: `${blueColor}99` }}>
                      <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
                      <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
                      <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
                    </div>
                  </div>
                </>
              )}

              {/* ==================== 样式 4：圆形网格雷达 ==================== */}
              {styleType === 4 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-truss w-20 h-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${grayColor}50` }}>
                    <circle cx="50" cy="50" r="40" />
                    <circle cx="50" cy="50" r="25" />
                    <line x1="50" y1="10" x2="50" y2="90" />
                    <line x1="10" y1="50" x2="90" y2="50" />
                    <line x1="22" y1="22" x2="78" y2="78" strokeDasharray="1, 1" />
                    <line x1="22" y1="78" x2="78" y2="22" strokeDasharray="1, 1" />
                    <circle cx="50" cy="50" r="2" fill={redColor} stroke="none" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 5：剖面折断线 ==================== */}
              {styleType === 5 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-ruler-line w-44 h-8 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 160 30" fill="none" stroke="currentColor" strokeWidth="1" style={{ color: `${grayColor}80` }}>
                    <path d="M 10 15 L 70 15 L 75 5 L 85 25 L 90 15 L 150 15" strokeWidth="0.75" />
                    <path d="M 15 15 L 15 5 L 22 5" stroke={redColor} />
                    <path d="M 145 15 L 145 5 L 138 5" stroke={redColor} />
                    <text x="25" y="10" fontSize="6" fontFamily="monospace" fill={redColor} stroke="none">A</text>
                    <text x="130" y="10" fontSize="6" fontFamily="monospace" fill={redColor} stroke="none">A</text>
                  </svg>
                </div>
              )}

              {/* ==================== 样式 6：九宫格柱网 ==================== */}
              {styleType === 6 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-corners w-20 h-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2, 2" style={{ color: `${grayColor}50` }}>
                    <rect x="15" y="15" width="70" height="70" />
                    <line x1="50" y1="15" x2="50" y2="85" />
                    <line x1="15" y1="50" x2="85" y2="50" />
                    <rect x="13.5" y="13.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <rect x="48.5" y="13.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <rect x="83.5" y="13.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <rect x="13.5" y="48.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <circle cx="50" cy="50" r="2.5" fill={redColor} stroke="none" />
                    <rect x="83.5" y="48.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <rect x="13.5" y="83.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <rect x="48.5" y="83.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                    <rect x="83.5" y="83.5" width="3" height="3" fill="#1a1a1a" stroke="none" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 7：黄金比例螺旋 ==================== */}
              {styleType === 7 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-compass w-24 h-24">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${grayColor}60` }}>
                    <rect x="10" y="10" width="80" height="49.4" />
                    <line x1="59.4" y1="10" x2="59.4" y2="59.4" />
                    <line x1="59.4" y1="40.6" x2="90" y2="40.6" />
                    <line x1="78.2" y1="10" x2="78.2" y2="40.6" />
                    <path d="M 90,10 A 80,80 0 0,0 10,10 A 49.4,49.4 0 0,0 59.4,59.4 A 30.6,30.6 0 0,0 90,40.6" stroke={redColor} strokeWidth="1" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 8：等角投影 3D 立方体 ==================== */}
              {styleType === 8 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-3d-rotate w-20 h-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${grayColor}80` }}>
                    <polygon points="50,15 80,32.5 80,67.5 50,85 20,67.5 20,32.5" />
                    <line x1="50" y1="50" x2="50" y2="85" />
                    <line x1="50" y1="50" x2="80" y2="32.5" />
                    <line x1="50" y1="50" x2="20" y2="32.5" />
                    <circle cx="50" cy="50" r="2" fill={redColor} stroke="none" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 9：等高线地形图 ==================== */}
              {styleType === 9 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-sector w-24 h-24">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${blueColor}50` }}>
                    <path d="M 50,25 C 65,23 75,32 72,50 C 70,62 60,75 50,75 C 38,75 25,62 28,50 C 30,35 35,27 50,25 Z" />
                    <path d="M 50,35 C 60,33 68,38 65,50 C 62,58 55,65 50,65 C 42,65 35,58 37,50 C 39,40 40,37 50,35 Z" strokeWidth="0.5" />
                    <path d="M 50,43 C 55,42 60,45 58,50 C 56,54 53,57 50,57 C 46,57 42,54 43,50 C 44,45 45,44 50,43 Z" stroke={redColor} strokeWidth="0.5" strokeDasharray="2, 1" />
                    <line x1="47" y1="50" x2="53" y2="50" stroke={redColor} />
                    <line x1="50" y1="47" x2="50" y2="53" stroke={redColor} />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 10：太阳路径分析 ==================== */}
              {styleType === 10 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-sector w-24 h-24">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${grayColor}50` }}>
                    <path d="M 20,80 A 42,42 0 0,1 80,80" strokeDasharray="2, 2" />
                    <line x1="50" y1="50" x2="20" y2="80" stroke={grayColor} />
                    <line x1="50" y1="50" x2="80" y2="80" stroke={grayColor} />
                    <circle cx="30" cy="50" r="3.5" fill={redColor} stroke="none" />
                    <line x1="30" y1="44" x2="30" y2="56" stroke={redColor} strokeWidth="0.5" />
                    <line x1="24" y1="50" x2="36" y2="50" stroke={redColor} strokeWidth="0.5" />
                    <circle cx="50" cy="50" r="1.5" fill={grayColor} stroke="none" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 11：坐标轴三维投影 ==================== */}
              {styleType === 11 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-truss w-20 h-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" strokeWidth="0.75">
                    <line x1="50" y1="50" x2="50" y2="15" stroke={redColor} strokeWidth="1" />
                    <line x1="50" y1="50" x2="20" y2="67.5" stroke={grayColor} />
                    <line x1="50" y1="50" x2="80" y2="67.5" stroke={grayColor} />
                    <circle cx="50" cy="30" r="1" fill={redColor} stroke="none" />
                    <circle cx="35" cy="58.75" r="1" fill={grayColor} stroke="none" />
                    <circle cx="65" cy="58.75" r="1" fill={grayColor} stroke="none" />
                    <circle cx="50" cy="50" r="1.5" fill="#1a1a1a" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 12：铰接结构支座 ==================== */}
              {styleType === 12 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-sector w-20 h-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${grayColor}80` }}>
                    <polygon points="50,45 35,70 65,70" />
                    <circle cx="50" cy="45" r="3" stroke={redColor} fill="#ffffff" strokeWidth="1" />
                    <line x1="30" y1="73" x2="70" y2="73" strokeWidth="1" />
                    <line x1="32" y1="73" x2="28" y2="78" strokeWidth="0.5" />
                    <line x1="42" y1="73" x2="38" y2="78" strokeWidth="0.5" />
                    <line x1="52" y1="73" x2="48" y2="78" strokeWidth="0.5" />
                    <line x1="62" y1="73" x2="58" y2="78" strokeWidth="0.5" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 13：规划用地流线分析 ==================== */}
              {styleType === 13 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-sector w-24 h-24">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: `${blueColor}80` }}>
                    <path d="M 20,70 Q 40,30 80,20" strokeWidth="0.75" />
                    <path d="M 25,75 Q 43,38 80,30" stroke={redColor} strokeWidth="1" strokeDasharray="3, 2" />
                    <path d="M 30,80 Q 46,46 80,40" strokeWidth="0.5" />
                    <polygon points="80,20 73,20 78,25" fill="currentColor" stroke="none" />
                    <polygon points="80,30 73,28 77,34" fill={redColor} stroke="none" />
                    <circle cx="50" cy="50" r="1.5" fill={grayColor} stroke="none" />
                  </svg>
                </div>
              )}

              {/* ==================== 样式 14：平面图图示比例尺 ==================== */}
              {styleType === 14 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-ruler-line w-40 h-8 flex flex-col items-center justify-center">
                  <div className="flex border border-slate-700/60 h-2 w-32 overflow-hidden bg-white">
                    <div className="w-1/4" style={{ backgroundColor: grayColor }}></div>
                    <div className="w-1/4 bg-white"></div>
                    <div className="w-1/4" style={{ backgroundColor: redColor }}></div>
                    <div className="w-1/4 bg-white"></div>
                  </div>
                  <div className="w-32 flex justify-between text-[4px] font-mono mt-[2px]" style={{ color: `${grayColor}cc` }}>
                    <span>0m</span><span>2.5m</span><span>5m</span><span>10m</span>
                  </div>
                </div>
              )}

              {/* ==================== 样式 15：对位靶标 ==================== */}
              {styleType === 15 && (
                <div className="absolute -translate-x-1/2 -translate-y-1/2 animate-arch-corners w-16 h-16">
                  <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" style={{ color: grayColor }}>
                    <circle cx="50" cy="50" r="40" strokeDasharray="3, 3" />
                    <circle cx="50" cy="50" r="28" stroke={redColor} strokeWidth="0.75" />
                    <rect x="25" y="25" width="10" height="10" fill="currentColor" stroke="none" />
                    <rect x="65" y="25" width="10" height="10" fill="currentColor" stroke="none" />
                    <rect x="25" y="65" width="10" height="10" fill="currentColor" stroke="none" />
                    <circle cx="50" cy="50" r="2" fill={redColor} stroke="none" />
                  </svg>
                </div>
              )}
            </div>

            {/* 6. 随机文字标注：随着点击的 labelDir 随机方向浮现飘移 */}
            <div
              className="absolute font-mono text-[11.5px] tracking-wider text-slate-500/80 whitespace-nowrap bg-white/60 px-1 py-0.5 rounded backdrop-blur-[1px] border border-slate-100/80"
              style={{
                '--dx-start': `${labelDir.dx}px`,
                '--dy-start': `${labelDir.dy}px`,
                '--dx-end': `${labelDir.adx}px`,
                '--dy-end': `${labelDir.ady}px`,
                animation: 'arch-text-random 2.4s cubic-bezier(0.1, 0.8, 0.2, 1) forwards',
              }}
            >
              {labelText}
            </div>
          </div>
        );
      })}
    </div>
  );
}
