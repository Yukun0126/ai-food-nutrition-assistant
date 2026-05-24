const STORAGE_KEY = "nutritionAssistantDemo";

const gradeMeta = {
  A: { className: "grade-a", label: "清爽绿灯", action: "同类里先看它。仍要留意份量，但营养结构更让人省心。" },
  B: { className: "grade-b", label: "稳妥可选", action: "整体结构不错，适合作为日常候选。" },
  C: { className: "grade-c", label: "需要掂量", action: "可以吃，但别让它悄悄变成每天的默认选择。" },
  D: { className: "grade-d", label: "少一点频率", action: "糖、钠、饱和脂肪或能量密度里，至少有一项开始拖后腿。" },
  E: { className: "grade-e", label: "先放回货架", action: "短板很明显。想吃可以，但最好小份、低频，并找找替代。" }
};

const gradeDetails = {
  A: {
    title: "A 级：绿灯食物",
    summary: "A 级通常意味着限制项压得住，正向营养因素也有支撑。它不是通行证，但值得在同类里先拿起来看。",
    traits: ["糖、钠或饱和脂肪负担较低", "蛋白质、纤维或果蔬比例有优势", "更适合进入日常高频选择池"],
    examples: "常见于原味低糖乳制品、部分全谷物食品、低盐高纤维食品、水和部分基础食材。",
    advice: "可以作为同类食品中的优先选择，但仍要看份量、搭配和全天饮食结构。",
    misunderstanding: "A 级不是“无限吃”，也不代表适合所有饮食目标。比如高纤维食品对部分肠胃敏感人群仍需控制量。"
  },
  B: {
    title: "B 级：可靠候选",
    summary: "B 级像一个稳妥候选：大方向没问题，只是仍要看它是否贴合你的目标。",
    traits: ["营养结构总体平衡", "个别限制项略高但不突出", "适合作为日常选择之一"],
    examples: "常见于低糖酸奶、部分高蛋白饮品、较少添加糖的谷物食品和相对低钠的即食食品。",
    advice: "适合较放心选择。若你有控糖、控盐或减脂目标，仍建议查看具体扣分项。",
    misunderstanding: "B 级不一定比 A 级差很多，有时只是缺少纤维或果蔬比例数据，或某一项略高。"
  },
  C: {
    title: "C 级：别被卖点带走",
    summary: "C 级不是禁区，而是一句提醒：别只看“高蛋白”“低脂”“儿童款”，要回到糖、钠、能量和饱和脂肪。",
    traits: ["糖、钠、能量或饱和脂肪中至少一项偏高", "可能也有蛋白质等正向因素", "更适合偶尔吃，而不是每天依赖"],
    examples: "常见于风味酸奶、加糖麦片、部分蛋白棒、调味乳和普通零食。",
    advice: "可以偶尔食用。购买时建议和同类 A/B 级产品比较，优先找低糖、低钠或高纤维版本。",
    misunderstanding: "C 级不等于“不能吃”。它提醒的是不要被单个营销词带偏，例如“高蛋白”但同时高糖。"
  },
  D: {
    title: "D 级：适合低频",
    summary: "D 级说明短板已经很清楚。长期高频吃，会把更值得留给身体的位置挤掉。",
    traits: ["糖、盐、饱和脂肪或能量密度较高", "正向营养因素不足以抵消短板", "更适合作为偶尔满足口味的食品"],
    examples: "常见于高糖饮料、重口味方便食品、部分油炸零食、甜点和加工肉制品。",
    advice: "降低频率和份量，把它放在“偶尔吃”的位置。当天其他餐次尽量选择低糖、低盐、低油食物平衡。",
    misunderstanding: "D 级不是食品安全风险提示，它评价的是营养质量，不代表产品不合格或不能售卖。"
  },
  E: {
    title: "E 级：先停一下",
    summary: "E 级通常意味着高糖、高钠、高饱和脂肪或高能量问题比较突出。它更像偶尔满足口味，而不是日常食品。",
    traits: ["多个限制项同时偏高", "营养密度和饱腹感可能不匹配", "不适合作为日常固定选择"],
    examples: "常见于含糖软饮、重盐方便食品、高糖高脂甜点、部分奶油制品和高盐加工肉类。",
    advice: "尽量减少购买频率。若确实想吃，建议小份量、低频次，并主动寻找同类更低糖、低钠或低饱和脂肪替代品。",
    misunderstanding: "E 级也不是医疗结论。是否适合你，还要结合总饮食、运动、年龄和健康状况；有疾病或指标异常时应咨询专业人士。"
  }
};

