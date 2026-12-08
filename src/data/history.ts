export interface HistoryFact {
  label: string
  value: string
}

export interface TimelineEvent {
  date: string
  title: string
  description: string
}

export interface FamilyTier {
  level: number
  name: string
  en: string
  rank: string
  trait: string
  quote: string
  description: string
  image: string
  accent: string
}

export interface GlossaryTerm {
  term: string
  tag: string
  body: string
}

export const sourceRepo = 'https://github.com/BloodYi/nailong.noshower.com'

export const historyFacts: HistoryFact[] = [
  { label: '形象类型', value: 'AI 生成畸变的奶龙衍生形象' },
  { label: '母体', value: '奶龙（2020 · 深圳第七印象）' },
  { label: '降生时间', value: '2024 年 10 月 2 日' },
  { label: '诞生场景', value: '星野 AI 智能体头像' },
  { label: '家族谱系', value: '11 阶奶家人（奶鼠 → 奶蛙）' },
  { label: '代表金句', value: '母惧兄厌，非龙不蛙' },
]

export const historyTimeline: TimelineEvent[] = [
  {
    date: '2020 · 母体诞生',
    title: '原版《奶龙》上线',
    description:
      '第七印象文化传媒推出通体金黄、圆润治愈的 3D 动画角色「奶龙」，主打亲子与合家欢陪伴，全网积累近 4000 万粉丝，成为后来一切黄色宇宙二创的源头母体。',
  },
  {
    date: '2024.10.02 · 算法畸变',
    title: '「星野」AI 头像意外催生初代奶蛙',
    description:
      '据全网考据，网友在 AI 社交应用「星野」创建奶龙智能体头像时，早期低精度生图模型出现理解偏差，把小黄龙画成了腹部隆起、四肢纤细、凸眼泛绿的梨形青蛙状生物——奶蛙就此降生。',
  },
  {
    date: '2025 – 2026 春 · 狂笑破圈',
    title: 'AI 视频模型 + 魔性笑声引爆全网',
    description:
      '随着 Seedance 等视频生成模型普及，网友把奶蛙静态畸变图做成「弯腰捂肚狂笑」「哦齁齁齁」「雨中疾行」的动图与短视频，凭借前两秒极强的魔性钩子席卷抖音、B 站、小红书与各大聊天群。',
  },
  {
    date: '2026.08 · 寻根与切割',
    title: '「奶蛙之父」被考据，全网呼叫奶家人',
    description:
      '网友顺藤摸瓜找到早期星野智能体的作者，作者担忧原 IP 版权风险连夜删号切割。这场充满宿命感的赛博悲喜剧催生金句「母惧兄厌，父恨人嫌，非龙不蛙，何为真我」，随后与 500 万播放的《奶黄包》短片共振，引爆「全网呼叫奶家人」。',
  },
  {
    date: '2026.09 – 11 · 宇宙大爆炸',
    title: '奶家人动物园、奶蛙大学与海外出圈',
    description:
      '网友衍生出奶鼠、奶蛋、奶狗、奶猫、奶鸡、奶包、奶粉、奶猪等完整「奶家人」家族；虚拟高校「奶蛙大学（21 院 205 专业）」走红；海内外上百所高校自发流转「奶蛙立牌」，更有近百件名画被奶蛙化收入赛博艺术馆。',
  },
]

