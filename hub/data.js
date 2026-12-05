/* 旅行总表数据（单一来源）。新增行程时，在 TRIPS 里加一条（trip-page-builder Skill §4），CI 会检查每个 trips/ 目录都有登记。
   date: 出发日 YYYY-MM-DD；end: 多日行程的最后一天（可省）；dir: 相对 hub/ 的页面路径；cover: 相对 hub/ 的真实照片；
   status: done|planned|idea。 */
window.HUB_DATA = {
  home: '千叶県船橋市・滝不動駅',
  trips: [
    { dir:'../', slug:'root-izu-day1', date:'2026-11-23', title:'伊豆 Day 1｜伊豆Skyline看富士山', place:'静冈・伊豆', cover:'../img/skyline-fuji.jpg', emoji:'🗻',
      summary:'09:00 池袋接人，上C2经海老名SA，伊豆Skyline远眺富士山，晚上泡修善寺的弘法の湯。', status:'done' },
    { dir:'../trips/2026-11-24-izu-day2/', slug:'2026-11-24-izu-day2', date:'2026-11-24', title:'伊豆 Day 2｜净莲瀑布与雨天备案', place:'静冈・伊豆の国／沼津', cover:'../trips/2026-11-24-izu-day2/img/joren-falls.jpg', emoji:'🌊',
      summary:'避开西伊豆大浪，方案A沼津深海水族馆、方案B虹の郷红叶＋雨中净莲瀑布。', status:'done' },
    { dir:'../trips/2026-11-24-nishi-izu/', slug:'2026-11-24-nishi-izu', date:'2026-11-24', title:'伊豆 Day 2（旧版）｜西伊豆备案', place:'静冈・西伊豆', cover:'../trips/2026-11-24-nishi-izu/img/dogashima-cave.jpg', emoji:'🍁',
      summary:'修善寺红叶与西伊豆海岸的早期方案，保留备查；主用 Day 2 新版。', status:'done' },
    { dir:'../trips/2026-11-25-izu-return/', slug:'2026-11-25-izu-return', date:'2026-11-25', title:'伊豆返程｜湘南美食＋海ほたる', place:'神奈川・湘南／アクアライン', cover:'../trips/2026-11-25-izu-return/img/michinoeki-chigasaki.jpg', emoji:'🌉',
      summary:'10:00 出发，湘南午餐加4个20分钟彩蛋，跨海经海ほたる，新鎌ヶ谷送成田。', status:'done' },
    { dir:'../trips/2026-11-26-ikebukuro-night/', slug:'2026-11-26-ikebukuro-night', date:'2026-11-26', title:'池袋夜游｜电车，22:00 前到家', place:'东京・池袋', cover:'../trips/2026-11-26-ikebukuro-night/img/ikebukuro-westpark.jpg', emoji:'🌃',
      summary:'电车往返的夜间方案，带防超时闹钟与末班车倒推。', status:'done' },
    { dir:'../trips/2026-11-28-ikebukuro-night/', slug:'2026-11-28-ikebukuro-night', date:'2026-11-28', title:'池袋夜游 II｜周六晚', place:'东京・池袋', cover:'../trips/2026-11-28-ikebukuro-night/img/ikebukuro-westpark.jpg', emoji:'🌃',
      summary:'周六晚电车往返，Co-Pilot 记录到站与回程死线。', status:'done' },
    { dir:'../trips/2026-11-28-kameyama-autumn/', slug:'2026-11-28-kameyama-autumn', date:'2026-11-28', title:'亀山湖红叶游船＋濃溝の滝（原定 11/28）', place:'千叶・君津', cover:'../trips/2026-11-28-kameyama-autumn/img/kameyama-1.jpg', emoji:'🍁',
      summary:'原定 11/28 的版本，因雨顺延到 11/29，保留备查。', status:'done' },
    { dir:'../trips/2026-11-29-kameyama-autumn/', slug:'2026-11-29-kameyama-autumn', date:'2026-11-29', title:'亀山湖红叶游船＋濃溝の滝', place:'千叶・君津', cover:'../trips/2026-11-28-kameyama-autumn/img/kameyama-2.jpg', emoji:'🍁',
      summary:'07:45 出发，濃溝の滝加11:00红叶游船，16:00 前到家。', status:'done' },
    { dir:'../trips/2026-12-05-kawagoe-autumn/', slug:'2026-12-05-kawagoe-autumn', date:'2026-12-05', title:'川越 喜多院红叶＋本丸御殿', place:'埼玉・川越／所沢', cover:'', emoji:'🍂',
      summary:'走外環道到関越道川越IC，喜多院红叶、本丸御殿、所沢航空公园，18:00 到家。', status:'planned' },
    { dir:'../trips/2026-12-05-inage-seaside/', slug:'2026-12-05-inage-seaside', date:'2026-12-05', title:'稲毛海浜公園｜海边轻松半日', place:'千叶・千叶市美浜区', cover:'', emoji:'🌊',
      summary:'只去一个地方：海边午饭看海，累了回车里，14:30 离开。', status:'planned' },
    { dir:'../trips/2027-01-snow-trip/', slug:'2027-01-snow-trip', date:'2027-01-16', title:'冬季滑雪＆温泉', place:'白马／越后汤泽／苗场', cover:'', emoji:'❄️', summary:'占位模板，待填需求后规划。', status:'idea' },
    { dir:'../trips/2027-03-fuji-lakes/', slug:'2027-03-fuji-lakes', date:'2027-03-20', title:'富士五湖・河口湖', place:'山梨・河口湖', cover:'', emoji:'🗻', summary:'占位模板，待填需求后规划。', status:'idea' },
    { dir:'../trips/2027-05-karuizawa-kusatsu/', slug:'2027-05-karuizawa-kusatsu', date:'2027-05-15', title:'轻井泽・草津温泉', place:'长野・群马', cover:'', emoji:'🌿', summary:'占位模板，待填需求后规划。', status:'idea' }
  ],
  /* 期待：每月上/下半月各一个主题活动。drive=从滝不動约单程分钟（概算，出发前用 Google Maps 确认）；walk: 1轻松 2适中。
     q=Wikimedia Commons 检索词（scripts/fetch-spot-photos.py 用来取有授权的实拍照）。 */
  spots: [
    { id:'01a', m:1, h:'上', theme:'初詣', place:'成田山新勝寺', drive:45, walk:2, best:'1/1–1/15', emoji:'⛩️', hook:'新年第一香，参道边走边吃鳗鱼和团子。', q:'Naritasan Shinshoji' },
    { id:'01b', m:1, h:'下', theme:'蝋梅', place:'国営昭和記念公園', drive:75, walk:1, best:'1月中下旬–2月上旬', emoji:'🌼', hook:'冬天最香的黄花，平坦大公园，慢慢逛。', q:'Showa Kinen Park winter wintersweet' },
    { id:'02a', m:2, h:'上', theme:'水仙', place:'鋸南町・江月水仙ロード', drive:80, walk:2, best:'1月上旬–2月上旬', emoji:'🌸', hook:'海边山坡一整片水仙，冬天里的清香。', q:'Kyonan daffodil Nokogiriyama' },
    { id:'02b', m:2, h:'下', theme:'河津桜', place:'新宿御苑', drive:50, walk:1, best:'2月中旬–3月上旬', emoji:'🌸', hook:'比染井吉野早一个月的粉色，草坪长椅随时坐。', q:'Shinjuku Gyoen Kawazu cherry' },
    { id:'03a', m:3, h:'上', theme:'梅まつり', place:'湯島天神', drive:40, walk:1, best:'2月中旬–3月上旬', emoji:'🌺', hook:'白梅红梅配学问之神，参拜加甜酒，一小时搞定。', q:'Yushima Tenjin plum' },
    { id:'03b', m:3, h:'下', theme:'お花見', place:'上野恩賜公園', drive:40, walk:1, best:'3月下旬–4月上旬', emoji:'🌸', hook:'樱花隧道加不忍池，就近有博物馆躲人潮。', q:'Ueno Park cherry blossoms' },
    { id:'04a', m:4, h:'上', theme:'桜と濠', place:'千鳥ヶ淵', drive:45, walk:2, best:'3月底–4月上旬', emoji:'🌸', hook:'樱花垂到护城河面，划船或沿岸慢走。', q:'Chidorigafuchi cherry blossoms' },
    { id:'04b', m:4, h:'下', theme:'チューリップ', place:'佐倉ふるさと広場', drive:50, walk:1, best:'4月中旬', emoji:'🌷', hook:'风车前一大片郁金香，平地轻松拍照。', q:'Sakura Furusato Hiroba tulips windmill' },
    { id:'05a', m:5, h:'上', theme:'藤まつり', place:'亀戸天神社', drive:35, walk:1, best:'4月下旬–5月上旬', emoji:'💜', hook:'紫藤垂在拱桥池面，远处还能看晴空塔。', q:'Kameido Tenjin wisteria' },
    { id:'05b', m:5, h:'下', theme:'バラ', place:'京成バラ園', drive:30, walk:1, best:'5月中旬–下旬', emoji:'🌹', hook:'近到半小时的玫瑰园，香气和长椅都够。', q:'Keisei Rose Garden Yachiyo' },
    { id:'06a', m:6, h:'上', theme:'花菖蒲', place:'水元公園', drive:30, walk:1, best:'6月上–中旬', emoji:'💠', hook:'水边花菖蒲，平坦树荫路，雨后更好看。', q:'Mizumoto Park iris' },
    { id:'06b', m:6, h:'下', theme:'あじさい', place:'本土寺（松戸）', drive:30, walk:2, best:'6月中–下旬', emoji:'💙', hook:'「花之寺」几万株绣球，雨天也上相。', q:'Hondoji Matsudo hydrangea' },
    { id:'07a', m:7, h:'上', theme:'大賀ハス', place:'検見川・大賀ハス', drive:25, walk:1, best:'6月下旬–7月中旬（早晨）', emoji:'🪷', hook:'两千年前的古代莲花，要赶早上看。', q:'Ohga lotus Kemigawa' },
    { id:'07b', m:7, h:'下', theme:'ひまわり', place:'国営昭和記念公園', drive:75, walk:1, best:'7月中–下旬', emoji:'🌻', hook:'向日葵田配蓝天；夏天选早晨，带水带帽。', q:'Showa Kinen Park sunflower' },
    { id:'08a', m:8, h:'上', theme:'花火大会', place:'市川市民納涼花火大会', drive:25, walk:1, best:'8月上旬的周末（每年日期不同）', emoji:'🎆', hook:'江户川河畔的烟火，最近的夏夜大场面。', q:'Ichikawa fireworks Edogawa' },
    { id:'08b', m:8, h:'下', theme:'風鈴', place:'川越・氷川神社', drive:80, walk:1, best:'7月上旬–9月上旬', emoji:'🎐', hook:'两千个风铃叮当作响，夜里还有灯光。', q:'Kawagoe Hikawa Shrine wind chimes' },
    { id:'09a', m:9, h:'上', theme:'萩まつり', place:'向島百花園', drive:35, walk:1, best:'9月中旬', emoji:'🍃', hook:'江户风庭园的萩花隧道，小而安静。', q:'Mukojima Hyakkaen bush clover' },
    { id:'09b', m:9, h:'下', theme:'彼岸花', place:'巾着田（日高）', drive:90, walk:2, best:'9月下旬', emoji:'🔴', hook:'五百万朵红色彼岸花铺满河湾，全年最抢镜。', q:'Kinchakuda higanbana' },
    { id:'10a', m:10, h:'上', theme:'Oktoberfest', place:'日比谷公園（日比谷オクトーバーフェスト）', drive:45, walk:1, best:'每年约 9月底–10月中（以官方为准）', emoji:'🍺', hook:'德国香肠配现场乐队；孕期喝无酒精，吃香肠就够。', q:'Oktoberfest Hibiya Park' },
    { id:'10b', m:10, h:'下', theme:'コスモス', place:'佐倉ふるさと広場', drive:50, walk:1, best:'10月上–中旬', emoji:'🌸', hook:'风车前秋樱随风摇，平坦好走。', q:'Sakura Furusato Hiroba cosmos' },
    { id:'11a', m:11, h:'上', theme:'菊花展', place:'新宿御苑', drive:50, walk:1, best:'11/1–11/15 前后', emoji:'🏵️', hook:'日本传统菊花造型展，园内草坪随处可歇。', q:'Shinjuku Gyoen chrysanthemum' },
    { id:'11b', m:11, h:'下', theme:'紅葉', place:'六義園', drive:45, walk:1, best:'11月下旬–12月上旬', emoji:'🍁', hook:'池畔红叶和夜间点灯，一圈走完不到一小时。', q:'Rikugien autumn leaves' },
    { id:'12a', m:12, h:'上', theme:'イルミネーション', place:'丸の内', drive:40, walk:1, best:'11月底–2月中旬', emoji:'✨', hook:'仲通り两侧一整条香槟色灯光，边走边看。', q:'Marunouchi illumination' },
    { id:'12b', m:12, h:'下', theme:'夜景', place:'海ほたるPA', drive:45, walk:1, best:'冬季日落后', emoji:'🌉', hook:'东京湾中央的夜景，空气干净，富士山有时也露面。', q:'Umihotaru night view' }
  ]
};