const nutriModuleDetails = {
  nutrition: {
    kicker: "人体所需营养",
    title: "先把身体需要什么看清楚",
    intro: "食品标签不只是热量表。它把身体每天会用到的能量、蛋白质、脂肪、碳水化合物、钠和膳食纤维摊开，让你知道这份食物是在补位，还是在增加负担。",
    sections: [
      ["基础营养", "能量提供活动所需的燃料；蛋白质参与组织修复和免疫功能；脂肪与碳水化合物是主要供能来源；维生素、矿物质、水和膳食纤维帮助身体维持代谢、消化和电解质平衡。"],
      ["为什么不能只看热量", "同样 200 千卡，一杯含糖饮料和一份高纤维谷物带来的饱腹感、营养密度和血糖波动并不一样。Nutri-Score 的价值，是把热量放回糖、钠、饱和脂肪、蛋白质和纤维这些线索里一起看。"],
      ["日常选择", "先判断这类食品是不是高频入口，再看它的主要短板。每天喝的饮料优先看糖，常吃的速食优先看钠和饱和脂肪，早餐谷物则要同时看糖和膳食纤维。"]
    ],
    sources: [
      { label: "GB 28050-2025：预包装食品营养标签强制标示项目", url: "https://www.chinesestandard.net/PDF_MS.aspx/GB28050-2025" },
      { label: "Santé publique France：Nutri-Score 官方介绍", url: "https://www.santepubliquefrance.fr/nutri-score" }
    ]
  },
  calculation: {
    kicker: "等级计算方法",
    title: "A-E 不是印象分，而是同一把尺",
    intro: "Nutri-Score 会把食品统一到每 100g 或 100ml，再计算限制项和鼓励项。它的目标不是替你判断一顿饭是否完美，而是让同类商品更容易横向比较。",
    sections: [
      ["限制项", "能量、总糖、饱和脂肪酸和钠通常会增加扣分。它们不是完全不能出现，而是当含量过高、又被高频食用时，容易把整天饮食推向失衡。"],
      ["鼓励项", "蛋白质、膳食纤维，以及水果、蔬菜、豆类、坚果和特定油脂比例等因素会带来加分。它们帮助识别更有营养密度和更有饱腹感的选择。"],
      ["品类规则", "饮料、脂肪类食品、奶酪等品类会有专门规则。原因很简单：不能用评价饼干的方式去评价橄榄油，也不能把水和甜饮料放在同一套直觉里随便比较。"],
      ["落地提醒", "真实上线时应尽量使用完整营养成分表和配料信息。缺少膳食纤维、果蔬比例等数据时，系统需要提示置信度，而不是装作已经知道全部。"]
    ],
    sources: [
      { label: "Santé publique France：Nutri-Score 官方介绍", url: "https://www.santepubliquefrance.fr/nutri-score" },
      { label: "Santé publique France：2023 年算法更新说明", url: "https://www.santepubliquefrance.fr/en/node/34490" }
    ]
  },
  system: {
    kicker: "知识体系",
    title: "它最擅长比较同类食品",
    intro: "Nutri-Score 适合帮你在同一货架前做选择：哪款酸奶更值得常买，哪款麦片糖更少，哪瓶饮料不那么甜。离开同类比较，它就容易被误用。",
    sections: [
      ["同类比较", "酸奶和酸奶比，麦片和麦片比，饮料和饮料比，才是它最有用的场景。跨品类比较时，A 级零食不一定比 C 级主食更适合作为一餐基础。"],
      ["不是健康认证", "A 级不代表无限量，E 级也不代表食品不合格。它呈现的是整体营养质量，不是安全检测、疾病诊断或个人膳食处方。"],
      ["和配料表一起看", "等级能快速筛选，配料表能解释原因。比如同为 C 级，一个可能是糖偏高，一个可能是钠偏高；具体怎么吃，要回到你的目标。"]
    ],
    sources: [
      { label: "Santé publique France：Nutri-Score 强调用于快速比较食品营养质量", url: "https://www.santepubliquefrance.fr/nutri-score" },
      { label: "GB 28050-2025：营养成分表提供食品营养信息基础", url: "https://www.chinesestandard.net/PDF_MS.aspx/GB28050-2025" }
    ]
  },
  impact: {
    kicker: "影响范围",
    title: "把判断提前到付款前",
    intro: "传统营养成分表藏在包装背面，需要时间、知识和耐心。Nutri-Score 把复杂信息压缩到正面标签，让消费者更快识别同类差异，也让品牌更难只靠漂亮卖点绕开糖、盐和脂肪。",
    sections: [
      ["降低阅读成本", "A-E 和颜色让第一眼判断更轻松。它尤其适合超市、便利店和线上货架这种选择很多、时间很少的场景。"],
      ["推动配方优化", "当标签出现在包装正面，品牌会更在意糖、钠、饱和脂肪和纤维表现。评分体系本身也会反过来促使产品做减糖、减盐或增纤维调整。"],
      ["仍有边界", "它不能替代食品安全检测，也不能判断添加剂是否适合某个个体。对孕期、儿童、慢病、过敏和用药人群，标签只是第一层信息。"]
    ],
    sources: [
      { label: "Santé publique France：Nutri-Score 官方介绍", url: "https://www.santepubliquefrance.fr/nutri-score" },
      { label: "Santé publique France：2023 年算法更新说明", url: "https://www.santepubliquefrance.fr/en/node/34490" }
    ]
  },
  usage: {
    kicker: "使用方式",
    title: "先看等级，再回到自己的目标",
    intro: "同一个 C 级食品，对控糖的人和控盐的人，问题可能完全不同。这个产品的判断方式，是先给出总体等级，再把扣分原因、适用目标和替代建议拆开讲。",
    sections: [
      ["第一步：看等级", "A/B 适合优先比较，C 需要看频率，D/E 提醒你把份量和购买频率降下来。等级负责快速分流，不负责替你决定一切。"],
      ["第二步：看短板", "扣分来自糖、钠、饱和脂肪还是能量密度，决定了你该怎么行动。控糖看糖和甜味来源，控盐看钠，减脂看能量密度和饱和脂肪。"],
      ["第三步：找替代", "真正有用的建议不是“别吃”，而是找同类里更轻的版本：低糖酸奶替代风味乳，低钠汤底替代重盐料包，原味坚果替代裹糖坚果。"],
      ["医疗边界", "如果问题涉及糖尿病、肾病、高血压、孕期、儿童疾病、过敏或正在用药，系统只能帮助整理食品信息，具体诊断和治疗要交给医生或营养师。"]
    ],
    sources: [
      { label: "Santé publique France：Nutri-Score 官方介绍", url: "https://www.santepubliquefrance.fr/nutri-score" },
      { label: "WHO：成人钠摄入建议与盐摄入风险说明", url: "https://www.who.int/news-room/fact-sheets/detail/salt-reduction" }
    ]
  }
};

const demoProducts = {
  yogurt: {
    id: "p-yogurt",
    barcode: "6901234560018",
    name: "草莓风味发酵乳",
    brand: "鲜牧场",
    category: "乳制品",
    serving: 180,
    energy: 386,
    protein: 3.2,
    fat: 3.1,
    satFat: 2.1,
    carbs: 12.5,
    sugar: 11.2,
    sodium: 65,
    fiber: 0,
    fruit: 8,
    ingredients: "生牛乳、白砂糖、草莓果酱、乳清蛋白粉、食品添加剂、乳酸菌",
    source: "扫码库"
  },
  protein: {
    id: "p-protein",
    barcode: "6901234560025",
    name: "原味高蛋白饮品",
    brand: "轻补给",
    category: "蛋白饮品",
    serving: 330,
    energy: 250,
    protein: 8.6,
    fat: 1.2,
    satFat: 0.5,
    carbs: 4.4,
    sugar: 2.1,
    sodium: 118,
    fiber: 1.8,
    fruit: 0,
    ingredients: "水、乳蛋白、膳食纤维、赤藓糖醇、稳定剂、食用香精",
    source: "扫码库"
  },
  noodles: {
    id: "p-noodles",
    name: "红烧风味方便面",
    brand: "夜宵站",
    category: "方便食品",
    serving: 110,
    energy: 1880,
    protein: 8,
    fat: 18,
    satFat: 8,
    carbs: 62,
    sugar: 4.5,
    sodium: 1850,
    fiber: 2,
    fruit: 0,
    ingredients: "小麦粉、棕榈油、食用盐、白砂糖、味精、香辛料、酱油粉",
    source: "示例库"
  }
};

const ocrProduct = {
  id: "p-ocr-cereal",
  name: "坚果水果麦片",
  brand: "晨光谷物",
  category: "谷物麦片",
  serving: 50,
  energy: 1620,
  protein: 9.8,
  fat: 8.5,
  satFat: 2.5,
  carbs: 67,
  sugar: 18.6,
  sodium: 180,
  fiber: "",
  fruit: "",
  ingredients: "燕麦片、白砂糖、葡萄干、玉米片、扁桃仁、植物油、食用盐",
  source: "OCR 识别"
};

const alternatives = [
  {
    name: "原味无糖酸奶",
    grade: "A",
    reason: "同类中糖更低，蛋白质保留较好，更适合控糖和日常早餐。"
  },
  {
    name: "低糖高蛋白酸奶",
    grade: "B",
    reason: "蛋白质/热量比更好，糖负担低于风味酸奶。"
  },
  {
    name: "低钠全谷物麦片",
    grade: "B",
    reason: "膳食纤维更高，添加糖更少，适合作为早餐替换。"
  }
];

