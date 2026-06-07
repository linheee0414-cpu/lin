import type { Scent, UserMemory } from "../types";

export const scents: Scent[] = [
  {
    id: "hidden-fragrance",
    name: "暗香",
    color: "#d9ccd8",
    ink: "#655469",
    keywords: ["黄昏", "衣袖", "花影"],
    description: "不迎面扑来，只在经过之后，轻轻留在身体附近。",
    mapPosition: { x: 28, y: 24 },
    echoes: [
      {
        type: "literary",
        author: "李清照《醉花阴》",
        quote: "东篱把酒黄昏后，有暗香盈袖。",
        text: "香气不是迎面而来，而是留在衣袖、黄昏与身体附近。",
      },
      {
        type: "ordinary",
        text: "我年轻时常来这里散步，花开的时候，回家路上衣服上都是香的。",
        note: "一位住在公园附近的老人",
      },
    ],
  },
  {
    id: "rice-blossom",
    name: "稻花香",
    color: "#dce3b8",
    ink: "#566044",
    keywords: ["丰年", "蛙声", "夏夜"],
    description: "甜而潮湿的风，连着田地、晚风与集体生活。",
    mapPosition: { x: 69, y: 21 },
    echoes: [
      {
        type: "literary",
        author: "辛弃疾《西江月·夜行黄沙道中》",
        quote: "稻花香里说丰年，听取蛙声一片。",
        text: "气味连接丰收、夏夜、乡村与共同生活的记忆。",
      },
      {
        type: "ordinary",
        text: "夏天晚上经过草地，总觉得有一种快要下雨的甜味。",
        note: "晚自习后经过这里的学生",
      },
    ],
  },
  {
    id: "wet-earth",
    name: "雨后泥土",
    color: "#b9c8ba",
    ink: "#47584c",
    keywords: ["湿土", "放学", "老家"],
    description: "雨水落下后，城市短暂露出土地的呼吸。",
    mapPosition: { x: 18, y: 55 },
    echoes: [
      {
        type: "literary",
        author: "田园与山水的回声",
        text: "古典诗文常让雨、山路与田园相遇。这里不借用某一句诗，而把雨后泥土视为人与土地重新靠近的时刻。",
      },
      {
        type: "ordinary",
        text: "这里下过雨以后有一种泥土味，我每次闻到都想起老家。",
        note: "一位推着自行车经过的路人",
      },
    ],
  },
  {
    id: "sun-dried-cloth",
    name: "晒过的布",
    color: "#f1d8ba",
    ink: "#745d46",
    keywords: ["太阳", "被子", "午睡"],
    description: "棉布、阳光和风叠在一起，是许多人共同的家。",
    mapPosition: { x: 50, y: 45 },
    echoes: [
      {
        type: "literary",
        author: "日常生活的无名篇章",
        text: "晒过的布没有固定的作者。它写在院子、阳台、晾衣绳和每一次收衣服的傍晚里。",
      },
      {
        type: "ordinary",
        text: "这股味道像小时候晒在院子里的被子，脸埋进去，太阳还没有散。",
        note: "一位带孩子来公园的大姨",
      },
    ],
  },
  {
    id: "lotus-vapor",
    name: "荷叶水汽",
    color: "#bcdad1",
    ink: "#3f655d",
    keywords: ["荷叶", "泉水", "水边"],
    description: "植物的青与水的湿，在风里变成一层薄雾。",
    mapPosition: { x: 78, y: 51 },
    echoes: [
      {
        type: "literary",
        author: "老舍笔下的济南",
        text: "老舍笔下温晴的济南，使水汽、阳光与城市气候成为一种可感知的记忆。",
      },
      {
        type: "ordinary",
        text: "夏天靠近水边的时候，风里有湿湿的植物味，像荷叶刚被翻过来。",
        note: "常来拍荷花的老人",
      },
    ],
  },
  {
    id: "laundry-powder",
    name: "洗衣粉味",
    color: "#c9d9e8",
    ink: "#486278",
    keywords: ["干净", "奶奶", "晾衣"],
    description: "一种被照料过的干净气味，常常先让人想起某个人。",
    mapPosition: { x: 31, y: 78 },
    echoes: [
      {
        type: "literary",
        author: "城市日常的回声",
        text: "楼道、阳台和风里的洗衣粉味，是现代城市生活中反复出现的无名气味。",
      },
      {
        type: "ordinary",
        text: "洗衣粉味让我想起我奶奶，她总把衣服晾得很平。",
        note: "在附近长大的年轻人",
      },
    ],
  },
  {
    id: "greenery",
    name: "草木味",
    color: "#c8d5b9",
    ink: "#516044",
    keywords: ["草虫", "瓜果", "新叶"],
    description: "叶片折断、草地被踩过，植物用气味留下痕迹。",
    mapPosition: { x: 61, y: 72 },
    echoes: [
      {
        type: "literary",
        author: "齐白石的草虫瓜果",
        text: "齐白石笔下的草虫瓜果，让泥土、植物与日常生活具有亲近的气息。",
      },
      {
        type: "ordinary",
        text: "修剪草坪那天，整条路都是青的，像小时候拔草后手指上的味道。",
        note: "晨练的人",
      },
    ],
  },
  {
    id: "summer-night-breeze",
    name: "夏夜风",
    color: "#c7c9df",
    ink: "#525570",
    keywords: ["晚风", "路灯", "自由"],
    description: "热气慢慢退下去，风把水、树和远处的人声带来。",
    mapPosition: { x: 84, y: 81 },
    echoes: [
      {
        type: "literary",
        author: "张养浩与济南山水",
        text: "张养浩留下许多关于济南山水的书写。这里以他的城市观看为回声，不虚构具体诗句。",
      },
      {
        type: "ordinary",
        text: "夏夜骑车穿过公园边，风里什么都有，又好像什么都留不住。",
        note: "一位下班路上的年轻人",
      },
    ],
  },
];

