import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const categories = [
    { key: 'ALL', name: 'INDEX / 全部作品' },
    { key: 'URBAN', name: 'URBAN / 城市更新 & 景观' },
    { key: 'BUILDING', name: 'BUILDING / 建筑 & 适老' },
    { key: 'INTERIOR', name: 'INTERIOR / 商业 & 室内' },
  ];

  const projectsData = [
    {
      id: '01',
      category: '城市更新 / 韧性社区',
      filterKey: 'URBAN',
      title: '激活韧性 · 韧筑东祥 | 城市社区公共空间激活可持续设计',
      tagline: '基于 Meerow 城市韧性系统理论的宿迁泗阳存量社区微更新与平急转换装配设计（毕业设计展出中）。',
      pages: [
        {
          title: '项目封面与概念生成',
          subTitle: 'COMMUNITY BIRDSEYE VIEW',
          image: '1m_2m02.jpg',
          visualHighlights: [
            '宿迁泗阳东祥社区（幸福里小区）大型高精整体规划鸟瞰效果图',
            '引入 Meerow 城市韧性系统理论，打破碎片化微更新',
            '三维激活模型：环境韧性、功能韧性与社会韧性耦合推导'
          ],
          description: '本设计立足于城市更新的存量时代，针对宿迁泗阳东祥社区日益严峻的物理环境老化与社会活力衰退问题，引入当代前沿的 Meerow 城市韧性系统理论。设计打破传统微更新碎片化的修补模式，采用“环境韧性、功能韧性、社会韧性”三维协同激活策略。\n\n在环境层面构建海绵织补网络；在功能层面通过“基础骨架+可拆装模块插件”设计实现平急转换；在社会层面依托居民参与式机制重塑邻里归属。通过理性的“四阶思考路径”，将复杂的宏观韧性指标成功转译为居民日常可感知的日常空间设计语汇。'
        },
        {
          title: '前期多维理性诊断',
          subTitle: 'SITE DATA DIAGNOSIS',
          image: '1m_2m01.png',
          visualHighlights: [
            '场地01气候分析（主导风向风频、季节降水分配与积水诊断）',
            '02区位分析与 03上位规划分析（生态走廊红线与用地控制）',
            '05场地SWOT科学分析',
            '07社区常住与流动的四类核心人群画像与空间痛点精准识别'
          ],
          description: '多维数据耦合：基于场地宏微观数据的韧性诊断。\n\n本页面侧重于前期的场地数据支撑。我们通过对宿迁泗阳当地的气候因子进行量化，绘制了详细的径流强度与地表高程图。同时通过SWOT模型和四类常住居民（高龄长者、留守儿童、租房青年、小摊商贩）的日常行为特征与作息表，推演核心的空间供需冲突，避免盲目的经验主义设计。'
        },
        {
          title: '15分钟生活圈与场地痛点识别',
          subTitle: 'SPATIAL RADIATION & RETROFIT',
          image: '1m_2m01.png',
          visualHighlights: [
            '09 15分钟生活圈分析图（展示公共服务节点步行可达与覆盖盲区）',
            '06场地现状条件底图（标出地下隐蔽管网、老旧绿地与退化硬质铺装）',
            '10空间痛点剖析（一、二、三级空间冲突分布及三维白模退让图）'
          ],
          description: '15分钟辐射圈诊断与社区公共空间痛点转译。\n\n针对社区中心周边步行的无障碍和配套问题，利用GIS空间网络分析进行15分钟生活圈的阻力建模，找出关键的步流堵点与生态断点。我们在现状条件底图上对退化严重的公共绿地进行“点-线-面”式定位，用严密的坐标控制卡定每一处平急缓冲插件的落脚点。'
        },
        {
          title: '建筑形体生成与功能落位',
          subTitle: 'MASSING GENERATION & PLANS',
          image: '1m_2m02.jpg',
          visualHighlights: [
            '03建筑体块推衍：5步盒子造型解构与咬合院落生成动图解析',
            '02方案设计：社区服务中心一、二层平面图与功能分区详图',
            '社区防灾人流散流与平急快速转换动线分流分析'
          ],
          description: '几何重构：社区中心体块推衍与平急弹性平面组织。\n\n在建筑体量上，我们打破了传统的单一体块。采用“功能盒子”的解构方式，将室外小庭院与室内多功能厅相互咬合，营造出防风避雨的微气候边界。平面功能上采用“模数化装配骨架”，在非疫情或灾害 of 日常时期作为社区文化水吧、老年阅览室和心理咨询室；一旦灾备启动，通过快速拆装轻质隔墙可在3小时内改造为急救诊所与物资分发中枢。'
        },
        {
          title: '空间行为学与材料固碳对比',
          subTitle: 'BEHAVIOROLOGY & CARBON QUANTIFICATION',
          image: '1m_2m01.png',
          visualHighlights: [
            '06空间行为学分析：6组带红色小人的轴测图分析空间高频行为',
            '05可持续设计策略：木材、再生混凝土与传统钢结构隐含碳量化图表'
          ],
          description: '日常空间行为学转译与建筑材料隐含碳控制量化。\n\n利用红外红外感应数据模拟场地在清晨、午后和傍晚的人流分布，利用6组透视轴测图记录老年人聚会、儿童玩耍、非遗展示等日常微观尺度需求。同时，引入生命周期评价（LCA）对建筑材料进行固碳选型，优先选用本地速生木材与干法栓接的再生轻钢构件，以真实数据计算其较常规混凝土建筑可降低约42%的碳排放。'
        },
        {
          title: '施工大样节点与高精效果图',
          subTitle: 'CONSTRUCTION DETAILS & VISUALIZATION',
          image: '1m_2m02.jpg',
          visualHighlights: [
            '02螺栓连接与轻型钢构架螺栓节点干法施工详图',
            '下凹式绿地、雨水花园滤水层与垂直绿化悬吊格架详图大样',
            '08水吧、茶室、文化沙龙空间高清室内光效渲染效果图'
          ],
          description: '干法装配化构造详图设计与多维疗愈空间表达。\n\n本页展示设计可落地的技术实力。我们设计了不需要湿作业的干法连接节点，螺栓外露、可循环拆卸，展现工业建造的理性美学。下凹式雨水花园详细绘制了种植土层、粗砂过滤层、砾石集水层和溢流管的标高尺寸，确保海绵城市的生态性能。右侧则通过极具温度感的光影室内效果图，还原微观空间的宜人尺度。'
        }
      ]
    },
    {
      id: '02',
      category: '适老化建筑 / 乡村住宅',
      filterKey: 'BUILDING',
      title: '银龄栖居 · 时光港湾 | 关中平原乡村人居适老化温度设计',
      tagline: '老龄化存量社会背景下，关中平原乡村住宅功能混淆、缺乏无障碍设计的精细化改造方案。',
      pages: [
        {
          title: '封面、区位与设计推演',
          subTitle: 'AGE-FRIENDLY EXPLODED VIEW',
          image: '适老化空间温度设计2.png',
          visualHighlights: [
            '极具视觉冲击力的“大尺寸适老住宅全解构爆炸轴测图”',
            '南向立体疗愈菜园与坡屋顶雨水暗渠系统联动透视',
            '体量推演：生成敞院—增大采光—融入因借思维的几何生成步骤'
          ],
          description: '本设计立足于老龄化存量社会背景，针对关中平原传统乡村住宅空间功能混淆、农业用具杂乱、缺乏适老无障碍考量等痛点进行精准干预。设计以“银龄栖居，时光港湾”为核心语境，引入适老化空间温度设计理念。\n\n在建筑体量上通过“生成敞院—增大采光—融入因借思维”的步骤进行几何体块推演；在微观层面，严格遵循国际无障碍标准，对洗漱间、厨房实施精细化的膝脚容纳空间及无障碍构件尺寸设计。方案打通室内外边界，将南向疗愈菜园与坡屋顶雨水暗渠收集系统紧密联动。'
        },
        {
          title: '适老生理数据与日照小气候分析',
          subTitle: 'MICRO-CLIMATE & PHYSIOLOGY',
          image: '适老化空间温度设计1.png',
          visualHighlights: [
            '关中农村老龄化现状及常住人口结构特征折线图',
            '日照时数分析（冬至日、春分日、夏至日的太阳倾角与阴影遮挡计算）',
            '院落风速风向小气候流体力学模拟图'
          ],
          description: '基于长者生理特征的场地微气候与人口结构学分析。\n\n设计秉承高度的理性思维。我们首先收集了近十年来关中乡村常住老年人的身体退化指标（包括视力衰退所需的光照照度要求、膝关节弯曲受限对应的坡道坡度比例）。通过精确的计算机日照辐射分析，调整坡屋顶的倾角，确保老人的主卧室在冬至日能获得不低于3小时的直射阳光，防止冬季严寒对老年人体温调节系统的损害。'
        },
        {
          title: '精细化无障碍适老节点设计',
          subTitle: 'ERGONOMIC ACCESSIBLE DETAILS',
          image: '适老化空间温度设计2.png',
          visualHighlights: [
            '洗漱台、坐便器、防滑淋浴区及其回转活动空间国际标准图解',
            '适老橱柜膝部容纳空腔、升降拉篮与高对比度标识尺度',
            '住宅一日动静流线分析（防交叉碰撞，缩短老人夜间起夜距离）'
          ],
          description: '精细化控制：适老空间尺寸规范与日间动静流线分析。\n\n我们拒绝流于表面的概念，将设计的重点落在每一毫米的无障碍把控上。洗漱台下留出700mm高的容膝容脚空间，方便轮椅长者直接靠近使用；所有台面边缘采用圆弧收口以防磕碰。室内交通流线被精简，老人从卧室到卫生间的步行路径被控制在5米以内，且沿途墙面埋设双向连续的防滑扶手，在细节中透露空间设计的温度。'
        }
      ]
    },
    {
      id: '03',
      category: '景观园林 / 现代中式',
      filterKey: 'BUILDING',
      title: '心学茶境 · 枯水山亭 | 阳明心学引入下的坡地对话与庭院设计',
      tagline: '提取阳明心学“知行合一”哲学内核，展开一场现代几何场域、片石景观与陡坡地形的对话。',
      pages: [
        {
          title: '概念封面与场地分析',
          subTitle: 'PHILOSOPHICAL CHINESE COURTYARD',
          image: '枯水山亭1.jpg',
          visualHighlights: [
            '中式现代茶亭与坡地茶室超长整体立面展开图',
            '片石叠水、耐候钢挡土墙与竹林障景的虚实界面转换',
            '光合有效辐射分析与自然通风小气候动态数值图'
          ],
          description: '本设计是一次将传统东方文脉与现代几何场域进行有机转译的先锋尝试。设计提取“阳明心学”中“知行合一”的哲学内核，展开一场建筑体量、枯山水景观与天然坡地地形之间的深度对话。\n\n方案借助一步一景的古典园林框景、障景与借景手法，利用片石假山、跌水流线以及耐候钢板与竹林的疏密转换，在极其有限的院落场地内营造出“幽洞鸣泉、机竹幽庭”的深远意境。设计不仅关注“画境”维度的视觉重构，更通过严谨的光照、温湿度小气候日照分析，因地制宜配置高适应性专类植物群落，实现了“生境、画境、意境”三境合一。'
        },
        {
          title: '阳明心学文脉提取与地形重构',
          subTitle: 'CALLIGRAPHY TRANSFORMATION',
          image: 'mmexport1767933966017.jpg',
          visualHighlights: [
            '心学茶境山地景观总平面布局图',
            '提取“心”字草书的书法形态演变出来的三维游憩步道',
            '坡度与高程地形重构分析，实现低土石方量的土方平衡'
          ],
          description: '知行合一：阳明心学草书形态的空间结构转译。\n\n我们拒绝把文化符号生搬硬套。本方案的游步道折线与高差，来自于明代王阳明手迹中“心”字草书笔势的几何解构。起笔为高耸的入口障景，行笔为蜿蜒的耐候钢山道，顿笔处则落座为一间出挑于悬崖之上的“枯水茶亭”。通过对现场山体坡面进行严密的切片算量，优化挡土墙位置，使场地的挖土量与填土量达到完美自平衡，降低施工阶段对原生态坡面的破损。'
        },
        {
          title: '枯水山亭方案深化与植物生境',
          subTitle: 'ECO-HORTICULTURAL SPECIFICATIONS',
          image: '枯水山亭2.jpg',
          visualHighlights: [
            '1:300 详尽平面尺寸定位及水景排污暗渠大样',
            '枯山水砾石铺装细节与季相植被配置名录（含红枫、箬竹、苔藓）',
            '专类植物生长季节色相对比饼图'
          ],
          description: '生境与意境：中式现代枯山水庭院的生态季相与尺度控制。\n\n在后期的深化阶段，设计回归到生态的理性和长效运维。针对枯山水庭院中容易积水发霉的痛点，设计了隐蔽的网格状透水暗沟，并采用不同规格的无碳防渗膜进行土壤隔离。植物选择上，针对阴雨、干旱小气候，选用红枫与箬竹作为上木，地表铺设高耐旱的冷季型苔藓与碎石屑，配合科学的物候色相分析，确保四季景致各异，且不需要频繁人工养护。'
        }
      ]
    },
    {
      id: '04',
      category: '室内设计 / 商业空间 / 景观规划',
      filterKey: 'INTERIOR',
      title: '先锋商业 · 日蚀酒吧 | 城市峡谷下的夜间行为学分析与室内设计',
      tagline: '高密度城市峡谷下当代青年精神社交空间设计，结合汉中非遗艺术生态公园总平面再规划。',
      pages: [
        {
          title: '霓虹封面与流线推演',
          subTitle: 'CYBERPUNK INTERIOR DESIGN',
          image: '朋克九八1.png',
          visualHighlights: [
            '炫酷、具有视觉张力的“日蚀酒吧”全景霓虹内景渲染图',
            '由商业酒水“点单-调酒-消费-社交”闭环反推的空间流线逻辑',
            '酒吧三维解构爆炸轴测图（标明灯光管线与六大空间功能盒子）'
          ],
          description: '本设计聚焦于高密度城市峡谷下当代青年群体的“精神解压与社交疗愈”需求，是一次极极张力的先锋商业室内空间设计。设计以“日蚀”的流线视觉与神秘氛围为IP定位，打破传统酒吧拼凑软装的逻辑。\n\n我们通过理性的“酒水销售模式分析”反推空间流线，推演“平面分块生成—三维体块定型”的硬核过程。设计亮点在于其极其硬核的“灯光与空间行为行为学分析”，将线索灯、射灯与区域暗灯进行照度配比，联动六大空间提取模块与轴测行为大样，完美平衡了商业空间的高频高压使用需求与沉浸式声光美美环境。'
        },
        {
          title: '灯光照度分析与三维行为轴测',
          subTitle: 'LIGHTING CONTROL & ACTION AXONOMETRIC',
          image: '朋克九八2.png',
          visualHighlights: [
            '日蚀酒吧一、二层灯光照度平面模拟图与控制照度分区',
            '6组三维轴测大样：分析卡座会客、吧台点单、水吧阅读、角落私密聊天流线',
            '高压材料耐久耐火构造节点详图（防止高频高热磨损）'
          ],
          description: '夜间行为学：基于照度控制与商业流线反推的先锋室内空间解构。\n\n本页突出设计的理性和安全性。在照明控制上，设计利用照度传感器对灯光照度进行区间限额（吧台工作区控制在150lx以保证操作，而卡座交流区控制在15lx以内以营造私密氛围）。此外，我们针对酒吧常见的火灾隐患，设计了完备的轻钢龙骨防火防爆构造吊顶，并用6组精细轴测图分析了醉酒长者或残障人士的应急逃生绿色通道。'
        },
        {
          title: '汉境观澜：汉中非遗艺术生态公园再规划',
          subTitle: 'ECOLOGICAL PARK REPLANNING',
          image: '海绵城市计划-汉中自然生态艺术公园.png',
          visualHighlights: [
            '汉中天汉大剧院东侧、天汉湿地公园核心节点彩色总体平面图',
            '“全域游憩环”与“空中生态栈道”的立体游线交织系统',
            '基于海绵城市源头减排机制 of 分布式雨水湿地系统设计'
          ],
          description: '生态与非遗共融：基于科学规划的汉中艺术生态公园总平面与空间织补。\n\n本设计是一次将非物质文化遗产保护、艺术展示与现代湿地生态环境有机融和的先锋景观规划。方案在空间尺度上划分为“生态区、展览区、非遗文化宣传区、市民游憩区”四大板块。通过流畅蜿蜒的“全域游憩环”与“空中生态廊道”串联各个主次节点；同时应用海绵城市源头减排机制，结合分布式雨水蓄滞与自播乡土植物群落，打造免维护的低碳城市林地，使场地从原先的施工用地废墟蜕变为承载非遗文脉传承、生态修复与大众行为治愈的多维生态艺术场所。'
        }
      ]
    }
  ];

  const filteredProjects = filter === 'ALL'
    ? projectsData
    : projectsData.filter(p => p.filterKey === filter);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* 板块头部 */}
        <div className="text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight uppercase">
            01 SCHEMES / <span className="text-primary serif-heading font-medium italic lowercase">空间设计库</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mx-auto mt-4"></div>
          <p className="mt-4 max-w-xl mx-auto font-mono text-[9px] tracking-widest uppercase opacity-60">
            DRAWING REGISTER / 方案与施工图索引
          </p>
        </div>

        {/* 筛选按钮组：极简瑞士线框版式 */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 font-mono text-[9px] tracking-widest">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-4 py-2 rounded-none border transition-all duration-300 cursor-pointer ${
                  filter === cat.key
                    ? 'bg-primary border-primary text-white font-bold'
                    : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-400 shadow-sm'
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* 项目卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

      </div>

      {/* 沉浸式详情弹窗 */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