const knowledgeCards = [
  {
    topic: "糖",
    title: "甜味退后，问题就结束了吗？",
    body: "0 糖能减少游离糖负担，但它不是低热量、低钠或适合高频饮用的保证。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sugar_2xmacro.jpg?width=900"
  },
  {
    topic: "钠",
    title: "没尝到咸，也可能已经超标。",
    body: "钠常躲在酱料、调味包和加工肉里；看标签比靠舌头可靠。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg?width=900"
  },
  {
    topic: "脂肪",
    title: "那口香气，可能来自饱和脂肪。",
    body: "奶油、黄油、棕榈油和油炸工艺会把零食推向低频选择。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Butter_at_the_Borough_Market.jpg?width=900"
  },
  {
    topic: "蛋白质",
    title: "高蛋白很好，但别替它自动加光环。",
    body: "蛋白质是优点，不会抵消过高的糖、钠、饱和脂肪和能量密度。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Eggs_in_carton.jpg?width=900"
  },
  {
    topic: "儿童食品",
    title: "包装很可爱，配料表未必温柔。",
    body: "儿童食品先看糖、钠、份量和食用频率，再看图案和卖点。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Froot-Loops-Cereal-Bowl.jpg?width=900"
  },
  {
    topic: "营销词",
    title: "“全麦”“植物基”，只能算线索。",
    body: "漂亮词汇不等于好结构；最终仍要回到营养成分表和配料表。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nutrition-label.jpg?width=900"
  }
];

const superfoodSwaps = [
  {
    expensive: "鱼翅",
    claim: "一碗昂贵的身份感，能提供多少真正营养？",
    swaps: ["鸡蛋", "牛奶", "豆腐", "普通鱼类"],
    analysis: "鱼翅更像宴席符号。想补蛋白，蛋奶豆鱼更稳定；还要留意大型软骨鱼可能带来的污染物风险。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chinese_cuisine-Shark_fin_soup-03.jpg?width=900"
  },
  {
    expensive: "三文鱼",
    claim: "它是好鱼，但不是 Omega-3 的唯一入口。",
    swaps: ["沙丁鱼", "青花鱼", "带鱼", "鸡蛋"],
    analysis: "三文鱼营养价值明确；如果看性价比，小型海鱼、青花鱼、沙丁鱼同样值得进入餐桌。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Raw_salmon_fillets.jpg?width=900"
  },
  {
    expensive: "蓝莓",
    claim: "蓝色小果很好，但别让它独占“抗氧化”。",
    swaps: ["紫葡萄", "黑加仑", "桑葚", "猕猴桃"],
    analysis: "蓝莓值得吃，但健康收益更依赖长期多样化水果摄入，而不是单押一种贵水果。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Five_ripe_blueberries.jpg?width=900"
  },
  {
    expensive: "藜麦",
    claim: "它不是神奇主食，只是一种不错的谷物。",
    swaps: ["燕麦", "鹰嘴豆", "糙米", "红豆"],
    analysis: "藜麦有优点；控糖、饱腹和膳食纤维，燕麦、杂豆、糙米也能做得很好。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Steamed_Quinoa.jpg?width=900"
  }
];

const knowledgeDeepDives = [
  {
    title: "0糖不是免检章",
    intro: "结论很简单：0 糖可以作为少喝含糖饮料的过渡，但不能自动等于健康饮品。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sugar_2xmacro.jpg?width=900",
    verdict: "优先看三件事：每 100ml 能量、钠含量、甜味来源。若一瓶饮料没有糖，却有较高能量、较多钠或强甜味刺激，它仍不适合作为每天大量饮用的默认选择。",
    body: [
      "世界卫生组织建议成人和儿童把游离糖摄入降到总能量 10% 以下，进一步降到 5% 以下可能有额外收益。0 糖饮料的价值，主要在于把游离糖从饮料里拿掉，而不是让饮料本身变成必需品。",
      "真正的判断顺序应当是：先看是否用它替代了含糖饮料，再看一整瓶会带来多少能量和钠，最后看自己是否因为“无糖”而增加了饮用频率。日常饮水、无糖茶、黑咖啡和气泡水仍应排在前面。"
    ],
    sources: [
      { label: "WHO Guideline: Sugars intake for adults and children, 2015", url: "https://www.who.int/publications/i/item/9789241549028" },
      { label: "WHO: Use of non-sugar sweeteners guideline, 2023", url: "https://www.who.int/publications/i/item/9789240073616" },
      { label: "GB 28050：预包装食品营养标签通则", url: "https://www.chinesestandard.net/PDF.aspx/GB28050-2011" }
    ]
  },
  {
    title: "咸味不总在舌头上",
    intro: "结论：控盐不要靠味觉，靠标签。钠乘以 2.5，约等于盐。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg?width=900",
    verdict: "成人每日钠摄入建议低于 2000mg，约等于 5g 食盐。方便面、火腿肠、酱菜、调味酱和复合调味料是最容易低估的来源。",
    body: [
      "很多高钠食品并不一定“齁咸”。甜味、酸味、鲜味和油脂会遮住咸味；同时，一包食品的实际食用量往往大于标签上想象的 100g。",
      "购买时可以先用一个粗筛：同类里选钠更低的；调味包少放；若一餐用了高钠加工食品，其他菜就用新鲜食材和少盐烹调补回来。"
    ],
    sources: [
      { label: "WHO Fact sheet: Salt reduction", url: "https://www.who.int/news-room/fact-sheets/detail/salt-reduction" },
      { label: "WHO Guideline: Sodium intake for adults and children", url: "https://www.who.int/publications/i/item/9789241504836" },
      { label: "GB 28050：营养标签中钠的强制标示", url: "https://www.chinesestandard.net/PDF.aspx/GB28050-2011" }
    ]
  },
  {
    title: "香，也可能是负担",
    intro: "结论：饱和脂肪高的食品，不适合作为高频零食或早餐主力。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Butter_at_the_Borough_Market.jpg?width=900",
    verdict: "重点盯配料表里的奶油、黄油、棕榈油、椰子油，以及营养表中的饱和脂肪。低糖、高蛋白、植物基都不能抵消这一项。",
    body: [
      "国际营养建议通常把饱和脂肪控制在总能量 10% 以下，用不饱和脂肪替代部分饱和脂肪，通常对血脂风险更有利。",
      "现实选择上，不必把所有奶酪、黄油和油炸食品妖魔化；真正要管的是频率和份量。每天吃的产品优先选低饱和脂肪版本，甜点、油炸零食和奶油类食品放到偶尔场景。"
    ],
    sources: [
      { label: "WHO: Saturated fatty acid and trans-fatty acid intake guideline, 2023", url: "https://www.who.int/publications/i/item/9789240073630" },
      { label: "FAO/WHO: Fats and fatty acids in human nutrition", url: "https://www.fao.org/4/i1953e/i1953e.pdf" },
      { label: "Santé publique France: Nutri-Score uses limiting and favourable components", url: "https://www.santepubliquefrance.fr/nutri-score" }
    ]
  },
  {
    title: "高蛋白也要查底账",
    intro: "结论：蛋白质是加分项，但不是营养表里的赦免牌。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Eggs_in_carton.jpg?width=900",
    verdict: "先看蛋白质是否来自基础食材，再看糖、钠、饱和脂肪和能量。蛋白棒、代餐奶昔和高蛋白零食尤其需要这一层核查。",
    body: [
      "成年人蛋白质参考摄入量常以体重估算，普通成人约 0.8g/kg/日是常见基准；运动、老年、孕期等场景可能不同，应结合个人情况。",
      "日常饮食里，鸡蛋、奶、豆制品、鱼虾、禽肉和瘦肉通常比高度加工的高蛋白零食更稳。加工产品可以做补充，但不应因为“高蛋白”三个字被自动升级为健康食品。"
    ],
    sources: [
      { label: "National Academies DRI: Protein and amino acids", url: "https://nap.nationalacademies.org/read/10490/chapter/12" },
      { label: "EFSA Scientific Opinion on Dietary Reference Values for protein", url: "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2012.2557" },
      { label: "Santé publique France: Nutri-Score positive components include proteins", url: "https://www.santepubliquefrance.fr/nutri-score" }
    ]
  },
  {
    title: "卡通包装不等于儿童友好",
    intro: "结论：儿童食品先看营养结构，再看包装对象。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Froot-Loops-Cereal-Bowl.jpg?width=900",
    verdict: "奶酪棒、饼干、早餐谷物、乳饮料和果味饮料，最值得检查糖、钠、每份量和配料顺序。卡通形象不提供营养保证。",
    body: [
      "儿童更容易被包装、角色和赠品影响。研究显示，面向儿童的食品营销往往集中在高糖、高盐或高脂产品上，包装健康暗示会弱化家长和儿童对营养质量的判断。",
      "实用标准应更朴素：原味优先、低糖低钠优先、配料短优先。甜味零食可以存在，但不应被包装成每天都需要的“成长补给”。"
    ],
    sources: [
      { label: "WHO: Food marketing exposure and power to children", url: "https://www.who.int/publications/i/item/9789240041783" },
      { label: "Cairns et al. Systematic reviews of food marketing to children", url: "https://pubmed.ncbi.nlm.nih.gov/24607131/" },
      { label: "WHO Guideline: Sugars intake for adults and children", url: "https://www.who.int/publications/i/item/9789241549028" }
    ]
  },
  {
    title: "卖点只是线索",
    intro: "结论：卖点负责吸引注意，营养表负责给结论。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nutrition-label.jpg?width=900",
    verdict: "全麦、低脂、植物基、无添加、轻食都只能触发进一步检查。最后仍看配料表第一位、糖、钠、饱和脂肪、能量和食用频率。",
    body: [
      "营养声称常常只强调一个优势，却不展示整体结构。低脂可能补糖，植物基可能高油高钠，全麦可能占比很低，无添加也不等于低热量。",
      "最可靠的购买动作是把包装正面的词翻到背面核账：配料越靠前，含量通常越高；同类产品放在一起比较，每 100g/100ml 的指标最有用。"
    ],
    sources: [
      { label: "Hieke et al. Nutrition and health claims: consumer understanding and use", url: "https://pubmed.ncbi.nlm.nih.gov/23660278/" },
      { label: "GB 28050：预包装食品营养标签通则", url: "https://www.chinesestandard.net/PDF.aspx/GB28050-2011" },
      { label: "Santé publique France: Nutri-Score front-of-pack nutrition label", url: "https://www.santepubliquefrance.fr/nutri-score" }
    ]
  }
];

