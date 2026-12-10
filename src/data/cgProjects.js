// CG / Blender 影像作品数据
// 图片与视频位于 public/cg/<id>/ 下，由 ffmpeg 统一压制导出（封面 1600px / 视频 720p 无声循环）
// 文案只描述画面里真实存在的东西，不编造制作流程

export const cgCategories = [
  { key: 'ALL', label: 'ALL / 全部影像' },
  { key: 'SCENE', label: 'SCENE / 场景' },
  { key: 'FX', label: 'FX / 特效' },
  { key: 'PRODUCT', label: 'PRODUCT / 产品' },
];

export const cgProjects = [
  {
    id: 'c30pro',
    code: 'SHOT_011',
    kind: 'PRODUCT',
    kindCn: '硬表面 / 产品动画',
    title: 'C30Pro 机箱',
    subtitle: 'C30PRO CHASSIS · EXPLODED ANIMATION',
    year: '2026.12',
    runtime: '14s LOOP',
    tagline: '一台机箱从落地、螺丝升起、逐层炸开再合拢：所有分件按真实装配关系拆，不是随手飘。',
    description:
      '主体在 Plasticity 里用 NURBS 建，密集蜂窝散热孔靠曲面阵列生成，避开多边形布尔最容易出的拓扑畸变和法线撕裂；分件、材质、布光与动画在 Blender 里完成。\n\n拆解顺序照着真实装配走：先是顶盖与侧透玻璃上浮，再到主板仓、散热网与前 I/O 逐层分离。黑色背景压掉环境信息，只留一盏硬光切边缘，让钣金厚度、冲孔阵列和倒角高光成为画面里唯一的信息。',
    highlights: [
      'Plasticity NURBS 曲面阵列生成蜂窝散热孔，无拓扑畸变',
      '按真实装配关系分件，拆解顺序可被工程复核',
      '硬光切边，钣金厚度与倒角高光是画面骨架',
      '14 秒循环动画，电商展示级节奏',
    ],
    cover: '/cg/c30pro/cover.webp',
    video: '/cg/c30pro/loop.mp4',
    gallery: ['/cg/c30pro/kf01.webp', '/cg/c30pro/kf02.webp', '/cg/c30pro/kf03.webp', '/cg/c30pro/kf05.webp'],
  },
  {
    id: 'lighter',
    code: 'SHOT_012',
    kind: 'PRODUCT',
    kindCn: '硬表面 / 影视道具',
    title: '反向打火机',
    subtitle: 'REVERSE LIGHTER · PROP RECONSTRUCTION',
    year: '2026.12',
    runtime: '8s LOOP',
    tagline: '照着《流浪地球》剧照反推出来的道具：先校准比例，再补看不见的内部结构，最后把丝印与拉丝分开做。',
    description:
      '没有工程图，只有多视角剧照。做法是先按画面里的透视与已知参照物校准整体比例，再补全被遮挡的背面与内部结构，让模型在任意机位都站得住。\n\n材质按实体工业印刷的层级拆：丝印图案单独一层，压在保护层下面，与金属拉丝各向异性的走向对齐同一个倒角方向。风格化版本则把明暗压成三档，只留硬边高光，看的是同一套结构在两种语言下都成立。',
    highlights: [
      '多视角剧照反推比例，补全被遮挡结构',
      '丝印层 / 保护层 / 拉丝纹路分层，倒角受光方向统一',
      '同一模型两套表达：PBR 写实 + 三渲二风格化',
      '附法线通道与参考图，过程可核对',
    ],
    cover: '/cg/lighter/cover.webp',
    video: '/cg/lighter/loop.mp4',
    gallery: ['/cg/lighter/g1.webp', '/cg/lighter/g2.webp', '/cg/lighter/g3.webp'],
  },
  {
    id: 'orbital',
    code: 'SHOT_010',
    kind: 'SCENE',
    kindCn: '硬表面 / 科幻场景',
    title: '球形空间站',
    subtitle: 'ORBITAL SHELL · STRUCTURE STUDY',
    year: '2026',
    runtime: '10s LOOP',
    tagline: '一颗被整体包住的球壳：内壁铺满模块化舱体，半透明圆筒从中心捅出去，右侧只留一道大气层的蓝边。',
    description:
      '这张的难点在「尺度」——要让观众第一眼就读出这是一个大到能装下城市的内部空间，而不是一个球。做法是把视点压到贴近内壁的位置，让近处的舱体在画面里被夸张地拉大，远处沿球面收束，透视本身就把体积说出来。\n\n材质上刻意做两套语言：舱体是哑光的灰白金属，几乎不吃光，靠边缘的高光把结构线勾出来；中央圆筒是半透明的冷蓝，让背后的城市轮廓透过来，成为画面里唯一能看穿的地方。右侧留一道极窄的蓝色大气弧线和星点，用来交代「这是外面」。',
    highlights: [
      '视点贴近内壁，用透视本身交代尺度，不靠参照物',
      '哑光灰白金属舱体 + 半透明冷蓝圆筒，两套材质语言',
      '中央圆筒是唯一可透视区域，视线被强制收束',
      '右侧窄条大气弧线，交代内外关系',
    ],
    cover: '/cg/orbital/cover.webp',
    video: '/cg/orbital/loop.mp4',
    gallery: ['/cg/orbital/g1.webp'],
  },
  {
    id: 'hk',
    code: 'SHOT_001',
    kind: 'SCENE',
    kindCn: '风格化场景',
    title: '圣巢',
    subtitle: 'HOLLOW KNIGHT · FAN SCENE',
    year: '2026',
    runtime: '10s LOOP',
    tagline: '小骑士停在洞口，骨钉指向光来的方向：冷青色晶体、被雾切碎的光柱，和一圈压到近乎全黑的岩壁剪影。',
    description:
      '整个场景围绕「光如何穿过雾」来搭。主光从洞顶斜插下来，体积雾把光束本身变成可见的实体；岩壁刻意压暗，只留边缘的冷色反光，视线被强行收束到中央那片发亮的晶体上。\n\n色彩压在青、蓝、紫的低饱和区段里，避免互相打架，只在光源附近保留一点暖色，作为画面里唯一的温度锚点。中央水面把光再反射一次，让底部不至于死黑。',
    highlights: [
      '体积雾中的斜向光柱，画面的唯一叙事线索',
      '小骑士与骨钉作为前景比例参照',
      '前景岩壁剪影压暗，制造洞窟的包裹感',
      '10 秒循环镜头，机位缓慢推进'
    ],
    cover: '/cg/hk/cover.webp',
    video: '/cg/hk/loop.mp4',
    gallery: []
  },
  {
    id: 'hornet',
    code: 'SHOT_002',
    kind: 'SCENE',
    kindCn: '角色 / 场景',
    title: '大黄蜂',
    subtitle: 'HORNET · GREENPATH',
    year: '2026',
    runtime: '10s LOOP',
    tagline: '圣巢的另一面：绿色洞窟里的大黄蜂靠着石墙，红色披风是整片冷绿里唯一的暖色。',
    description:
      '和《圣巢》刻意做成对照组——同一个世界观，完全不同的色彩逻辑。这里把主调压到墨绿与青绿之间，只允许披风和身后的红绸出现红色，让角色在一整片绿里被一眼认出来。\n\n光是散射的：没有明确的硬光方向，靠墙面的青苔色反光和空中漂浮的暖黄光点撑起体积。角色被安排在画面偏左，右侧留出绿雾，给视线一个可以呼吸的地方。',
    highlights: [
      '墨绿主调 + 唯一红色披风，角色识别度优先',
      '无硬光源，靠青苔反光与漂浮光点撑起体积',
      '角色偏左构图，右侧留绿雾作呼吸空间',
      '10 秒循环镜头，缓慢环绕'
    ],
    cover: '/cg/hornet/cover.webp',
    video: '/cg/hornet/loop.mp4',
    gallery: ['/cg/hornet/g1.webp', '/cg/hornet/g2.webp']
  },
  {
    id: 'storm',
    code: 'SHOT_003',
    kind: 'SCENE',
    kindCn: '电影感场景',
    title: '海洋风暴 · 灯塔',
    subtitle: 'OCEAN STORM · LIGHTHOUSE',
    year: '2026',
    runtime: '10s LOOP',
    tagline: '一场没有尽头的风暴，海面上只剩一盏还在亮的灯——全片只靠一个光源撑住画面。',
    description:
      '构图用的是电影里的「孤点」手法：画面绝大部分交给翻涌的暗色海面和低压云层，唯一的高光是一盏橙色灯塔。为了不让暗部糊死，海面保留了大量的高频反光，让观众能读出浪的走向。\n\n雨与雾越靠近镜头越稀薄，保证前景不遮挡主体。整体色调压到接近单色，暖色只允许出现在灯塔周围。',
    highlights: [
      '单光源构图：一盏灯对抗整片黑暗',
      '海面保留高频反光，暗部不死黑',
      '近景雨雾稀薄化，不遮挡主体',
      '近乎单色的冷调，暖光只在灯塔周围'
    ],
    cover: '/cg/storm/cover.webp',
    video: '/cg/storm/loop.mp4',
    gallery: ['/cg/storm/g1.webp', '/cg/storm/g2.webp']
  },
  {
    id: 'dream',
    code: 'SHOT_004',
    kind: 'SCENE',
    kindCn: '梦核氛围',
    title: '梦核走廊',
    subtitle: 'DREAMCORE · CORRIDOR',
    year: '2026',
    runtime: '10s LOOP',
    tagline: '一条不该存在的旅馆走廊：地板积着水，壁纸发黄，灯管永远在闪。',
    description:
      '梦核（Dreamcore）的核心不是恐怖，而是「熟悉得不对劲」。踢脚线、门把手、消防指示灯都按真实旅馆的尺度来，再用三处细节把它推向失真：积水的高度不合常理、壁纸图案过于规整地重复、走廊尽头那扇门怎么看都太远。\n\n灯光只用了几盏低色温点光源和一盏闪烁的灯管，靠明暗节奏制造不安。积水把整条走廊倒映一遍，让画面自己长出第二层空间。',
    highlights: [
      '真实尺度搭建，靠细节失真制造异样感',
      '地面积水倒影，扩展出第二层空间',
      '低色温点光 + 闪烁灯管，用明暗节奏制造不安',
      '纵深透视刻意拉长，尽头永远走不到'
    ],
    cover: '/cg/dream/cover.webp',
    video: '/cg/dream/loop.mp4',
    gallery: ['/cg/dream/g1.webp']
  },
  {
    id: 'nebula',
    code: 'SHOT_005',
    kind: 'FX',
    kindCn: '特效 / 宇宙',
    title: '黑洞',
    subtitle: 'BLACK HOLE · LENSING STUDY',
    year: '2026',
    runtime: '5s AI MOTION',
    tagline: '一个纯粹的黑洞：吸积盘被引力弯折成环，光绕着视界走一圈才逃出来。',
    description:
      '这张图的核心是那圈「不合物理直觉」的光环——吸积盘本该只是一个扁平的环，但在强引力场里被弯折，从视界上方和下方同时绕回来，形成一个套在黑洞外面的完整圆环。\n\n材质上走灰阶颗粒，模拟高温等离子体的质感，亮度由内向外衰减，视界边缘保持绝对锐利的黑。背景近乎纯黑，只留极微弱的星尘，避免抢戏。',
    highlights: [
      '吸积盘被引力弯折，绕到视界上下方形成完整光环',
      '视界边缘绝对锐利，形成视觉锚点',
      '灰阶颗粒材质模拟高温等离子体',
      '动态版本由 AI 补间生成，吸积盘缓慢自转'
    ],
    cover: '/cg/nebula/cover.webp',
    video: '/cg/nebula/loop.mp4',
    gallery: ['/cg/nebula/g1.webp', '/cg/nebula/g2.webp']
  },
  {
    id: 'jungle',
    code: 'SHOT_006',
    kind: 'SCENE',
    kindCn: '风格化 / 平涂',
    title: '风格化丛林',
    subtitle: 'STYLIZED JUNGLE · FLAT SHADING',
    year: '2026',
    runtime: '8s LOOP',
    tagline: '把一整片热带植物压成色块：没有渐变、没有贴图，只有三四个明度的绿和一点橘。',
    description:
      '这是对「平涂」最直接的一次实验。所有植物只有两到三个明度层级——受光面、背光面、接触阴影，边界干净利落，不允许出现写实渲染里那种柔和过渡。色彩收窄到青绿、墨绿、灰蓝三个区间，只在花苞上放一点暖橘，作为全画面唯一的跳色。\n\n纵深靠「叶片互相遮挡」堆出来，而不是靠景深虚化：前景用大面积深色叶片压边，中景保留细节最密的区域，背景逐渐简化成纯色块。',
    highlights: [
      '两到三级明度，拒绝柔和过渡',
      '青绿 / 墨绿 / 灰蓝三区间收色，橘色花苞是唯一跳色',
      '靠叶片遮挡造纵深，不依赖景深',
      '8 秒循环镜头，缓慢横移'
    ],
    cover: '/cg/jungle/cover.webp',
    video: '/cg/jungle/loop.mp4',
    gallery: ['/cg/jungle/g1.webp', '/cg/jungle/g2.webp']
  },
  {
    id: 'metro',
    code: 'SHOT_007',
    kind: 'SCENE',
    kindCn: '超现实 / 室内',
    title: '花海地铁',
    subtitle: 'SUBWAY IN BLOOM',
    year: '2026',
    runtime: '5s AI MOTION',
    tagline: '一节被植物接管的地铁车厢：地板长满花，窗外过曝成一片白，灯还亮着，人已经不在了。',
    description:
      '冲突来自两组对立——工业化的车厢结构（扶手、拉环、灯带、座椅）与有机的植物蔓延。植物沿座椅接缝、地板缝隙向外生长，而不是随意撒在地面，暗示这里荒废已久。\n\n光线做成「车厢内暖白灯带 + 车窗外过曝冷白」的双光源，靠窗那一侧几乎烧成白色，整个车厢像被泡在一张过曝的照片里，这也是超现实感的主要来源。',
    highlights: [
      '工业结构与有机植物的直接对撞',
      '植物沿结构缝隙生长，暗示时间跨度',
      '车内暖白灯带 vs 窗外过曝冷白',
      '动态版本由 AI 补间生成，镜头缓慢前推'
    ],
    cover: '/cg/metro/cover.webp',
    video: '/cg/metro/loop.mp4',
    gallery: ['/cg/metro/g1.webp', '/cg/metro/g2.webp']
  },
  {
    id: 'life',
    code: 'SHOT_008',
    kind: 'PRODUCT',
    kindCn: '产品动画',
    title: '数字生命卡',
    subtitle: 'THE WANDERING EARTH · LIFECARD',
    year: '2026',
    runtime: '9s LOOP',
    tagline: '《流浪地球》数字生命卡的产品演绎：结构炸开展示、金属拉丝，一束斜光切过暗场。',
    description:
      '一次完整的产品表达流程：从结构拆解（分件悬浮的爆炸图）到材质（拉丝金属、磨砂塑料、丝印字符），再到影棚布光与镜头调度。\n\n布光走暗场棚拍路线：一束硬光从右后方切进来，勾出金属边缘的高光，其余部分交给冷灰色的环境反射。背景用深青到黑的渐变，让产品像悬浮在真空里。',
    highlights: [
      '分件悬浮的爆炸图式结构展示',
      '拉丝金属 / 磨砂塑料 / 丝印字符的材质对比',
      '硬光切边，金属高光成为画面骨架',
      '深青到黑的渐变背景，制造悬浮感'
    ],
    cover: '/cg/life/cover.webp',
    video: '/cg/life/loop.mp4',
    gallery: []
  },
  {
    id: 'cola',
    code: 'SHOT_009',
    kind: 'PRODUCT',
    kindCn: '三渲二 / 产品',
    title: '可乐杯',
    subtitle: 'TOON SHADED CUP',
    year: '2026',
    runtime: '7s LOOP',
    tagline: '把一只纸杯做成漫画：网点阴影、硬边高光、一条长长的硬投影。',
    description:
      '三渲二的难点不在「卡通」，而在「克制」。这只杯子的明暗只有三个区——受光、明暗交界、暗部，交界处用网点过渡而不是渐变；高光是条硬边白线，投影是一整块纯色，边缘干净。\n\n背景用大面积正红压住画面，杯子本身保持近乎无彩的灰白，红色只作为背景存在，不污染主体。',
    highlights: [
      '网点阴影替代渐变过渡',
      '硬边高光 + 纯色硬投影',
      '正红背景与灰白主体的强对比',
      '7 秒循环，旋转展示'
    ],
    cover: '/cg/cola/cover.webp',
    video: '/cg/cola/loop.mp4',
    gallery: ['/cg/cola/g1.webp']
  }
];
