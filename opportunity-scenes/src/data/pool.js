export const lifecycle = {
  weekLabel: '本周',
  totalBefore: 1000,
  added: 20,
  removed: 30,
  totalNow: 990,
};

export const dimensionFamilies = [
  {
    id: 'opportunity',
    name: '原汁原味机会维度',
    role: '存量基线',
    description: '线上已有的机会判断：热销、高搜、缺货、增速。保留参赛，和其他维度公平竞争。',
    tags: [
      { name: '热销但供给紧缺', stage: '稳态' },
      { name: '销量增速快', stage: '稳态' },
      { name: '用户高需求', stage: '稳态' },
      { name: '搜索增速快', stage: '升温' },
      { name: '当季爆款', stage: '稳态' },
    ],
  },
  {
    id: 'calendar',
    name: '日历 / 节点',
    role: '参赛 · 升温',
    description: '年货节、情人节、开学季、换季……不做一级筛选，只有被商家画像打准才露出。',
    tags: [
      { name: '年货节', stage: '升温' },
      { name: '情人节送礼', stage: '升温' },
      { name: '开学季', stage: 'AI 实验' },
      { name: '换季', stage: '稳态' },
      { name: '元宵节', stage: '降温' },
    ],
  },
  {
    id: 'crowd',
    name: '人群',
    role: '参赛',
    description: '学生党、通勤白领、情侣送礼、新手爸妈（得物八大人群资产待挖）。',
    tags: [
      { name: '学生党', stage: '稳态' },
      { name: '通勤白领', stage: '升温' },
      { name: '情侣送礼', stage: '升温' },
      { name: '新手爸妈', stage: 'AI 实验' },
    ],
  },
  {
    id: 'scene',
    name: '场景',
    role: '参赛 · 升温',
    description: '通勤、校园、短途差旅、约会、户外露营。与节点 / 类目重叠时公平竞争，不互相吃掉。',
    tags: [
      { name: '通勤', stage: '升温' },
      { name: '校园', stage: '稳态' },
      { name: '短途差旅', stage: '升温' },
      { name: '约会', stage: 'AI 实验' },
      { name: '户外露营', stage: '稳态' },
    ],
  },
  {
    id: 'pain',
    name: '痛点',
    role: '实验',
    description: '想买没货、怕撞款、赶时间、预算有限。最接近“商家语言”的一族。',
    tags: [
      { name: '想买没货', stage: '升温' },
      { name: '怕撞款', stage: 'AI 实验' },
      { name: '赶时间', stage: '实验' },
      { name: '预算有限', stage: '实验' },
    ],
  },
  {
    id: 'region',
    name: '地域',
    role: '待接入',
    description: '北方降温、南方回南天……等外网 / 天气数据接入后再上，不硬凑。',
    tags: [
      { name: '北方降温', stage: '待接入' },
      { name: '南方回南天', stage: '待接入' },
    ],
  },
  {
    id: 'ai',
    name: 'AI 自创建',
    role: 'AI 实验',
    description: '结合全网热度自动生成的新标签；默认进入探索池，连续垫底会被淘汰。',
    tags: [
      { name: '黑白熊猫配色补货', stage: 'AI 实验' },
      { name: '情人节兔耳公仔', stage: '升温' },
      { name: '开学季银色行李箱', stage: 'AI 实验' },
      { name: '通勤黑 T 搜索回升', stage: 'AI 实验' },
    ],
  },
];

export const racing = [
  { id: 'opportunity', name: '原汁原味机会维度', role: '存量基线', exposure: 46, ctr: 8.6, bidConv: 6.2, negative: 1.8, status: '基线' },
  { id: 'calendar', name: '日历 / 节点', role: '参赛', exposure: 21, ctr: 12.4, bidConv: 8.1, negative: 1.6, status: '升温' },
  { id: 'crowd', name: '人群', role: '参赛', exposure: 14, ctr: 10.8, bidConv: 7.2, negative: 1.9, status: '参赛' },
  { id: 'scene', name: '场景', role: '参赛', exposure: 12, ctr: 13.1, bidConv: 8.9, negative: 1.5, status: '升温' },
  { id: 'pain', name: '痛点', role: '实验', exposure: 5, ctr: 9.2, bidConv: 5.8, negative: 2.4, status: '实验' },
  { id: 'region', name: '地域', role: '待接入', exposure: 1.2, ctr: 7.1, bidConv: 4.4, negative: 2.1, status: '待接入' },
  { id: 'ai', name: 'AI 自创建', role: 'AI 实验', exposure: 0.8, ctr: 14.2, bidConv: 6.5, negative: 1.2, status: 'AI 实验' },
];

export const matrixColumns = [
  { id: 'af1-restock', label: 'AF1 补货窗口', short: 'AF1补货' },
  { id: 'summer-tee', label: '夏季通勤黑 T', short: '通勤黑T' },
  { id: 'hoodie-change', label: '换季卫衣窗口', short: '换季卫衣' },
  { id: 'valentine-plush', label: '情人节送礼', short: '情人节' },
  { id: 'lowcomp-suitcase', label: '行李箱低竞争', short: '箱包蓝海' },
  { id: 'newyear-gift', label: '新年红礼赠', short: '新年礼赠' },
  { id: 'back-to-school', label: '开学季通勤', short: '开学季' },
];

export const matrixRows = [
  { productId: 'p_af1', scores: [0.97, 0.12, 0.14, 0.04, 0.18, 0.06, 0.20] },
  { productId: 'p_af1_pastel', scores: [0.88, 0.24, 0.18, 0.10, 0.26, 0.08, 0.22] },
  { productId: 'p_tee_black', scores: [0.10, 0.94, 0.38, 0.08, 0.28, 0.12, 0.46] },
  { productId: 'p_hoodie_white', scores: [0.16, 0.34, 0.93, 0.14, 0.38, 0.18, 0.40] },
  { productId: 'p_plush', scores: [0.03, 0.06, 0.08, 0.97, 0.62, 0.82, 0.34] },
  { productId: 'p_suitcase', scores: [0.07, 0.10, 0.14, 0.26, 0.95, 0.22, 0.78] },
  { productId: 'p_earring', scores: [0.04, 0.08, 0.10, 0.74, 0.52, 0.92, 0.22] },
  { productId: 'p_bottle', scores: [0.10, 0.22, 0.18, 0.16, 0.46, 0.20, 0.86] },
];

export const productTagPoolIds = [
  'p_suitcase',
  'p_plush',
  'p_af1',
  'p_tee_black',
  'p_hoodie_white',
  'p_perfume',
  'p_earring',
  'p_bottle',
];

export const evolutionLog = [
  { date: '12-30', type: 'add', text: 'AI 新增「开学季 · 宿舍行李箱」等 20 个标签' },
  { date: '12-29', type: 'up', text: '「情人节送礼」升温至 Top 3，进入重点探索池' },
  { date: '12-28', type: 'remove', text: '淘汰「冬季加绒」等 30 个连续 2 周垫底的标签' },
  { date: '12-27', type: 'add', text: 'AI 新生成「黑白熊猫配色补货」「通勤黑 T 搜索回升」' },
];