const superfoodDeepDives = [
  {
    title: "鱼翅：贵，不等于更滋养",
    intro: "结论：把鱼翅当昂贵菜品可以，别把它当不可替代的营养品。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chinese_cuisine-Shark_fin_soup-03.jpg?width=900",
    verdict: "若目标是补蛋白，鸡蛋、牛奶、豆腐、鱼虾和瘦肉更便宜、更稳定、更容易形成日常摄入。鱼翅的价格更多来自稀缺、宴席文化和身份叙事。",
    body: [
      "从营养决策看，鱼翅没有提供普通蛋白食物无法替代的核心优势。相反，鲨鱼等高营养级海洋动物还可能存在甲基汞等污染物累积风险，消费频率和来源更需要谨慎。",
      "平替结论：想要蛋白质，优先蛋奶豆鱼肉；想要胶原蛋白叙事，也不应期待它直接“补到皮肤”。人体会把蛋白质消化成氨基酸，最终效果取决于整体蛋白摄入和身体合成。"
    ],
    sources: [
      { label: "FDA/EPA: Advice about eating fish and mercury", url: "https://www.fda.gov/food/consumers/advice-about-eating-fish" },
      { label: "WHO: Exposure to mercury, a major public health concern", url: "https://www.who.int/publications/i/item/WHO-CED-PHE-EPE-19.4.5" },
      { label: "National Academies DRI: Protein and amino acids", url: "https://nap.nationalacademies.org/read/10490/chapter/12" }
    ]
  },
  {
    title: "三文鱼：好鱼，不是唯一好鱼",
    intro: "结论：三文鱼值得吃，但不值得被神化成唯一健康鱼。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Raw_salmon_fillets.jpg?width=900",
    verdict: "三文鱼的优势是 EPA/DHA、优质蛋白和较好的烹饪适配；但沙丁鱼、青花鱼、鲭鱼、鳟鱼等油性鱼类也能提供 Omega-3，且常常更便宜。",
    body: [
      "心血管研究和膳食建议普遍支持适量摄入鱼类，尤其是富含长链 Omega-3 的鱼类。但结论并不是“必须吃三文鱼”，而是让鱼类成为饮食结构的一部分。",
      "平替结论：预算有限时，优先买新鲜、来源清楚、做法简单的小型海鱼；罐装沙丁鱼、冷冻青花鱼也可作为家庭常备。对孕妇和儿童，则需要同时考虑汞风险和当地食品安全建议。"
    ],
    sources: [
      { label: "AHA Scientific Advisory: Seafood long-chain n-3 PUFA and cardiovascular disease", url: "https://pubmed.ncbi.nlm.nih.gov/29674377/" },
      { label: "FDA/EPA: Advice about eating fish", url: "https://www.fda.gov/food/consumers/advice-about-eating-fish" },
      { label: "FAO/WHO: Fats and fatty acids in human nutrition", url: "https://www.fao.org/4/i1953e/i1953e.pdf" }
    ]
  },
  {
    title: "蓝莓：好水果，不是神药",
    intro: "结论：蓝莓是好水果，但“抗氧化”不是购买溢价的充分理由。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Five_ripe_blueberries.jpg?width=900",
    verdict: "蓝莓含花青素和多酚，研究中与心血管、代谢和认知指标有一定关联；但真实收益更依赖长期水果蔬菜摄入总量和多样性。",
    body: [
      "蓝莓研究常见于小样本人群试验或观察研究，方向值得关注，但不能被翻译成“每天必须吃昂贵蓝莓”。身体不是按单一成分运行，水果颜色越丰富，通常越能覆盖不同植物化学物。",
      "平替结论：冷冻蓝莓可以买，预算紧时紫葡萄、桑葚、黑加仑、草莓、猕猴桃、柑橘也能提供维生素、纤维和多酚。关键是少果汁、多整果、别额外加糖。"
    ],
    sources: [
      { label: "Nutrients review: Blueberries and cardiovascular disease risk factors", url: "https://pubmed.ncbi.nlm.nih.gov/30934637/" },
      { label: "BMJ: Fruit consumption and risk of type 2 diabetes", url: "https://www.bmj.com/content/347/bmj.f5001" },
      { label: "WHO Healthy diet fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" }
    ]
  },
  {
    title: "藜麦：不错，但别神化",
    intro: "结论：藜麦是优质主食之一，不是主食升级的唯一答案。",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Steamed_Quinoa.jpg?width=900",
    verdict: "藜麦的蛋白质质量和矿物质表现不错；但控糖、饱腹和肠道友好，更看膳食纤维、全谷物比例、烹饪方式和总份量。",
    body: [
      "把主食吃好，不是把米饭全部换成某一种进口谷物。燕麦、糙米、玉米、红豆、鹰嘴豆、荞麦和杂粮饭，都能提高全谷物和膳食纤维摄入。",
      "平替结论：想控糖，先把精制主食的一部分换成全谷物和杂豆；想增肌或补蛋白，藜麦可以参与，但别指望它替代肉蛋奶豆鱼等主要蛋白来源。"
    ],
    sources: [
      { label: "FAO: Quinoa, an ancient crop to contribute to world food security", url: "https://www.fao.org/4/aq287e/aq287e.pdf" },
      { label: "BMJ: Whole grain intake and risk of cardiovascular disease, cancer and mortality", url: "https://www.bmj.com/content/353/bmj.i2716" },
      { label: "WHO Healthy diet fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" }
    ]
  }
];

