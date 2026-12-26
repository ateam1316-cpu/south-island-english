window.SOUTH_ISLAND_COURSE = {
  schemaVersion: 1,
  stage: 'full-course',
  communicationPriorities: [
    { title: '登機與機場', focus: '報到、託運、登機口與航班變動', terms: [
      ['check-in counter', '報到櫃檯'], ['boarding pass', '登機證'], ['departure gate', '登機口'], ['boarding time', '登機時間'],
      ['checked baggage', '託運行李'], ['carry-on baggage', '隨身行李'], ['baggage allowance', '行李額度'], ['delayed', '延誤的']
    ], staffLine: 'Your departure gate has changed.', staffZh: '你的登機口已經更改。', reply: 'Which gate should I go to now?', replyZh: '我現在應該去哪個登機口？' },
    { title: '轉機', focus: '找航廈、確認行李、轉機時間與錯過航班', terms: [
      ['connecting flight', '轉接航班'], ['transfer desk', '轉機服務櫃檯'], ['terminal', '航廈'], ['layover', '轉機停留時間'],
      ['final destination', '最終目的地'], ['checked through', '行李直掛的'], ['collect', '領取'], ['rebook', '重新訂位／改訂']
    ], staffLine: 'You need to collect your baggage here.', staffZh: '你需要在這裡領取行李。', reply: 'Do I need to check it in again?', replyZh: '我需要重新託運嗎？' },
    { title: '住宿', focus: '預訂、晚到、設備問題、行李寄放與退房', terms: [
      ['reservation', '預訂'], ['availability', '空房／可預訂情況'], ['late check-in', '晚到入住'], ['key collection', '領取鑰匙'],
      ['heating', '暖氣'], ['hot water', '熱水'], ['luggage storage', '行李寄放'], ['check-out', '退房']
    ], staffLine: 'What time will you be arriving?', staffZh: '你預計幾點抵達？', reply: 'We will arrive around nine. How can we collect the key?', replyZh: '我們大約九點到，該怎麼領鑰匙？' },
    { title: '租車', focus: '取還車、押金、自負額、保障、油品與額外費用', terms: [
      ['rental agreement', '租車合約'], ['bond', '保證金／押金'], ['insurance excess', '保險自負額'], ['cover', '保障範圍'],
      ['additional driver', '額外駕駛人'], ['fuel policy', '油量規定'], ['existing damage', '既有車損'], ['return location', '還車地點']
    ], staffLine: 'This cover does not include tyre damage.', staffZh: '這項保障不包含輪胎損壞。', reply: 'What other types of damage are excluded?', replyZh: '還有哪些損壞不在保障範圍內？' },
    { title: '購物與付款', focus: '找商品、尺寸、試穿、付款、收據與退換貨', terms: [
      ['size', '尺寸'], ['in stock', '有現貨的'], ['fitting room', '試衣間'], ['receipt', '收據'],
      ['refund', '退款'], ['exchange', '換貨'], ['contactless payment', '感應付款'], ['surcharge', '附加費']
    ], staffLine: 'Would you like to try a different size?', staffZh: '你想試試別的尺寸嗎？', reply: 'Do you have this in a larger size?', replyZh: '這件有大一點的尺寸嗎？' }
  ],
  weeks: [
    { title: '搭機、轉機與入境', focus: '報到・登機・轉機・行李', days: ['入境時申報物品', '報到、行李額度與託運', '安檢、登機證與找登機口', '登機時間、登機口變更與廣播', '轉機航廈、行李直掛與重新託運', '航班延誤、錯過轉機與櫃檯求助', '週複習：完成登機、轉機與入境對話'] },
    { title: '把租車的細節問清楚', focus: '租車・保險・取還車', days: ['取車時的油量與保險', '讀懂租車合約欄位', '核對車損與拍照紀錄', '詢問保障與不保事項', '加駕駛人與必要文件', '還車地點與逾時規定', '週複習：完成取車對話'] },
    { title: '安心入住與處理問題', focus: '預訂・晚到・設備・退房', days: ['核對預訂姓名、人數與房型', '詢問空房、價格與預訂條件', '晚到與領取鑰匙', '暖氣、熱水、廚房與洗衣', '設備故障、噪音與換房需求', '退房、延後退房與行李寄放', '週複習：和住宿人員完成入住對話'] },
    { title: '購物、付款與退換貨', focus: '商品・尺寸・試穿・收據', days: ['詢問商品位置與庫存', '詢問尺寸、顏色與試穿', '價格、折扣與結帳金額', '感應付款、附加費與付款失敗', '索取收據、購物袋與包裝', '詢問退換貨條件與退款方式', '週複習：從找商品到結帳與換貨'] },
    { title: '餐飲、超市與日常溝通', focus: '點餐・食材・數量與結帳', days: ['內用、外帶與點咖啡', '菜單、份量與配餐', '飲食需求與詢問食材', '超市數量、重量與單位價格', '點錯餐、漏餐與核對帳單', 'Dairy、toilets 與日常問路', '週複習：完成點餐與超市採買對話'] },
    { title: '交通、問路與旅遊櫃檯', focus: '接駁・車站・行李・確認資訊', days: ['詢問機場接駁車與集合點', '確認目的地、票價與下車站', '問路、出口、距離與方向', '詢問行李寄放與服務時間', '購買上網方案與請求設定協助', '電話溝通、拼名字與請對方寫下來', '週複習：聽懂資訊並再次確認'] },
    { title: '四月的天氣與穿著', focus: '秋季・保暖・防水', days: ['下雨時改變步道計畫', '預報中的溫度與風雨', '分層衣物與保暖用品', '濕滑、結冰與山口公告', '詢問行車條件與雪鏈', '日落前完成行程', '週複習：讀秋季天氣通知'] },
    { title: '自駕路標、加油與停車', focus: '讓路・橋梁・油品・繳費', days: ['Keep left、Give way 與 Stop', '單線橋的讓路與通行標示', '施工、繞道、碎石路與道路封閉', '確認油品、加油機號碼與付款', '停車限制、車牌輸入與停車繳費', '道路與步道告示中的危險、距離和時間', '週複習：看懂路標並完成加油與停車'] },
    { title: '預訂與活動變更', focus: '船遊・集合・取消改期', days: ['閱讀活動確認信', '集合時間與接送地點', '行程包含與自備項目', '天氣取消與改期選項', '退款與取消條款', '人數更動與聯絡業者', '週複習：處理一次活動取消'] },
    { title: '車況、求助與身體不適', focus: '道路救援・描述位置・求援', days: ['爆胎、電瓶與儀表警示', '聯絡租車道路救援', '描述位置與行進方向', '描述簡單症狀與求醫需求', '向藥師說明需求與過敏史', '緊急求助與說明所在位置', '週複習：把狀況說清楚'] },
    { title: '旅行問題與協商', focus: '行李・預訂・費用・改期', days: ['行李未到與行李服務櫃檯', '找不到預訂與出示確認信', '核對不明費用與重複扣款', '更改日期、人數與取消預訂', '詢問退款進度與後續聯絡方式', '遺失物品、尋求協助與留下聯絡資料', '週複習：把問題說清楚並確認下一步'] },
    { title: '串起完整的旅行一天', focus: '聽懂問句・回答・主動追問', days: ['登機、轉機與抵達後接駁', '取車、查路況與加油出發', '點餐、購物與退換貨', '詢問步道、天候與活動變更', '晚入住、住宿問題與退房', '還車、行李與回程搭機', '週複習：完成多情境溝通任務'] }
  ],
  finalDays: ['總演練：登機、轉機與入境', '總演練：租車、自駕與加油', '總演練：住宿、購物與餐飲', '總演練：秋季天候、步道與活動', '總演練：取消、救援與求助', '出發前檢核與個人弱點複習'],
  lessons: [
    {
      day: 1, title: '入境時申報物品', subtitle: 'At the airport', setting: 'Christchurch Airport・入境申報',
      goal: '看懂申報詢問，遇到不確定的物品時會開口確認。',
      words: [
        { term: 'declare', meaning: '申報', example: 'I need to declare some food.', translation: '我有一些食物需要申報。' },
        { term: 'outdoor equipment', meaning: '戶外裝備', example: 'I have some outdoor equipment.', translation: '我有一些戶外裝備。' },
        { term: 'unsure', meaning: '不確定的', example: 'I am unsure about this item.', translation: '我不確定這件物品是否需要申報。' },
        { term: 'inspection', meaning: '檢查', example: 'Where is the inspection area?', translation: '檢查區在哪裡？' }
      ],
      passage: 'Welcome to Christchurch. Do you have any food or outdoor equipment? Please declare these items. An officer will check them. If you are unsure about something in your bag, ask a biosecurity officer before you leave the arrivals area. Keep your passport and your declaration ready. Then follow the signs to the inspection area.',
      translation: '歡迎來到基督城。你有攜帶食物或戶外裝備嗎？請申報這些物品，工作人員會進行檢查。如果你不確定行李中的某件物品，請在離開入境區之前詢問生物安全檢查人員。把護照和申報資料準備好，再依照指示前往檢查區。',
      phrase: 'I am not sure. Do I need to declare this?', phraseZh: '我不確定。這個需要申報嗎？',
      questions: [
        { prompt: '對行李中的物品不確定時，應該怎麼辦？', options: ['直接離開機場', '在離開入境區前詢問工作人員', '把物品放在接駁車上'], answer: 1, evidence: 'ask a biosecurity officer before you leave the arrivals area', explanation: 'before you leave 表示「離開之前」；先詢問，再離開。' },
        { prompt: 'inspection area 指的是什麼地方？', options: ['用餐區', '租車櫃檯', '檢查區'], answer: 2, evidence: 'follow the signs to the inspection area', explanation: 'inspection 是檢查，area 是區域；合起來就是檢查區。' }
      ],
      note: '這是原創語言練習。實際申報項目與程序請以 MPI 與入境人員指示為準。',
      source: { title: 'MPI：入境物品申報', url: 'https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz' }
    },
    {
      day: 8, title: '取車時的油量與保險', subtitle: 'Picking up your rental car', setting: '租車櫃檯・合約確認',
      goal: '分清楚保證金與保險自負額，確認油品及還車要求。',
      words: [
        { term: 'bond', meaning: '保證金／押金', example: 'How much is the bond?', translation: '保證金是多少？' },
        { term: 'excess', meaning: '保險自負額', example: 'What is the insurance excess?', translation: '保險自負額是多少？' },
        { term: 'unleaded petrol', meaning: '無鉛汽油', example: 'Does this car use unleaded petrol?', translation: '這輛車使用無鉛汽油嗎？' },
        { term: 'full tank', meaning: '滿油箱', example: 'Should I return it with a full tank?', translation: '還車時需要加滿油嗎？' }
      ],
      passage: 'This car uses unleaded petrol. Please return it with a full tank. Your agreement shows the bond and the insurance excess. They are different amounts. Before you sign, please check the fuel policy and the return location. If you do not understand a charge, ask us to explain it. You can also ask which types of damage your cover includes.',
      translation: '這輛車使用無鉛汽油，還車時請加滿油。你的合約列出了保證金與保險自負額，兩者是不同的金額。簽名前請確認油量規定及還車地點。如果不明白某筆費用，請我們解釋。你也可以詢問保障包含哪些損壞類型。',
      phrase: 'Could you explain the insurance excess, please?', phraseZh: '可以請你解釋保險自負額嗎？',
      questions: [
        { prompt: '根據這份練習說明，還車時需要做什麼？', options: ['把油用完', '將車加滿油', '直接停在任何機場停車場'], answer: 1, evidence: 'Please return it with a full tank.', explanation: 'return it 是還車，with a full tank 是油箱加滿的狀態。' },
        { prompt: 'bond 與 insurance excess 的關係為何？', options: ['完全相同的費用', '兩者都代表油費', '不同的金額與概念'], answer: 2, evidence: 'They are different amounts.', explanation: 'bond 是保證金，excess 是保險自負額，不能互相代換。' }
      ],
      note: '此為虛構租車說明，並非任何公司的條款。油品、保險、保障與還車政策都需依你實際的車輛及合約確認。',
      source: { title: 'NZTA：海外旅客在紐西蘭開車', url: 'https://www.nzta.govt.nz/travelling-on-our-roads/visitors-and-new-residents/visiting-new-zealand' }
    },
    {
      day: 43, title: '下雨時改變步道計畫', subtitle: 'A change of plans', setting: '四月南島・遊客中心',
      goal: '找出天候公告中的風險與建議，說出延後或更改計畫的需求。',
      words: [
        { term: 'forecast', meaning: '天氣預報', example: 'What is the forecast for this afternoon?', translation: '今天下午的天氣預報如何？' },
        { term: 'waterproof', meaning: '防水的', example: 'Bring a waterproof jacket.', translation: '帶一件防水外套。' },
        { term: 'slippery', meaning: '濕滑的', example: 'The track may be slippery.', translation: '步道可能很濕滑。' },
        { term: 'postpone', meaning: '延後', example: 'Can we postpone our walk?', translation: '我們可以延後健行嗎？' }
      ],
      passage: 'The forecast for this afternoon is heavy rain and strong winds. The lakeside track may be slippery, and conditions can change quickly. Bring a warm layer and a waterproof jacket. Ask at the visitor centre for the latest track information. If conditions are poor, postpone your walk or choose a different activity. Do not use an old forecast to plan your day.',
      translation: '今天下午的預報為大雨和強風。湖邊步道可能濕滑，而且環境變化很快。帶一件保暖衣物與防水外套，並到遊客中心詢問最新步道資訊。如果狀況不好，就延後健行或改做其他活動。不要用舊預報規劃當天行程。',
      phrase: 'Is there a safer option for today?', phraseZh: '今天有比較安全的替代選擇嗎？',
      questions: [
        { prompt: '天候不佳時，這份練習通知建議怎麼做？', options: ['照原計畫走完全程', '只帶一把傘就出發', '延後健行或換活動'], answer: 2, evidence: 'postpone your walk or choose a different activity', explanation: 'postpone 是延後；or 提供另一個選項。' },
        { prompt: '應到哪裡詢問最新步道資訊？', options: ['visitor centre', 'petrol station', 'rental counter'], answer: 0, evidence: 'Ask at the visitor centre for the latest track information.', explanation: 'visitor centre 是遊客中心，latest 是最新的。' }
      ],
      note: '這是一份虛構天候通知，並非即時預報。出發前請另外查閱 DOC、MetService 及 NZTA 的最新公告。',
      source: { title: 'DOC：步道與保育區公告', url: 'https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/alerts/' }
    }
  ],
  tripPhrases: [
    ['聽不懂時', 'Could you say that again more slowly, please?', '可以請你再說一次，慢一點嗎？'],
    ['確認理解', 'Do you mean we should come back at three?', '你的意思是我們應該三點回來嗎？'],
    ['請對方寫下來', 'Could you write that down, please?', '可以請你寫下來嗎？'],
    ['確認車輛油品', 'Which fuel does this car use?', '這輛車應該加哪種油？'],
    ['詢問替代方案', 'Is there another option for today?', '今天有其他選擇嗎？'],
    ['說明所在位置', 'I am near the entrance to the car park.', '我在停車場入口附近。'],
    ['確認登機口', 'Has the departure gate changed?', '登機口有更改嗎？'],
    ['轉機確認行李', 'Is my baggage checked through to Christchurch?', '我的行李有直掛到基督城嗎？'],
    ['晚到入住', 'We will arrive around nine. How can we collect the key?', '我們大約九點到，該怎麼領鑰匙？'],
    ['確認租車保障', 'Does this cover include tyre damage?', '這項保障包含輪胎損壞嗎？'],
    ['購物詢問尺寸', 'Do you have this in a larger size?', '這件有大一點的尺寸嗎？'],
    ['詢問退換貨條件', 'What is your return policy for this item?', '這件商品的退換貨規定是什麼？']
  ]
};