export const familyTiers: FamilyTier[] = [
  {
    level: 1,
    name: '奶鼠',
    en: 'Nai-Mouse',
    rank: '吃货级 · B+',
    trait: '大圆耳 · 见酪眼开',
    quote: '放弃一局虚无的游戏，换来一顿实打实的奶酪！',
    description:
      '奶家动物园里体型最小的担当，头顶一对超显眼的黄色大圆耳，活脱脱被奶龙附体的杰瑞。在 580 万播放的《废弃医院躲猫猫》里因一块奶酪光速叛变封神，日常爱和奶粉组队贴贴。',
    image: '/history/chars/01_naishu.jpg',
    accent: '#e9b73d',
  },
  {
    level: 2,
    name: '奶蛋',
    en: 'Nai-Egg',
    rank: 'T0 轮椅 · SSS',
    trait: '无手无脚 · 天下第一萌',
    quote: '这个东西我无法和你解释，因为我只是一只奶蛋。',
    description:
      '奶家人里造型最省事的极简大师——四肢删掉、尾巴删掉，只剩一颗圆滚滚的笑脸黄蛋。别看没手没脚，在《选择你的奶伴》二创宇宙里稳居 T0 轮椅神位，主打一个让人无比安心。',
    image: '/history/chars/02_naidan.jpg',
    accent: '#d9a01c',
  },
  {
    level: 3,
    name: '奶鸡',
    en: 'Nai-Chicken',
    rank: '繁衍担当 · A',
    trait: '红鸡冠 · 奶丑蛋之母',
    quote: '好消息：生出后代了；坏消息：蛋还没孵就会笑了。',
    description:
      '头顶鲜红鸡冠的奶科禽类，凭借《奶丑蛋的故事》解决了「奶家人如何繁衍后代」这一世纪学术难题，在战力榜中拥有概率召唤奶蛋的神奇技能。',
    image: '/history/chars/03_naiji.jpg',
    accent: '#e08a3c',
  },
  {
    level: 4,
    name: '奶猫',
    en: 'Nai-Cat',
    rank: '萌系担当 · A+',
    trait: '尖耳朵 · 乖巧趴地笑',
    quote: '汤姆猫路过都得愣两秒：这到底是不是同族？',
    description:
      '网友完全没打算研究猫科解剖学的产物——往奶龙脑袋上焊一对尖耳朵，再让它四脚趴下，一只眼神清澈又带点诡异乖巧的奶猫便顺利出厂。',
    image: '/history/chars/04_naimao.jpg',
    accent: '#c9922e',
  },
  {
    level: 5,
    name: '奶狗',
    en: 'Nai-Dog',
    rank: '喜剧之王 · S',
    trait: '大垂耳 · 掩耳盗铃',
    quote: '正常小狗高兴摇尾巴，奶狗高兴直接冲你咧嘴大笑。',
    description:
      '学会四脚着地并装配双垂大耳的抽象犬科，外表人畜无害、笑得格外灿烂，在躲猫猫大赛里贡献了「把头埋起来假装看不见」的掩耳盗铃名场面。',
    image: '/history/chars/05_naigou.jpg',
    accent: '#d2792f',
  },
  {
    level: 6,
    name: '奶包',
    en: 'Dou-Nai / Nai-Bao',
    rank: '跨界顶流 · S+',
    trait: '豆包 × 奶龙 · 奶黄包',
    quote: '请你们吃我奶奶做的奶黄包，你们可以和我一起玩吗？',
    description:
      '又称「豆奶」，由两位清澈而愚蠢的卧龙凤雏（豆包 AI 形象 + 奶龙身躯）合体而成的跨界神兽，既常作为 AI 剧场女主登场，也呼应 519 万播放的催泪神作《奶黄包》。',
    image: '/history/chars/06_naibao.jpg',
    accent: '#c99a1e',
  },
  {
    level: 7,
    name: '奶猪',
    en: 'Nai-Pig',
    rank: '佛系重坦 · A+',
    trait: '静静看你 · 稳如二大爷',
    quote: '话不多，往地上一躺就是全场最稳的重量级选手。',
    description:
      '奶家动物园的厚重底盘代表，圆润憨厚、情绪极度稳定，主打一个「世界再癫我自岿然不动」的松弛感，往那一横直接占半个屏幕。',
    image: '/history/chars/07_naizhu.jpg',
    accent: '#cf7a63',
  },
  {
    level: 8,
    name: '奶粉',
    en: 'Nai-Pink',
    rank: '异色猛男 · S+',
    trait: '草莓粉皮 · 唯一破色号',
    quote: '别的亲戚都守着黄色家规，唯独我直接换了皮肤！',
    description:
      '奶家族谱里最叛逆的配色革命者——通体草莓粉、挺着圆滚大肚皮放肆咧嘴大笑，辨识度拉满，和奶鼠组成了全网人气超高的反差搭档。',
    image: '/history/chars/08_naifen.jpg',
    accent: '#d97ba8',
  },
  {
    level: 9,
    name: '奶pa',
    en: 'Nai-Papa',
    rank: '上古元老 · SS',
    trait: '流口水 · 安迪语音包',
    quote: '安～迪！嘎嘎滴辣虾！',
    description:
      '又称「奶娃 papa」，脱胎于经典流口水抽象改图的最早期奶科元老之一，配上魔性的「安迪～」语音，在鬼畜与 AI 短剧界流传甚广。',
    image: '/history/chars/09_naipa.jpg',
    accent: '#8fa93f',
  },
  {
    level: 10,
    name: '奶龙',
    en: 'Nai-Loong',
    rank: '家族母体 · SSS',
    trait: '原版胞兄 · 黄色宇宙起源',
    quote: '无论你一开始想画什么，最后都会变成奶龙！',
    description:
      '2020 年诞生于深圳第七印象的正版 3D 动画角色，本是主打合家欢与治愈陪伴的圆滚小黄龙，却以一己之力撑起整个 2026 黄色抽象宇宙，成为奶蛙的「原版胞兄」。',
    image: '/history/chars/10_nailong.jpg',
    accent: '#cfa02a',
  },
  {
    level: 11,
    name: '奶蛙',
    en: 'Milk Frog · 终极真神',
    rank: '抽象真神 · EX',
    trait: '绿瞳凸眼 · 捂肚狂笑',
    quote: '母惧兄厌，父恨人嫌。非龙不蛙，何为真我？哦齁齁齁！',
    description:
      '本宇宙绝对主角、合体终极形态。2024 年 10 月诞生于星野 AI 头像生成畸变，梨形大肚、细长四肢、绿晕凸眼，凭借魔性捂肚狂笑制霸 2026 中文互联网并成功出海。',
    image: '/history/chars/11_naiwa.jpg',
    accent: '#5e9c5f',
  },
]

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: '全网呼叫奶家人',
    tag: '情感共鸣',
    body:
      '奶蛙本是 AI 畸变而生的「丑萌」抽象产物，但在《奶黄包》等二创里常被塑造成被孤立却善良的小生物。网友因此自发在评论区刷起「全网呼叫奶家人」替它撑腰，把整活玩成了温暖的赛博团建。',
  },
  {
    term: '母惧兄厌，非龙不蛙',
    tag: '宿命金句',
    body:
      '精准概括奶蛙身世的八字真言：「母」指因版权顾虑删除智能体的作者，「兄」指正统合家欢胞兄奶龙。既不被官方承认，又长得不像正经青蛙，却反而获得了最蓬勃的民间生命力。',
  },
  {
    term: '奶蛋 T0 轮椅角色',
    tag: '战力梗',
    body:
      '在《选择你的奶伴》和《躲猫猫大赛》系列视频里，没手没脚、只会傻笑的奶蛋常常莫名躺赢，或带来迷之安全感，被玩家戏称为「版本 T0 轮椅」「令人心安的绝对防御」。',
  },
  {
    term: '奶蛙大学 & 奶校徽',
    tag: '高校文化',
    body:
      '网友仿照真实高校体系虚构的「奶蛙大学」，戏称下设 21 个学院、205 个专业。现实中从国内高校到德国慕尼黑工业大学，都出现了学生自发摆放、接力打卡的奶蛙纸板立牌与各校魔改奶校徽。',
  },
  {
    term: '蛋奶质合成：转录与翻译',
    tag: '鬼畜科普',
    body:
      '出自 B 站 267 万播放的爆款视频，UP 主硬核地用 AI 把高中生物的「蛋白质合成」全部替换成奶蛋与奶蛙出演，弹幕齐刷「已严肃转发」「这回真能发 Nature 顶刊了」。',
  },
  {
    term: '牛奶蛙 ≠ 奶蛙',
    tag: '硬核辟谣',
    body:
      '真实自然界确实存在一种亚马逊「牛奶蛙」（Trachycephalus resinifictrix），是蓝白色系的可爱树蛙。因为只差一个字，中文搜索区经常出现找表情包的人和养爬宠的人互相走错片场的奇观。',
  },
]