const goalOptions = ["均衡饮食", "减脂", "增肌", "控糖", "控盐", "控脂", "儿童饮食", "肠胃敏感"];
const focusOptions = ["血糖", "血压", "血脂", "乳糖不耐", "坚果过敏", "麸质敏感"];
const preferenceOptions = ["低盐", "低糖", "高蛋白", "素食", "不吃辣", "少添加剂"];

const defaultState = {
  profile: {
    basic: {
      ageRange: "26-35 岁",
      gender: "暂不填写",
      height: "",
      weight: "",
      activity: "轻度活动",
      shoppingScene: "超市便利店"
    },
    goals: ["减脂", "控糖"],
    focus: ["血糖"],
    preferences: ["低糖", "高蛋白"]
  },
  history: [scoreProduct(demoProducts.yogurt), scoreProduct(demoProducts.protein)],
  saved: []
};

let state = loadState();
let currentProduct = state.history[0];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function scoreProduct(product) {
  const required = ["energy", "sugar", "satFat", "sodium", "protein"];
  const missingRequired = required.filter((key) => product[key] === "" || product[key] === undefined || product[key] === null);
  const optionalMissing = ["fiber", "fruit"].filter((key) => product[key] === "" || product[key] === undefined || product[key] === null);

  if (missingRequired.length) {
    return {
      ...product,
      score: null,
      grade: "不可评分",
      confidence: "不可评分",
      reasons: ["缺少关键字段：" + missingRequired.join("、")],
      positives: [],
      missing: missingRequired
    };
  }

  let negative = 0;
  negative += points(product.energy, [335, 670, 1005, 1340, 1675, 2010, 2345, 2680, 3015, 3350]);
  negative += points(product.sugar, [4.5, 9, 13.5, 18, 22.5, 27, 31, 36, 40, 45]);
  negative += points(product.satFat, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  negative += points(product.sodium, [90, 180, 270, 360, 450, 540, 630, 720, 810, 900]);

  let positive = 0;
  positive += points(product.protein, [1.6, 3.2, 4.8, 6.4, 8], true);
  positive += points(Number(product.fiber) || 0, [0.9, 1.9, 2.8, 3.7, 4.7], true);
  positive += points(Number(product.fruit) || 0, [40, 60, 80], true);

  const score = negative - positive;
  let grade = "A";
  if (score >= 19) grade = "E";
  else if (score >= 11) grade = "D";
  else if (score >= 3) grade = "C";
  else if (score >= 0) grade = "B";

  const reasons = [];
  const positives = [];
  if (product.sugar >= 9) reasons.push("糖偏高");
  if (product.sodium >= 450) reasons.push("钠偏高");
  if (product.satFat >= 4) reasons.push("饱和脂肪偏高");
  if (product.energy >= 1340) reasons.push("能量密度较高");
  if (product.protein >= 6.4) positives.push("蛋白质较高");
  if (Number(product.fiber) >= 3.7) positives.push("膳食纤维较高");
  if (Number(product.fruit) >= 40) positives.push("果蔬豆类坚果比例较高");

  return {
    ...product,
    score,
    grade,
    confidence: optionalMissing.length ? "中" : "高",
    reasons: reasons.length ? reasons : ["未发现突出的扣分项"],
    positives: positives.length ? positives : ["正向加分有限"],
    missing: optionalMissing
  };
}

function points(value, thresholds, isPositive = false) {
  const n = Number(value) || 0;
  let result = 0;
  thresholds.forEach((threshold) => {
    if (n > threshold || (isPositive && n >= threshold)) result += 1;
  });
  return result;
}

function switchView(name) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelector(`#view-${name}`).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.tab === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderAll();
}