// Each turn supplies a vocabulary card, its example and the corresponding translation.
// The phrase and the evidence for each question refer to zero-based turn indices.
(() => {
  const course = window.SOUTH_ISLAND_COURSE;
  const titles = course.weeks.flatMap(week => week.days).concat(course.finalDays);
  function add(day, subtitle, goal, phraseIndex, turns, quiz) {
    const words = turns.map(([term, meaning, example, translation]) => ({ term, meaning, example, translation }));
    const phrase = words[phraseIndex];
    const questions = quiz.map(([index, prompt, options, answer]) => {
      const clue = words[index];
      return { prompt, options, answer, evidence: clue.example,
        explanation: clue.translation + '（' + clue.term + '：' + clue.meaning + '）' };
    });
    course.lessons.push({
      day, title: titles[day - 1], subtitle, goal, words, questions,
      setting: course.weeks[Math.floor((day - 1) / 7)]?.title || '出發前總演練',
      passage: words.map(w => w.example).join('\n'),
      translation: words.map(w => w.translation).join('\n'),
      phrase: phrase.example, phraseZh: phrase.translation,
      note: day === 69 ? '紐西蘭緊急電話為 111。這是模擬對話，請勿撥號練習。遇到緊急狀況時請提供真實位置，並依接線人員指示行動。'
        : '本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。'
    });
  }

  add(2, "Checking in", "問清楚免費託運的重量，再決定怎麼整理行李。", 0, [
    ["baggage allowance", "行李額度", "What is my checked baggage allowance?", "我的託運行李額度是多少？"],
    ["limit", "上限", "Your ticket covers one bag with a limit of twenty kilos.", "你的票可免費託運一件，上限二十公斤。"],
    ["overweight", "超重", "My bag is two kilos overweight. Can I take something out?", "我的行李超重兩公斤，可以拿一些東西出來嗎？"],
    ["scales", "磅秤", "Of course. Please put it back on the scales afterwards.", "當然可以，整理完請再放回磅秤上。"]
  ], [
    [1, "一件可免費託運幾公斤？", ["22", "2", "20"], 2],
    [3, "整理後還得做什麼？", ["換機票", "去登機", "重新秤重"], 2]
  ]);

  add(3, "Finding the gate", "聽懂安檢後的方向，找到正確登機口。", 0, [
    ["boarding pass", "登機證", "Do I need my boarding pass here?", "這裡需要我的登機證嗎？"],
    ["security", "安檢", "Yes, please scan it before you go through security.", "是的，過安檢前請先掃描。"],
    ["gate", "登機口", "How do I get to gate twelve from there?", "從那裡怎麼去十二號登機口？"],
    ["past", "經過", "Turn right just past the bookshop and follow the blue signs.", "剛過書店就右轉，沿著藍色標示走。"]
  ], [
    [1, "何時掃描登機證？", ["買書時", "安檢前", "登機後"], 1],
    [3, "過書店後怎麼走？", ["左轉", "直走到底", "右轉"], 2]
  ]);

  add(4, "A gate change", "分辨原登機口、新登機口與起飛時間。", 0, [
    ["announcement", "廣播", "I missed the announcement. Are we still at gate nine?", "我沒聽到廣播，還是在九號登機口嗎？"],
    ["moved to", "移至", "No, our flight has moved to gate fifteen.", "不是，我們的班機改到十五號登機口了。"],
    ["departure time", "起飛時間", "Has the departure time changed too?", "起飛時間也改了嗎？"],
    ["Boarding", "登機", "No, we still leave at six. Boarding starts at five thirty.", "沒有，仍是六點起飛。五點半開始登機。"]
  ], [
    [1, "現在該去哪個登機口？", ["6", "15", "9"], 1],
    [3, "幾點開始登機？", ["六點半", "五點半", "六點"], 1]
  ]);

  add(5, "Through to Christchurch", "轉機前確認行李標籤和換航廈的方式。", 2, [
    ["checked through", "直掛", "Is my bag checked through to Christchurch?", "我的行李有直掛到基督城嗎？"],
    ["recheck", "重新託運", "No, collect it here and recheck it for your next flight.", "沒有，請在這裡領出，再為下一段航班重新託運。"],
    ["domestic terminal", "國內線航廈", "How do I get to the domestic terminal?", "我要怎麼去國內線航廈？"],
    ["transfer bus", "轉乘巴士", "Take the free transfer bus outside door three.", "到三號門外搭免費接駁巴士。"]
  ], [
    [1, "這次轉機要怎麼處理行李？", ["留在機上", "領回再託運", "直接等到終點"], 1],
    [3, "在哪裡搭接駁車？", ["三樓", "三號門外", "三號登機口"], 1]
  ]);

  add(6, "A missed connection", "因延誤錯過班機時，問清改搭的班次。", 2, [
    ["delayed", "延誤", "My first flight was delayed. I missed my connection to Queenstown.", "我的第一段航班延誤了，沒趕上飛往皇后鎮的班機。"],
    ["transfer desk", "轉機櫃檯", "The transfer desk can help. It's opposite the café.", "轉機櫃檯可以幫忙，就在咖啡店對面。"],
    ["rebook", "改訂", "Could you rebook me on the next flight?", "可以幫我改訂下一班嗎？"],
    ["available", "可提供的", "The noon flight is full, but a seat is available at four.", "中午那班客滿了，不過四點那班還有位子。"]
  ], [
    [1, "要去哪裡求助？", ["咖啡店裡", "咖啡店對面", "出口旁"], 1],
    [3, "哪班還有位子？", ["中午十二點", "下午四點", "早上六點"], 1]
  ]);

  add(7, "From check-in to arrivals", "分別扮演報到人員和入境旅客，說出轉機與申報需求。", 2, [
    ["window seat", "靠窗座位", "Could I have a window seat on both flights?", "兩段航班都能給我靠窗的位子嗎？"],
    ["connecting flight", "轉接航班", "Only on the second one. Check the screen for your connecting flight in Sydney.", "只有第二段可以。在雪梨請看螢幕確認轉接航班。"],
    ["declare", "申報", "We've landed in Christchurch. Where can I declare these snacks?", "我們到基督城了。這些零食要去哪裡申報？"],
    ["inspection", "檢查", "Speak to the officer by the inspection sign and show your declaration.", "請找檢查標誌旁的人員，出示申報資料。"]
  ], [
    [1, "哪一段有靠窗座位？", ["兩段都有", "第二段", "第一段"], 1],
    [3, "誰能協助確認零食申報？", ["檢查標誌旁的人員", "登機口人員", "接駁車司機"], 0]
  ]);

  add(9, "Reading the agreement", "簽約前核對駕駛、租期和里程限制。", 0, [
    ["rental agreement", "租車合約", "Where do I put my name on the rental agreement?", "租車合約上哪裡填名字？"],
    ["main driver", "主要駕駛人", "Under main driver. The dates beside it cover five days.", "填在主要駕駛人欄位，旁邊的日期涵蓋五天。"],
    ["unlimited kilometres", "不限里程", "Does this rate include unlimited kilometres?", "這個費率包含不限里程嗎？"],
    ["sign", "簽名", "Yes. Please check the return date before you sign.", "包含。簽名前請核對還車日期。"]
  ], [
    [1, "租期有多長？", ["五週", "三天", "五天"], 2],
    [3, "簽名前要再確認什麼？", ["還車日期", "油品", "航班"], 0]
  ]);

  add(10, "Before driving away", "把取車前就有的刮痕記在車況表上。", 2, [
    ["scratch", "刮痕", "There's a scratch on the left rear door.", "左後車門上有一道刮痕。"],
    ["condition report", "車況表", "I see it. It's missing from the condition report.", "我看到了，車況表上漏記了。"],
    ["mark", "標記", "Could you mark it on the diagram while I take a photo?", "我拍照時，可以請你在圖上標出來嗎？"],
    ["copy", "副本", "Done. I'll email you a copy before you leave.", "標好了，你離開前我會寄一份副本到你的信箱。"]
  ], [
    [0, "刮痕在哪裡？", ["左後車門", "後車廂", "右前車門"], 0],
    [3, "如何收到更新的車況表？", ["電子郵件", "簡訊連結", "郵寄紙本"], 0]
  ]);

  add(11, "What's covered?", "問出輪胎和擋風玻璃是否分別受保障。", 2, [
    ["cover", "保障", "Does the basic cover include damage to the windscreen?", "基本保障包含擋風玻璃損壞嗎？"],
    ["tyre damage", "輪胎損壞", "Yes, but tyre damage is excluded from this plan.", "包含，但這個方案不保輪胎損壞。"],
    ["add-on", "加購項目", "Is there an add-on for that?", "有針對這部分的加購方案嗎？"],
    ["exclusions", "除外事項", "Yes. Check the exclusions on page three before you decide.", "有，決定前先看第三頁的除外事項。"]
  ], [
    [1, "這個基本方案不保什麼？", ["兩者都不保", "輪胎損壞", "擋風玻璃損壞"], 1],
    [3, "哪一頁有除外事項？", ["第二頁", "第一頁", "第三頁"], 2]
  ]);

  add(12, "Sharing the driving", "替同行者登記，聽懂需要哪些文件。", 2, [
    ["additional driver", "額外駕駛人", "Can I list my sister as an additional driver?", "能把我妹妹列為額外駕駛人嗎？"],
    ["original licence", "駕照正本", "Yes, we need to see her original licence and a translation.", "可以，我們要看她的駕照正本和譯本。"],
    ["in person", "本人親自", "Does she need to come to the counter in person?", "需要她本人親自到櫃檯嗎？"],
    ["take the wheel", "接手開車", "Yes, she must sign the form before she can take the wheel.", "需要，她必須先簽表格才能接手開車。"]
  ], [
    [1, "櫃檯要求看什麼？", ["訂房單", "只有譯本", "駕照正本與譯本"], 2],
    [3, "妹妹何時才能接手開車？", ["抵達機場前", "簽完表格後", "口頭告知後"], 1]
  ]);

  add(13, "Returning late", "確認還車分店與遲還費用的起算時間。", 2, [
    ["depot", "租車站", "Is the airport depot open after six?", "機場租車站六點後還開著嗎？"],
    ["due back", "應歸還", "Yes, until eight. Your car is due back at six, though.", "有，開到八點。不過你的車六點就該還了。"],
    ["late fee", "逾時費", "Is there a late fee if I arrive at seven?", "如果七點到會收逾時費嗎？"],
    ["extension", "延長租期", "Yes. Call us before six to ask for an extension.", "會。請在六點前打電話詢問延長租期。"]
  ], [
    [1, "合約約定幾點還車？", ["六點", "七點", "八點"], 0],
    [3, "預計晚到應如何處理？", ["直接延到隔天", "六點前打電話", "八點後留言"], 1]
  ]);

  add(14, "At the rental desk", "輪流練習確認押金、油量與舊車損。", 2, [
    ["bond", "押金", "How much is the bond for this car?", "這輛車的押金是多少？"],
    ["full tank", "滿油箱", "We’ll hold three hundred dollars on your card. Please return the car with a full tank.", "會在你的卡上預扣三百元。還車時請把油加滿。"],
    ["dent", "凹痕", "Could we check this dent above the wheel together?", "可以一起確認輪子上方這處凹痕嗎？"],
    ["condition report", "車況表", "It's already on the condition report. Here's your copy.", "已經記在車況表上了，這是你的副本。"]
  ], [
    [1, "還車時油量要多少？", ["一半", "加滿", "四分之一"], 1],
    [3, "凹痕目前如何處理？", ["等還車才記錄", "已記錄", "已修好"], 1]
  ]);

  add(15, "A room for two", "區分兩張單人床和一張雙人床。", 0, [
    ["booking", "預訂", "I have a booking under Chen for two adults.", "我姓陳，訂了兩位成人的房間。"],
    ["double room", "一張雙人床的房間", "I have you down for a double room for three nights.", "我這裡登記的是一張雙人床，住三晚。"],
    ["twin room", "兩張單人床的房間", "We requested a twin room. Could you check again?", "我們要的是兩張單人床，可以再查一下嗎？"],
    ["single beds", "單人床", "You're right. Room six has two single beds.", "你說得對。六號房有兩張單人床。"]
  ], [
    [1, "預計住多久？", ["三晚", "兩晚", "六晚"], 0],
    [3, "六號房是哪種配置？", ["一張雙人床", "一張單人床", "兩張單人床"], 2]
  ]);

  add(16, "A vacancy tonight", "確認房價是按房還是按人計算。", 2, [
    ["vacancies", "空房", "Do you have any vacancies for tonight?", "今晚有空房嗎？"],
    ["nightly rate", "每晚房價", "One studio is left at a nightly rate of a hundred and sixty dollars.", "還有一間套房，每晚一百六十元。"],
    ["per person", "每人", "Is that per person or for the whole room?", "這是每人價格還是整間的價格？"],
    ["payment in advance", "預先付款", "It's for the room. We require payment in advance to secure it.", "是整間的價格，需預付才能保留。"]
  ], [
    [1, "剩下幾間套房？", ["兩間", "一間", "沒有"], 1],
    [3, "如何保留房間？", ["只留名字", "先付款", "抵達後再付"], 1]
  ]);

  add(17, "After reception closes", "晚到時問清門鎖密碼會寄到哪裡。", 2, [
    ["reception", "接待櫃檯", "Our flight lands at nine. Will reception still be open?", "我們九點才降落，櫃檯還開著嗎？"],
    ["lockbox", "鑰匙保管盒", "We close at eight, but there's a lockbox beside the front door.", "八點就關了，不過正門旁有鑰匙盒。"],
    ["access code", "開鎖密碼", "How will I get the access code?", "我會怎麼收到開鎖密碼？"],
    ["text", "傳簡訊給", "We'll text you the code on the morning of your arrival.", "入住當天早上我們會傳簡訊給你。"]
  ], [
    [1, "鑰匙盒在哪裡？", ["車庫後面", "正門旁", "房間內"], 1],
    [3, "何時會收到密碼？", ["入住當天早上", "入住前一晚", "隔天退房時"], 0]
  ]);

  add(18, "A chilly evening", "詢問暖氣、熱水與共用設備。", 0, [
    ["heater", "暖氣機", "How do I turn on the heater in my room?", "房間的暖氣怎麼開？"],
    ["hot water", "熱水", "Use the wall switch. The hot water may take a minute too.", "用牆上的開關。熱水也可能要等一分鐘。"],
    ["laundry", "洗衣房", "Where is the laundry? I need to dry a jacket.", "洗衣房在哪裡？我想烘一件外套。"],
    ["shared kitchen", "共用廚房", "It's behind the shared kitchen and closes at nine.", "在共用廚房後方，九點關門。"]
  ], [
    [1, "暖氣用什麼開啟？", ["牆上開關", "床邊遙控器", "房卡"], 0],
    [3, "洗衣房在哪裡？", ["共用廚房後方", "浴室旁", "櫃檯樓上"], 0]
  ]);

  add(19, "A noisy fan", "說明設備問題，禮貌要求換房。", 2, [
    ["fan", "排風扇", "The bathroom fan won't turn off. We can't sleep.", "浴室的排風扇關不掉，我們沒辦法睡。"],
    ["maintenance team", "維修人員", "I'm sorry. Our maintenance team won't be here until tomorrow.", "很抱歉，維修人員明天才會來。"],
    ["switch rooms", "換房", "Could we switch rooms tonight instead?", "那今晚可以讓我們換房嗎？"],
    ["quieter", "比較安靜的", "Yes, there's a quieter room across the courtyard.", "可以，中庭對面有間比較安靜的房間。"]
  ], [
    [1, "維修人員何時到？", ["下週", "明天", "今晚"], 1],
    [3, "替代房間在哪裡？", ["中庭對面", "正樓上", "隔壁街"], 0]
  ]);

  add(20, "A few extra hours", "分清退房期限和行李最晚領取時間。", 2, [
    ["late checkout", "延後退房", "Could we have a late checkout at noon?", "我們能延到中午退房嗎？"],
    ["latest", "最晚", "We can offer eleven at the latest. Another guest is arriving early.", "最晚只能到十一點，下一位客人會提早到。"],
    ["leave our bags", "寄放行李", "Can we leave our bags here after checkout?", "退房後行李可以寄放在這裡嗎？"],
    ["pick them up", "取回它們", "Yes, please pick them up by five this afternoon.", "可以，請最晚今天下午五點取回。"]
  ], [
    [1, "最晚幾點退房？", ["下午五點", "十一點", "中午十二點"], 1],
    [3, "下午五點前要做什麼？", ["預訂房間", "辦理入住", "取回行李"], 2]
  ]);

  add(21, "Checking in by phone", "用電話核對晚到安排並追問設備問題。", 2, [
    ["late arrival", "晚到", "I'm calling about a late arrival for the twin room under Lin.", "我姓林，打來確認雙床房的晚到安排。"],
    ["lockbox", "鑰匙保管盒", "Your key is in the lockbox marked seven, beside reception.", "鑰匙在櫃檯旁標有七號的鑰匙盒。"],
    ["heater", "暖氣機", "Who can I call if the heater isn't working?", "如果暖氣不能用，我可以打給誰？"],
    ["after-hours number", "非營業時間電話", "Use the after-hours number printed on your key ring.", "請打鑰匙圈上印的非營業時間電話。"]
  ], [
    [1, "要開哪個鑰匙盒？", ["一號", "林先生隔壁的", "七號"], 2],
    [3, "哪裡找得到求助電話？", ["鑰匙圈", "暖氣背面", "大門上"], 0]
  ]);

  add(22, "Looking for socks", "問清貨架位置以及缺貨時的選擇。", 2, [
    ["aisle", "走道", "Which aisle are the walking socks in?", "健行襪在第幾條走道？"],
    ["shelf", "層架", "Aisle four, on the bottom shelf.", "第四條走道，最下面那層。"],
    ["in stock", "有現貨", "Do you have any black wool socks in stock?", "黑色羊毛款有現貨嗎？"],
    ["sold out", "售罄", "Black has sold out, but we still have grey.", "黑色賣完了，還有灰色。"]
  ], [
    [1, "健行襪放哪一層？", ["最上面", "中間", "最下面"], 2],
    [3, "哪種顏色還有貨？", ["灰色", "白色", "黑色"], 0]
  ]);

  add(23, "Trying on a jacket", "用顏色和尺寸描述想試穿的外套。", 2, [
    ["try on", "試穿", "Could I try on the green jacket in a medium?", "能試穿綠色的中號外套嗎？"],
    ["fitting rooms", "試衣間", "Certainly. The fitting rooms are just behind you.", "當然，試衣間就在你身後。"],
    ["sleeves", "袖子", "The sleeves are a bit short. Do you have a large?", "袖子有點短，有大號嗎？"],
    ["size", "尺寸", "Only in navy. Would you like to see that size?", "大號只有深藍色，要看看那個尺寸嗎？"]
  ], [
    [2, "為什麼想換大號？", ["衣服太長", "領口太大", "袖子太短"], 2],
    [3, "大號有什麼顏色？", ["綠色", "紅色", "深藍色"], 2]
  ]);

  add(24, "The sale price", "確認折扣是否已經計入結帳金額。", 2, [
    ["discount", "折扣", "Is the discount on these gloves still valid?", "這副手套還有折扣嗎？"],
    ["price tag", "價籤", "Yes, the price tag says fifty, but they're twenty per cent off.", "有，標價五十元，現在打八折。"],
    ["total", "總額", "So is forty dollars the total for one pair?", "所以一副總共是四十元嗎？"],
    ["till", "收銀機", "That's right. The saving already shows on the till.", "沒錯，收銀機上已經顯示折抵金額。"]
  ], [
    [1, "折扣前多少錢？", ["二十元", "四十元", "五十元"], 2],
    [2, "顧客確認的實付金額是多少？", ["十元", "四十元", "五十元"], 1]
  ]);

  add(25, "When tapping fails", "先問刷卡費，再聽懂感應失敗後的步驟。", 2, [
    ["surcharge", "附加費", "Is there a surcharge for using this card?", "用這張卡要收附加費嗎？"],
    ["tap", "感應", "No. You can tap it on the reader now.", "不用。現在可以把卡靠近讀卡機感應。"],
    ["declined", "交易遭拒", "It says declined. Did the payment go through?", "螢幕顯示交易遭拒，有付款成功嗎？"],
    ["insert", "插入", "No payment went through. Please insert the card and enter your PIN.", "沒有扣款，請插卡並輸入密碼。"]
  ], [
    [1, "使用這張卡的附加費是多少？", ["一元", "不收費", "百分之二"], 1],
    [3, "下一步怎麼付？", ["插卡輸入密碼", "再感應兩次", "簽收據"], 0]
  ]);

  add(26, "A fragile gift", "請店員分開包裝易碎品並索取收據。", 2, [
    ["wrap", "包裝", "Could you wrap these two mugs separately?", "可以把這兩個馬克杯分開包嗎？"],
    ["fragile", "易碎的", "Of course. I'll use extra paper because they're fragile.", "當然，杯子易碎，我會多用些紙。"],
    ["receipt", "收據", "May I have a paper receipt as well?", "也可以給我紙本收據嗎？"],
    ["shopping bag", "購物袋", "Here you are. I put it inside your shopping bag.", "給你，我把它放在你的購物袋裡了。"]
  ], [
    [0, "兩個杯子要怎麼包？", ["分開包", "綁在一起", "不用包"], 0],
    [3, "收據放在哪裡？", ["收銀機旁", "杯子底下", "購物袋裡"], 2]
  ]);

  add(27, "Changing my mind", "問清改變心意時能否退現金。", 2, [
    ["return policy", "退貨規定", "What's your return policy if I change my mind?", "如果我改變心意，你們的退貨規定是什麼？"],
    ["unused", "未使用的", "Bring it back unused with the receipt within fourteen days.", "十四天內帶著收據，把未使用的商品拿回來。"],
    ["refund", "退款", "Would I get a refund on my card?", "款項會退回我的卡裡嗎？"],
    ["store credit", "店內購物金", "For a change of mind we offer store credit only.", "如果只是改變心意，我們只提供店內購物金。"]
  ], [
    [1, "需在多久內帶回商品？", ["十四天", "四十天", "七天"], 0],
    [3, "這家店因改變心意提供什麼？", ["店內購物金", "現金", "刷退"], 0]
  ]);

  add(28, "Back to the shop", "先核對購買紀錄，再說明換貨需求。", 2, [
    ["checkout", "結帳櫃檯", "I bought these boots at the checkout upstairs yesterday.", "我昨天在樓上的結帳櫃檯買了這雙靴子。"],
    ["receipt", "收據", "Do you have the receipt and the original box?", "你有收據和原來的盒子嗎？"],
    ["exchange", "換貨", "Here they are. Could I exchange them for a smaller pair?", "都在這裡。能換小一號的嗎？"],
    ["in stock", "有現貨", "Yes. We have your size in stock downstairs at the same price.", "可以，樓下有你的尺寸，價格相同。"]
  ], [
    [1, "店員要看哪兩樣東西？", ["收據和購物袋", "護照和信用卡", "收據和原盒"], 2],
    [3, "要去哪裡拿較小的靴子？", ["隔壁分店", "樓上", "樓下"], 2]
  ]);

  add(29, "Coffee to go", "點一杯指定奶類和尺寸的外帶咖啡。", 0, [
    ["flat white", "馥列白咖啡", "Could I get a small flat white, please?", "請給我一杯小杯馥列白。"],
    ["have here", "內用", "Is that to have here or take away?", "內用還是外帶？"],
    ["take away", "外帶", "To take away, please. Can I have oat milk?", "外帶，請問可以換燕麥奶嗎？"],
    ["extra", "額外的", "Sure. That's fifty cents extra.", "可以，要多付五角。"]
  ], [
    [2, "客人要在哪裡喝？", ["店內喝", "還沒決定", "帶走喝"], 2],
    [3, "換奶要加多少？", ["免費", "五元", "五角"], 2]
  ]);

  add(30, "Lunch for two", "問主餐份量，分辨附餐與加點。", 2, [
    ["share", "分食", "Is the fish platter big enough to share?", "這份魚拼盤夠分著吃嗎？"],
    ["portion", "份量", "Yes, it's a generous portion for two people.", "夠，兩個人吃份量很足。"],
    ["come with", "附帶", "Does it come with chips or salad?", "有附薯條或沙拉嗎？"],
    ["side dish", "配菜", "Salad is included. Chips are a separate side dish.", "有附沙拉，薯條要另外點。"]
  ], [
    [1, "拼盤建議幾人吃？", ["兩人", "一人", "四人"], 0],
    [3, "哪樣需要另外點？", ["沙拉", "薯條", "魚"], 1]
  ]);

  add(31, "Asking about nuts", "清楚說出食物過敏，追問醬汁和製作環境。", 2, [
    ["peanut allergy", "花生過敏", "I have a severe peanut allergy. Could you check the sauce?", "我對花生嚴重過敏，能幫我確認醬汁嗎？"],
    ["ingredients", "食材", "I'll ask the chef to check the ingredients.", "我會請廚師確認食材。"],
    ["cross-contact", "過敏原交叉接觸", "Is there a risk of cross-contact in the kitchen?", "廚房有過敏原交叉接觸的風險嗎？"],
    ["shared equipment", "共用設備", "Yes, we use shared equipment. We can't guarantee it's safe for you.", "有，我們共用設備，無法保證你吃了安全。"]
  ], [
    [0, "客人特別想確認什麼？", ["甜點", "飲料", "醬汁"], 2],
    [3, "為什麼無法保證安全？", ["廚師休假", "共用設備", "菜單換了"], 1]
  ]);

  add(32, "Comparing apples", "先聽計價單位，再決定要買多少。", 0, [
    ["per kilo", "每公斤", "Are these apples priced per kilo or per bag?", "蘋果是按公斤還是按袋計價？"],
    ["loose", "散裝的", "The loose ones are four dollars a kilo.", "散裝的一公斤四元。"],
    ["weigh", "重達", "How much does this bag weigh?", "這一袋有多重？"],
    ["unit price", "單價", "Two kilos for six dollars. The unit price is lower.", "兩公斤六元，單價比較低。"]
  ], [
    [1, "散裝一公斤多少錢？", ["兩元", "四元", "六元"], 1],
    [3, "哪種平均每公斤較便宜？", ["袋裝", "一樣", "散裝"], 0]
  ]);

  add(33, "Something missing", "指出漏送和多算的餐點，確認更正方式。", 2, [
    ["missing", "漏掉的", "Our soup is missing, and we ordered tea instead of coffee.", "我們的湯還沒來，而且點的是茶，不是咖啡。"],
    ["replace", "更換", "Sorry, I'll replace the coffee and bring your soup now.", "抱歉，我馬上換掉咖啡並把湯送來。"],
    ["bill", "帳單", "Could you check the bill? It lists two soups.", "可以查一下帳單嗎？上面列了兩份湯。"],
    ["take off", "扣掉", "I'll take off the second one. You only ordered one.", "我會扣掉第二份，你們只點了一份。"]
  ], [
    [0, "客人原本點了什麼飲料？", ["果汁", "咖啡", "茶"], 2],
    [3, "最後要付幾份湯的錢？", ["三份", "兩份", "一份"], 2]
  ]);

  add(34, "Around the corner", "聽懂紐西蘭人說的 dairy，沿路找公共廁所。", 2, [
    ["dairy", "社區便利商店", "Is there a dairy nearby where I can buy some milk?", "附近有可以買牛奶的小商店嗎？"],
    ["corner", "街角", "There's one on the corner next to the bakery.", "街角有一家，就在麵包店旁。"],
    ["toilets", "廁所", "Are there any public toilets near there?", "那附近有公共廁所嗎？"],
    ["opposite", "在對面", "Yes, opposite the bakery, inside the park.", "有，在麵包店對面的公園裡。"]
  ], [
    [1, "小商店在哪裡？", ["公園裡", "麵包店樓上", "麵包店旁"], 2],
    [3, "公共廁所在哪裡？", ["麵包店內", "便利商店內", "公園裡"], 2]
  ]);

  add(35, "A picnic lunch", "先在咖啡店點外帶，再去超市算採買份量。", 2, [
    ["take away", "外帶", "Can we get two sandwiches to take away without butter?", "我們可以外帶兩份不加奶油的三明治嗎？"],
    ["wrap", "包裝", "Sure. I'll wrap them separately for your picnic.", "可以，我會分開包好方便你們野餐。"],
    ["kilo", "公斤", "At the supermarket, shall we get half a kilo of grapes?", "到了超市，我們買半公斤葡萄好嗎？"],
    ["bunch", "串", "Let's get one small bunch instead. We already have apples.", "改買一小串就好，我們已經有蘋果了。"]
  ], [
    [0, "三明治不要加什麼？", ["奶油", "番茄", "雞蛋"], 0],
    [3, "最後提議買多少葡萄？", ["兩袋", "一公斤", "一小串"], 2]
  ]);

  add(36, "The airport shuttle", "找出接駁車的候車點與班距。", 2, [
    ["shuttle", "接駁車", "Where can I catch the shuttle to the hotel?", "往飯店的接駁車在哪裡搭？"],
    ["meeting point", "集合點", "The meeting point is outside arrivals, beside the clock.", "集合點在入境大廳外的時鐘旁。"],
    ["often", "多常", "How often does it run in the evening?", "晚上多久一班？"],
    ["half hour", "半小時", "Every half hour until ten. The next one leaves at eight.", "每半小時一班，到十點。下一班八點開。"]
  ], [
    [1, "要在哪個地標旁等？", ["售票機", "噴水池", "時鐘"], 2],
    [3, "晚上班距多久？", ["十分鐘", "三十分鐘", "一小時"], 1]
  ]);

  add(37, "The right stop", "問清票價，再請司機提醒下車。", 2, [
    ["town centre", "市中心", "Does this bus go to the town centre?", "這班公車到市中心嗎？"],
    ["fare", "票價", "Yes, the adult fare is five dollars each way.", "有，成人單程五元。"],
    ["get off", "下車", "Could you tell me when to get off for the museum?", "去博物館的話，能告訴我何時下車嗎？"],
    ["stop", "車站", "I'll call out your stop just after we cross the river.", "過河後我就會喊你的站名。"]
  ], [
    [1, "成人單程多少錢？", ["五元", "三元", "十元"], 0],
    [3, "司機何時會提醒？", ["到終點才提醒", "過河後", "過河前"], 1]
  ]);

  add(38, "On foot", "依出口、方位和距離找到旅遊中心。", 2, [
    ["exit", "出口", "Which exit leads to the visitor centre?", "哪個出口通往旅遊中心？"],
    ["straight ahead", "直走", "Take the west exit and walk straight ahead for two blocks.", "走西出口，再直走兩個街區。"],
    ["traffic lights", "紅綠燈", "Do I turn at the traffic lights?", "我要在紅綠燈那裡轉彎嗎？"],
    ["metres", "公尺", "Yes, turn left. It's about fifty metres along on your right.", "對，左轉，再走約五十公尺就會在右手邊看到。"]
  ], [
    [1, "要走哪個出口？", ["西", "東", "南"], 0],
    [3, "在紅綠燈要往哪邊轉？", ["左轉", "右轉", "迴轉"], 0]
  ]);

  add(39, "A bag for the day", "確認大型行李可寄放的位置與時間。", 2, [
    ["locker", "置物櫃", "Will this suitcase fit in a locker?", "這個行李箱放得進置物櫃嗎？"],
    ["luggage storage", "行李寄放處", "It's too large. Try the staffed luggage storage upstairs.", "太大了。試試樓上有人服務的行李寄放處。"],
    ["opening hours", "營業時間", "What are your opening hours on Sundays?", "星期天的營業時間是幾點到幾點？"],
    ["claim ticket", "領取憑證", "Nine to four. Keep your claim ticket for collection.", "九點到四點，請保留取件憑證。"]
  ], [
    [1, "大型行李可以寄在哪裡？", ["樓上寄放處", "小置物櫃", "地下室"], 0],
    [3, "週日幾點關門？", ["晚上九點", "下午四點", "下午五點"], 1]
  ]);

  add(40, "Staying connected", "問清流量、效期和設定方式。", 2, [
    ["data", "行動數據流量", "How much data comes with the travel SIM?", "這張旅遊卡有多少流量？"],
    ["valid", "有效的", "Ten gigabytes, valid for thirty days from activation.", "十 GB，啟用起三十天有效。"],
    ["set up", "設定", "Could you help me set up my phone before I leave?", "離開前能幫我設定手機嗎？"],
    ["connection", "連線", "Yes, let's switch off Wi-Fi and test the mobile connection.", "可以，我們先關掉 Wi-Fi，測試行動網路連線。"]
  ], [
    [1, "從啟用算起可用多久？", ["三天", "十天", "三十天"], 2],
    [3, "測試行動網路前先做什麼？", ["移除卡片", "關機", "關閉 Wi-Fi"], 2]
  ]);

  add(41, "Over the phone", "用字母和代表字拼姓氏，再請對方以文字確認。", 2, [
    ["spell", "拼出", "Could you spell your surname for me?", "可以拼一下你的姓嗎？"],
    ["as in", "例如某字的開頭字母", "Lin. L as in London, I as in India, N as in November.", "林，London 的 L、India 的 I、November 的 N。"],
    ["write down", "寫下", "Could you write down the pickup address and send it to me?", "可以寫下接送地址傳給我嗎？"],
    ["reference number", "預訂編號", "I'll send the address and your reference number by text.", "我會用簡訊傳地址和預訂編號。"]
  ], [
    [1, "姓氏最後一個字母是什麼？", ["M", "N", "L"], 1],
    [3, "除了地址還會收到什麼？", ["司機照片", "預訂編號", "地圖"], 1]
  ]);

  add(42, "Let me check", "練習複誦時間和地點，找出聽錯的數字。", 2, [
    ["confirm", "確認", "Let me confirm the shuttle time. Did you say eight fifty?", "我確認一下接駁時間，你說八點五十分嗎？"],
    ["quarter past", "過一刻", "Eight fifteen, a quarter past eight. Please be there ten minutes early.", "八點十五分，八點一刻。請提早十分鐘到。"],
    ["meeting point", "集合點", "Is the meeting point still the main entrance?", "集合點還是正門嗎？"],
    ["exit", "出口", "No, use the east exit by the taxi rank.", "不是，請到計程車排班區旁的東出口。"]
  ], [
    [1, "接駁車幾點開？", ["八點十五分", "八點五十分", "八點五分"], 0],
    [3, "要改去哪裡等？", ["西出口", "東出口", "正門"], 1]
  ]);

  add(44, "A change in the weather", "聽出高低溫和陣雨出現的時段。", 0, [
    ["high", "最高溫", "What's the expected high in Wānaka today?", "瓦納卡今天預計最高幾度？"],
    ["degrees", "度", "Fourteen degrees this afternoon, dropping to three overnight.", "下午十四度，夜裡降到三度。"],
    ["winds", "風", "Will the strong winds last all day?", "強風會持續一整天嗎？"],
    ["showers", "陣雨", "They'll ease by noon, but expect showers after lunch.", "中午前風會減弱，不過午餐後預計有陣雨。"]
  ], [
    [1, "夜裡預計幾度？", ["四十度", "十四度", "三度"], 2],
    [3, "何時可能有陣雨？", ["只有半夜", "早餐前", "午餐後"], 2]
  ]);

  add(45, "What to pack", "解釋分層穿著的用途，替清晨船遊選衣物。", 2, [
    ["base layer", "底層衣物", "What should I wear as a base layer for the morning cruise?", "早晨遊船的貼身層該穿什麼？"],
    ["fleece", "刷毛衣", "Try a wool top and put a fleece over it for warmth.", "試試羊毛上衣，外面再穿刷毛衣保暖。"],
    ["windproof", "防風的", "Should I pack a windproof jacket too?", "我還要帶防風外套嗎？"],
    ["gloves", "手套", "Yes, and bring gloves for the cold wind on deck.", "要，也帶手套，甲板上的風很冷。"]
  ], [
    [1, "羊毛上衣外面加哪一件保暖？", ["背心", "刷毛衣", "棉襯衫"], 1],
    [3, "除了外套還建議帶什麼？", ["泳帽", "手套", "拖鞋"], 1]
  ]);

  add(46, "A pass notice", "辨認山口結冰公告與下一次更新時間。", 2, [
    ["pass", "山口", "What does the notice say about the mountain pass?", "公告怎麼說山口的狀況？"],
    ["ice", "冰", "It's closed because of ice on the upper section.", "上段路面結冰，所以封閉了。"],
    ["reopen", "重新開放", "Will the road reopen at ten?", "十點會重新開放嗎？"],
    ["update", "最新消息", "Ten is just the next update. Wait for official confirmation.", "十點只是下次更新的時間，請等官方確認。"]
  ], [
    [1, "為什麼封路？", ["上段結冰", "山下起霧", "橋梁施工"], 0],
    [3, "十點代表什麼？", ["發布新消息", "確定通車", "開始收費"], 0]
  ]);

  add(47, "Chains required", "區分車上要備有雪鏈和必須裝上雪鏈。", 2, [
    ["carry", "隨車攜帶", "Do we just need to carry chains on this road?", "這段路只要車上備有雪鏈就好嗎？"],
    ["snow chains", "雪鏈", "The sign says snow chains must be fitted beyond this point.", "標誌說過了這裡必須裝上雪鏈。"],
    ["allow", "允許", "Our rental company doesn't allow chains. Is there another route?", "租車公司不准用雪鏈，有別條路嗎？"],
    ["alternative route", "替代路線", "Check with the road crew about an alternative route before continuing.", "繼續前先向道路工作人員確認替代路線。"]
  ], [
    [1, "這塊標誌要求什麼？", ["裝上雪鏈", "卸下雪鏈", "只需攜帶"], 0],
    [3, "先向誰確認替代路線？", ["道路工作人員", "商店顧客", "旅館房客"], 0]
  ]);

  add(48, "Before dark", "從日落時間倒推折返時間，預留緩衝。", 2, [
    ["sunset", "日落", "What time is sunset here today?", "這裡今天幾點日落？"],
    ["return walk", "回程步行", "At six. Allow an hour for the return walk from the lookout.", "六點，從觀景台走回來要抓一小時。"],
    ["turn back", "折返", "When should we turn back to leave some extra time?", "想多留點時間的話，幾點該折返？"],
    ["buffer", "緩衝時間", "At four thirty. That gives you a thirty-minute buffer.", "四點半，這樣就有三十分鐘的緩衝。"]
  ], [
    [1, "從觀景台回程要預留多久？", ["十五分鐘", "一小時", "兩小時"], 1],
    [3, "建議幾點折返？", ["六點", "五點半", "四點半"], 2]
  ]);

  add(49, "The morning bulletin", "用自己的話重述秋季公告並調整行程。", 2, [
    ["forecast", "天氣預報", "Does the forecast still mention frost near the lake?", "預報還有提到湖邊的霜嗎？"],
    ["slippery", "濕滑的", "Yes, and the boardwalk may be slippery until noon.", "有，而且木棧道到中午前都可能很滑。"],
    ["postpone", "延後", "Shall we postpone our walk and visit the gallery first?", "要不要延後散步，先去美術館？"],
    ["update", "最新消息", "Good idea. Let's check the next update at eleven before deciding.", "好主意。十一點看完下一次更新再決定。"]
  ], [
    [1, "中午前哪裡可能很滑？", ["木棧道", "美術館內", "停車場"], 0],
    [3, "何時再查公告？", ["十一點", "九點", "十二點"], 0]
  ]);

  add(50, "Three signs", "說出靠左、讓路與停車標誌的差異。", 2, [
    ["keep left", "靠左行駛", "What does keep left mean on this road?", "這條路的靠左標誌是什麼意思？"],
    ["complete stop", "完全停止", "Stay on the left. At a stop sign, come to a complete stop.", "靠左行駛。遇到停車標誌，車要完全停下。"],
    ["give way", "讓路", "What about the give way sign ahead?", "前面的讓路標誌呢？"],
    ["other traffic", "其他車流", "Slow down and stop if necessary to let other traffic go first.", "減速，必要時停車，讓應優先通行的車先走。"]
  ], [
    [1, "遇到 Stop 要怎麼做？", ["完全停車", "加速通過", "只需放慢"], 0],
    [3, "讓路時何時需要停車？", ["不用看車流", "只在夜間", "必要時"], 2]
  ]);

  add(51, "Across the river", "聽懂單線橋的優先通行提示。", 2, [
    ["one-lane bridge", "單線橋", "Can two cars pass each other on this one-lane bridge?", "這座單線橋可以讓兩輛車交會嗎？"],
    ["oncoming traffic", "對向來車", "No. Our sign says to give way to oncoming traffic.", "不行，我們這側的標誌要求讓對向來車先行。"],
    ["priority", "優先通行權", "So the van has priority here?", "所以這裡是廂型車優先通行嗎？"],
    ["clear", "淨空的", "Yes, wait until the bridge is clear and it's safe to cross.", "對，等橋上淨空且安全後再通過。"]
  ], [
    [1, "這側的標誌要求讓誰先行？", ["我們自己", "後方車輛", "對向來車"], 2],
    [3, "什麼時候才可上橋？", ["廂型車剛上橋", "兩車並排時", "淨空且安全時"], 2]
  ]);

  add(52, "A detour ahead", "詢問繞道是否經過未鋪面道路。", 2, [
    ["roadworks", "道路施工", "Are the roadworks still causing delays?", "施工還在造成延誤嗎？"],
    ["closed", "封閉的", "Yes, the main road is closed. Follow the orange signs.", "是的，主要道路封閉了，沿橘色標誌走。"],
    ["detour", "繞道", "Does the detour include any unsealed roads?", "繞道途中有未鋪面的路嗎？"],
    ["gravel", "碎石", "There's a short gravel section just after the farm.", "剛過農場有一小段碎石路。"]
  ], [
    [1, "繞道看什麼顏色的標誌？", ["橘色", "白色", "藍色"], 0],
    [3, "碎石路在哪裡？", ["整段都是", "農場前", "過農場後"], 2]
  ]);

  add(53, "At the petrol station", "先核對油箱蓋標籤，再報加油機號碼。", 2, [
    ["fuel type", "油品種類", "Could you help me check the fuel type for this car?", "可以幫我確認這台車的油品嗎？"],
    ["fuel flap", "油箱外蓋", "The label inside the fuel flap says ninety-one unleaded.", "油箱外蓋內側的標籤寫著九一無鉛汽油。"],
    ["pump", "加油機", "I've finished at pump six. Where do I pay?", "我在六號機加好了，在哪裡付款？"],
    ["counter", "櫃檯", "Pay at the counter inside and tell them your pump number.", "到裡面櫃檯付款，告訴他們加油機號碼。"]
  ], [
    [1, "這台車的標籤寫什麼？", ["九一無鉛", "柴油", "九八無鉛"], 0],
    [2, "結帳時該報幾號機？", ["一號", "九號", "六號"], 2]
  ]);

  add(54, "Pay by plate", "看懂停車時限，在機器輸入車牌。", 2, [
    ["limit", "上限", "What's the time limit in this parking area?", "這個停車區的時間上限是多久？"],
    ["number plate", "車牌號碼", "Two hours. Enter your number plate at the machine first.", "兩小時，先在機器輸入車牌號碼。"],
    ["display", "展示", "Do I need to display a ticket on the dashboard?", "需要把停車票放在儀表板上嗎？"],
    ["payment", "付款", "No, the machine records your payment against your plate.", "不用，機器會把付款紀錄連結到車牌。"]
  ], [
    [1, "最多能停多久？", ["兩小時", "三小時", "一小時"], 0],
    [3, "付款紀錄跟什麼連結？", ["車牌", "護照", "駕照"], 0]
  ]);

  add(55, "Reading a warning", "區分來回步行時間和距離危險區的公尺數。", 2, [
    ["one way", "單程", "Is the forty-minute walk one way or return?", "步行四十分鐘是單程還是來回？"],
    ["round trip", "來回全程", "That's the round trip to the first viewing platform.", "那是到第一座觀景台再走回來的時間。"],
    ["warning", "警告", "What does the warning sign say about the next section?", "警告牌怎麼說下一段路？"],
    ["rockfall", "落石", "There's a rockfall hazard two hundred metres ahead. Don't go past the barrier.", "前方兩百公尺有落石危險，不要越過柵欄。"]
  ], [
    [1, "四十分鐘指的是什麼？", ["上山單程", "往返第一座觀景台", "開車時間"], 1],
    [3, "前方兩百公尺有什麼危險？", ["路面結冰", "落石", "河水上漲"], 1]
  ]);

  add(56, "A stop in town", "串起繞道、加油結帳和停車三項任務。", 2, [
    ["detour", "繞道", "Did the detour bring us back to the main road?", "繞道後我們回到大路了嗎？"],
    ["pump", "加油機", "Yes, and there's a petrol station on the left with a vacant pump.", "對，左邊有加油站，還有一台空著的加油機。"],
    ["receipt", "收據", "Can I pay for pump three and get a receipt for work?", "我想付三號機的油錢，能給我收據報帳嗎？"],
    ["number plate", "車牌號碼", "Certainly. For the car park next door, enter your number plate at the kiosk.", "當然。要停隔壁停車場的話，在自助機輸入車牌。"]
  ], [
    [2, "顧客為何要收據？", ["工作報帳", "退貨", "停車折抵"], 0],
    [3, "隔壁停車要輸入什麼？", ["車牌", "加油機號碼", "收據號碼"], 0]
  ]);

  add(57, "Your cruise confirmation", "從確認信找出報到截止時間和訂位代碼。", 2, [
    ["confirmation email", "確認信", "What does our confirmation email say about the cruise?", "確認信上怎麼說這趟遊船？"],
    ["departure", "出發", "Our departure is at ten, but we must check in by nine thirty.", "十點出發，但我們最晚九點半要報到。"],
    ["printed copy", "紙本", "Do we need a printed copy of the email?", "我們需要印出郵件嗎？"],
    ["booking code", "訂位代碼", "No, just show the booking code on your phone.", "不用，出示手機上的訂位代碼就好。"]
  ], [
    [1, "最晚幾點報到？", ["十點半", "九點半", "十點"], 1],
    [3, "要出示什麼？", ["手機訂位代碼", "房卡", "紙本船票"], 0]
  ]);

  add(58, "A pickup change", "確認接送車停在哪一側，避免在舊地點等候。", 2, [
    ["pickup", "接送", "Is tomorrow's pickup still outside our hotel?", "明天還是在我們飯店外接人嗎？"],
    ["bus shelter", "候車亭", "No, the coach will stop at the bus shelter across the street.", "不是，遊覽車會停在街對面的候車亭。"],
    ["side", "一側", "Is that on the same side as the pharmacy?", "和藥局同一側嗎？"],
    ["sharp", "整點準時", "Yes, please be there by seven sharp.", "對，請最晚七點整到那裡。"]
  ], [
    [1, "新的上車地點在哪裡？", ["街對面候車亭", "飯店門口", "飯店大廳"], 0],
    [3, "最晚幾點要到？", ["六點半", "七點整", "七點半"], 1]
  ]);

  add(59, "What to bring", "釐清活動費含哪些裝備，還要自備什麼。", 2, [
    ["included", "包含在內", "Is lunch included in the kayak tour?", "獨木舟行程有含午餐嗎？"],
    ["packed lunch", "自備餐盒", "No, bring a packed lunch and a bottle of water.", "沒有，請帶餐盒和一瓶水。"],
    ["provide", "提供", "Do you provide life jackets and dry bags?", "你們有提供救生衣和防水袋嗎？"],
    ["change of clothes", "換洗衣物", "Yes, we supply both. Bring a change of clothes as well.", "有，兩樣都有。也請帶一套換洗衣物。"]
  ], [
    [1, "午餐如何安排？", ["船上供餐", "自己帶", "岸上餐廳供餐"], 1],
    [3, "除了食物和水還要帶什麼？", ["救生衣", "換洗衣物", "防水袋"], 1]
  ]);

  add(60, "A windy afternoon", "確認哪個梯次取消，再選擇替代時段。", 2, [
    ["going ahead", "照常進行", "Is this afternoon's boat trip going ahead?", "今天下午的船遊還會照常進行嗎？"],
    ["cancel", "取消", "We've had to cancel it because of strong winds.", "風太強了，我們只好取消。"],
    ["reschedule", "改期", "Can we reschedule for tomorrow morning instead?", "能改到明天早上嗎？"],
    ["spots", "名額", "That session is full. We have two spots at two tomorrow afternoon.", "那一場滿了，明天下午兩點還有兩個名額。"]
  ], [
    [1, "取消原因是什麼？", ["船隻故障", "強風", "人數不足"], 1],
    [3, "還有名額的是哪一場？", ["明天早上", "明天下午兩點", "今天下午兩點"], 1]
  ]);

  add(61, "The cancellation window", "比較旅客自行取消和業者取消的條款。", 2, [
    ["deadline", "截止時間", "What's the deadline for cancelling without a fee?", "最晚何時取消才免手續費？"],
    ["notice", "提前通知", "We need at least forty-eight hours' notice for a full refund.", "要全額退款，至少要提前四十八小時通知。"],
    ["operator", "業者", "What if the operator cancels on the day?", "如果是業者在當天取消呢？"],
    ["entitled to", "有權獲得", "Then you're entitled to a full refund even at short notice.", "那即使臨時通知，你也能獲得全額退款。"]
  ], [
    [1, "客人自行取消要提前多久才全額退款？", ["兩小時", "十二小時", "至少四十八小時"], 2],
    [3, "業者當天取消會怎樣？", ["不能退款", "可全額退款", "只能退一半"], 1]
  ]);

  add(62, "One more guest", "告知人數變化，確認加訂手續是否完成。", 2, [
    ["add", "增加", "Can we add one adult to our booking for three?", "我們原訂三人，可以加一位成人嗎？"],
    ["capacity", "載客量", "I'll check the boat's capacity. Yes, there's one seat left.", "我查一下船的載客量。可以，還剩一個座位。"],
    ["revised", "修訂後的", "Could you send a revised confirmation for four people?", "可以寄一份更正為四人的確認信嗎？"],
    ["balance", "尾款", "Yes, once you pay the balance using the link in your email.", "可以，等你用信裡的連結付完尾款就寄。"]
  ], [
    [2, "更改後有幾位？", ["四位", "三位", "一位"], 0],
    [3, "何時寄更新的確認信？", ["付清尾款後", "登船後", "收到護照後"], 0]
  ]);

  add(63, "Choosing a new sailing", "聽完兩種補救方案，選一種並確認新集合時間。", 2, [
    ["sailing", "船班", "Our morning sailing was cancelled. What are our options?", "早上的船班取消了，我們有哪些選擇？"],
    ["refund", "退款", "You can get a refund or join the sunset cruise at no extra cost.", "可以退款，或免費改搭日落船班。"],
    ["pickup", "接送", "We'll take the later cruise. Is the pickup still at the hotel?", "我們選晚一班，還在飯店接嗎？"],
    ["lobby", "大廳", "Yes, meet in the lobby at four, thirty minutes before departure.", "是的，四點在大廳集合，離出發還有三十分鐘。"]
  ], [
    [2, "旅客選了哪個方案？", ["晚一班船", "退款", "隔天早班"], 0],
    [3, "幾點在飯店集合？", ["三點半", "四點半", "四點"], 2]
  ]);

  add(64, "A warning on the dashboard", "回報儀表燈號，描述車子能否發動。", 0, [
    ["warning light", "警示燈", "A red warning light came on, so we parked in a safe place.", "紅色警示燈亮了，我們把車停在安全的地方。"],
    ["battery", "電瓶", "Does the symbol look like a battery or a tyre?", "圖案像電瓶還是輪胎？"],
    ["flat tyre", "沒氣的輪胎", "It looks like a battery. We don't have a flat tyre.", "像電瓶。我們的輪胎沒有漏氣變扁。"],
    ["engine", "引擎", "I'll send a mechanic. Please leave the engine off while you wait.", "我會派技師過去，等候時請保持熄火。"]
  ], [
    [2, "警示圖案像什麼？", ["電瓶", "輪胎", "油箱"], 0],
    [3, "這次通話中對方請旅客怎麼等？", ["反覆發動", "繼續上路", "保持熄火"], 2]
  ]);

  add(65, "Calling for help", "打電話報出租車資料，問救援要等多久。", 0, [
    ["roadside assistance", "道路救援", "Is this roadside assistance? Our rental car won't start.", "這是道路救援嗎？我們的租車發不動。"],
    ["registration number", "車牌號碼", "Yes. Can I have your registration number and exact location?", "是的，請告訴我車牌號碼和確切位置。"],
    ["wait time", "等候時間", "We're at the motel. The plate is KLM six two one. What's the wait time?", "在汽車旅館，車牌 KLM621。要等多久？"],
    ["technician", "技師", "A technician should reach you in about forty minutes.", "技師大約四十分鐘後能到。"]
  ], [
    [1, "除了位置還要提供什麼？", ["房價", "車牌", "航班"], 1],
    [3, "預計要等多久？", ["兩小時", "四十分鐘", "十四分鐘"], 1]
  ]);

  add(66, "Pinpointing the car", "說清行進方向、相對位置和附近地標。", 2, [
    ["south", "往南", "We're heading south towards Timaru on State Highway One.", "我們在一號公路往南，朝提馬魯方向走。"],
    ["landmark", "地標", "Can you see a landmark or a road sign nearby?", "附近看得到地標或路標嗎？"],
    ["rest area", "休息區", "We're in a rest area just before the railway bridge.", "我們在鐵路橋前的休息區。"],
    ["location pin", "定位標記", "Thanks. Could you share a location pin from your phone too?", "謝謝，還能用手機分享定位嗎？"]
  ], [
    [0, "車子原本往哪走？", ["北方", "西方", "南方"], 2],
    [2, "休息區和橋的相對位置？", ["過橋前", "過橋後", "橋上"], 0]
  ]);

  add(67, "At a clinic", "說出症狀、開始時間和看診需求。", 0, [
    ["sore throat", "喉嚨痛", "I'd like to see a doctor. I've had a sore throat since yesterday.", "我想看醫生，從昨天開始喉嚨痛。"],
    ["fever", "發燒", "Have you had a fever as well?", "你也有發燒嗎？"],
    ["appointment", "預約時段", "Yes, since last night. Is there an appointment today?", "有，從昨晚開始。今天還有看診時段嗎？"],
    ["register", "登記", "There's a slot at three. Please arrive early to register.", "三點有空檔，請提早來登記。"]
  ], [
    [2, "發燒從什麼時候開始？", ["上週", "今天中午", "昨晚"], 2],
    [3, "三點前要先做什麼？", ["到診所登記", "去藥局領藥", "打電話取消"], 0]
  ]);

  add(68, "Talking to a pharmacist", "主動說明過敏史和正在服用的藥物。", 2, [
    ["pharmacist", "藥師", "Could I speak to the pharmacist about something for a cough?", "可以請教藥師咳嗽用藥嗎？"],
    ["allergic to", "對某物過敏", "Certainly. Are you allergic to any medicines?", "當然。你對任何藥物過敏嗎？"],
    ["medication list", "用藥清單", "I'm allergic to penicillin. Here's my current medication list.", "我對青黴素過敏，這是目前的用藥清單。"],
    ["interactions", "交互作用", "Thank you. I'll check for possible interactions before we discuss options.", "謝謝，我先確認可能的交互作用，再討論選項。"]
  ], [
    [2, "顧客對什麼過敏？", ["花生", "青黴素", "牛奶"], 1],
    [3, "藥師會先確認什麼？", ["藥物交互作用", "付款方式", "門診時間"], 0]
  ]);

  add(69, "An emergency call", "模擬紐西蘭緊急電話 111，先說所需服務與位置。", 2, [
    ["Ambulance", "救護車", "Ambulance, please. A cyclist has fallen and needs urgent help.", "請派救護車，有位自行車騎士摔倒，急需協助。"],
    ["address", "地址", "What is the exact address of the emergency?", "事發的確切地址在哪裡？"],
    ["entrance", "入口", "We're outside the main entrance to the library at twelve Lake Road in Wānaka.", "我們在瓦納卡湖路十二號圖書館的正門外。"],
    ["stay on the line", "不要掛斷", "Please stay on the line and answer my questions.", "請保持通話並回答我的問題。"]
  ], [
    [0, "來電者需要哪項服務？", ["計程車", "租車救援", "救護車"], 2],
    [3, "接線人員要求來電者做什麼？", ["立刻掛斷", "改傳郵件", "保持通話"], 2]
  ]);

  add(70, "Describing a breakdown", "分辨人員安全與車況，依序回報位置和需求。", 3, [
    ["injured", "受傷的", "Is anyone injured, or do you just need roadside assistance?", "有人受傷嗎？還是只需要道路救援？"],
    ["flat tyre", "沒氣的輪胎", "Nobody's hurt. We have a flat tyre at the lakeside rest area.", "沒有人受傷。我們在湖邊休息區，輪胎沒氣了。"],
    ["direction", "方向", "Which direction were you travelling in before you stopped?", "停車前你們往哪個方向走？"],
    ["technician", "技師", "We were heading north. Can you send a technician to the south entrance?", "我們原本往北走。能請技師來南入口嗎？"]
  ], [
    [1, "這次需要處理什麼？", ["乘客受傷", "電瓶故障", "輪胎沒氣"], 2],
    [3, "請技師到哪裡會合？", ["湖中央", "南入口", "北入口"], 1]
  ]);

  add(71, "A missing suitcase", "描述未到的行李，拿到可追蹤的案件編號。", 2, [
    ["carousel", "行李轉盤", "My suitcase hasn't come off the carousel. Where do I report it?", "轉盤上一直沒看到我的行李箱，要去哪裡通報？"],
    ["bag tag", "行李條", "At baggage services. Please show your bag tag and describe the case.", "請到行李服務櫃檯。出示行李條並描述箱子。"],
    ["hard-shell", "硬殼的", "It's a green hard-shell suitcase with a yellow ribbon.", "是綁著黃緞帶的綠色硬殼行李箱。"],
    ["file reference", "案件編號", "Here's your file reference. Use it to track your bag online.", "這是案件編號，可以用它上網追蹤行李。"]
  ], [
    [2, "行李箱本身是什麼顏色？", ["黑色", "黃色", "綠色"], 2],
    [3, "要用什麼在線上追蹤？", ["案件編號", "護照號碼", "房號"], 0]
  ]);

  add(72, "No record of the booking", "找不到訂位時，用確認信和另一個姓氏查詢。", 1, [
    ["system", "系統", "I can't find your name in our system. Did you book directly?", "系統查不到你的名字，你是直接跟我們訂的嗎？"],
    ["agency", "旅行社", "I booked through an agency. Here's the confirmation email.", "我是透過旅行社訂的，這是確認信。"],
    ["under", "以某人名義", "Could it be under your partner's surname instead?", "有沒有可能登記在同行伴侶的姓氏下？"],
    ["voucher", "憑證", "Yes, try Wu. That's the name on the voucher.", "有，試試吳，憑證上是這個姓。"]
  ], [
    [1, "透過什麼管道預訂？", ["現場櫃檯", "飯店官網", "旅行社"], 2],
    [3, "接下來用哪個姓查？", ["Wu", "Wang", "Lin"], 0]
  ]);

  add(73, "Two card entries", "分清暫時圈存和已經入帳的款項。", 2, [
    ["charge", "費用", "I see the same charge twice on my card. Could you check?", "卡上有兩筆相同費用，能幫我查嗎？"],
    ["pending", "處理中", "One is still pending, and the other has gone through.", "一筆還在處理中，另一筆已入帳。"],
    ["hold", "圈存", "Is the first one just a temporary hold?", "第一筆只是暫時圈存嗎？"],
    ["completed", "已完成的", "Yes. If both appear as completed payments, contact us again.", "是的，如果兩筆都顯示已完成付款，請再聯絡我們。"]
  ], [
    [1, "目前幾筆已經入帳？", ["一筆", "兩筆", "零筆"], 0],
    [3, "什麼情況要再聯絡？", ["圈存消失", "兩筆都入帳", "只剩一筆入帳"], 1]
  ]);

  add(74, "A new dinner date", "改日期和人數時，確認原訂位已取消。", 2, [
    ["move", "改到", "Could we move our dinner from Friday to Saturday?", "能把週五的晚餐改到週六嗎？"],
    ["party of four", "四人一組", "We can fit a party of four in at eight on Saturday.", "週六八點能安排四人入座。"],
    ["cancel", "取消", "There will only be three of us. Please cancel Friday's table too.", "我們只剩三人，也請取消週五的訂位。"],
    ["reservation", "訂位", "Done. Your new reservation is for three at eight on Saturday.", "辦好了。新的訂位是週六八點三人。"]
  ], [
    [2, "哪一天的訂位要取消？", ["週五", "週六", "週日"], 0],
    [3, "最後訂位幾人？", ["八人", "四人", "三人"], 2]
  ]);

  add(75, "Following up", "查詢退款處理日期，記下何時需要追蹤。", 2, [
    ["follow up", "追蹤進度", "I'm calling to follow up on a refund for a cancelled trip.", "我打來想追蹤取消行程的退款進度。"],
    ["processed", "已處理", "We processed it on Monday. Allow five working days.", "我們週一已處理，請預留五個工作天。"],
    ["come through", "入帳", "Who should I contact if the money hasn't come through by then?", "到時錢還沒入帳的話要找誰？"],
    ["accounts team", "會計部門", "Email our accounts team with your booking number.", "請把訂位編號用電子郵件寄給會計部門。"]
  ], [
    [1, "預計要等多久？", ["五小時", "五個工作天", "兩週"], 1],
    [3, "信裡要附什麼？", ["登機證", "信用卡密碼", "訂位編號"], 2]
  ]);

  add(76, "Lost on the bus", "描述遺失物的外觀、位置與聯絡方式。", 2, [
    ["handed in", "交給失物招領處", "Has anyone handed in a blue backpack from the airport bus?", "有人送來機場巴士上的藍色背包嗎？"],
    ["distinctive feature", "明顯特徵", "Could you describe a distinctive feature and where you sat?", "能描述一個明顯特徵和你坐的位置嗎？"],
    ["back row", "最後一排", "It has a silver zip. I sat in the back row by the window.", "背包有銀色拉鍊。我坐在最後一排靠窗。"],
    ["contact details", "聯絡資料", "Please leave your contact details so we can call if it turns up.", "請留下聯絡資料，找到就打給你。"]
  ], [
    [2, "背包有什麼特徵？", ["金色鎖", "藍色緞帶", "銀色拉鍊"], 2],
    [3, "對方打算如何通知？", ["車站廣播", "打電話", "寄明信片"], 1]
  ]);

  add(77, "A duplicate payment", "把重複扣款問題說清楚，約定回覆方式與期限。", 2, [
    ["completed", "已完成的", "Both entries are now completed. I think I've paid twice.", "兩筆現在都完成了，我想我付了兩次。"],
    ["receipt", "收據", "Could you send a receipt showing the original amount?", "可以寄一張顯示原始金額的收據嗎？"],
    ["reply", "回覆", "I've sent it. When should I expect a reply?", "寄出了。預計何時能收到回覆？"],
    ["accounts team", "會計部門", "Our accounts team will email you by Friday with the next steps.", "會計部門最晚週五會寄信告訴你後續步驟。"]
  ], [
    [1, "對方要求提供什麼？", ["原始金額的收據", "護照影本", "新信用卡"], 0],
    [3, "最晚週五會收到什麼？", ["說明後續步驟的信", "保證全額退款", "新的付款要求"], 0]
  ]);

  add(78, "Two airports in one day", "按時間順序複述兩段航班與抵達後的接駁。", 2, [
    ["boarding pass", "登機證", "Do I need a second boarding pass for the flight from Auckland?", "從奧克蘭出發那段要另一張登機證嗎？"],
    ["recheck", "重新託運", "Yes, here are both. In Auckland, collect your bag and recheck it after clearance.", "要，兩張都給你。在奧克蘭領回行李，通關後再託運。"],
    ["shuttle", "接駁車", "Once I land in Christchurch, where does the hotel shuttle leave from?", "到了基督城，飯店接駁車從哪裡開？"],
    ["arrivals hall", "抵達大廳", "Look for the blue sign outside the arrivals hall, near door five.", "找抵達大廳外五號門附近的藍色標誌。"]
  ], [
    [1, "在哪裡重新託運？", ["飯店", "基督城", "奧克蘭"], 2],
    [3, "抵達基督城後找哪個地標？", ["登機口的時鐘", "二號門內的紅色標誌", "五號門外的藍色標誌"], 2]
  ]);

  add(79, "Ready for the road", "出發前把租車油品、路況與加油地點串起來。", 2, [
    ["depot", "租車站", "Before we leave the depot, can we check which fuel to use?", "離開租車站前能確認油品嗎？"],
    ["diesel", "柴油", "This van takes diesel. The bridge on the usual route is closed today.", "這輛廂型車加柴油。平常走的橋今天封閉。"],
    ["detour", "繞道", "Is there a petrol station along the detour?", "繞道路線上有加油站嗎？"],
    ["receipt", "收據", "Yes, just before the tunnel. Keep the fuel receipt for your records.", "有，就在隧道前，記得留加油收據備查。"]
  ], [
    [1, "這部車用哪種油？", ["柴油", "九一無鉛", "九八無鉛"], 0],
    [3, "沿途哪裡能加油？", ["封閉的橋上", "隧道前", "隧道後"], 1]
  ]);

  add(80, "A lunch break downtown", "切換餐廳與商店用語，說明兩種不同需求。", 0, [
    ["bill", "帳單", "Can I order the soup without cream and get the bill straight away?", "能點不加鮮奶油的湯，並且直接結帳嗎？"],
    ["take away", "外帶", "Yes, we can serve it to take away if you're in a hurry.", "可以，如果趕時間也能幫你做外帶。"],
    ["exchange", "換貨", "Thanks. I need to exchange this shirt next door. When does the shop close?", "謝謝，我要去隔壁換這件襯衫。店幾點關？"],
    ["counter", "櫃檯", "At five. Their returns counter is upstairs, next to the shoes.", "五點。他們的退換貨櫃檯在樓上鞋區旁。"]
  ], [
    [0, "湯裡不想加什麼？", ["鮮奶油", "洋蔥", "胡椒"], 0],
    [3, "換襯衫要去哪裡？", ["一樓門口", "樓上鞋區旁", "餐廳收銀台"], 1]
  ]);

  add(81, "Plans for a wet day", "根據步道公告和船班選擇，安排新的行程。", 2, [
    ["track", "步道", "Has the lakeside track reopened after last night's rain?", "昨夜下雨後，湖邊步道重新開放了嗎？"],
    ["flooding", "淹水", "No, there's still flooding near the bridge. The boat tour is running, though.", "還沒，橋附近還在淹水。不過遊船有開。"],
    ["booking", "預訂", "Could we switch our booking from the afternoon to this morning?", "能把下午預訂的船班換到今天上午嗎？"],
    ["sailing", "船班", "Yes, there's room on the eleven o'clock sailing. Check in by ten thirty.", "可以，十一點的船還有位子。最晚十點半報到。"]
  ], [
    [1, "為什麼步道還沒開？", ["橋附近淹水", "風太強", "正在鋪路"], 0],
    [3, "最晚何時報到？", ["十點半", "十一點半", "十一點"], 0]
  ]);

  add(82, "A short stay", "確認深夜入住的備援方式與隔天退房安排。", 2, [
    ["check in", "辦理入住", "We'll arrive after midnight. Can we still check in?", "我們午夜後才到，還能辦入住嗎？"],
    ["lockbox", "鑰匙保管盒", "Yes, use the lockbox by the office and call the night manager if it sticks.", "可以，請用辦公室旁的鑰匙盒，卡住就打給夜班經理。"],
    ["drop off", "交還", "We leave before breakfast. Where do we drop off the key?", "我們早餐前就走，鑰匙交到哪裡？"],
    ["invoice", "發票", "Use the key slot beside the door. We'll email your invoice at noon.", "投入門旁的還鑰匙口，中午會把發票寄給你。"]
  ], [
    [1, "鑰匙盒卡住要找誰？", ["司機", "早餐廚師", "夜班經理"], 2],
    [3, "清早離開時鑰匙放哪？", ["早餐桌", "床頭", "門旁投遞口"], 2]
  ]);

  add(83, "Flying home", "估算還車後接駁與託運之間的時間。", 2, [
    ["shuttle", "接駁車", "How long does the shuttle take from the rental depot to departures?", "從租車站搭接駁車到出境大廳要多久？"],
    ["inspection", "檢查", "About twenty minutes once you're on board. Leave time for the car inspection too.", "上車後約二十分鐘，也要留時間驗車。"],
    ["bag drop", "行李託運櫃檯", "Our bag drop closes at noon. Could we return the car at nine?", "我們中午截止託運，九點能還車嗎？"],
    ["carry-on", "隨身行李", "Yes, we'll be open. Keep your carry-on with you on the bus.", "可以，那時已經營業。隨身行李請帶上車。"]
  ], [
    [1, "二十分鐘是哪一段時間？", ["驗車時間", "上車後的車程", "等候託運時間"], 1],
    [2, "託運何時截止？", ["下午兩點", "中午十二點", "早上九點"], 1]
  ]);

  add(84, "One last change", "用一段電話同時確認行李、交通與用餐安排。", 2, [
    ["luggage storage", "行李寄放處", "Our train is late. Can we still use your luggage storage after six?", "火車晚點了，六點後還能寄放行李嗎？"],
    ["shuttle", "接駁車", "Yes, until eight. The last free shuttle leaves the station at seven.", "可以，開到八點。最後一班免費接駁車七點離開車站。"],
    ["reservation", "訂位", "Could you also move our dinner reservation to seven thirty?", "也能把晚餐訂位改到七點半嗎？"],
    ["delay", "延誤", "Certainly. Please let us know if there's another delay.", "沒問題。如果再延誤，請通知我們。"]
  ], [
    [1, "末班接駁車幾點離開？", ["七點", "八點", "六點"], 0],
    [2, "晚餐想改到幾點？", ["七點", "七點半", "八點半"], 1]
  ]);

  add(85, "From gate to border", "不看提示，說出新登機口、轉機時的行李步驟，再詢問食物申報。", 2, [
    ["boarding pass", "登機證", "My boarding pass says gate six, but the screen says sixteen. Which is right?", "登機證寫六號，螢幕卻寫十六號。哪個才對？"],
    ["collect", "領取", "Use gate sixteen. At your connection, collect your bag before checking it in again.", "到十六號登機口。轉機時請領回行李，再重新託運。"],
    ["declare", "申報", "I have some dried fruit to declare on arrival. Should I keep it handy?", "我有果乾要在入境時申報，需要放在容易拿的地方嗎？"],
    ["officer", "查驗人員", "Yes, keep it where you can show it to the officer along with your declaration.", "要，放在能和申報資料一起出示給查驗人員的地方。"]
  ], [
    [1, "現在哪個登機口才對？", ["六十號", "十六號", "六號"], 1],
    [2, "旅客準備申報什麼？", ["肉乾", "果乾", "登山鞋"], 1]
  ]);

  add(86, "A change of route", "扮演取車人，核對合約中的道路限制、油品和還車油量。", 2, [
    ["rental agreement", "租車合約", "Does our rental agreement allow us to use the gravel shortcut?", "租車合約允許走那條碎石捷徑嗎？"],
    ["sealed roads", "鋪面道路", "No, stay on sealed roads. Take the longer route through town.", "不行，請走鋪面道路。繞遠一點走鎮上那條路。"],
    ["unleaded petrol", "無鉛汽油", "Where can we buy unleaded petrol on that route before returning the car?", "還車前那條路上哪裡能加無鉛汽油？"],
    ["full tank", "滿油箱", "There's a station opposite the depot. We need the car back with a full tank.", "租車站對面有加油站，還車時油箱要加滿。"]
  ], [
    [1, "依這份合約應走哪條路？", ["碎石捷徑", "任何道路", "經過鎮上的鋪面道路"], 2],
    [3, "加油站和租車站的相對位置？", ["正對面", "後方", "同一棟樓內"], 0]
  ]);

  add(87, "A busy evening", "用自己的抵達時間，向旅館詢問領鑰匙、外帶晚餐和採買地點。", 2, [
    ["takeaway", "外帶餐點", "We'll arrive at eight. Can we collect our key and order takeaway nearby?", "我們八點到，能領鑰匙並在附近買外帶晚餐嗎？"],
    ["lockbox", "鑰匙保管盒", "Your key will be in the lockbox. The café takes orders until half past eight.", "鑰匙會放在鑰匙盒，咖啡店接單到八點半。"],
    ["walking distance", "步行可達的距離", "Is there a shop within walking distance that sells rain jackets?", "走路能到的範圍內有賣雨衣的商店嗎？"],
    ["receipt", "收據", "The outdoor store across the road opens at nine tomorrow. Keep the receipt for exchanges.", "馬路對面的戶外用品店明早九點開門，換貨要留收據。"]
  ], [
    [1, "最晚幾點能向咖啡店點餐？", ["晚上七點", "晚上八點半", "晚上九點"], 1],
    [3, "為了方便換貨要保留什麼？", ["鑰匙", "訂房單", "收據"], 2]
  ]);

  add(88, "A safer afternoon", "先複述步道警告，再用英文提出一個室內替代方案。", 2, [
    ["forecast", "天氣預報", "With the afternoon forecast turning worse, is the ridge walk still open?", "下午預報變差了，稜線步道還開放嗎？"],
    ["closure", "封閉", "No, strong gusts have forced a closure. The guided walk is off too.", "沒有，強陣風迫使步道封閉，導覽健行也取消了。"],
    ["switch to", "改參加", "Could we switch to the indoor workshop instead of walking tomorrow?", "我們可以改參加室內工作坊，不改到明天健行嗎？"],
    ["visitor centre", "遊客中心", "Yes, meet at the visitor centre by two and bring your booking code.", "可以，最晚兩點到遊客中心集合，記得帶訂位代碼。"]
  ], [
    [1, "什麼原因導致封閉？", ["強陣風", "落石", "施工"], 0],
    [3, "參加替代活動要帶什麼？", ["車鑰匙", "訂位代碼", "雪鏈"], 1]
  ]);

  add(89, "Two calls to make", "分兩通電話練習，先說明安全狀況和位置，再向業者詢問取消條件。", 0, [
    ["roadside assistance", "道路救援", "We're safely parked at the museum. Can you send roadside assistance?", "我們已安全停在博物館，能派道路救援嗎？"],
    ["technician", "技師", "Yes, stay by the phone. The technician will ring when she's nearby.", "可以，請留意電話。技師快到時會打給你。"],
    ["cancel", "取消", "Hello, we can't reach your tour in time. Can we cancel or move it to Friday?", "你好，我們來不及參加你們的行程，能取消或改到週五嗎？"],
    ["refund", "退款", "It's too late for a refund, but I can move both tickets to Friday for free.", "已過退款期限，不過我能免費把兩張票改到週五。"]
  ], [
    [1, "技師接近時會怎麼做？", ["打電話", "取消救援", "寄電子郵件"], 0],
    [3, "業者能提供哪個方案？", ["免費改到週五", "只有一人能改期", "全額退款"], 0]
  ]);

  add(90, "A final rehearsal", "找出說不順的三個詞，各造一句，再不看原文重述改動後的安排。", 2, [
    ["repeat", "重複", "I missed part of your message. Could you repeat the new pickup details slowly?", "你的留言我有一部分沒聽到，可以慢慢再說一次新的接送安排嗎？"],
    ["entrance", "入口", "Meet at the east entrance at six fifteen, not six fifty. Bring your booking code.", "六點十五分在東入口見，不是六點五十分。帶上訂位代碼。"],
    ["confirm", "確認", "Let me confirm that. East entrance, a quarter past six, with my code. Is that right?", "讓我確認一下。東入口，六點一刻，帶著代碼，對嗎？"],
    ["in writing", "以文字方式", "Exactly. I'll also send those details in writing so you can check them later.", "完全正確。我也會把這些細節寫下來傳給你，方便稍後核對。"]
  ], [
    [1, "正確的接送時間和地點？", ["六點五十分在東入口", "六點十五分在西入口", "六點十五分在東入口"], 2],
    [3, "對方還會如何協助？", ["更改訂位代碼", "再換一次地點", "傳送文字紀錄"], 2]
  ]);
  course.lessons.sort((a, b) => a.day - b.day);
})();
