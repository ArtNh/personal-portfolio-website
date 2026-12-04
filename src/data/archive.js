// 履历与设计档案 —— 全部文案集中在这里，改档案只动这个文件
// 事实来源：站内原有内容 + 已上线作品，未新增未经验证的荣誉

export const profile = {
  name: '崔金林',
  nameEn: 'CUI JIN-LIN',
  archiveNo: 'AR-2201',
  program: '环境设计（环设 2201 班）',
  school: '陕西理工大学 艺术学院',
  period: '2022.09 — 2026.06',
  status: 'AVAILABLE / 可接单',
  email: 'a_cuijinlin@163.com',
  phone: '+86 188 0065 3441',
  location: '陕西 · 汉中',
};

// 顶部四格计量：数字全部可由站内内容核对
export const stats = [
  { value: '13', unit: 'WORKS', label: '作品总数', desc: '空间方案 + CG 影像' },
  { value: '04', unit: 'SCHEMES', label: '空间设计', desc: '场地诊断到装配大样' },
  { value: '09', unit: 'CG', label: '三维影像', desc: '场景 / 特效 / 产品' },
  { value: '04', unit: 'AWARDS', label: '竞赛与荣誉', desc: '省级 1 · 国家级 2 · 院级 1' },
];

// 能力标签：不再用进度条假装精确，改用分组标签
export const skills = [
  {
    group: 'SPATIAL / 空间',
    items: ['AutoCAD', 'SketchUp', 'Rhino', 'Grasshopper', 'D5 Render', 'Enscape', 'Lumion'],
  },
  {
    group: 'CG / 三维影像',
    items: ['Blender', '三渲二 Toon Shading', '描边 / 几何节点', '绑定 Rigging', '产品动画'],
  },
  {
    group: 'VISUAL / 表达',
    items: ['Photoshop', 'Illustrator', 'InDesign', 'After Effects'],
  },
  {
    group: 'AI & DATA / 分析',
    items: ['Stable Diffusion', 'Midjourney', 'QGIS', 'ArcGIS'],
  },
];

// 时间轴：按时间倒序，奖项/实践/项目混排在同一条脊线上
export const timeline = [
  {
    date: '2026',
    type: 'PROJECT',
    title: 'CG / 影像系列',
    org: '个人创作 · Blender',
    points: [
      '9 件独立作品：场景、特效、产品动画三条线',
      '从平涂 NPR 到写实产品，刻意拉开风格跨度',
    ],
    href: '#motion',
    linkText: '进入影像实验室',
  },
  {
    date: '2026.06',
    type: 'PROJECT',
    title: '激活韧性 · 韧筑东祥',
    org: '毕业设计 · 宿迁泗阳存量社区微更新',
    points: [
      '引入 Meerow 城市韧性系统理论，建立「环境 / 功能 / 社会」三维激活模型',
      '四阶逻辑：问题诊断 → 韧性对应 → 空间转译 → 可持续设计',
    ],
    href: '#projects',
    linkText: '查看方案',
  },
  {
    date: '2025.05',
    type: 'AWARD',
    title: '米兰设计周高校作品展 · 陕西省三等奖',
    org: '省级',
  },
  {
    date: '2025.03',
    type: 'PRACTICE',
    title: '「日蚀酒吧」室内设计',
    org: '项目组长 / 主创设计',
    points: [
      'GIS 行为学模拟 + 日间照度计算，反推空间流线',
      '全套 CAD 施工图深化与 SU 三维建模',
      'ENS + D5 双渲染工作流，输出照片级效果图与漫游视频',
    ],
  },
  {
    date: '2024.12',
    type: 'AWARD',
    title: '国家励志奖学金',
    org: '国家级',
  },
  {
    date: '2024.12',
    type: 'AWARD',
    title: '院级「三好学生」',
    org: '陕西理工大学',
  },
  {
    date: '2024.09',
    type: 'AWARD',
    title: '「国青杯」全国高校艺术设计大赛 · 三等奖',
    org: '国家级',
  },
  {
    date: '2023.03',
    type: 'PRACTICE',
    title: '学校红色文化视觉设计',
    org: '主创视觉设计',
    points: ['元素解构与符号重构，产出整套校园文化景观与装置方案', '获校级一等奖'],
  },
  {
    date: '2022.09',
    type: 'EDU',
    title: '入学 · 环境设计专业',
    org: '陕西理工大学 艺术学院 · 环设 2201',
  },
];

export const courses = [
  '环艺表现技法', '人机工程学', '环艺形态应用', '照明设计',
  '室内设计原理', '室内设计效果图表现', '版式设计', '庭院设计',
];

export const statement = {
  lead: '我的工作方法只有一条主线：先诊断，再转译。',
  paras: [
    '在空间设计里，这套方法叫「问题诊断 — 韧性对应 — 空间转译 — 可持续设计」：把气候、人流、行为这些宏观指标，翻译成居民日常能感知、低门槛的空间语言。',
    '同样的逻辑被我搬到了影像里——先想清楚画面要说什么，再决定光从哪儿来、颜色压在哪个区段、镜头怎么走。工具从 CAD、SU、D5 换成了 Blender，判断标准没有变：每一个元素都要对叙事负责，装饰性的东西一律删掉。',
  ],
};