export const seedMemories: UserMemory[] = [
  {
    id: "seed-1",
    scentId: "hidden-fragrance",
    location: "百花公园东门",
    memory: "花开时从树下走过，回家才发现围巾上还有香气。",
    colorText: "灰粉色",
    emotions: ["柔软", "想家"],
    leaveTo: "在黄昏里慢慢走路的人",
    createdAt: "2025-04-12T10:00:00.000Z",
  },
  {
    id: "seed-2",
    scentId: "wet-earth",
    location: "公园北侧小路",
    memory: "雨停以后踩过湿土，像小时候放学绕远的那条路。",
    colorText: "深绿色",
    emotions: ["潮湿", "自由"],
    leaveTo: "还记得老家小路的人",
    createdAt: "2025-05-08T10:00:00.000Z",
  },
  {
    id: "seed-3",
    scentId: "laundry-powder",
    location: "靠近居民楼的长椅",
    memory: "风把阳台上的衣服吹起来，我忽然想起外婆的蓝布衫。",
    colorText: "很浅的蓝",
    emotions: ["安心", "想家", "干净"],
    leaveTo: "我的外婆",
    createdAt: "2025-05-19T10:00:00.000Z",
  },
  {
    id: "seed-4",
    scentId: "sun-dried-cloth",
    location: "百花公园草坪",
    memory: "小时候午睡醒来，枕头上还有太阳的味道。",
    colorText: "暖白色",
    emotions: ["安心", "柔软", "想家"],
    leaveTo: "后来经过这里的人",
    createdAt: "2025-06-02T10:00:00.000Z",
  },
  {
    id: "seed-5",
    scentId: "lotus-vapor",
    location: "水边",
    memory: "荷叶背面翻起来，风突然凉了一点。",
    colorText: "带灰的青色",
    emotions: ["潮湿", "自由"],
    leaveTo: "夏天在水边停下的人",
    createdAt: "2025-06-18T10:00:00.000Z",
  },
  {
    id: "seed-6",
    scentId: "summer-night-breeze",
    location: "南门外的自行车道",
    memory: "晚风经过路灯和树梢，我觉得这一天终于结束了。",
    colorText: "深蓝紫",
    emotions: ["自由", "孤独"],
    leaveTo: "每一个很晚回家的人",
    createdAt: "2025-07-03T10:00:00.000Z",
  },
];

export const getScent = (id: string) => scents.find((scent) => scent.id === id);
