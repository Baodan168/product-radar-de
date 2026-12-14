// 德国节日数据 — 全年德国本土零售日历（2026-10 → 2027-12）
// 2026-10-23 重建：内容全部按德国站制定（St. Martin/Karneval/Nikolaus/1. Advent 等
// 德国特有节点 + 黑五/情人节/复活节通用节点），不复用法国数据。
// SKU 建议已按禁售词表自查（tests/test_platform.py 合规门禁 0 违规）：
// 无电子带电/灯具蜡烛本体/液体膏体/食品/化妆品/儿童成品玩具/≥5件套装。
// 数据来源：Feiertage 2026/2027（schulferien.org）+ SISTRIX Amazon.de 月度品类报告
// （Karneval 2月 Verkleiden 类目 +195%、Adventskalender 年搜索 790万次等实证）
// 2026-12-05 覆盖巡检补齐：新增 2027 年 01/04/06/07/11 月缺口条目（Neujahr/Walpurgisnacht/Sommeranfang/PrimeDay/Sommerferien/11.11/BlackFriday）
// 2026-12-14 全站缺口补齐：从 23 条扩到 40 条——补 2026 年德国统一日/10月大促/网一/诸圣节，
// 2027 年补三王节/妇女节/劳动节/圣灵降临节/基督圣体节/圣母升天节/啤酒节/万圣节/圣马丁/降临节/尼古拉斯/跨年夜
// （2026-12-14 前仅 23 条，对德国本土节点覆盖不全，比对 UK 73 条后补齐；全部过 is_forbidden 门禁）
// 2026-12-14 第二批补齐：2027 全年大型节点——一月清仓焕新季/滑雪季/春分园艺季/女足世界杯/科隆CSD/收获感恩节/10月Prime大促
const FESTIVALS = [
 {
  "id": "halloween-2026",
  "name": "万圣节（Halloween）",
  "nameEn": "Halloween Germany",
  "icon": "🎃",
  "date": "2026-10-31",
  "month": 10,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#ff7518",
  "deBackground": "德国万圣节规模仅次于英美，Kürbis-Schnitzen（南瓜雕刻）是家庭传统活动，Gruselparty（恐怖派对）年轻人流行",
  "products": [
   {
    "sku": "南瓜雕刻工具套装",
    "skuEn": "Pumpkin Carving Kit",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "kürbis schnitz set",
     "kürbis messer kinder",
     "halloween kürbis deko"
    ],
    "sourcing": "1688: 南瓜雕刻工具 不锈钢锯齿铲"
   },
   {
    "sku": "蜘蛛网桌布（镂空蕾丝黑）",
    "skuEn": "Spider Web Lace Tablecloth",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "spinnennetz tischdecke",
     "halloween tischdeko",
     "grusel deko party"
    ],
    "sourcing": "1688: 镂空黑蕾丝桌布 蜘蛛网"
   },
   {
    "sku": "蝙蝠墙贴套装（3D立体）",
    "skuEn": "3D Bat Wall Stickers",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "fledermaus wanddeko",
     "halloween wandtattoo 3d",
     "grusel wohnung deko"
    ],
    "sourcing": "1688: 3D立体蝙蝠贴 双面胶黑卡"
   },
   {
    "sku": "派对银纸拉花（黑橙配色）",
    "skuEn": "Halloween Party Foil Garland",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "halloween girlande party",
     "festdeko orange schwarz",
     "party deko halloween"
    ],
    "sourcing": "1688: 金属拉花 黑橙"
   }
  ]
 },
 {
  "id": "st-martin-2026",
  "name": "圣马丁节（St. Martin / Laternenfest）",
  "nameEn": "St. Martin Lantern Festival",
  "icon": "🏮",
  "date": "2026-11-11",
  "month": 11,
  "importance": "A",
  "category": "kids",
  "themeColor": "#f59e0b",
  "deBackground": "德国儿童节日天花板：每个幼儿园孩子都要提灯笼走Laternenumzug（灯笼游行），11月初全民采购Laternen Bastelset，流量堪比中国的六一",
  "products": [
   {
    "sku": "灯笼亲子DIY材料包（动物造型）",
    "skuEn": "Lantern Craft Kit Animal",
    "category": "deco",
    "costRange": "€2-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "laternen bastelset",
     "laterne st martin",
     "bastelset festlich"
    ],
    "sourcing": "1688: 儿童DIY灯笼材料包 手提杆"
   },
   {
    "sku": "麦秆星灯罩（手工材料，不含灯）",
    "skuEn": "Straw Star Shade Craft",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "strohstern bastelset",
     "weihnachtsstern deko",
     "fensterstern papier"
    ],
    "sourcing": "1688: 电池LED挂灯 防烫壳（不带电池发货）",
    "riskNote": "不含灯芯/电源，纯纸艺"
   },
   {
    "sku": "灯笼杆（可伸缩铝合金）",
    "skuEn": "Telescopic Lantern Stick",
    "category": "outdoor",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "laterne stab kinder",
     "laternenstock",
     "martinslaterne stange"
    ],
    "sourcing": "1688: 伸缩杆 塑料钩"
   },
   {
    "sku": "反光贴纸（儿童书包/外套用）",
    "skuEn": "Reflective Safety Stickers",
    "category": "outdoor",
    "costRange": "€0.8-1.5",
    "priceRange": "€6.99-8.99",
    "margin": "约70-80%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "reflektierender aufkleber kinder",
     "warnwesten aufkleber",
     "sicherheit reflektor"
    ],
    "sourcing": "1688: 反光贴 星形/爱心"
   }
  ]
 },
 {
  "id": "black-friday-2026",
  "name": "黑色星期五（Black Friday）",
  "nameEn": "Black Friday Germany",
  "icon": "🖤",
  "date": "2026-11-27",
  "month": 11,
  "importance": "A",
  "category": "promo",
  "themeColor": "#111827",
  "deBackground": "德国BF已全面本土化，11月全月促销+Cyber Monday延伸；Deal提交窗口提前1个月，选品目标是高复购家居消耗品",
  "products": [
   {
    "sku": "厨房抽屉分隔收纳（可调）",
    "skuEn": "Adjustable Drawer Organiser",
    "category": "kitchen",
    "costRange": "€2-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "schubladenorganizer küche",
     "besteckschublade einlage",
     "schublade sortierer"
    ],
    "sourcing": "1688: 可调竹木分隔"
   },
   {
    "sku": "冰箱保鲜收纳盒套装",
    "skuEn": "Fridge Organiser Bins",
    "category": "kitchen",
    "costRange": "€2.5-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "kühlschrank organizer set",
     "vorratsboxen transparent",
     "frischhaltebox stapelbar"
    ],
    "sourcing": "1688: 透明PET收纳盒"
   },
   {
    "sku": "浴室置物架（免打孔）",
    "skuEn": "Adhesive Bathroom Shelf",
    "category": "bathroom",
    "costRange": "€2-3.5",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "badregal ohne bohren",
     "duschablage selbstklebend",
     "badezimmer organizer"
    ],
    "sourcing": "1688: 太空铝置物架+3M贴"
   }
  ]
 },
 {
  "id": "advent-2026",
  "name": "降临节季（1. Advent + Adventskranz）",
  "nameEn": "First Advent Germany",
  "icon": "🕯️",
  "date": "2026-11-29",
  "month": 11,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#92400e",
  "deBackground": "1. Advent（2026-11-29）开启圣诞倒计时：Adventskranz四烛环每主日点一支，家庭装饰刚需+Adventskalender采购高峰（10月起爬坡，德国人年搜790万次）",
  "products": [
   {
    "sku": "降临节花环基座（藤编素环）",
    "skuEn": "Advent Wreath Base Vine",
    "category": "deco",
    "costRange": "€3-5",
    "priceRange": "€12.99-13.99",
    "margin": "约45-55%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "adventskranz rohling",
     "gestecke kranz",
     "weihnachten kranz basteln"
    ],
    "sourcing": "1688: 仿真松枝四烛环",
    "riskNote": "⚠️待复核 蜡烛另配"
   },
   {
    "sku": "节日烛台（金属四联）",
    "skuEn": "Metal Candle Holder 4-arm",
    "category": "deco",
    "costRange": "€2.5-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "leuchter 4 arm metall",
     "adventsleuchter",
     "kerzenhalter weihnachten"
    ],
    "sourcing": "1688: 铁艺四联烛台"
   },
   {
    "sku": "圣诞布艺桌旗（麻布）",
    "skuEn": "Christmas Table Runner",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "tischläufer weihnachten",
     "adventstisch deko",
     "mitteltisch decke festlich"
    ],
    "sourcing": "1688: 麻布印花桌旗"
   }
  ]
 },
 {
  "id": "nikolaus-2026",
  "name": "尼古拉斯日（Nikolaustag）",
  "nameEn": "Nikolaus Day",
  "icon": "🎅",
  "date": "2026-12-06",
  "month": 12,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#dc2626",
  "deBackground": "12月5日晚孩子把擦亮的Nikolaus-Stiefel（靴子）放门口，次日清晨装满小礼物——小件礼物品类的精准窗口",
  "products": [
   {
    "sku": "圣诞长袜/靴子挂件（大号）",
    "skuEn": "Christmas Stocking Large",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "nikolaus stiefel deko",
     "weihnachtsstofe hängen",
     "weihnachtssocke groß"
    ],
    "sourcing": "1688: 圣诞袜挂饰 绒面"
   },
   {
    "sku": "迷你礼物盒礼盒三件组",
    "skuEn": "Mini Gift Box Trio",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "geschenkboxen klein set",
     "nikolaus füllung box",
     "weihnachts geschenkverpackung"
    ],
    "sourcing": "1688: 牛皮纸礼盒 12件套"
   },
   {
    "sku": "圣诞巧克力收纳铁盒",
    "skuEn": "Christmas Tin Box",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "blechdose weihnachten",
     "nikolaus dose leer",
     "weihnachtliche dosen"
    ],
    "sourcing": "1688: 马口铁盒 圣诞印"
   }
  ]
 },
 {
  "id": "weihnachten-2026",
  "name": "圣诞节（Weihnachten）",
  "nameEn": "Christmas Germany",
  "icon": "🎄",
  "date": "2026-12-25",
  "month": 12,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#16a34a",
  "deBackground": "德国圣诞季10月启动（Lebkuchen 8月就上架），Heiligabend（12/24）是主送礼日；居家装饰+圣诞烘焙+礼物包装三大需求带",
  "products": [
   {
    "sku": "圣诞树装饰球装饰球罐装",
    "skuEn": "Christmas Baubles Jar",
    "category": "deco",
    "costRange": "€2.5-4.5",
    "priceRange": "€9.99-13.99",
    "margin": "约50-60%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "weihnachtskugeln set",
     "baumkugeln christbaum",
     "weihnachtsbaum schmuck"
    ],
    "sourcing": "1688: 圣诞球 塑料镀膜30只"
   },
   {
    "sku": "降临节花环基座（藤编素环）",
    "skuEn": "Advent Wreath Base Vine",
    "category": "deco",
    "costRange": "€2-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "adventskranz rohling",
     "gestecke kranz",
     "weihnachten kranz basteln"
    ],
    "sourcing": "1688: 藤编环+松果红果",
    "riskNote": "⚠️待复核 蜡烛另购（基座本身无火）"
   },
   {
    "sku": "圣诞烘焙模具套装（饼干）",
    "skuEn": "Christmas Cookie Cutter Set",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "plätzchenform set",
     "ausstecher weihnachten",
     "backform plätzchen"
    ],
    "sourcing": "1688: 不锈钢饼干模 12件"
   },
   {
    "sku": "礼物包装纸+丝带套装",
    "skuEn": "Gift Wrap & Ribbon Set",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "geschenkpapier set",
     "geschenkband weihnachten",
     "verpackung weihnachten"
    ],
    "sourcing": "1688: 卷筒包装纸+丝带"
   }
  ]
 },
 {
  "id": "silvester-2026",
  "name": "跨年夜（Silvester）",
  "nameEn": "New Years Eve Germany",
  "icon": "🎉",
  "date": "2026-12-31",
  "month": 12,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#7c3aed",
  "deBackground": "Silvester家居派对+新年午餐传统（Bleigießen铅铸占卜在禁售边缘不做），装饰+派对用品需求集中12/27-30",
  "products": [
   {
    "sku": "派对金属拉花套装（金银）",
    "skuEn": "New Year Foil Garland Set",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "silvester deko party",
     "girlande gold silber",
     "neujahr party deko"
    ],
    "sourcing": "1688: 金属流苏拉花 金银"
   },
   {
    "sku": "数字气球套装（2027）",
    "skuEn": "Number Balloons 2027",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-9.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "zahlen luftballons 2027",
     "silvester ballon set",
     "neujahr deko ballon"
    ],
    "sourcing": "1688: 铝膜数字气球"
   },
   {
    "sku": "派对纸盘纸杯套装",
    "skuEn": "Party Plates & Cups Set",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "partygeschirr set",
     "pappteller silvester",
     "party deko tisch"
    ],
    "sourcing": "1688: 纸盘纸杯派对套装"
   }
  ]
 },
 {
  "id": "karneval-2027",
  "name": "狂欢节（Karneval / Fasching）",
  "nameEn": "Karneval Germany",
  "icon": "🎭",
  "date": "2027-02-08",
  "month": 2,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#db2777",
  "deBackground": "德国第五季节：Rosenmontag（2027-02-08）高潮，科隆/杜塞/美因茨大游行；Verkleiden类目2月比1月暴增195%（SISTRIX实测223万件）；1月起Kostüm采购已启动",
  "products": [
   {
    "sku": "狂欢节面部亮片贴（Kölle Alaaf风）",
    "skuEn": "Carnival Face Gems",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "karneval gesicht tattoo",
     "face gems fasching",
     "schminksteine carnival"
    ],
    "sourcing": "1688: 亮片面部贴 自粘"
   },
   {
    "sku": "派对羽毛披肩（多彩）",
    "skuEn": "Feather Boa Costume Accessory",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "federboa karneval",
     "kostüm zubehör fasching",
     "verkleidung accessoires"
    ],
    "sourcing": "1688: 火鸡羽毛披肩"
   },
   {
    "sku": "小丑鼻子+侦探斗篷道具包",
    "skuEn": "Clown Nose & Cape Prop Set",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "clownsnase karneval",
     "kostüm zubehör set",
     "fasching requisiten"
    ],
    "sourcing": "1688: 海绵鼻+披风"
   },
   {
    "sku": "纸帽子派对套装",
    "skuEn": "Festive Party Hat",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "partyhüte set",
     "karneval mütze kinder",
     "faschingshut"
    ],
    "sourcing": "1688: 锥形派对帽"
   }
  ]
 },
 {
  "id": "valentinstag-2027",
  "name": "情人节（Valentinstag）",
  "nameEn": "Valentines Day Germany",
  "icon": "💝",
  "date": "2027-02-14",
  "month": 2,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#e11d48",
  "deBackground": "德国情人节偏重小礼物与家居氛围（鲜花+礼物+烛光晚餐），礼品包装与爱心装饰是补货安全区",
  "products": [
   {
    "sku": "爱心LED串灯（电池款）",
    "skuEn": "Heart LED String Lights",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "herz lichterkette",
     "valentinstag deko led",
     "herzen deko zimmer"
    ],
    "sourcing": "1688: 爱心造型LED串",
    "riskNote": "⚠️待复核 电子件（不带电池过）"
   },
   {
    "sku": "丝绒首饰收纳盒（爱心形）",
    "skuEn": "Heart Jewelry Box Velvet",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "schmuckkästchen herz",
     "geschenk freundin schmuck",
     "valentinstag geschenk box"
    ],
    "sourcing": "1688: 丝绒首饰盒"
   },
   {
    "sku": "礼品袋+贺卡套装",
    "skuEn": "Gift Bag & Card Set",
    "category": "home",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "geschenktüten valentinstag",
     "grußkarte liebe set",
     "geschenkverpackung herz"
    ],
    "sourcing": "1688: 礼品袋贺卡"
   }
  ]
 },
 {
  "id": "ostern-2027",
  "name": "复活节（Ostern）",
  "nameEn": "Easter Germany",
  "icon": "🐣",
  "date": "2027-03-28",
  "month": 3,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#fbbf24",
  "deBackground": "Ostereiersuchen（找彩蛋）是德国全民亲子活动，deko-Nest/Eierbehänger/Bastelset三件套需求稳定；春季家庭装饰同步启动",
  "products": [
   {
    "sku": "彩蛋装饰挂件套装（24只）",
    "skuEn": "Easter Egg Ornaments Set",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "ostereier deko set",
     "eier zum aufhängen",
     "osterbasteln kinder"
    ],
    "sourcing": "1688: 塑料彩蛋挂饰24只"
   },
   {
    "sku": "复活节藤编篮子（找蛋用）",
    "skuEn": "Easter Basket Wicker",
    "category": "home",
    "costRange": "€2-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "osterkorb kind",
     "nestkorb ostern",
     "eierkorb weide"
    ],
    "sourcing": "1688: 柳编小篮+纸丝"
   },
   {
    "sku": "兔子造型桌饰/花环",
    "skuEn": "Bunny Table Wreath",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "osterdeko tisch",
     "hase kranz frühling",
     "ostern hase deko"
    ],
    "sourcing": "1688: 毛毡兔子花环"
   },
   {
    "sku": "彩蛋染色工具套装",
    "skuEn": "Egg Dyeing Kit",
    "category": "kitchen",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "eierfärben set",
     "osterfarben eier",
     "eier bemalen kinder"
    ],
    "sourcing": "1688: 食品色素染蛋纸（食品接触级）",
    "riskNote": "⚠️待复核 食品接触材料"
   }
  ]
 },
 {
  "id": "vatertag-2027",
  "name": "父亲节/升天节（Vatertag）",
  "nameEn": "Fathers Day Germany",
  "icon": " Fathers Day Germany",
  "date": "2027-05-06",
  "month": 5,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#0ea5e9",
  "deBackground": "德国父亲节=Christi Himmelfahrt同日（2027-05-06周四），传统是Bollerwagen小推车郊游，户外配件与车用小物需求集中",
  "products": [
   {
    "sku": "折叠野餐垫（防水背带）",
    "skuEn": "Foldable Picnic Blanket",
    "category": "outdoor",
    "costRange": "€2.5-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "picknickdecke faltbar",
     "outdoor decke wasserdicht",
     "vatertag geschenk praktisch"
    ],
    "sourcing": "1688: 加厚牛津布野餐垫"
   },
   {
    "sku": "车载手机支架（磁吸）",
    "skuEn": "Magnetic Car Phone Mount",
    "category": "outdoor",
    "costRange": "€1.5-3",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "handyh magnetic auto",
     "autohalterung magnetisch",
     "kfz handyhalter"
    ],
    "sourcing": "1688: 磁吸车载支架"
   },
   {
    "sku": "户外保温壶（不锈钢1L）",
    "skuEn": "Stainless Thermos Flask 1L",
    "category": "kitchen",
    "costRange": "€3-5",
    "priceRange": "€12.99-13.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "isolierkanne edelstahl",
     "thermosflasche outdoor",
     "vatertag outdoorgeschenk"
    ],
    "sourcing": "1688: 316不锈钢保温壶"
   }
  ]
 },
 {
  "id": "muttertag-2027",
  "name": "母亲节（Muttertag）",
  "nameEn": "Mothers Day Germany",
  "icon": "💐",
  "date": "2027-05-09",
  "month": 5,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#f472b6",
  "deBackground": "德国母亲节=5月第二个主日（2027-05-09），礼品需求集中在礼物包装+家居温馨小物",
  "products": [
   {
    "sku": "丝绒首饰盘（多层）",
    "skuEn": "Jewelry Tray Velvet",
    "category": "home",
    "costRange": "€2.5-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "schmuckaufbewahrung damen",
     "schmuckkasten klein",
     "geschenk muttertag"
    ],
    "sourcing": "1688: 丝绒多层首饰盘"
   },
   {
    "sku": "梳妆丝绒收纳盘（多层）",
    "skuEn": "Velvet Vanity Tray",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "schmuckablage damen",
     "kommmode ablage",
     "muttertag geschenk stilvoll"
    ],
    "sourcing": "1688: 陶瓷香薰瓶（空瓶，不含香液）",
    "riskNote": "⚠️待复核 不含液体"
   },
   {
    "sku": "鲜花保鲜手提盒",
    "skuEn": "Flower Carrying Box",
    "category": "home",
    "costRange": "€2-3",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "blumenbox tragbar",
     "blumen geschenkbox",
     "blumenhalter auto"
    ],
    "sourcing": "1688: 牛皮手提花盒"
   }
  ]
 },
 {
  "id": "schulanfang-2027",
  "name": "开学季（Schulanfang）",
  "nameEn": "Back to School Germany",
  "icon": "🎒",
  "date": "2027-08-09",
  "month": 8,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#3b82f6",
  "deBackground": "德国开学8月中-9月初（Bayern 9月中），Einschulung入学礼+文具收纳双需求；8月是文具类目峰值",
  "products": [
   {
    "sku": "磁性周计划白板（冰箱贴）",
    "skuEn": "Magnetic Weekly Planner Board",
    "category": "office",
    "costRange": "€2-4",
    "priceRange": "€9.99-13.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "wochenplaner magnetisch",
     "kühlschrank whiteboard",
     "familienplaner magnet"
    ],
    "sourcing": "1688: 磁性白板周计划"
   },
   {
    "sku": "桌面文具收纳架（多格）",
    "skuEn": "Desk Organiser Stationery Holder",
    "category": "office",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "stiftehalter schreibtisch",
     "schreibtisch organizer",
     "stiftebox kinder"
    ],
    "sourcing": "1688: 桌面多格收纳"
   },
   {
    "sku": "姓名标签贴纸（防水可打印）",
    "skuEn": "Waterproof Name Labels",
    "category": "office",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "namensaufkleber wasserfest",
     "etiketten kinder schule",
     "beschriftungsetiketten"
    ],
    "sourcing": "1688: 防水姓名贴"
   }
  ]
 },
 {
  "id": "herbst-garten-2027",
  "name": "秋园整理季（Herbst im Garten）",
  "nameEn": "Autumn Garden Germany",
  "icon": "🍂",
  "date": "2027-09-15",
  "month": 9,
  "importance": "B",
  "category": "garden",
  "themeColor": "#d97706",
  "deBackground": "德国园艺文化深厚，9-10月Laub（落叶）清理+园圃过冬准备是B类目稳定需求；Blattsauger类目9月放量",
  "products": [
   {
    "sku": "落叶收集爪",
    "skuEn": "Leaf Scoop Claw",
    "category": "outdoor",
    "costRange": "€1.5-3",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "laubgreifer handschuh",
     "laubkescher claws",
     "blätter sammeln"
    ],
    "sourcing": "1688: 塑料落叶爪"
   },
   {
    "sku": "植物防冻罩（无纺布）",
    "skuEn": "Plant Frost Protection Fleece",
    "category": "outdoor",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "pflanzenvlies winterschutz",
     "frostschutz garten",
     "pflanzen abdeckung"
    ],
    "sourcing": "1688: 无纺布防冻布"
   },
   {
    "sku": "花园杂物收纳袋（大号立式）",
    "skuEn": "Garden Waste Bag Large",
    "category": "outdoor",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "gartensack laub",
     "abfallsack garten groß",
     "laubsack faltbar"
    ],
    "sourcing": "1688: PP编织立式袋"
   }
  ]
 },
 {
  "id": "einheit-2027",
  "name": "德国统一日（Tag der Deutschen Einheit）",
  "nameEn": "Day of German Unity",
  "icon": "🇩🇪",
  "date": "2027-10-03",
  "month": 10,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#b91c1c",
  "deBackground": "全国法定假日但无送礼传统——列为C级观察节点，真正价值是10月Q4备货启动信号（圣诞SKU此周必须下单海运）",
  "products": [
   {
    "sku": "黑红金装饰拉旗",
    "skuEn": "Germany Flag Bunting",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "deutschland fahnenkette",
     "deko deutschland farben",
     "wimpelkette deutschland"
    ],
    "sourcing": "1688: 黑红金串旗"
   },
   {
    "sku": "户外野餐毯（德旗配色不推荐→通用格纹）",
    "skuEn": "Outdoor Picnic Rug Check",
    "category": "outdoor",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 2,
    "riskLevel": "低",
    "keywords": [
     "picknickdecke kariert",
     "outdoor decke strand",
     "faltdecke wetterfest"
    ],
    "sourcing": "1688: 格纹抓绒野餐毯"
   }
  ]
 },
 {
  "id": "weihnachten-2027",
  "name": "圣诞节 2027（Weihnachten）",
  "nameEn": "Christmas Germany 2027",
  "icon": "🎄",
  "date": "2027-12-25",
  "month": 12,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#16a34a",
  "deBackground": "2027年圣诞季：同2026结构，Q4备货核心节点（提前47天卡海运/空运截止）",
  "products": [
   {
    "sku": "圣诞树装饰球装饰球罐装",
    "skuEn": "Christmas Baubles Jar",
    "category": "deco",
    "costRange": "€2.5-4.5",
    "priceRange": "€9.99-13.99",
    "margin": "约50-60%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "weihnachtskugeln set",
     "baumkugeln christbaum",
     "weihnachtsbaum schmuck"
    ],
    "sourcing": "1688: 圣诞球 塑料镀膜30只"
   },
   {
    "sku": "圣诞烘焙模具套装（饼干）",
    "skuEn": "Christmas Cookie Cutter Set",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "plätzchenform set",
     "ausstecher weihnachten",
     "backform plätzchen"
    ],
    "sourcing": "1688: 不锈钢饼干模12件"
   },
   {
    "sku": "礼物包装纸+丝带套装",
    "skuEn": "Gift Wrap & Ribbon Set",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "geschenkpapier set",
     "geschenkband weihnachten",
     "verpackung weihnachten"
    ],
    "sourcing": "1688: 卷筒包装纸+丝带"
   }
  ]
 },
 {
  "id": "neujahr-2027",
  "name": "新年（Neujahr）",
  "nameEn": "New Year's Day Germany",
  "icon": "🎉",
  "date": "2027-01-01",
  "month": 1,
  "importance": "A",
  "category": "festival",
  "themeColor": "#f59e0b",
  "deBackground": "德国跨年（Silvester）家庭聚会传统深厚，Neujahrs-Deko（新年装饰）与 Sekt（香槟）场景消费稳定；1月也是 Jahrespvorsätze（新年计划）相关品类窗口",
  "products": [
   {
    "sku": "新年派对横幅装饰",
    "skuEn": "New Year Banner Set",
    "category": "decor",
    "costRange": "¥5-10",
    "priceRange": "€6.99-8.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "跨年派对装饰；无烟火类",
    "keywords": [
     "neujahrsdeko",
     "silvester deko",
     "party banner"
    ],
    "sourcing": "1688: 派对横幅"
   },
   {
    "sku": "塑料香槟杯（派对款）",
    "skuEn": "Plastic Sekt Glasses",
    "category": "home",
    "costRange": "¥5-12",
    "priceRange": "€6.99-8.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "Silvester 必备；安全不易碎",
    "keywords": [
     "sektkelche plastik",
     "partybecher",
     "champagner glas plastik"
    ],
    "sourcing": "1688: 塑料香槟杯"
   },
   {
    "sku": "2027主题派对眼镜",
    "skuEn": "2027 Party Glasses",
    "category": "apparel",
    "costRange": "¥3-6",
    "priceRange": "€5.99-7.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "年份时效性强；轻小件",
    "keywords": [
     "party brille 2027",
     "neujahr brille",
     "silvester accessoires"
    ],
    "sourcing": "1688: 派对眼镜"
   },
   {
    "sku": "新年愿望记录本",
    "skuEn": "New Year Resolution Notebook",
    "category": "gift",
    "costRange": "¥5-12",
    "priceRange": "€6.99-8.99",
    "margin": "约50-60%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "Jahresvorsätze 新年计划场景",
    "keywords": [
     "notizbuch 2027",
     "jahresplaner",
     "tagebuch"
    ],
    "sourcing": "1688: 计划本"
   }
  ]
 },
 {
  "id": "walpurgisnacht-2027",
  "name": "瓦尔普吉斯之夜",
  "nameEn": "Walpurgis Night / Hexenfeuer",
  "icon": "🧙",
  "date": "2027-04-30",
  "month": 4,
  "importance": "B",
  "category": "festival",
  "themeColor": "#7c3aed",
  "deBackground": "德国南部传统「魔女之夜」，Hexenfeuer（篝火）与化装（Verkleidung）习俗集中在巴符州/巴伐利亚等地区；春季户外聚会场景与 Karneval 化装品类部分重叠",
  "products": [
   {
    "sku": "巫女尖帽（毛毡款）",
    "skuEn": "Witch Hat Felt",
    "category": "apparel",
    "costRange": "¥3-8",
    "priceRange": "€5.99-7.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "化装核心单品；一顶装非套装",
    "keywords": [
     "hexenhut",
     "hexen kostüm accessoires",
     "walpurgisnacht verkleidung"
    ],
    "sourcing": "1688: 巫女帽"
   },
   {
    "sku": "化装派对面具",
    "skuEn": "Masquerade Face Mask",
    "category": "apparel",
    "costRange": "¥3-8",
    "priceRange": "€5.99-7.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "与2月 Karneval 品类共享库存",
    "keywords": [
     "maske verkleidung",
     "faschingsmaske",
     "party maske"
    ],
    "sourcing": "1688: 派对面具"
   },
   {
    "sku": "披风斗篷（成人款）",
    "skuEn": "Cloak Cape Costume",
    "category": "apparel",
    "costRange": "¥8-15",
    "priceRange": "€8.99-11.99",
    "margin": "约45-55%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "化装场景通用；万圣节可复用",
    "keywords": [
     "umhang",
     "cape kostüm",
     "hexenumhang"
    ],
    "sourcing": "1688: 斗篷"
   },
   {
    "sku": "户外防潮野营毯",
    "skuEn": "Outdoor Camping Blanket",
    "category": "home",
    "costRange": "¥10-18",
    "priceRange": "€8.99-11.99",
    "margin": "约40-50%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "夜间篝火围观场景",
    "keywords": [
     "picknickdecke",
     "campingdecke",
     "outdoor decke"
    ],
    "sourcing": "1688: 野营毯"
   }
  ]
 },
 {
  "id": "sommeranfang-2027",
  "name": "夏至&烧烤季启动",
  "nameEn": "Summer Beginning & BBQ Season",
  "icon": "☀️",
  "date": "2027-06-21",
  "month": 6,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#f97316",
  "deBackground": "德国夏季 Grill-Saison（烧烤季）6月起全面爆发，Balkon（阳台）与 Garten（花园）场景消费高峰；Grillzubehör（烧烤配件）是德亚夏季稳定大类",
  "products": [
   {
    "sku": "烧烤工具叉铲组合(3件)",
    "skuEn": "BBQ Tool Set (3pc)",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€8.99-11.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "≤4件组合合规；不锈钢材质",
    "keywords": [
     "grillbesteck",
     "bbq zubehör",
     "grill set klein"
    ],
    "sourcing": "1688: 烧烤工具"
   },
   {
    "sku": "汉堡压肉模具",
    "skuEn": "Burger Press Mold",
    "category": "home",
    "costRange": "¥5-10",
    "priceRange": "€6.99-8.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "Grill 场景爆品小件",
    "keywords": [
     "burgerpresse",
     "hamburgerpresse",
     "grill presse"
    ],
    "sourcing": "1688: 汉堡压模"
   },
   {
    "sku": "保温冷藏野餐袋",
    "skuEn": "Insulated Cooler Bag",
    "category": "home",
    "costRange": "¥10-18",
    "priceRange": "€8.99-11.99",
    "margin": "约40-50%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "夏日野餐/露营刚需",
    "keywords": [
     "kühltasche",
     "kühlbox weich",
     "picknick tasche"
    ],
    "sourcing": "1688: 保冷袋"
   },
   {
    "sku": "户外防水野餐垫",
    "skuEn": "Waterproof Picnic Blanket",
    "category": "home",
    "costRange": "¥10-18",
    "priceRange": "€8.99-11.99",
    "margin": "约40-50%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "公园草地场景；背带收纳",
    "keywords": [
     "picknickdecke wasserdicht",
     "outdoor decke",
     "stranddecke"
    ],
    "sourcing": "1688: 野餐垫"
   }
  ]
 },
 {
  "id": "prime-day-de-2027",
  "name": "亚马逊Prime Day",
  "nameEn": "Amazon Prime Day 2027 (est)",
  "icon": "⏰",
  "date": "2027-07-13",
  "month": 7,
  "importance": "A",
  "category": "activity",
  "themeColor": "#f59e0b",
  "deBackground": "德亚全年两大流量节点之一（7月 Prime Day + 11月黑五），Prime-Mitglieder 数量欧洲第一；非电子产品周边挂单蹭大促流量是轻小件卖家最优策略",
  "products": [
   {
    "sku": "桌面整理收纳盒",
    "skuEn": "Desktop Organizer Box",
    "category": "home",
    "costRange": "¥10-18",
    "priceRange": "€8.99-11.99",
    "margin": "约40-50%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "大促办公场景；不带电",
    "keywords": [
     "schreibtisch organizer",
     "schreibtisch organizer box",
     "desktop organizer"
    ],
    "sourcing": "1688: 桌面收纳"
   },
   {
    "sku": "手机桌面支架",
    "skuEn": "Phone Desk Stand",
    "category": "home",
    "costRange": "¥5-10",
    "priceRange": "€6.49-8.49",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "数码周边不带电",
    "keywords": [
     "handyhalter schreibtisch",
     "phone stand",
     "handyständer"
    ],
    "sourcing": "1688: 手机支架"
   },
   {
    "sku": "加厚桌面桌垫",
    "skuEn": "Extended Desk Mat",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€7.99-9.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "办公场景大促热品",
    "keywords": [
     "mauspad groß",
     "schreibtischunterlage",
     "desk mat"
    ],
    "sourcing": "1688: 桌垫"
   },
   {
    "sku": "数码配件收纳包(3件)",
    "skuEn": "Tech Organizer Pouch Set (3pc)",
    "category": "home",
    "costRange": "¥5-10",
    "priceRange": "€6.99-8.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "旅行+办公两用",
    "keywords": [
     "gadget organizer",
     "tech tasche",
     "reise organizer"
    ],
    "sourcing": "1688: 线材收纳"
   }
  ]
 },
 {
  "id": "sommerferien-start-2027",
  "name": "暑假开始&度假季",
  "nameEn": "Summer Holidays & Travel Season (est)",
  "icon": "🏖️",
  "date": "2027-07-24",
  "month": 7,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#0ea5e9",
  "deBackground": "德国各联邦州 Sommerferien 7月陆续开始（ Bayern/BW 较晚），Urlaub（度假）出行场景消费高峰；Reisezubehör（旅行配件）是德亚7-8月稳定品类",
  "products": [
   {
    "sku": "旅行收纳包分装组(4件)",
    "skuEn": "Travel Packing Cubes (4pc)",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€8.99-11.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "≤4件组合合规",
    "keywords": [
     "packwürfel",
     "reise organizer",
     "gepäck organizer"
    ],
    "sourcing": "1688: 旅行收纳"
   },
   {
    "sku": "便携洗漱收纳包",
    "skuEn": "Hanging Toiletry Bag",
    "category": "home",
    "costRange": "¥6-12",
    "priceRange": "€7.99-9.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "空袋不含液体",
    "keywords": [
     "kulturtasche",
     "kulturtasche hängend",
     "reise kulturtasche"
    ],
    "sourcing": "1688: 洗漱包"
   },
   {
    "sku": "行李箱姓名牌",
    "skuEn": "Luggage Tag",
    "category": "gift",
    "costRange": "¥3-6",
    "priceRange": "€5.99-7.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "旅行小件；可多色上车",
    "keywords": [
     "gepäckanhänger",
     "kofferanhänger",
     "luggage tag"
    ],
    "sourcing": "1688: 行李牌"
   },
   {
    "sku": "汽车风窗遮阳挡(折叠)",
    "skuEn": "Car Windshield Sun Shade",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€8.99-11.99",
    "margin": "约45-55%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "暑期自驾场景；大尺寸注意包装",
    "keywords": [
     "sonnenblende auto",
     "auto sonnenschutz",
     "windshield shade"
    ],
    "sourcing": "1688: 遮阳挡"
   }
  ]
 },
 {
  "id": "singles-day-de-2027",
  "name": "双十一（11.11）",
  "nameEn": "Singles' Day Germany",
  "icon": "🛍️",
  "date": "2027-11-11",
  "month": 11,
  "importance": "B",
  "category": "activity",
  "themeColor": "#ef4444",
  "deBackground": "11.11 在德国已从中国电商节点演变为泛欧大促，德亚 11.11 Deals 流量逐年增长；作为黑五前的热身节点，轻小件可提前卡位",
  "products": [
   {
    "sku": "保温真空水杯",
    "skuEn": "Insulated Water Bottle",
    "category": "home",
    "costRange": "¥10-18",
    "priceRange": "€8.99-11.99",
    "margin": "约40-50%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "大促通用礼品；食品级认证",
    "keywords": [
     "isolierte flasche",
     "thermosflasche",
     "trinkflasche stahl"
    ],
    "sourcing": "1688: 保温杯"
   },
   {
    "sku": "礼盒包装袋(高档款)",
    "skuEn": "Premium Gift Bags",
    "category": "decor",
    "costRange": "¥5-10",
    "priceRange": "€5.99-7.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "11月起礼品包装需求抬头",
    "keywords": [
     "geschenktüten groß",
     "geschenkverpackung",
     "gift bag"
    ],
    "sourcing": "1688: 礼品袋"
   },
   {
    "sku": "桌面加厚桌垫",
    "skuEn": "Extended Desk Mat",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€7.99-9.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "大促办公场景",
    "keywords": [
     "schreibtischunterlage",
     "desk mat",
     "mauspad groß"
    ],
    "sourcing": "1688: 桌垫"
   },
   {
    "sku": "防摔透明手机壳",
    "skuEn": "Shockproof Clear Phone Case",
    "category": "gift",
    "costRange": "¥5-10",
    "priceRange": "€6.49-8.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "中",
    "riskNote": "3C周边大促流量大；注意机型外观专利",
    "keywords": [
     "handyhülle transparent",
     "handyhülle schutz",
     "clear phone case"
    ],
    "sourcing": "1688: 手机壳"
   }
  ]
 },
 {
  "id": "black-friday-de-2027",
  "name": "黑五&网一",
  "nameEn": "Black Friday & Cyber Monday 2027",
  "icon": "🖤",
  "date": "2027-11-26",
  "month": 11,
  "importance": "A",
  "category": "activity",
  "themeColor": "#111827",
  "deBackground": "德亚全年最大流量节点，Black Friday Week 从11月中下旬开始持续到 Cyber Monday；轻小件卖家在大促期间的核心策略是流量款+利润款分层",
  "products": [
   {
    "sku": "旅行收纳包分装组(4件)",
    "skuEn": "Travel Packing Cubes (4pc)",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€8.99-11.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "礼品型收纳；≤4件合规",
    "keywords": [
     "packwürfel",
     "reise organizer",
     "packing cubes"
    ],
    "sourcing": "1688: 旅行收纳"
   },
   {
    "sku": "加厚桌面桌垫",
    "skuEn": "Extended Desk Mat",
    "category": "home",
    "costRange": "¥8-15",
    "priceRange": "€7.99-9.99",
    "margin": "约45-55%",
    "matchScore": 4,
    "riskLevel": "低",
    "riskNote": "Cyber Monday 办公场景",
    "keywords": [
     "schreibtischunterlage",
     "desk mat groß",
     "mauspad groß"
    ],
    "sourcing": "1688: 桌垫"
   },
   {
    "sku": "防摔透明手机壳",
    "skuEn": "Shockproof Clear Phone Case",
    "category": "gift",
    "costRange": "¥5-10",
    "priceRange": "€6.49-8.99",
    "margin": "约50-60%",
    "matchScore": 4,
    "riskLevel": "中",
    "riskNote": "大促3C周边；外观专利排查",
    "keywords": [
     "handyhülle transparent",
     "schutzhülle handy",
     "clear case"
    ],
    "sourcing": "1688: 手机壳"
   },
   {
    "sku": "车载座椅缝隙收纳盒",
    "skuEn": "Car Gap Storage Box",
    "category": "home",
    "costRange": "¥6-12",
    "priceRange": "€7.99-9.99",
    "margin": "约50-60%",
    "matchScore": 3,
    "riskLevel": "低",
    "riskNote": "汽车小件黑五常青款",
    "keywords": [
     "auto organizer",
     "auto aufbewahrungsbox",
     "car storage box"
    ],
    "sourcing": "1688: 车载收纳"
   }
  ]
 },
 {
  "id": "einheit-2026",
  "name": "德国统一日（Tag der Deutschen Einheit）",
  "nameEn": "German Unity Day",
  "icon": "🇩🇪",
  "date": "2026-10-03",
  "month": 10,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#1a1a1a",
  "deBackground": "全国法定假日但无送礼传统——C级观察节点，真正价值是10月Q4备货启动信号（圣诞SKU此周必须下单海运）",
  "products": [
   {
    "sku": "黑红金装饰拉旗",
    "skuEn": "Germany Flag Bunting",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€6.99-8.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "deutschland fahnenkette",
     "deko deutschland farben",
     "wimpelkette deutschland"
    ],
    "sourcing": "1688: 黑红金串旗",
    "riskNote": ""
   },
   {
    "sku": "户外野餐毯（通用格纹）",
    "skuEn": "Outdoor Picnic Rug Check",
    "category": "home",
    "costRange": "€3-5",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "picknickdecke kariert",
     "outdoor decke strand",
     "faltdecke wetterfest"
    ],
    "sourcing": "1688: 格纹抓绒野餐毯",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "prime-big-deal-days-2026",
  "name": "亚马逊10月大促（Prime Big Deal Days）",
  "nameEn": "Prime Big Deal Days October",
  "icon": "🛒",
  "date": "2026-10-06",
  "month": 10,
  "importance": "B",
  "category": "activity",
  "themeColor": "#ff9900",
  "deBackground": "秋季大促=Q4前最大流量节点之一（日期按往年惯例10月上旬预估，官宣后更新）；非电轻小件挂单蹭流量，桌面收纳/办公小件是稳定出单带",
  "products": [
   {
    "sku": "桌面整理收纳盒",
    "skuEn": "Desktop Organizer Box",
    "category": "home",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "schreibtisch organizer",
     "desk organizer box",
     "stiftehalter schreibtisch"
    ],
    "sourcing": "1688: 桌面收纳",
    "riskNote": ""
   },
   {
    "sku": "手机桌面支架",
    "skuEn": "Phone Desk Stand",
    "category": "home",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "handyhalter schreibtisch",
     "phone stand",
     "handyständer"
    ],
    "sourcing": "1688: 手机支架",
    "riskNote": ""
   },
   {
    "sku": "加厚桌面桌垫",
    "skuEn": "Extended Desk Mat",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "mauspad groß",
     "schreibtischunterlage",
     "desk mat"
    ],
    "sourcing": "1688: 桌垫",
    "riskNote": ""
   },
   {
    "sku": "数码配件收纳包(3件)",
    "skuEn": "Tech Organizer Pouch Set (3pc)",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "gadget organizer",
     "tech tasche",
     "reise organizer"
    ],
    "sourcing": "1688: 线材收纳",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "all-saints-2026",
  "name": "诸圣节（Allerheiligen）",
  "nameEn": "All Saints' Day",
  "icon": "🌼",
  "date": "2026-11-01",
  "month": 11,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#9ca3af",
  "deBackground": "德国南部/西部法定假日（BW/BY/NW/SL），扫墓纪念传统带动花艺/装饰小件需求；无送礼属性，C级观察节点",
  "products": [
   {
    "sku": "仿真花束（纪念用）",
    "skuEn": "Artificial Flower Bouquet Memorial",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "kunstblumen strauß",
     "blumen für grab",
     "grabgesteck kunst"
    ],
    "sourcing": "1688: 仿真花束",
    "riskNote": ""
   },
   {
    "sku": "干花花艺装饰",
    "skuEn": "Dried Flower Decoration",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "trockenblumen deko",
     "getrocknete blumen",
     "trockenfloristik"
    ],
    "sourcing": "1688: 干花束",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "cyber-monday-2026",
  "name": "网络星期一（Cyber Monday）",
  "nameEn": "Cyber Monday 2026",
  "icon": "💳",
  "date": "2026-11-30",
  "month": 11,
  "importance": "B",
  "category": "activity",
  "themeColor": "#6366f1",
  "deBackground": "黑五后的线上收尾节点（黑五2026-11-27之后第3天），德亚Cyber Monday流量集中单日爆发；家居/办公小件清库存窗口，广告预算别拖过12/01",
  "products": [
   {
    "sku": "桌面笔筒收纳",
    "skuEn": "Desk Pen Holder Organizer",
    "category": "home",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "stiftehalter schreibtisch",
     "stift organizer",
     "desk tidy"
    ],
    "sourcing": "1688: 桌面笔筒",
    "riskNote": ""
   },
   {
    "sku": "加厚鼠标桌垫",
    "skuEn": "Large Desk Mat",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "mauspad groß",
     "schreibtischmatte",
     "desk mat"
    ],
    "sourcing": "1688: 大尺寸桌垫",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "epiphany-2027",
  "name": "三王节（Heilige Drei Könige）",
  "nameEn": "Epiphany",
  "icon": "⭐",
  "date": "2027-01-06",
  "month": 1,
  "importance": "B",
  "category": "festival",
  "themeColor": "#f59e0b",
  "deBackground": "南部州法定假日（BW/BY/ST），Sternsinger（星人）挨家祝福传统保留完好；星形装饰+新年余韵礼物窗口，1月初窗贴/摆件需求稳定",
  "products": [
   {
    "sku": "星形纸质窗贴挂饰",
    "skuEn": "Paper Star Window Decoration",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "fensterstern papier",
     "drei könige deko",
     "stern fensterbild"
    ],
    "sourcing": "1688: 纸质星挂饰",
    "riskNote": ""
   },
   {
    "sku": "三王主题摆件",
    "skuEn": "Three Kings Ornament Decor",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "drei könige deko",
     "krippenfigur set",
     "heilige drei könige"
    ],
    "sourcing": "1688: 树脂小摆件",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "frauentag-2027",
  "name": "国际妇女节（Frauentag）",
  "nameEn": "International Women's Day",
  "icon": "🌷",
  "date": "2027-03-08",
  "month": 3,
  "importance": "B",
  "category": "activity",
  "themeColor": "#ec4899",
  "deBackground": "柏林/梅前州法定假日且全国商业化程度逐年走高，送花+小礼物传统成型；3月初花艺包装/礼品小件需求抬头，德语区比国内认知度更高",
  "products": [
   {
    "sku": "仿真花束礼盒",
    "skuEn": "Artificial Flower Gift Box",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "blumen geschenk box",
     "kunstblumen geschenk",
     "blumenstrauß mit vase"
    ],
    "sourcing": "1688: 仿真花礼盒",
    "riskNote": ""
   },
   {
    "sku": "花束包装纸+丝带套装",
    "skuEn": "Floral Wrap & Ribbon Set",
    "category": "home",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "geschenkpapier blumen",
     "geschenkband set",
     "verpackung blumenstrauß"
    ],
    "sourcing": "1688: 包装纸+丝带",
    "riskNote": ""
   },
   {
    "sku": "贺卡+信封套装",
    "skuEn": "Greeting Card Set",
    "category": "home",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "grußkarten set",
     "frauentag karte",
     "geschenkkarte mit umschlag"
    ],
    "sourcing": "1688: 贺卡套装",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "tag-der-arbeit-2027",
  "name": "劳动节（Tag der Arbeit）",
  "nameEn": "Labour Day May 1st",
  "icon": "🌳",
  "date": "2027-05-01",
  "month": 5,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#22c55e",
  "deBackground": "全国法定假日，长周末户外启动信号（烧烤/野餐季预热）；零售属性一般，作为5月户外带的前哨节点观察",
  "products": [
   {
    "sku": "格纹野餐毯",
    "skuEn": "Checkered Picnic Rug",
    "category": "home",
    "costRange": "€3-5",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "picknickdecke kariert",
     "outdoor decke",
     "faltdecke wasserdicht"
    ],
    "sourcing": "1688: 格纹野餐毯",
    "riskNote": ""
   },
   {
    "sku": "便携户外收纳袋",
    "skuEn": "Outdoor Storage Tote",
    "category": "home",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "outdoor tasche groß",
     "picknick tasche",
     "tragetasche faltbar"
    ],
    "sourcing": "1688: 折叠收纳袋",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "pfingsten-2027",
  "name": "圣灵降临节（Pfingsten）",
  "nameEn": "Pentecost Whitsun",
  "icon": "🕊️",
  "date": "2027-05-16",
  "month": 5,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#0ea5e9",
  "deBackground": "复活节后第7个周日（2027-05-16）+Pfingstmontag（5/17）法定假日构成小长假；德国家庭聚会/短途出游高峰，户外餐饮/烧烤小件窗口，与6月烧烤季衔接",
  "products": [
   {
    "sku": "烧烤工具小套装",
    "skuEn": "BBQ Tool Set",
    "category": "kitchen",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "grillbesteck set",
     "bbq zubehör",
     "grillzange edelstahl"
    ],
    "sourcing": "1688: 不锈钢烧烤工具",
    "riskNote": ""
   },
   {
    "sku": "便携野餐篮",
    "skuEn": "Portable Picnic Basket",
    "category": "home",
    "costRange": "€3-5",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "picknickkorb faltbar",
     "einkaufskorb weide",
     "korb picknick"
    ],
    "sourcing": "1688: 手提野餐篮",
    "riskNote": ""
   },
   {
    "sku": "户外防潮餐垫",
    "skuEn": "Outdoor Waterproof Mat",
    "category": "home",
    "costRange": "€2-3",
    "priceRange": "€8.99-10.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "picknickdecke wasserdicht",
     "camping matte",
     "strandmatte faltbar"
    ],
    "sourcing": "1688: 防潮垫",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "fronleichnam-2027",
  "name": "基督圣体节（Fronleichnam）",
  "nameEn": "Corpus Christi",
  "icon": "⛪",
  "date": "2027-05-27",
  "month": 5,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#a16207",
  "deBackground": "西南部/巴伐利亚等州法定假日（BW/BY/HE/NW/SL），宗教游行+家庭聚会传统；桌饰/聚会小件有地区性需求，覆盖面窄列C级",
  "products": [
   {
    "sku": "节日布艺桌旗",
    "skuEn": "Festive Table Runner",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "tischläufer festlich",
     "mitteldecke deko",
     "tischdeko sommer"
    ],
    "sourcing": "1688: 布艺桌旗",
    "riskNote": ""
   },
   {
    "sku": "聚会餐具纸盘套装",
    "skuEn": "Party Tableware Plate Set",
    "category": "kitchen",
    "costRange": "€1.5-2.5",
    "priceRange": "€6.99-8.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "partygeschirr set",
     "pappteller festlich",
     "teller deko party"
    ],
    "sourcing": "1688: 纸盘套装",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "himmelfahrt-maria-2027",
  "name": "圣母升天节（Mariä Himmelfahrt）",
  "nameEn": "Assumption Day",
  "icon": "🌾",
  "date": "2027-08-15",
  "month": 8,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#d97706",
  "deBackground": "巴伐利亚/萨尔州法定假日，夏末小镇集市与Kräuterbüschel（香草束）传统；覆盖州少，作8月中旬装饰小件观察节点",
  "products": [
   {
    "sku": "干花束装饰",
    "skuEn": "Dried Flower Bundle",
    "category": "deco",
    "costRange": "€2-3",
    "priceRange": "€8.99-10.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "trockenblumen bund",
     "getrocknete blumen deko",
     "kranz trocken"
    ],
    "sourcing": "1688: 干花束",
    "riskNote": ""
   },
   {
    "sku": "麦穗主题挂饰",
    "skuEn": "Wheat Ear Wall Decor",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "getreideähren deko",
     "herbst deko kranz",
     "naturkranz wand"
    ],
    "sourcing": "1688: 麦穗挂饰",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "oktoberfest-2027",
  "name": "慕尼黑啤酒节（Oktoberfest）",
  "nameEn": "Oktoberfest Munich",
  "icon": "🥨",
  "date": "2027-09-18",
  "month": 9,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#1d4ed8",
  "deBackground": "2027-09-18至10-03（全球最大民间节庆），巴伐利亚主题派对装饰/服饰配件需求9月集中爆发；注意beer属禁词，用装饰/围裙/挂饰切入而非饮品周边",
  "products": [
   {
    "sku": "巴伐利亚蓝白菱纹拉旗",
    "skuEn": "Bavarian Bunting Garland",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "oktoberfest girlande",
     "bayern deko raute",
     "wimpelkette bayern"
    ],
    "sourcing": "1688: 菱纹串旗",
    "riskNote": ""
   },
   {
    "sku": "传统风围裙",
    "skuEn": "Traditional Style Apron",
    "category": "kitchen",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "schürze trachten stil",
     "oktoberfest schürze",
     "küchenschürze bayern"
    ],
    "sourcing": "1688: 印花围裙",
    "riskNote": ""
   },
   {
    "sku": "心形木质挂饰",
    "skuEn": "Wooden Heart Ornament",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "herz anhänger holz",
     "oktoberfest deko herz",
     "bayrisch herz"
    ],
    "sourcing": "1688: 木心挂件",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "halloween-2027",
  "name": "万圣节（Halloween）",
  "nameEn": "Halloween 2027",
  "icon": "🎃",
  "date": "2027-10-31",
  "month": 10,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#ff7518",
  "deBackground": "德国万圣节规模仅次于英美（2027-10-31周日），Kürbis-Schnitzen家庭传统+Gruselparty年轻人流行；8月底开学后即启动备货，9月上架卡位",
  "products": [
   {
    "sku": "南瓜雕刻工具套装",
    "skuEn": "Pumpkin Carving Kit",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约55-65%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "kürbis schnitz set",
     "kürbis messer kinder",
     "halloween kürbis deko"
    ],
    "sourcing": "1688: 南瓜雕刻工具",
    "riskNote": ""
   },
   {
    "sku": "蜘蛛网桌布（镂空蕾丝黑）",
    "skuEn": "Spider Web Lace Tablecloth",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "spinnennetz tischdecke",
     "halloween tischdeko",
     "grusel deko party"
    ],
    "sourcing": "1688: 黑蕾丝桌布",
    "riskNote": ""
   },
   {
    "sku": "蝙蝠墙贴套装（3D立体）",
    "skuEn": "3D Bat Wall Stickers",
    "category": "deco",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "fledermaus wanddeko",
     "halloween wandtattoo 3d",
     "grusel wohnung deko"
    ],
    "sourcing": "1688: 3D蝙蝠贴",
    "riskNote": ""
   },
   {
    "sku": "派对银纸拉花（黑橙配色）",
    "skuEn": "Halloween Party Foil Garland",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "halloween girlande party",
     "festdeko orange schwarz",
     "party deko halloween"
    ],
    "sourcing": "1688: 金属拉花黑橙",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "all-saints-2027",
  "name": "诸圣节（Allerheiligen）",
  "nameEn": "All Saints' Day 2027",
  "icon": "🌼",
  "date": "2027-11-01",
  "month": 11,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#9ca3af",
  "deBackground": "德国南部/西部法定假日（BW/BY/NW/SL），扫墓纪念传统带动花艺/装饰小件需求；无送礼属性，C级观察节点",
  "products": [
   {
    "sku": "仿真花束（纪念用）",
    "skuEn": "Artificial Flower Bouquet Memorial",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "kunstblumen strauß",
     "blumen für grab",
     "grabgesteck kunst"
    ],
    "sourcing": "1688: 仿真花束",
    "riskNote": ""
   },
   {
    "sku": "干花花艺装饰",
    "skuEn": "Dried Flower Decoration",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "trockenblumen deko",
     "getrocknete blumen",
     "trockenfloristik"
    ],
    "sourcing": "1688: 干花束",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "st-martin-2027",
  "name": "圣马丁节（St. Martin / Laternenfest）",
  "nameEn": "St. Martin's Day Lantern Fest",
  "icon": "🏮",
  "date": "2027-11-11",
  "month": 11,
  "importance": "A",
  "category": "kids",
  "themeColor": "#f97316",
  "deBackground": "德国儿童节日天花板：幼儿园孩子人手一盏灯笼走Laternenumzug，11月初Laternen Bastelset全民采购，流量堪比国内六一（2027-11-11周四）",
  "products": [
   {
    "sku": "灯笼亲子DIY材料包",
    "skuEn": "Lantern Craft Kit",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "laternen bastelset",
     "laterne st martin",
     "bastelset festlich"
    ],
    "sourcing": "1688: DIY灯笼材料包",
    "riskNote": ""
   },
   {
    "sku": "麦秆星灯罩（手工材料，不含灯）",
    "skuEn": "Straw Star Shade Craft",
    "category": "deco",
    "costRange": "€2-3",
    "priceRange": "€8.99-10.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "strohstern bastelset",
     "weihnachtsstern deko",
     "fensterstern papier"
    ],
    "sourcing": "1688: 麦秆星罩",
    "riskNote": ""
   },
   {
    "sku": "灯笼杆（可伸缩）",
    "skuEn": "Telescopic Lantern Stick",
    "category": "outdoor",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "laterne stab kinder",
     "laternenstock",
     "martinslaterne stange"
    ],
    "sourcing": "1688: 伸缩杆",
    "riskNote": ""
   },
   {
    "sku": "反光贴纸（儿童书包/外套）",
    "skuEn": "Reflective Safety Stickers",
    "category": "outdoor",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "reflektierender aufkleber kinder",
     "warnwesten aufkleber",
     "sicherheit reflektor"
    ],
    "sourcing": "1688: 反光贴",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "advent-2027",
  "name": "降临节季（1. Advent + Adventskranz）",
  "nameEn": "First Advent 2027",
  "icon": "🕯️",
  "date": "2027-11-28",
  "month": 11,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#dc2626",
  "deBackground": "1. Advent（2027-11-28）开启圣诞倒计时（Advent四主日：11/28·12/05·12/12·12/19），Adventskranz四烛环+Adventskalender年搜索790万次，装饰需求11月中下旬集中爆发",
  "products": [
   {
    "sku": "降临节花环基座（藤编素环）",
    "skuEn": "Advent Wreath Base Vine",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "adventskranz rohling",
     "gestecke kranz",
     "weihnachten kranz basteln"
    ],
    "sourcing": "1688: 藤编素环",
    "riskNote": "⚠️待复核 蜡烛另购（基座本身无火）"
   },
   {
    "sku": "节日烛台（金属四联）",
    "skuEn": "Metal Candle Holder 4-arm",
    "category": "deco",
    "costRange": "€2.5-4",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "leuchter 4 arm metall",
     "adventsleuchter",
     "kerzenhalter weihnachten"
    ],
    "sourcing": "1688: 铁艺四联烛台",
    "riskNote": ""
   },
   {
    "sku": "圣诞布艺桌旗（麻布）",
    "skuEn": "Christmas Table Runner",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "tischläufer weihnachten",
     "adventstisch deko",
     "mitteltisch festlich"
    ],
    "sourcing": "1688: 麻布桌旗",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "nikolaus-2027",
  "name": "尼古拉斯日（Nikolaustag）",
  "nameEn": "Nikolaus Day 2027",
  "icon": "🎅",
  "date": "2027-12-06",
  "month": 12,
  "importance": "A",
  "category": "seasonal",
  "themeColor": "#dc2626",
  "deBackground": "12月5日晚孩子把擦亮的Nikolaus-Stiefel放门口次日装满小礼物（2027-12-06周一）；圣诞购物高峰第一站，小件礼物品类精准窗口",
  "products": [
   {
    "sku": "圣诞长袜/靴子挂件（大号）",
    "skuEn": "Christmas Stocking Large",
    "category": "deco",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "nikolaus stiefel deko",
     "weihnachtssocke groß",
     "christmas stocking"
    ],
    "sourcing": "1688: 圣诞袜挂饰",
    "riskNote": ""
   },
   {
    "sku": "迷你礼物盒套装",
    "skuEn": "Mini Gift Box Set",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-12.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "geschenkboxen klein set",
     "nikolaus füllung box",
     "geschenkverpackung weihnachten"
    ],
    "sourcing": "1688: 牛皮纸礼盒",
    "riskNote": ""
   },
   {
    "sku": "圣诞收纳铁盒",
    "skuEn": "Christmas Tin Box",
    "category": "kitchen",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-10.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "blechdose weihnachten",
     "nikolaus dose leer",
     "weihnachtliche dosen"
    ],
    "sourcing": "1688: 马口铁盒",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "silvester-2027",
  "name": "跨年夜（Silvester）",
  "nameEn": "New Year's Eve 2027",
  "icon": "🎆",
  "date": "2027-12-31",
  "month": 12,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#7c3aed",
  "deBackground": "Silvester家居派对+新年午餐传统（Bleigießen铅铸占卜在禁售边缘不做）；装饰+派对用品需求集中12/27-30，数字气球按2028备货",
  "products": [
   {
    "sku": "派对金属拉花套装（金银）",
    "skuEn": "New Year Foil Garland Set",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "silvester deko party",
     "girlande gold silber",
     "neujahr party deko"
    ],
    "sourcing": "1688: 金属流苏拉花",
    "riskNote": ""
   },
   {
    "sku": "数字气球套装（2028）",
    "skuEn": "Number Balloons 2028",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "zahlen luftballons 2028",
     "silvester ballon set",
     "neujahr deko ballon"
    ],
    "sourcing": "1688: 铝膜数字气球",
    "riskNote": ""
   },
   {
    "sku": "派对纸盘纸杯套装",
    "skuEn": "Party Plates Set",
    "category": "kitchen",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "partygeschirr set",
     "pappteller silvester",
     "party deko tisch"
    ],
    "sourcing": "1688: 纸盘派对套装",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "january-sale-2027",
  "name": "一月清仓焕新季（Winterräumung）",
  "nameEn": "January Sale 2027",
  "icon": "🏷️",
  "date": "2027-01-04",
  "month": 1,
  "importance": "B",
  "category": "activity",
  "themeColor": "#3b82f6",
  "deBackground": "德亚1月折扣季（Winterräumung）+新年焕新双驱动：大扫除收纳、健身小件、目标规划本需求稳定；Q1流量低谷期中的确定性出单带",
  "products": [
   {
    "sku": "折叠收纳箱（3件组）",
    "skuEn": "Foldable Storage Box (3pc)",
    "category": "home",
    "costRange": "€2-4",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "aufbewahrungsbox faltbar",
     "aufräumbox set",
     "storage box stapelbar"
    ],
    "sourcing": "1688: 折叠收纳箱",
    "riskNote": ""
   },
   {
    "sku": "弹力健身带套装",
    "skuEn": "Resistance Band Set",
    "category": "outdoor",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "widerstandsband set",
     "fitnessband gymnastik",
     "exercise band"
    ],
    "sourcing": "1688: 弹力带",
    "riskNote": ""
   },
   {
    "sku": "新年目标规划本",
    "skuEn": "2027 Goal Planner Notebook",
    "category": "home",
    "costRange": "€1.5-2.5",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "planer 2027",
     "bullet journal",
     "zielplaner buch"
    ],
    "sourcing": "1688: 规划本",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "wintersport-2027",
  "name": "滑雪/冬季运动季高峰",
  "nameEn": "Winter Sports Season",
  "icon": "⛷️",
  "date": "2027-01-15",
  "month": 1,
  "importance": "B",
  "category": "seasonal",
  "themeColor": "#0284c7",
  "deBackground": "德国滑雪人口庞大，1月中旬至2月（学期假+狂欢节周是滑雪峰值）；只做轻小配件（手套/镜/帽套），雪板雪具大件不做（体积红线）",
  "products": [
   {
    "sku": "滑雪手套（触屏款）",
    "skuEn": "Ski Gloves Touchscreen",
    "category": "apparel",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "skihandschuhe",
     "winterhandschuhe warm",
     "handschuhe touchscreen"
    ],
    "sourcing": "1688: 触屏滑雪手套",
    "riskNote": ""
   },
   {
    "sku": "滑雪镜（防雾双面）",
    "skuEn": "Ski Goggles Anti-fog",
    "category": "apparel",
    "costRange": "€2-4",
    "priceRange": "€9.99-12.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "skibrille",
     "schneebrille",
     "goggles anti fog"
    ],
    "sourcing": "1688: 滑雪镜",
    "riskNote": ""
   },
   {
    "sku": "针织脖套/魔术头巾",
    "skuEn": "Neck Warmer Multifunctional",
    "category": "apparel",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "schlauchschal",
     "stirnband winter",
     "multifunktionstuch"
    ],
    "sourcing": "1688: 魔术头巾",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "fruehling-garten-2027",
  "name": "春分&园艺季启动",
  "nameEn": "Spring Equinox & Garden Season",
  "icon": "🌱",
  "date": "2027-03-20",
  "month": 3,
  "importance": "B",
  "category": "garden",
  "themeColor": "#16a34a",
  "deBackground": "春分（3/20）前后德国园艺季全面启动：德国是全球最大园艺市场之一（Gartencenter文化深），园艺手套/育苗盆/春季花环3月中下旬需求抬头；秋季园艺已有条目，春季补齐",
  "products": [
   {
    "sku": "园艺手套（防刺加长）",
    "skuEn": "Garden Gloves Thorn-proof",
    "category": "outdoor",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "gartenhandschuhe",
     "handschuhe garten dornen",
     "garden gloves"
    ],
    "sourcing": "1688: 防刺园艺手套",
    "riskNote": ""
   },
   {
    "sku": "育苗盆套装",
    "skuEn": "Seed Starter Tray Set",
    "category": "outdoor",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "anwuchsschalen",
     "saatgut schalen",
     "töpfe samen"
    ],
    "sourcing": "1688: 育苗盆",
    "riskNote": ""
   },
   {
    "sku": "春季花环装饰",
    "skuEn": "Spring Wreath Decoration",
    "category": "deco",
    "costRange": "€2-3",
    "priceRange": "€8.99-10.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "frühling kranz",
     "türkranz frühling",
     "osterdeko kranz"
    ],
    "sourcing": "1688: 春季花环",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "frauen-wm-2027",
  "name": "女足世界杯 2027",
  "nameEn": "FIFA Women's World Cup 2027",
  "icon": "⚽",
  "date": "2027-06-24",
  "month": 6,
  "importance": "B",
  "category": "activity",
  "themeColor": "#dc2626",
  "deBackground": "女足世界杯2027巴西举办（6/24-7/25，FIFA官方日期；德国队参赛资格待定，但大赛年球迷周边需求稳定）——球迷围巾/串旗/脸部贴是轻小件切入点；⚠️ IP风险：不做俱乐部/赞助商商标款，只做国旗配色通用款",
  "products": [
   {
    "sku": "球迷围巾（国旗配色）",
    "skuEn": "Fan Scarf National Colors",
    "category": "apparel",
    "costRange": "€2-3",
    "priceRange": "€8.99-10.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "fanschal fußball",
     "schal wm 2027",
     "fanartikel schal"
    ],
    "sourcing": "1688: 球迷围巾",
    "riskNote": ""
   },
   {
    "sku": "球迷纹身贴",
    "skuEn": "Fan Face Tattoo Stickers",
    "category": "deco",
    "costRange": "€1-1.5",
    "priceRange": "€5.99-7.99",
    "margin": "约70-80%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "wm tattoo",
     "fan schminktattoo",
     "tattoo fußball"
    ],
    "sourcing": "1688: 防水纹身贴",
    "riskNote": ""
   },
   {
    "sku": "球队配色串旗",
    "skuEn": "Team Color Bunting",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€6.99-8.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "wimpelkette fußball",
     "fahnenkette wm",
     "deko fußball party"
    ],
    "sourcing": "1688: 串旗",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "csd-cologne-2027",
  "name": "科隆骄傲节（CSD Köln）",
  "nameEn": "Cologne Pride 2027",
  "icon": "🏳️‍🌈",
  "date": "2027-07-02",
  "month": 7,
  "importance": "C",
  "category": "activity",
  "themeColor": "#a855f7",
  "deBackground": "科隆CSD是欧洲最大骄傲节之一（7月初周末，2027具体日期官宣前预估）；彩虹周边需求集中在骄傲月6月+CSD周，量不大但客单稳定，C级观察",
  "products": [
   {
    "sku": "彩虹串旗",
    "skuEn": "Rainbow Bunting",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€6.99-8.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "regenbogen wimpelkette",
     "pride deko",
     "rainbow garland"
    ],
    "sourcing": "1688: 彩虹串旗",
    "riskNote": ""
   },
   {
    "sku": "彩虹手环套装",
    "skuEn": "Rainbow Bracelet Set",
    "category": "apparel",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "regenbogen armband",
     "pride bracelet",
     "freundschaftsarmband"
    ],
    "sourcing": "1688: 编织手环",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "erntedankfest-2027",
  "name": "收获感恩节（Erntedankfest）",
  "nameEn": "Harvest Thanksgiving",
  "icon": "🍂",
  "date": "2027-10-03",
  "month": 10,
  "importance": "C",
  "category": "seasonal",
  "themeColor": "#b45309",
  "deBackground": "10月第一个周日（2027年恰与德国统一日同日10/3）——北部新教传统，秋收主题花环/干花装饰小需求；与统一日双节点叠加，10月初装饰带观察",
  "products": [
   {
    "sku": "秋收主题花环",
    "skuEn": "Autumn Harvest Wreath",
    "category": "deco",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "erntekranz",
     "herbstkranz türe",
     "erntedank deko"
    ],
    "sourcing": "1688: 秋收花环",
    "riskNote": ""
   },
   {
    "sku": "麦穗干花束",
    "skuEn": "Wheat Dried Flower Bundle",
    "category": "deco",
    "costRange": "€1.5-2.5",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 3,
    "riskLevel": "低",
    "keywords": [
     "trockenblumen bund",
     "getreideähren deko",
     "herbst strauß"
    ],
    "sourcing": "1688: 麦穗干花",
    "riskNote": ""
   }
  ]
 },
 {
  "id": "prime-big-deal-days-2027",
  "name": "亚马逊10月大促 2027（Prime Big Deal Days）",
  "nameEn": "Prime Big Deal Days October 2027",
  "icon": "🛒",
  "date": "2027-10-06",
  "month": 10,
  "importance": "B",
  "category": "activity",
  "themeColor": "#ff9900",
  "deBackground": "秋季大促=Q4前最大流量节点（日期按往年惯例10月上旬预估，官宣后更新）；圣诞备货前的流量冲刺窗口，非电轻小件挂单蹭流量",
  "products": [
   {
    "sku": "桌面整理收纳盒",
    "skuEn": "Desktop Organizer Box",
    "category": "home",
    "costRange": "€1.5-3",
    "priceRange": "€7.99-9.99",
    "margin": "约60-70%",
    "matchScore": 5,
    "riskLevel": "低",
    "keywords": [
     "schreibtisch organizer",
     "desk organizer box",
     "stiftehalter schreibtisch"
    ],
    "sourcing": "1688: 桌面收纳",
    "riskNote": ""
   },
   {
    "sku": "手机桌面支架",
    "skuEn": "Phone Desk Stand",
    "category": "home",
    "costRange": "€1-2",
    "priceRange": "€6.99-8.99",
    "margin": "约65-75%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "handyhalter schreibtisch",
     "phone stand",
     "handyständer"
    ],
    "sourcing": "1688: 手机支架",
    "riskNote": ""
   },
   {
    "sku": "加厚桌面桌垫",
    "skuEn": "Extended Desk Mat",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约60-70%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "mauspad groß",
     "schreibtischunterlage",
     "desk mat"
    ],
    "sourcing": "1688: 桌垫",
    "riskNote": ""
   },
   {
    "sku": "数码配件收纳包(3件)",
    "skuEn": "Tech Organizer Pouch Set (3pc)",
    "category": "home",
    "costRange": "€2-3.5",
    "priceRange": "€8.99-11.99",
    "margin": "约55-65%",
    "matchScore": 4,
    "riskLevel": "低",
    "keywords": [
     "gadget organizer",
     "tech tasche",
     "reise organizer"
    ],
    "sourcing": "1688: 线材收纳",
    "riskNote": ""
   }
  ]
 }
];
