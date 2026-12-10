// 履历与设计档案 —— 全部文案集中在这里，改档案只动这个文件
// 事实来源：站内原有内容 + 已上线作品 + 用户的接单/个人 IP 项目

export const profile = {
  name: '崔金林',
  nameEn: 'CUI JIN-LIN',
  archiveNo: 'AR-2201',
  program: '环境设计（环设 2201 班）',
  school: '陕西理工大学 艺术学院',
  period: '2022.09 — 2026.06',
  status: 'AVAILABLE / 可到岗',
  email: 'a_cuijinlin@163.com',
  phone: '+86 188 0065 3441',
  location: '江苏 · 苏州（可上海 / 杭州）',
};

// 顶部计量：数字全部可由站内内容核对
// 2026-12 校准：空间项目 5 个 / 图版 10 张 / 影像 9 件（原写 13 件作品、4 个方案，与页面实际不符）
export const stats = [
  { value: '15', unit: 'WORKS', label: '作品总数', desc: '5 空间项目 + 10 影像' },
  { value: '05', unit: 'SCHEMES', label: '空间设计', desc: '场地诊断到施工节点' },
  { value: '10', unit: 'PLATES', label: '交付图版', desc: '每张图都能点开看' },
  { value: '01', unit: 'CLIENT', label: '商业交付', desc: 'AI 模型人工修复' },
  { value: '04', unit: 'AWARDS', label: '竞赛与荣誉', desc: '省级 1 · 国家级 2 · 院级 1' },
];

// 能力标签：只留现在还在用的
export const skills = [
  {
    group: 'SPATIAL / 空间',
    items: ['AutoCAD', 'SketchUp', 'Rhino', 'Grasshopper', 'D5 Render', 'Enscape', 'QGIS'],
  },
  {
    group: 'HARD SURFACE / 硬表面',
    items: ['Plasticity（NURBS）', 'Blender 硬表面', '分件装配', '四边面规范拓扑', 'STL / 3MF 打印规范'],
  },
  {
    group: 'NPR / 风格化',
    items: ['三渲二 Toon', '网点 / 描边节点组', '体积光', '产品动画'],
  },
  {
    group: 'CHARACTER / 角色',
    items: ['VRoid', 'VRM / VTubeStudio', '模型修复', '拓扑清理'],
  },
  {
    group: 'VISUAL / 表达',
    items: ['Photoshop', 'Illustrator', 'InDesign', 'After Effects'],
  },
];

// 登记表：按时间倒序，一行一条，点开看细节
export const register = [
  {
    date: '2026.11',
    type: 'CLIENT',
    title: 'AI 生成角色模型 · 人工修复',
    org: '商业委托 · 客户外包',
    points: [
      '客户提供的 AI 生成「人 + 鱼尾」角色模型，拓扑混乱、比例失真',
      '人工清理网格、修正比例与形体穿插，重做骨骼与蒙皮',
      '交付可直接用于动画的 .blend 终版工程',
    ],
  },
  {
    date: '2026.09',
    type: 'PROJECT',
    title: 'ArtNh · 个人 IP 形象',
    org: '虚拟形象 / 品牌视觉',
    points: [
      'VRoid 建模 → VRM 导出，可直接驱动于 VTubeStudio',
      '配套签名动画与个人品牌视觉体系',
      '同一身份贯穿作品集站点与对外接单',
    ],
  },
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
    date: '2024.11',
    type: 'PRACTICE',
    title: '「海绵城市」汉中自然生态艺术公园',
    org: '小组作业 · 图版排版与效果图',
    points: [
      '非遗展示与湿地生态叠合，用源头减排机制做骨架',
      '钢结构空中栈道串联散落节点，负责图版整合与效果图',
    ],
    href: '#projects',
    linkText: '查看图版',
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
  lead: '一套判断，两套语言：先诊断，再转译。',
  paras: [
    '空间设计里，这套方法叫「问题诊断 — 韧性对应 — 空间转译 — 可持续设计」：把气候、人流、行为这些宏观指标，翻译成居民日常能感知、低门槛的空间语言。',
    '影像与模型里，同一个判断换成了另一组参数——光从哪儿来、颜色压在哪一段、镜头怎么走、拓扑扎不扎实。工具从 CAD、SU、D5 换到 Blender 与 VRoid，场景从课程作业换到真实甲方，标准没变：每个元素都要对叙事负责，装饰性的东西一律删掉。',
  ],
};