function setScanMode(mode) {
  document.querySelectorAll(".segment").forEach((button) => button.classList.toggle("active", button.dataset.scanMode === mode));
  document.querySelectorAll(".scan-panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelector(`#scan-${mode}`).classList.add("active");
}

function renderAll() {
  renderHome();
  renderKnowledge();
  renderHistory();
  renderProfile();
}

function renderHome() {
  document.querySelector("#homeGoals").textContent = state.profile.goals.join(" + ") || "未设置";
  const recent = state.history.slice(0, 4);
  document.querySelector("#recentFoods").innerHTML = recent.map(foodCard).join("") || emptyState("还没有扫描记录，先试一次扫码 Demo。");
  document.querySelector("#homeKnowledge").innerHTML = knowledgeCards.slice(0, 3).map(knowledgeCard).join("");
}

function renderKnowledge() {
  document.querySelector("#knowledgeList").innerHTML = knowledgeCards.map(knowledgeCard).join("");
  document.querySelector("#superfoodList").innerHTML = superfoodSwaps.map(superfoodCard).join("");
}

function renderHistory() {
  document.querySelector("#historyList").innerHTML = state.history.map(foodCard).join("") || emptyState("历史记录会在扫码、拍照或手动评分后出现在这里。");
}

function renderProfile() {
  const basic = state.profile.basic || defaultState.profile.basic;
  Object.entries(basic).forEach(([key, value]) => {
    const field = document.querySelector(`#${key}`);
    if (field) field.value = value;
  });
  renderPills("#goalOptions", goalOptions, state.profile.goals, "goals");
  renderPills("#focusOptions", focusOptions, state.profile.focus, "focus");
  renderPills("#preferenceOptions", preferenceOptions, state.profile.preferences, "preferences");
}

function foodCard(food) {
  const meta = gradeMeta[food.grade] || { className: "", label: food.grade };
  return `
    <article class="food-card">
      <span class="mini-grade ${meta.className}">${food.grade}</span>
      <div>
        <strong>${food.name}</strong>
        <p>${food.brand || "未知品牌"} · ${food.category || "未分类"} · ${meta.label}</p>
      </div>
      <button class="text-button" data-view-product="${food.id}">查看</button>
    </article>
  `;
}

function knowledgeCard(card, index) {
  return `
    <button class="knowledge-card clickable-card" data-knowledge-detail="${index}">
      <img src="${card.image}" alt="${card.topic}" loading="lazy">
      <span class="knowledge-topic">${card.topic}</span>
      <div class="knowledge-card-copy">
        <h3>${card.title}</h3>
        <p>${card.body}</p>
      </div>
    </button>
  `;
}

function superfoodCard(item, index) {
  return `
    <button class="superfood-card clickable-card" data-superfood-detail="${index}">
      <img src="${item.image}" alt="${item.expensive}" loading="lazy">
      <div class="superfood-copy">
        <p class="section-kicker">被神化：${item.expensive}</p>
        <h3>${item.claim}</h3>
        <p>${item.analysis}</p>
      </div>
      <div class="swap-row">
        ${item.swaps.map((swap) => `<span class="swap-chip">${swap}</span>`).join("")}
      </div>
    </button>
  `;
}

function renderGradeDetail(grade) {
  const detail = gradeDetails[grade] || gradeDetails.C;
  const meta = gradeMeta[grade] || gradeMeta.C;
  document.querySelector("#gradeDetailContent").innerHTML = `
    <section class="grade-detail-hero ${meta.className}">
      <p class="section-kicker">Nutri-Score ${grade}</p>
      <div class="grade-detail-letter">${grade}</div>
      <h2 id="grade-detail-title">${detail.title}</h2>
      <p>${detail.summary}</p>
    </section>

    <section class="detail-grid">
      <article class="detail-card">
        <p class="section-kicker">典型特征</p>
        <h3>看到这个等级先看这些信号</h3>
        <div class="check-list">
          ${detail.traits.map((trait) => `<span>${trait}</span>`).join("")}
        </div>
      </article>
      <article class="detail-card">
        <p class="section-kicker">常见食品</p>
        <h3>它可能出现在哪些品类里</h3>
        <p>${detail.examples}</p>
      </article>
      <article class="detail-card">
        <p class="section-kicker">怎么行动</p>
        <h3>购买和食用建议</h3>
        <p>${detail.advice}</p>
      </article>
      <article class="detail-card">
        <p class="section-kicker">容易误解</p>
        <h3>这个等级不等于什么</h3>
        <p>${detail.misunderstanding}</p>
      </article>
      <article class="source-card">
        <p class="section-kicker">来源</p>
        <a href="https://www.santepubliquefrance.fr/nutri-score" target="_blank" rel="noreferrer">Santé publique France：Nutri-Score 官方介绍</a>
        <a href="https://www.santepubliquefrance.fr/en/node/34490" target="_blank" rel="noreferrer">Santé publique France：2023 年算法更新说明</a>
      </article>
    </section>
  `;
}

function renderNutriModuleDetail(key) {
  const detail = nutriModuleDetails[key] || nutriModuleDetails.nutrition;
  document.querySelector("#nutriModuleDetailContent").innerHTML = `
    <section class="detail-hero">
      <p class="section-kicker">${detail.kicker}</p>
      <h2 id="nutri-module-title">${detail.title}</h2>
      <p>${detail.intro}</p>
    </section>
    <section class="detail-grid">
      ${detail.sections.map(([title, body]) => `
        <article class="detail-card">
          <p class="section-kicker">${detail.kicker}</p>
          <h3>${title}</h3>
          <p>${body}</p>
        </article>
      `).join("")}
      <article class="source-card">
        <p class="section-kicker">来源与依据</p>
        ${detail.sources.map((item) => `<a href="${item.url}" target="_blank" rel="noreferrer">${item.label}</a>`).join("")}
      </article>
    </section>
  `;
}

function renderKnowledgeDetail(type, index) {
  const source = type === "superfood" ? superfoodDeepDives : knowledgeDeepDives;
  const detail = source[Number(index)] || source[0];
  const kicker = type === "superfood" ? "超级食物平替分析" : "营养知识深读";
  const sources = detail.sources || getKnowledgeSources(type, detail.title);
  document.querySelector("#knowledgeDetailContent").innerHTML = `
    <section class="knowledge-article">
      <img class="knowledge-article-image" src="${detail.image}" alt="${detail.title}" loading="lazy">
      <p class="section-kicker">${kicker}</p>
      <h2 id="knowledge-detail-title">${detail.title}</h2>
      <p class="article-intro">${detail.intro}</p>
      <div class="verdict-box">
        <span>明确结论</span>
        <p>${detail.verdict}</p>
      </div>
      ${detail.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      <p class="medical-boundary">边界提醒：这里用于日常食品选择和标签阅读，不替代医生诊断、治疗方案或个体化营养处方。</p>
      <article class="source-card">
        <p class="section-kicker">来源与依据</p>
        ${sources.map((item) => `<a href="${item.url}" target="_blank" rel="noreferrer">${item.label}</a>`).join("")}
      </article>
    </section>
  `;
}

function getKnowledgeSources(type, title) {
  const common = [
    { label: "GB 28050-2025：预包装食品营养标签强制标示项目", url: "https://www.chinesestandard.net/PDF_MS.aspx/GB28050-2025" }
  ];
  if (title.includes("钠")) {
    return [
      { label: "WHO：1g 盐约含 400mg 钠，成人每日钠建议低于 2000mg", url: "https://www.who.int/news-room/fact-sheets/detail/salt-reduction" },
      ...common
    ];
  }
  if (title.includes("饱和") || title.includes("蛋白") || title.includes("0糖")) {
    return [
      { label: "Santé publique France：Nutri-Score 以限制项与鼓励项综合评估", url: "https://www.santepubliquefrance.fr/nutri-score" },
      ...common
    ];
  }
  if (type === "superfood") {
    return [
      { label: "本页为产品营养比较框架：以营养成分表、配料表、可替代营养来源和购买频率综合判断", url: "https://www.chinesestandard.net/PDF_MS.aspx/GB28050-2025" },
      { label: "Santé publique France：Nutri-Score 强调同类食品营养质量比较", url: "https://www.santepubliquefrance.fr/nutri-score" }
    ];
  }
  return common;
}

function emptyState(text) {
  return `<div class="empty-state">${text}</div>`;
}

function renderPills(selector, options, selected, group) {
  document.querySelector(selector).innerHTML = options.map((option) => `
    <button type="button" class="pill ${selected.includes(option) ? "active" : ""}" data-pill-group="${group}" data-pill-value="${option}">
      ${option}
    </button>
  `).join("");
}

function buildNutritionForm(selector, product = {}, submitLabel = "生成评分") {
  const form = document.querySelector(selector);
  form.innerHTML = `
    <div class="field-grid">
      ${inputField("name", "食品名称", product.name || "")}
      ${inputField("brand", "品牌", product.brand || "")}
      ${inputField("category", "食品类别", product.category || "乳制品")}
      ${inputField("serving", "每份重量 g/ml", product.serving || 100, "number")}
      ${inputField("energy", "能量 kJ/100g", product.energy || "", "number")}
      ${inputField("protein", "蛋白质 g/100g", product.protein || "", "number")}
      ${inputField("satFat", "饱和脂肪 g/100g", product.satFat || "", "number")}
      ${inputField("sugar", "糖 g/100g", product.sugar || "", "number")}
      ${inputField("sodium", "钠 mg/100g", product.sodium || "", "number")}
      ${inputField("fiber", "膳食纤维 g/100g", product.fiber || "", "number")}
      ${inputField("fruit", "果蔬豆类坚果比例 %", product.fruit || "", "number")}
    </div>
    <label>配料表
      <textarea name="ingredients">${product.ingredients || ""}</textarea>
    </label>
    <button class="primary-action" type="submit">${submitLabel}</button>
  `;
}

function inputField(name, label, value, type = "text") {
  return `<label>${label}<input name="${name}" type="${type}" value="${value}" /></label>`;
}

function formToProduct(form, source) {
  const data = new FormData(form);
  const product = Object.fromEntries(data.entries());
  ["serving", "energy", "protein", "satFat", "sugar", "sodium", "fiber", "fruit"].forEach((key) => {
    product[key] = product[key] === "" ? "" : Number(product[key]);
  });
  product.id = `p-${Date.now()}`;
  product.fat = Number(product.satFat || 0);
  product.carbs = Number(product.sugar || 0);
  product.source = source;
  return product;
}

function showProduct(product) {
  const scored = product.grade ? product : scoreProduct(product);
  currentProduct = scored;
  upsertHistory(scored);
  renderResult(scored);
  switchView("result");
}

function upsertHistory(product) {
  state.history = [product, ...state.history.filter((item) => item.id !== product.id)].slice(0, 20);
  saveState();
}

function renderResult(product) {
  const meta = gradeMeta[product.grade] || { className: "", label: "需要补全", action: "请补全关键营养字段后再评分。" };
  const personal = personalizedAdvice(product);
  document.querySelector("#resultContent").innerHTML = `
    <section class="result-hero ${meta.className}">
      <div class="result-grade">
        <div>
          <p class="eyebrow">Nutri-Score</p>
          <div class="result-letter">${product.grade}</div>
        </div>
        <span class="confidence">置信度 ${product.confidence}</span>
      </div>
      <h2 id="result-title">${meta.label}</h2>
      <p>${meta.action}</p>
    </section>

    <div class="result-section">
      <section class="score-detail">
        <p class="section-kicker">${product.brand || "未知品牌"} · ${product.category || "未分类"}</p>
        <h3>${product.name}</h3>
        <p>${personal.summary}</p>
        <div class="tag-row">
          ${product.reasons.map((reason) => `<span class="tag ${reason.includes("高") ? "warn" : ""}">${reason}</span>`).join("")}
          ${product.positives.map((item) => `<span class="tag">${item}</span>`).join("")}
          ${product.missing.map((item) => `<span class="tag danger">缺少${fieldName(item)}</span>`).join("")}
        </div>
      </section>

      <section class="score-detail">
        <p class="section-kicker">个人解释</p>
        <h3>${personal.title}</h3>
        <p>${personal.detail}</p>
      </section>

      <section class="score-detail">
        <p class="section-kicker">食用建议</p>
        <h3>${personal.frequency}</h3>
        <p>以上仅用于日常食品选择参考，不替代医生或营养师建议。</p>
      </section>

      <section class="score-detail">
        <div class="section-heading">
          <div>
            <p class="section-kicker">替代选择</p>
            <h3>推荐理由必须说清楚</h3>
          </div>
        </div>
        <div class="alternative-grid">
          ${alternatives.map((item) => `
            <article class="alternative-card">
              <div class="tag-row">
                <span class="mini-grade ${gradeMeta[item.grade].className}">${item.grade}</span>
                <strong>${item.name}</strong>
              </div>
              <p>${item.reason}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="score-detail">
        <p class="section-kicker">数据依据</p>
        <h3>统一看每 100g / 100ml</h3>
        <div class="metrics">
          ${metric("能量", `${product.energy || "-"} kJ`)}
          ${metric("糖", `${product.sugar || "-"} g`)}
          ${metric("饱和脂肪", `${product.satFat || "-"} g`)}
          ${metric("钠", `${product.sodium || "-"} mg`)}
          ${metric("蛋白质", `${product.protein || "-"} g`)}
          ${metric("膳食纤维", `${product.fiber || "缺失"} g`)}
        </div>
        <p class="hint">数据来源：${product.source || "用户输入"}。评分为 Nutri-Score 风格 Demo 算法，真实上线需按官方算法和品类规则进一步校准。</p>
        <div class="source-list">
          <a href="https://www.santepubliquefrance.fr/nutri-score" target="_blank" rel="noreferrer">来源：Santé publique France，Nutri-Score 官方介绍</a>
          <a href="https://www.chinesestandard.net/PDF_MS.aspx/GB28050-2025" target="_blank" rel="noreferrer">来源：GB 28050-2025 营养标签字段要求</a>
        </div>
      </section>

      <div class="quick-actions">
        <button class="primary-action" data-tab="assistant">问 AI 助手</button>
        <button class="secondary-action" id="saveFood">收藏食品</button>
      </div>
    </div>
  `;
}

function metric(label, value) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`;
}

function fieldName(key) {
  return {
    energy: "能量",
    sugar: "糖",
    satFat: "饱和脂肪",
    sodium: "钠",
    protein: "蛋白质",
    fiber: "膳食纤维",
    fruit: "果蔬比例"
  }[key] || key;
}

function personalizedAdvice(product) {
  const goals = state.profile.goals;
  const has = (goal) => goals.includes(goal);
  let title = "先看频率，再看份量";
  let detail = `结合你的${goals.join("、") || "均衡饮食"}目标，这款食品可以纳入选择，但不建议脱离份量、频率和当天其他餐次单独判断。`;
  let frequency = gradeMeta[product.grade]?.action || "先补全数据再判断";

  if (has("控糖") && product.sugar >= 9) {
    title = "控糖目标下要谨慎";
    detail = `糖含量为 ${product.sugar}g/100g，是这次扣分的重点。更稳妥的选择是无添加糖、低糖或原味版本。`;
    frequency = "想吃可以少量偶尔吃，不建议成为每日固定选择。";
  } else if (has("控盐") && product.sodium >= 450) {
    title = "控盐时要看全天叠加";
    detail = `钠含量为 ${product.sodium}mg/100g，叠加外卖、调味品和加工食品后，更容易抬高全天盐负担。`;
    frequency = "建议减少频率，并搭配当天其他低钠食物。";
  } else if (has("减脂") && (product.energy >= 1340 || product.sugar >= 9)) {
    title = "减脂期重点看热量密度";
    detail = "能量或糖负担偏高时，容易在加餐中悄悄抬高总摄入；是否有足够蛋白质和纤维，也会影响饱腹感。";
    frequency = "更适合作为偶尔解馋，而不是日常加餐。";
  } else if (has("增肌") && product.protein >= 6.4 && product.sugar < 9) {
    title = "增肌目标下表现较好";
    detail = "蛋白质含量较高，同时糖负担不突出，可以作为训练后或加餐选择之一。仍需看总热量和钠。";
    frequency = "可以纳入日常选择，但仍要看总热量和当天钠摄入。";
  } else if (has("儿童饮食") && (product.sugar >= 9 || product.sodium >= 450)) {
    title = "儿童场景下不宜高频";
    detail = "儿童食品也要重点看糖、钠、每份量和配料复杂度，包装宣传不能替代营养表。";
    frequency = "建议控制频率，优先选择原味、低糖、低钠的同类食品。";
  }

  return {
    title,
    detail,
    frequency,
    summary: `${product.grade} 级：${gradeMeta[product.grade]?.label || "需要补全"}。主要依据是${product.reasons.join("、")}。`
  };
}

function addMessage(role, text) {
  const chat = document.querySelector("#chatWindow");
  const node = document.createElement("div");
  node.className = `message ${role}`;
  node.textContent = text;
  chat.appendChild(node);
  chat.scrollTop = chat.scrollHeight;
}

function answerQuestion(question) {
  const medicalWords = ["糖尿病", "高血压", "治疗", "吃药", "用药", "症状", "体检", "诊断", "处方", "医生"];
  if (medicalWords.some((word) => question.includes(word))) {
    return "这个问题已经超出食品选择范围。诊断、治疗和用药应交给医生；这里可以帮你整理饮食记录、常吃食品和想问医生的问题。";
  }

  if (question.includes("0糖") || question.includes("代糖")) {
    return "0糖不是随便喝的通行证。它可以帮你从含糖饮料里退一步，但还要看能量、钠、甜味剂和饮用频率。日常真正稳的选择，还是白水、无糖茶、无糖咖啡和气泡水。";
  }

  if (question.includes("为什么") || question.includes("评分") || question.includes("C")) {
    return currentProduct
      ? `${currentProduct.name} 现在是 ${currentProduct.grade} 级，主要被 ${currentProduct.reasons.join("、")} 拉低。放到你的目标里看：${personalizedAdvice(currentProduct).detail} ${personalizedAdvice(currentProduct).frequency}`
      : "先扫一款食品，才好把等级、扣分点和你的目标放在一起看。";
  }

  if (question.includes("儿童")) {
    return "儿童食品先别看卡通图案，先看糖、钠、饱和脂肪和配料表。真正适合高频出现的，通常是原味、低糖、低钠、配料更短的产品。";
  }

  return "先看 A-E 等级，再看它被什么拉高或拉低。糖、钠、饱和脂肪和能量常是负担；蛋白质、膳食纤维和果蔬豆类坚果比例常是支撑。最后再回到份量和频率。";
}

function toast(text) {
  const node = document.querySelector("#toast");
  node.textContent = text;
  node.classList.add("show");
  setTimeout(() => node.classList.remove("show"), 2200);
}

document.addEventListener("click", (event) => {
  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) {
    switchView(tabButton.dataset.tab);
    return;
  }

  const segment = event.target.closest("[data-scan-mode]");
  if (segment) {
    setScanMode(segment.dataset.scanMode);
    return;
  }

  const gradeDetail = event.target.closest("[data-grade-detail]");
  if (gradeDetail) {
    renderGradeDetail(gradeDetail.dataset.gradeDetail);
    switchView("grade-detail");
    return;
  }

  const nutriModuleDetail = event.target.closest("[data-nutri-module-detail]");
  if (nutriModuleDetail) {
    renderNutriModuleDetail(nutriModuleDetail.dataset.nutriModuleDetail);
    switchView("nutri-module-detail");
    return;
  }

  const knowledgeDetail = event.target.closest("[data-knowledge-detail]");
  if (knowledgeDetail) {
    renderKnowledgeDetail("knowledge", knowledgeDetail.dataset.knowledgeDetail);
    switchView("knowledge-detail");
    return;
  }

  const superfoodDetail = event.target.closest("[data-superfood-detail]");
  if (superfoodDetail) {
    renderKnowledgeDetail("superfood", superfoodDetail.dataset.superfoodDetail);
    switchView("knowledge-detail");
    return;
  }

  const demo = event.target.closest("[data-demo-product]");
  if (demo) {
    document.querySelector("#barcodeStatus").textContent = "正在计算营养评分...";
    setTimeout(() => showProduct(scoreProduct(demoProducts[demo.dataset.demoProduct])), 500);
  }

  if (event.target.closest("[data-miss-barcode]")) {
    document.querySelector("#barcodeStatus").textContent = "未找到该食品，可拍摄营养表继续识别。";
    toast("扫码未命中，已切换到拍照补全流程");
    setScanMode("photo");
    document.querySelector("#homeScan")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const viewProduct = event.target.closest("[data-view-product]");
  if (viewProduct) {
    const product = state.history.find((item) => item.id === viewProduct.dataset.viewProduct);
    if (product) {
      currentProduct = product;
      renderResult(product);
      switchView("result");
    }
  }

  const pill = event.target.closest("[data-pill-group]");
  if (pill) {
    const group = pill.dataset.pillGroup;
    const value = pill.dataset.pillValue;
    const selected = state.profile[group];
    if (selected.includes(value)) state.profile[group] = selected.filter((item) => item !== value);
    else state.profile[group] = [...selected, value];
    saveState();
    renderProfile();
    renderHome();
  }

  if (event.target.id === "saveFood" && currentProduct) {
    state.saved = [currentProduct.id, ...state.saved.filter((id) => id !== currentProduct.id)];
    saveState();
    toast("已收藏食品");
  }
});

document.querySelector("#runOcr").addEventListener("click", () => {
  buildNutritionForm("#ocrForm", ocrProduct, "确认并生成评分");
  document.querySelector("#ocrForm").classList.remove("hidden");
  toast("OCR 成功，请确认识别结果");
});

document.querySelector("#ocrForm").addEventListener("submit", (event) => {
  event.preventDefault();
  showProduct(scoreProduct(formToProduct(event.currentTarget, "OCR 识别 + 用户确认")));
});

document.querySelector("#manualForm").addEventListener("submit", (event) => {
  event.preventDefault();
  showProduct(scoreProduct(formToProduct(event.currentTarget, "手动输入")));
});

document.querySelector("#profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  state.profile.basic = {
    ageRange: form.get("ageRange") || "",
    gender: form.get("gender") || "",
    height: form.get("height") || "",
    weight: form.get("weight") || "",
    activity: form.get("activity") || "",
    shoppingScene: form.get("shoppingScene") || ""
  };
  saveState();
  toast("饮食目标已保存");
  switchView("home");
});

