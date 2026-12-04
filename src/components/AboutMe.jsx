import React from 'react';
import { CompassIcon, AxesIcon, SectionIcon, TimelineIcon, ScaleIcon, CrosshairIcon, MailIcon, PhoneIcon, MapPinIcon } from './SvgIcons';

export default function AboutMe() {
  const infoItems = [
    { icon: <CompassIcon className="w-4 h-4 text-primary" />, label: 'ARCHIVE NAME / 姓名', value: '崔金林 (Cui Jin-lin)' },
    { icon: <SectionIcon className="w-4 h-4 text-primary" />, label: 'STUDY PROGRAM / 毕业专业', value: '环境设计专业（环设2201班）' },
    { icon: <CalendarIcon className="w-4 h-4 text-primary" />, label: 'TIMELINE / 在校起止', value: '2022年9月 - 2026年6月' },
    { icon: <MailIcon className="w-4 h-4 text-primary" />, label: 'MAILBOX / 设计信箱', value: 'a_cuijinlin@163.com' },
    { icon: <PhoneIcon className="w-4 h-4 text-primary" />, label: 'CONTACT NO / 联络电话', value: '+86 188 0065 3441' },
  ];

  // 核心数据指标
  const highlights = [
    { number: '90+', label: 'CORE GRADE / 核心均分', desc: '人机工程学、环艺形态等' },
    { number: 'TOP 15%', label: 'CLASS RANKING / 专业综合排名', desc: '连续两年位列前茅' },
    { number: '04 PROJ', label: 'SCHEMES / 完整设计方案', desc: '场地诊断到装配大样全流程' },
    { number: 'AWARD 01', label: 'COMPETITION / 设计竞赛最高荣誉', desc: '校级红色视觉设计等' },
  ];

  // 荣誉奖励
  const awards = [
    { date: '2025.05', name: '“米兰设计周高校作品展” 陕西省三等奖', icon: <TimelineIcon className="w-4 h-4 text-primary" /> },
    { date: '2024.12', name: '“国家励志奖学金”', icon: <CrosshairIcon className="w-4 h-4 text-primary" /> },
    { date: '2024.12', name: '陕西理工大学 院级“三好学生”', icon: <TimelineIcon className="w-4 h-4 text-primary" /> },
    { date: '2024.09', name: '“国青杯” 全国高校艺术设计大赛 三等奖', icon: <CrosshairIcon className="w-4 h-4 text-primary" /> },
  ];

  // 校园项目经历
  const experiences = [
    {
      role: '项目组长 / 主创设计',
      project: '“日蚀酒吧” 室内设计原理与流程',
      date: '2025.03',
      highlights: [
        '运用 GIS 软件进行场地空间行为学模拟及日间照度计算，产出逻辑性设计概念。',
        '绘制全套 CAD 施工图深化设计与 SU 三维精细化形体建模。',
        '应用 ENS + D5 双渲染工作流，输出照片级室内渲染图与三维漫游视频。',
        '构建 PS + AI (Stable Diffusion/Midjourney) 工作流，辅助完成商业概念可视化表达与竞赛展板排版。',
        '基于 SU + AI + AE 进行空间体块演绎动画制作，将设计意图可视化表达。'
      ]
    },
    {
      role: '主创视觉设计',
      project: '学校红色文化视觉设计',
      date: '2023.03',
      highlights: [
        '深入挖掘红色革命文化与学校文脉，进行元素解构与符号重构。',
        '产出整套校园文化景观与装置设计方案，最终荣获校级一等奖。'
      ]
    }
  ];

  const toolGroups = [
    {
      title: 'MODEL & PARAMETRIC / 参数化建模',
      items: [
        { name: 'AutoCAD', score: 9, level: 'MASTER' },
        { name: 'SketchUp', score: 9, level: 'MASTER' },
        { name: 'Rhino / Grasshopper', score: 7, level: 'ADVANCED' },
      ]
    },
    {
      title: 'RENDER & VISUAL / 渲染表现',
      items: [
        { name: 'D5 Render', score: 9, level: 'MASTER' },
        { name: 'Enscape', score: 8, level: 'ADVANCED' },
        { name: 'Lumion', score: 7, level: 'ADVANCED' },
      ]
    },
    {
      title: 'POST-PROD & DIAGNOSIS / 表达与诊断',
      items: [
        { name: 'Photoshop', score: 9, level: 'MASTER' },
        { name: 'Illustrator', score: 8, level: 'ADVANCED' },
        { name: 'QGIS / ArcGIS', score: 8, level: 'ADVANCED' },
      ]
    },
    {
      title: 'GENERATIVE AI & MEDIA / AI与多媒体',
      items: [
        { name: 'Stable Diffusion', score: 8, level: 'ADVANCED' },
        { name: 'Midjourney', score: 8, level: 'ADVANCED' },
        { name: 'After Effects', score: 7, level: 'ADVANCED' },
      ]
    },
    {
      title: 'CG & NPR / 三维影像',
      items: [
        { name: 'Blender', score: 9, level: 'MASTER' },
        { name: '三渲二 / Toon Shading', score: 8, level: 'ADVANCED' },
        { name: '绑定 / Rigging', score: 7, level: 'ADVANCED' },
      ]
    }
  ];


  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* 板块标题 */}
        <div className="text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight uppercase">
            00 ARCHIVE / <span className="text-primary serif-heading font-medium italic lowercase">履历与设计档案</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mx-auto mt-4"></div>
          <p className="mt-4 max-w-xl mx-auto font-mono text-[9px] tracking-widest uppercase opacity-60">
            SYSTEMATIC DATA PORTRAIT / 高度理性的个人数据肖像
          </p>
        </div>

        {/* 核心数据高光看板 - 瑞士极简标尺版式 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-16">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-none border text-left relative overflow-hidden transition-all var(--easing-micro) duration-200 group hover:border-primary/50 bg-white/40 border-slate-200 shadow-sm`}
            >
              {/* 四角十字对焦点 */}
              <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-slate-500/30"></div>
              <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-slate-500/30"></div>

              <p className="text-2xl sm:text-3xl font-display font-black text-primary bilingual-badge">
                {item.number}
              </p>
              <h4 className="mono-label text-[8px] mt-2 text-slate-400 bilingual-badge">
                {item.label}
              </h4>
              <p className={`text-[10px] mt-1 text-slate-500`}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 非对称版式网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 左侧：基本档案与工具流 (占 4 格) */}
          <div className="lg:col-span-4 space-y-8">
            <div className={`p-6 rounded-none border transition-all ${
              'bg-white border-slate-200/80 shadow-sm'
            }`}>
              <h3 className={`mono-label text-[10px] font-bold mb-6 border-b pb-3 flex items-center gap-2 ${
                'text-slate-900 border-slate-200'
              }`}>
                <CompassIcon className="w-4 h-4 text-primary" />
                PERSONAL DOSSIER / 个人档案
              </h3>

              <div className="space-y-5 mb-6">
                {infoItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="mono-label text-[7px] text-slate-500">
                        {item.label}
                      </p>
                      <p className={`text-xs font-bold mt-0.5 ${'text-slate-900'}`}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 核心课程 */}
              <div className={`p-4 rounded-none border ${
                'bg-slate-50 border-slate-200'
              }`}>
                <h4 className="mono-label text-[8px] text-accent mb-2 flex items-center gap-1.5">
                  <SectionIcon className="w-3 h-3" />
                  CORE CURRICULUM / 专业课程
                </h4>
                <p className={`text-xs leading-relaxed font-light ${'text-slate-600'}`}>
                  环艺表现技法、人机工程学、环艺形态应用、照明设计、室内设计原理、室内设计效果图表现、版式设计、庭院设计等。
                </p>
              </div>
            </div>

            {/* 理性工具堆栈 (升级为精密熟练度刻度矩阵) */}
            <div className="p-6 rounded-none border bg-white border-slate-200 shadow-sm space-y-5">
              <h3 className="mono-label text-[10px] font-bold pb-3 border-b border-slate-200 flex items-center gap-2 text-slate-900">
                <AxesIcon className="w-4 h-4 text-[#c8102e]" />
                DIGITAL TOOL STACK / 工具精度矩阵
              </h3>
              
              <div className="space-y-4">
                {toolGroups.map((group, gIdx) => (
                  <div key={gIdx} className="space-y-2">
                    {/* 分类小标题 */}
                    <div className="text-[8px] font-mono tracking-wider text-slate-400 uppercase flex items-center gap-1.5 select-none">
                      <span className="w-1 h-1 rounded-full bg-[#c8102e]/70"></span>
                      {group.title}
                    </div>

                    {/* 熟练度刻度列表 */}
                    <div className="space-y-1.5 pl-2.5">
                      {group.items.map((tool, tIdx) => (
                        <div key={tIdx} className="flex items-center justify-between py-1 border-b border-dashed border-slate-100 hover:bg-slate-50/50 transition-colors group/tool">
                          
                          <span className="font-mono text-[10px] font-bold text-slate-600 group-hover/tool:text-slate-950 transition-colors">
                            {tool.name}
                          </span>

                          {/* 极细的音量式/CAD进度度规 (灰、蓝、红渐进) */}
                          <div className="flex items-center gap-6 select-none">
                            <div className="flex gap-[2px] items-center">
                              {[...Array(10)].map((_, tickIdx) => {
                                const active = tickIdx < tool.score;
                                return (
                                  <div
                                    key={tickIdx}
                                    className="w-[2.5px] h-2 transition-all duration-300"
                                    style={{
                                      backgroundColor: active
                                        ? tickIdx < 4
                                          ? '#94a3b8'  // 基础灰
                                          : tickIdx < 8
                                          ? '#0ea5e9'  // 蓝图蓝
                                          : '#c8102e'  // 测绘红
                                        : '#e2e8f0',   // 未激活淡灰
                                    }}
                                  />
                                );
                              })}
                            </div>
                            
                            <span className="font-mono text-[8px] tracking-widest text-slate-400 w-12 text-right uppercase">
                              [{tool.level}]
                            </span>
                          </div>

                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧：总结、经历与荣誉 (占 8 格) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 个人总结 (设计信条) */}
            <div className={`p-6 rounded-none border transition-all ${
              'bg-white border-slate-200/80 shadow-sm'
            }`}>
              <h3 className={`mono-label text-[10px] font-bold mb-4 border-b pb-3 flex items-center gap-2 ${
                'text-slate-900 border-slate-200'
              }`}>
                <ScaleIcon className="w-4 h-4 text-primary" />
                STATEMENT / 自我总结
              </h3>
              <div className={`font-serif text-sm leading-relaxed space-y-4 ${'text-slate-900'}`}>
                <p>
                  系统掌握环境设计专业核心课程，环艺表现技法、人机工程学、环艺形态应用等课程均分 <strong className="text-primary font-bold not-italic border-b border-primary/20">90+</strong>，连续两年位列专业前 <strong className="text-primary font-bold not-italic border-b border-primary/20">15%</strong>。
                </p>
                <p>
                  擅长运用 <strong className="text-accent font-bold not-italic">PS+AI</strong> 进行设计概念可视化表达，通过课程作业累计完成 <strong className="text-accent font-bold not-italic">4</strong> 个完整设计方案，形成系统的空间叙事逻辑。
                </p>
                <p>
                  擅长将创意与数据结合，注重设计细节与落地性，热爱设计，希望在室内或景观设计领域深耕，用专业能力改善人居环境。
                </p>
              </div>
            </div>

            {/* 校园/项目经历 */}
            <div className={`p-6 rounded-none border transition-all ${
              'bg-white border-slate-200/80 shadow-sm'
            }`}>
              <h3 className={`mono-label text-[10px] font-bold mb-6 border-b pb-3 flex items-center gap-2 ${
                'text-slate-900 border-slate-200'
              }`}>
                <SectionIcon className="w-4 h-4 text-primary" />
                PRACTICE & EXPERIENCES / 校园项目经历
              </h3>

              <div className="space-y-8">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="relative pl-6 border-l border-primary/20 hover:border-primary transition-colors duration-300">
                    {/* 十字交叉点标志 */}
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 flex items-center justify-center bg-dark-bg">
                      <div className="w-1.5 h-1.5 bg-primary rounded-none"></div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                      <h4 className={`text-sm font-extrabold ${'text-slate-900'}`}>
                        {exp.project}
                      </h4>
                      <span className="mono-label text-[7px] bg-primary/10 text-primary px-2.5 py-0.5 rounded-none mt-1.5 sm:mt-0 font-bold max-w-fit">
                        {exp.date} | {exp.role}
                      </span>
                    </div>
                    
                    <ul className={`text-xs space-y-2 list-none ${'text-slate-600'}`}>
                      {exp.highlights.map((hl, i) => (
                        <li key={i} className="leading-relaxed flex items-start gap-2 font-light">
                          <span className="text-primary mt-1">▪</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 荣誉奖励墙 */}
            <div className={`p-6 rounded-none border transition-all ${
              'bg-white border-slate-200/80 shadow-sm'
            }`}>
              <h3 className={`mono-label text-[10px] font-bold mb-6 border-b pb-3 flex items-center gap-2 ${
                'text-slate-900 border-slate-200'
              }`}>
                <TimelineIcon className="w-4 h-4 text-primary" />
                HONORS & AWARDS / 荣誉奖励
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {awards.map((award, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-none border flex items-center gap-4 transition-transform hover:translate-x-1 bg-slate-50 border-slate-200 hover:bg-slate-100 shadow-sm"
                  >
                    <div className="p-2 border border-dashed border-slate-600/30 flex items-center justify-center bg-slate-900/10">
                      {award.icon}
                    </div>
                    <div>
                      <p className="font-mono text-[8px] text-slate-500 font-bold">{award.date}</p>
                      <p className={`text-xs font-bold mt-0.5 leading-snug ${'text-slate-700'}`}>
                        {award.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

// 辅助极简时间图标，为了防止 missing import 报错
const CalendarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="3" y="4" width="18" height="18" rx="1" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
