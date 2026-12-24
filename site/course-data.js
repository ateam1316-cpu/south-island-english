window.SOUTH_ISLAND_COURSE = {
  schemaVersion: 1,
  stage: 'planning-prototype',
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