document.querySelector("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#chatInput");
  const question = input.value.trim();
  if (!question) return;
  addMessage("user", question);
  input.value = "";
  setTimeout(() => addMessage("bot", answerQuestion(question)), 220);
});

document.querySelector("#resetDemo").addEventListener("click", () => {
  state = structuredClone(defaultState);
  currentProduct = state.history[0];
  saveState();
  renderAll();
  toast("演示数据已重置");
});

const assistantPromptGroups = [
  {
    title: "看懂评分",
    prompts: ["这款食品为什么是 C？", "主要扣分项是哪一个？"]
  },
  {
    title: "结合目标",
    prompts: ["我控糖能喝这款酸奶吗？", "减脂期适合把它当加餐吗？"]
  },
  {
    title: "拆配料表",
    prompts: ["植脂末和麦芽糊精要注意什么？", "0糖饮料是不是可以随便喝？"]
  },
  {
    title: "边界提醒",
    prompts: ["我是不是糖尿病？"]
  }
];

document.querySelector("#quickPrompts").innerHTML = assistantPromptGroups.map((group) => `
  <div class="prompt-group">
    <h3>${group.title}</h3>
    <div class="prompt-chip-row">
      ${group.prompts.map((prompt) => `<button class="prompt-chip" data-prompt="${prompt}">${prompt}</button>`).join("")}
    </div>
  </div>
`).join("");

document.querySelector("#quickPrompts").addEventListener("click", (event) => {
  const button = event.target.closest("[data-prompt]");
  if (!button) return;
  document.querySelector("#chatInput").value = button.dataset.prompt;
  document.querySelector("#chatForm").requestSubmit();
});

buildNutritionForm("#manualForm", {
  name: "红烧风味方便面",
  brand: "夜宵站",
  category: "方便食品",
  serving: 110,
  energy: 1880,
  protein: 8,
  satFat: 8,
  sugar: 4.5,
  sodium: 1850,
  fiber: 2,
  fruit: 0,
  ingredients: "小麦粉、棕榈油、食用盐、白砂糖、味精、香辛料、酱油粉"
}, "生成评分");

addMessage("bot", "把食品名称、营养表或配料表发来，我会按“先结论、再依据、最后怎么选”的方式帮你拆开看。疾病、治疗和用药问题，需要交给专业医生。");
renderAll();
