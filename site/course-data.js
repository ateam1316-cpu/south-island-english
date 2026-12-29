window.SOUTH_ISLAND_COURSE = {
  schemaVersion: 1,
  stage: '90-day-course',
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
    "day": 1,
    "title": "入境時申報物品",
    "subtitle": "At the airport",
    "setting": "Christchurch Airport・入境申報",
    "goal": "看懂申報詢問，遇到不確定的物品時會開口確認。",
    "words": [
      {
        "term": "declare",
        "meaning": "申報",
        "example": "I need to declare some food.",
        "translation": "我有一些食物需要申報。"
      },
      {
        "term": "outdoor equipment",
        "meaning": "戶外裝備",
        "example": "I have some outdoor equipment.",
        "translation": "我有一些戶外裝備。"
      },
      {
        "term": "unsure",
        "meaning": "不確定的",
        "example": "I am unsure about this item.",
        "translation": "我不確定這件物品是否需要申報。"
      },
      {
        "term": "inspection",
        "meaning": "檢查",
        "example": "Where is the inspection area?",
        "translation": "檢查區在哪裡？"
      },
      {
        "term": "passport",
        "meaning": "護照",
        "example": "May I see your passport?",
        "translation": "可以看一下你的護照嗎？"
      },
      {
        "term": "baggage claim",
        "meaning": "行李提領區",
        "example": "Where is baggage claim?",
        "translation": "行李提領區在哪裡？"
      },
      {
        "term": "carousel",
        "meaning": "行李轉盤",
        "example": "Which carousel is for our flight?",
        "translation": "我們這班飛機的行李在哪個轉盤？"
      },
      {
        "term": "hiking boots",
        "meaning": "登山靴",
        "example": "My hiking boots are in my suitcase.",
        "translation": "我的登山靴在行李箱裡。"
      }
    ],
    "passage": "Welcome to Christchurch. Do you have any food or outdoor equipment? Please declare these items. An officer will check them. If you are unsure about something in your bag, ask a biosecurity officer before you leave the arrivals area. Keep your passport and your declaration ready. Then follow the signs to the inspection area.",
    "translation": "歡迎來到基督城。你有攜帶食物或戶外裝備嗎？請申報這些物品，工作人員會進行檢查。如果你不確定行李中的某件物品，請在離開入境區之前詢問生物安全檢查人員。把護照和申報資料準備好，再依照指示前往檢查區。",
    "phrase": "I am not sure. Do I need to declare this?",
    "phraseZh": "我不確定。這個需要申報嗎？",
    "questions": [
      {
        "prompt": "對行李中的物品不確定時，應該怎麼辦？",
        "options": [
          "直接離開機場",
          "在離開入境區前詢問工作人員",
          "把物品放在接駁車上"
        ],
        "answer": 1,
        "evidence": "ask a biosecurity officer before you leave the arrivals area",
        "explanation": "before you leave 表示「離開之前」；先詢問，再離開。"
      },
      {
        "prompt": "inspection area 指的是什麼地方？",
        "options": [
          "用餐區",
          "租車櫃檯",
          "檢查區"
        ],
        "answer": 2,
        "evidence": "follow the signs to the inspection area",
        "explanation": "inspection 是檢查，area 是區域；合起來就是檢查區。"
      }
    ],
    "note": "這是原創語言練習。實際申報項目與程序請以 MPI 與入境人員指示為準。",
    "source": {
      "title": "MPI：入境物品申報",
      "url": "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz"
    },
    "listening": [
      {
        "title": "行李大廳廣播",
        "passage": "Attention, passengers from Auckland. We have moved your bags from carousel two to carousel five. If you checked in a pushchair, please collect it at the oversized baggage desk opposite carousel three. Keep your baggage tag handy.",
        "translation": "從奧克蘭抵達的旅客請注意。你們的行李已從二號轉盤改到五號。託運的嬰兒推車請到三號轉盤對面的大型行李櫃檯領取。請備妥行李條。",
        "questions": [
          {
            "prompt": "一般行李現在要去哪裡領？",
            "options": [
              "二號轉盤",
              "三號轉盤",
              "五號轉盤"
            ],
            "answer": 2,
            "evidence": "from carousel two to carousel five",
            "explanation": "from 是原來的位置，to 後面才是新位置。"
          },
          {
            "prompt": "託運的嬰兒推車在哪裡領？",
            "options": [
              "大型行李櫃檯",
              "五號轉盤",
              "登機口"
            ],
            "answer": 0,
            "evidence": "at the oversized baggage desk opposite carousel three",
            "explanation": "opposite 表示在對面，三號轉盤是找櫃檯的地標。"
          }
        ]
      },
      {
        "title": "檢查區的提醒",
        "passage": "Could you have your passport ready, please? I see you have some hiking boots. Leave your suitcase on the floor for now. Take the boots out and put them on the blue tray so I can check the soles.",
        "translation": "請先準備好護照。你帶了登山靴，行李箱先留在地上。請把靴子拿出來放在藍色托盤上，讓我看看鞋底。",
        "questions": [
          {
            "prompt": "工作人員想檢查什麼？",
            "options": [
              "護照封面",
              "登山靴鞋底",
              "行李箱輪子"
            ],
            "answer": 1,
            "evidence": "check the soles",
            "explanation": "soles 指鞋底，前面的 boots 說明是哪雙鞋。"
          },
          {
            "prompt": "什麼東西要先留在地上？",
            "options": [
              "藍色托盤",
              "登山靴",
              "行李箱"
            ],
            "answer": 2,
            "evidence": "Leave your suitcase on the floor for now",
            "explanation": "for now 表示暫時先這樣放。"
          }
        ]
      },
      {
        "title": "接機司機的留言",
        "passage": "Hi, this is Ben, your shuttle driver. I can’t meet you inside baggage claim. Once you have your bags, go through the main exit and turn left. I’ll be by the coffee cart. If you can’t find me, send me a text.",
        "translation": "你好，我是接駁車司機 Ben。我沒辦法進行李提領區接你。拿到行李後，從正門出去左轉，我會在咖啡攤旁邊。找不到我的話，請傳簡訊。",
        "questions": [
          {
            "prompt": "司機在哪裡等？",
            "options": [
              "咖啡攤旁",
              "行李提領區內",
              "正門右側"
            ],
            "answer": 0,
            "evidence": "by the coffee cart",
            "explanation": "by 加上地點，表示就在旁邊。"
          },
          {
            "prompt": "找不到司機時，他希望你怎麼做？",
            "options": [
              "打電話",
              "傳簡訊",
              "回轉盤等"
            ],
            "answer": 1,
            "evidence": "send me a text",
            "explanation": "a text 在這裡指手機簡訊。"
          }
        ]
      }
    ]
  },
  {
    "day": 2,
    "title": "報到、行李額度與託運",
    "subtitle": "Checking in",
    "goal": "問清楚免費託運的重量，再決定怎麼整理行李。",
    "words": [
      {
        "term": "baggage allowance",
        "meaning": "行李額度",
        "example": "What is my checked baggage allowance?",
        "translation": "我的託運行李額度是多少？"
      },
      {
        "term": "limit",
        "meaning": "上限",
        "example": "Your ticket covers one bag with a limit of twenty kilos.",
        "translation": "你的票可免費託運一件，上限二十公斤。"
      },
      {
        "term": "overweight",
        "meaning": "超重",
        "example": "My bag is two kilos overweight. Can I take something out?",
        "translation": "我的行李超重兩公斤，可以拿一些東西出來嗎？"
      },
      {
        "term": "scales",
        "meaning": "磅秤",
        "example": "Of course. Please put it back on the scales afterwards.",
        "translation": "當然可以，整理完請再放回磅秤上。"
      },
      {
        "term": "check-in counter",
        "meaning": "報到櫃檯",
        "example": "Welcome to our check-in counter. May I see your booking reference?",
        "translation": "歡迎來到報到櫃檯。請出示訂位代碼。"
      },
      {
        "term": "booking reference",
        "meaning": "訂位代碼",
        "example": "Welcome to our check-in counter. May I see your booking reference?",
        "translation": "歡迎來到報到櫃檯。請出示訂位代碼。"
      },
      {
        "term": "carry-on bag",
        "meaning": "隨身行李",
        "example": "That bag is overweight. You can move a jacket into your carry-on bag.",
        "translation": "那件行李超重了。你可以把外套移到隨身行李裡。"
      },
      {
        "term": "extra fee",
        "meaning": "額外費用",
        "example": "Can I pay an extra fee for a second suitcase?",
        "translation": "第二個行李箱能付額外費用託運嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "一件可免費託運幾公斤？",
        "options": [
          "22",
          "2",
          "20"
        ],
        "answer": 2,
        "evidence": "Your ticket covers one bag with a limit of twenty kilos.",
        "explanation": "你的票可免費託運一件，上限二十公斤。（limit：上限）"
      },
      {
        "prompt": "整理後還得做什麼？",
        "options": [
          "換機票",
          "去登機",
          "重新秤重"
        ],
        "answer": 2,
        "evidence": "Of course. Please put it back on the scales afterwards.",
        "explanation": "當然可以，整理完請再放回磅秤上。（scales：磅秤）"
      }
    ],
    "setting": "搭機、轉機與入境",
    "passage": "What is my checked baggage allowance?\nYour ticket covers one bag with a limit of twenty kilos.\nMy bag is two kilos overweight. Can I take something out?\nOf course. Please put it back on the scales afterwards.",
    "translation": "我的託運行李額度是多少？\n你的票可免費託運一件，上限二十公斤。\n我的行李超重兩公斤，可以拿一些東西出來嗎？\n當然可以，整理完請再放回磅秤上。",
    "phrase": "What is my checked baggage allowance?",
    "phraseZh": "我的託運行李額度是多少？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Welcome to our check-in counter. May I see your booking reference? Your baggage allowance is twenty kilos. Please put your bag on the scales.",
        "translation": "歡迎來到報到櫃檯。請出示訂位代碼。你的行李額度是二十公斤。請把行李放上磅秤。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "overweight",
              "check-in counter",
              "extra fee"
            ],
            "answer": 1,
            "evidence": "Welcome to our check-in counter. May I see your booking reference?",
            "explanation": "check-in counter 在這裡指「報到櫃檯」。歡迎來到報到櫃檯。請出示訂位代碼。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "行李箱",
              "磅秤",
              "訂位代碼"
            ],
            "answer": 1,
            "evidence": "Your baggage allowance is twenty kilos. Please put your bag on the scales.",
            "explanation": "scales 在這裡指「磅秤」。你的行李額度是二十公斤。請把行李放上磅秤。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "That bag is overweight. You can move a jacket into your carry-on bag. Can I pay an extra fee for a second suitcase?",
        "translation": "那件行李超重了。你可以把外套移到隨身行李裡。第二個行李箱能付額外費用託運嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "overweight",
              "check-in counter",
              "baggage allowance"
            ],
            "answer": 0,
            "evidence": "That bag is overweight. You can move a jacket into your carry-on bag.",
            "explanation": "overweight 在這裡指「超重」。那件行李超重了。你可以把外套移到隨身行李裡。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "行李箱",
              "磅秤",
              "隨身行李"
            ],
            "answer": 0,
            "evidence": "Can I pay an extra fee for a second suitcase?",
            "explanation": "suitcase 在這裡指「行李箱」。第二個行李箱能付額外費用託運嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We can take your bag here. Please pay at desk six, then come back with the receipt.",
        "translation": "我們可以在這收行李。請到六號櫃檯付款，再帶收據回來。",
        "questions": [
          {
            "prompt": "去哪裡付款？",
            "options": [
              "三號櫃檯",
              "登機口",
              "六號櫃檯"
            ],
            "answer": 2,
            "evidence": "We can take your bag here. Please pay at desk six, then come back with the receipt.",
            "explanation": "我們可以在這收行李。請到六號櫃檯付款，再帶收據回來。"
          },
          {
            "prompt": "回來要帶什麼？",
            "options": [
              "收據",
              "護照",
              "登機證"
            ],
            "answer": 0,
            "evidence": "We can take your bag here. Please pay at desk six, then come back with the receipt.",
            "explanation": "我們可以在這收行李。請到六號櫃檯付款，再帶收據回來。"
          }
        ]
      }
    ]
  },
  {
    "day": 3,
    "title": "安檢、登機證與找登機口",
    "subtitle": "Finding the gate",
    "goal": "聽懂安檢後的方向，找到正確登機口。",
    "words": [
      {
        "term": "boarding pass",
        "meaning": "登機證",
        "example": "Do I need my boarding pass here?",
        "translation": "這裡需要我的登機證嗎？"
      },
      {
        "term": "security",
        "meaning": "安檢",
        "example": "Yes, please scan it before you go through security.",
        "translation": "是的，過安檢前請先掃描。"
      },
      {
        "term": "gate",
        "meaning": "登機口",
        "example": "How do I get to gate twelve from there?",
        "translation": "從那裡怎麼去十二號登機口？"
      },
      {
        "term": "past",
        "meaning": "經過",
        "example": "Turn right just past the bookshop and follow the blue signs.",
        "translation": "剛過書店就右轉，沿著藍色標示走。"
      },
      {
        "term": "security checkpoint",
        "meaning": "安檢站",
        "example": "Have your boarding pass ready. The security checkpoint is just ahead.",
        "translation": "請備好登機證。前面就是安檢站。"
      },
      {
        "term": "laptop",
        "meaning": "筆電",
        "example": "Take your laptop out of its case. Place it in a separate tray.",
        "translation": "請取出筆電，單獨放在一個托盤裡。"
      },
      {
        "term": "tray",
        "meaning": "托盤",
        "example": "Take your laptop out of its case. Place it in a separate tray.",
        "translation": "請取出筆電，單獨放在一個托盤裡。"
      },
      {
        "term": "departure gate",
        "meaning": "登機口",
        "example": "Your departure gate is upstairs. Take the escalator on the right.",
        "translation": "你的登機口在樓上。請搭右邊的電扶梯。"
      }
    ],
    "questions": [
      {
        "prompt": "何時掃描登機證？",
        "options": [
          "買書時",
          "安檢前",
          "登機後"
        ],
        "answer": 1,
        "evidence": "Yes, please scan it before you go through security.",
        "explanation": "是的，過安檢前請先掃描。（security：安檢）"
      },
      {
        "prompt": "過書店後怎麼走？",
        "options": [
          "左轉",
          "直走到底",
          "右轉"
        ],
        "answer": 2,
        "evidence": "Turn right just past the bookshop and follow the blue signs.",
        "explanation": "剛過書店就右轉，沿著藍色標示走。（past：經過）"
      }
    ],
    "setting": "搭機、轉機與入境",
    "passage": "Do I need my boarding pass here?\nYes, please scan it before you go through security.\nHow do I get to gate twelve from there?\nTurn right just past the bookshop and follow the blue signs.",
    "translation": "這裡需要我的登機證嗎？\n是的，過安檢前請先掃描。\n從那裡怎麼去十二號登機口？\n剛過書店就右轉，沿著藍色標示走。",
    "phrase": "Do I need my boarding pass here?",
    "phraseZh": "這裡需要我的登機證嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Have your boarding pass ready. The security checkpoint is just ahead. Take your laptop out of its case. Place it in a separate tray.",
        "translation": "請備好登機證。前面就是安檢站。請取出筆電，單獨放在一個托盤裡。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "departure gate",
              "boarding pass",
              "lift"
            ],
            "answer": 1,
            "evidence": "Have your boarding pass ready. The security checkpoint is just ahead.",
            "explanation": "boarding pass 在這裡指「登機證」。請備好登機證。前面就是安檢站。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "等候區",
              "安檢站",
              "托盤"
            ],
            "answer": 2,
            "evidence": "Take your laptop out of its case. Place it in a separate tray.",
            "explanation": "tray 在這裡指「托盤」。請取出筆電，單獨放在一個托盤裡。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Your departure gate is upstairs. Take the escalator on the right. Is there a lift near the waiting area?",
        "translation": "你的登機口在樓上。請搭右邊的電扶梯。等候區附近有電梯嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "departure gate",
              "boarding pass",
              "laptop"
            ],
            "answer": 0,
            "evidence": "Your departure gate is upstairs. Take the escalator on the right.",
            "explanation": "departure gate 在這裡指「登機口」。你的登機口在樓上。請搭右邊的電扶梯。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "托盤",
              "等候區",
              "電扶梯"
            ],
            "answer": 1,
            "evidence": "Is there a lift near the waiting area?",
            "explanation": "waiting area 在這裡指「等候區」。等候區附近有電梯嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The lift is out of order. Use the one near the bookshop, just past the café.",
        "translation": "電梯壞了。請用書店旁那部，就在咖啡館再過去。",
        "questions": [
          {
            "prompt": "什麼設備故障？",
            "options": [
              "電梯",
              "行李轉盤",
              "電扶梯"
            ],
            "answer": 0,
            "evidence": "The lift is out of order. Use the one near the bookshop, just past the café.",
            "explanation": "電梯壞了。請用書店旁那部，就在咖啡館再過去。"
          },
          {
            "prompt": "去哪裡找替代設備？",
            "options": [
              "餐廳內",
              "書店旁",
              "安檢站前"
            ],
            "answer": 1,
            "evidence": "The lift is out of order. Use the one near the bookshop, just past the café.",
            "explanation": "電梯壞了。請用書店旁那部，就在咖啡館再過去。"
          }
        ]
      }
    ]
  },
  {
    "day": 4,
    "title": "登機時間、登機口變更與廣播",
    "subtitle": "A gate change",
    "goal": "分辨原登機口、新登機口與起飛時間。",
    "words": [
      {
        "term": "announcement",
        "meaning": "廣播",
        "example": "I missed the announcement. Are we still at gate nine?",
        "translation": "我沒聽到廣播，還是在九號登機口嗎？"
      },
      {
        "term": "moved to",
        "meaning": "移至",
        "example": "No, our flight has moved to gate fifteen.",
        "translation": "不是，我們的班機改到十五號登機口了。"
      },
      {
        "term": "departure time",
        "meaning": "起飛時間",
        "example": "Has the departure time changed too?",
        "translation": "起飛時間也改了嗎？"
      },
      {
        "term": "Boarding",
        "meaning": "登機",
        "example": "No, we still leave at six. Boarding starts at five thirty.",
        "translation": "沒有，仍是六點起飛。五點半開始登機。"
      },
      {
        "term": "flight",
        "meaning": "航班",
        "example": "Here’s an announcement for passengers on flight sixty. Please listen carefully.",
        "translation": "這是給六十號航班旅客的廣播。請仔細聽。"
      },
      {
        "term": "delayed",
        "meaning": "延誤",
        "example": "The plane is delayed. The new boarding time is four fifteen.",
        "translation": "飛機延誤了。新的登機時間是四點十五分。"
      },
      {
        "term": "boarding time",
        "meaning": "登機時間",
        "example": "The plane is delayed. The new boarding time is four fifteen.",
        "translation": "飛機延誤了。新的登機時間是四點十五分。"
      },
      {
        "term": "gate change",
        "meaning": "更換登機口",
        "example": "We’ve made a gate change. Check the departure board for the new number.",
        "translation": "我們已經更換登機口。請查看出發看板上的新號碼。"
      }
    ],
    "questions": [
      {
        "prompt": "現在該去哪個登機口？",
        "options": [
          "6",
          "15",
          "9"
        ],
        "answer": 1,
        "evidence": "No, our flight has moved to gate fifteen.",
        "explanation": "不是，我們的班機改到十五號登機口了。（moved to：移至）"
      },
      {
        "prompt": "幾點開始登機？",
        "options": [
          "六點半",
          "五點半",
          "六點"
        ],
        "answer": 1,
        "evidence": "No, we still leave at six. Boarding starts at five thirty.",
        "explanation": "沒有，仍是六點起飛。五點半開始登機。（Boarding：登機）"
      }
    ],
    "setting": "搭機、轉機與入境",
    "passage": "I missed the announcement. Are we still at gate nine?\nNo, our flight has moved to gate fifteen.\nHas the departure time changed too?\nNo, we still leave at six. Boarding starts at five thirty.",
    "translation": "我沒聽到廣播，還是在九號登機口嗎？\n不是，我們的班機改到十五號登機口了。\n起飛時間也改了嗎？\n沒有，仍是六點起飛。五點半開始登機。",
    "phrase": "I missed the announcement. Are we still at gate nine?",
    "phraseZh": "我沒聽到廣播，還是在九號登機口嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Here’s an announcement for passengers on flight sixty. Please listen carefully. The plane is delayed. The new boarding time is four fifteen.",
        "translation": "這是給六十號航班旅客的廣播。請仔細聽。飛機延誤了。新的登機時間是四點十五分。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "gate change",
              "final call",
              "announcement"
            ],
            "answer": 2,
            "evidence": "Here’s an announcement for passengers on flight sixty. Please listen carefully.",
            "explanation": "announcement 在這裡指「廣播」。這是給六十號航班旅客的廣播。請仔細聽。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "登機時間",
              "旅客",
              "航班"
            ],
            "answer": 0,
            "evidence": "The plane is delayed. The new boarding time is four fifteen.",
            "explanation": "boarding time 在這裡指「登機時間」。飛機延誤了。新的登機時間是四點十五分。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ve made a gate change. Check the departure board for the new number. Was that the final call for passengers to Christchurch?",
        "translation": "我們已經更換登機口。請查看出發看板上的新號碼。剛才是給前往基督城的旅客的最後登機通知嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "announcement",
              "gate change",
              "delayed"
            ],
            "answer": 1,
            "evidence": "We’ve made a gate change. Check the departure board for the new number.",
            "explanation": "gate change 在這裡指「更換登機口」。我們已經更換登機口。請查看出發看板上的新號碼。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "登機時間",
              "旅客",
              "出發看板"
            ],
            "answer": 1,
            "evidence": "Was that the final call for passengers to Christchurch?",
            "explanation": "passengers 在這裡指「旅客」。剛才是給前往基督城的旅客的最後登機通知嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’re boarding families first. If you’re in group two, please wait until we call your number.",
        "translation": "家庭旅客先登機。第二組請等叫號。",
        "questions": [
          {
            "prompt": "誰先登機？",
            "options": [
              "家庭旅客",
              "第二組",
              "最後一排"
            ],
            "answer": 0,
            "evidence": "We’re boarding families first. If you’re in group two, please wait until we call your number.",
            "explanation": "家庭旅客先登機。第二組請等叫號。"
          },
          {
            "prompt": "第二組現在要做什麼？",
            "options": [
              "排隊登機",
              "等叫號",
              "更換登機口"
            ],
            "answer": 1,
            "evidence": "We’re boarding families first. If you’re in group two, please wait until we call your number.",
            "explanation": "家庭旅客先登機。第二組請等叫號。"
          }
        ]
      }
    ]
  },
  {
    "day": 5,
    "title": "轉機航廈、行李直掛與重新託運",
    "subtitle": "Through to Christchurch",
    "goal": "轉機前確認行李標籤和換航廈的方式。",
    "words": [
      {
        "term": "checked through",
        "meaning": "直掛",
        "example": "Is my bag checked through to Christchurch?",
        "translation": "我的行李有直掛到基督城嗎？"
      },
      {
        "term": "recheck",
        "meaning": "重新託運",
        "example": "No, collect it here and recheck it for your next flight.",
        "translation": "沒有，請在這裡領出，再為下一段航班重新託運。"
      },
      {
        "term": "domestic terminal",
        "meaning": "國內線航廈",
        "example": "How do I get to the domestic terminal?",
        "translation": "我要怎麼去國內線航廈？"
      },
      {
        "term": "transfer bus",
        "meaning": "轉乘巴士",
        "example": "Take the free transfer bus outside door three.",
        "translation": "到三號門外搭免費接駁巴士。"
      },
      {
        "term": "connecting flight",
        "meaning": "轉接航班",
        "example": "Are you catching a connecting flight? Follow the signs to the domestic terminal.",
        "translation": "你要搭轉接航班嗎？請依指標前往國內航廈。"
      },
      {
        "term": "collect",
        "meaning": "領取",
        "example": "Your bags aren’t checked through. Please collect them here first.",
        "translation": "你的行李沒有直掛。請先在這裡領取。"
      },
      {
        "term": "transfer desk",
        "meaning": "轉機櫃檯",
        "example": "Go to the transfer desk next. They’ll print a new baggage tag.",
        "translation": "接著去轉機櫃檯。他們會印一張新的行李條。"
      },
      {
        "term": "baggage tag",
        "meaning": "行李條",
        "example": "Go to the transfer desk next. They’ll print a new baggage tag.",
        "translation": "接著去轉機櫃檯。他們會印一張新的行李條。"
      }
    ],
    "questions": [
      {
        "prompt": "這次轉機要怎麼處理行李？",
        "options": [
          "留在機上",
          "領回再託運",
          "直接等到終點"
        ],
        "answer": 1,
        "evidence": "No, collect it here and recheck it for your next flight.",
        "explanation": "沒有，請在這裡領出，再為下一段航班重新託運。（recheck：重新託運）"
      },
      {
        "prompt": "在哪裡搭接駁車？",
        "options": [
          "三樓",
          "三號門外",
          "三號登機口"
        ],
        "answer": 1,
        "evidence": "Take the free transfer bus outside door three.",
        "explanation": "到三號門外搭免費接駁巴士。（transfer bus：轉乘巴士）"
      }
    ],
    "setting": "搭機、轉機與入境",
    "passage": "Is my bag checked through to Christchurch?\nNo, collect it here and recheck it for your next flight.\nHow do I get to the domestic terminal?\nTake the free transfer bus outside door three.",
    "translation": "我的行李有直掛到基督城嗎？\n沒有，請在這裡領出，再為下一段航班重新託運。\n我要怎麼去國內線航廈？\n到三號門外搭免費接駁巴士。",
    "phrase": "How do I get to the domestic terminal?",
    "phraseZh": "我要怎麼去國內線航廈？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Are you catching a connecting flight? Follow the signs to the domestic terminal. Your bags aren’t checked through. Please collect them here first.",
        "translation": "你要搭轉接航班嗎？請依指標前往國內航廈。你的行李沒有直掛。請先在這裡領取。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "connecting flight",
              "transfer desk",
              "check in again"
            ],
            "answer": 0,
            "evidence": "Are you catching a connecting flight? Follow the signs to the domestic terminal.",
            "explanation": "connecting flight 在這裡指「轉接航班」。你要搭轉接航班嗎？請依指標前往國內航廈。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "領取",
              "最終目的地",
              "國內航廈"
            ],
            "answer": 0,
            "evidence": "Your bags aren’t checked through. Please collect them here first.",
            "explanation": "collect 在這裡指「領取」。你的行李沒有直掛。請先在這裡領取。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Go to the transfer desk next. They’ll print a new baggage tag. Do I need to check in again for my final destination?",
        "translation": "接著去轉機櫃檯。他們會印一張新的行李條。飛往最終目的地前，我需要重新報到嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "connecting flight",
              "transfer desk",
              "checked through"
            ],
            "answer": 1,
            "evidence": "Go to the transfer desk next. They’ll print a new baggage tag.",
            "explanation": "transfer desk 在這裡指「轉機櫃檯」。接著去轉機櫃檯。他們會印一張新的行李條。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "領取",
              "行李條",
              "最終目的地"
            ],
            "answer": 2,
            "evidence": "Do I need to check in again for my final destination?",
            "explanation": "final destination 在這裡指「最終目的地」。飛往最終目的地前，我需要重新報到嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The airport bus is free. It leaves from door eight every fifteen minutes.",
        "translation": "機場巴士免費。每十五分鐘從八號門發車。",
        "questions": [
          {
            "prompt": "從哪裡搭車？",
            "options": [
              "五號門",
              "八號門",
              "十五號門"
            ],
            "answer": 1,
            "evidence": "The airport bus is free. It leaves from door eight every fifteen minutes.",
            "explanation": "機場巴士免費。每十五分鐘從八號門發車。"
          },
          {
            "prompt": "多久一班？",
            "options": [
              "八分鐘",
              "半小時",
              "十五分鐘"
            ],
            "answer": 2,
            "evidence": "The airport bus is free. It leaves from door eight every fifteen minutes.",
            "explanation": "機場巴士免費。每十五分鐘從八號門發車。"
          }
        ]
      }
    ]
  },
  {
    "day": 6,
    "title": "航班延誤、錯過轉機與櫃檯求助",
    "subtitle": "A missed connection",
    "goal": "因延誤錯過班機時，問清改搭的班次。",
    "words": [
      {
        "term": "delayed",
        "meaning": "延誤",
        "example": "My first flight was delayed. I missed my connection to Queenstown.",
        "translation": "我的第一段航班延誤了，沒趕上飛往皇后鎮的班機。"
      },
      {
        "term": "transfer desk",
        "meaning": "轉機櫃檯",
        "example": "The transfer desk can help. It's opposite the café.",
        "translation": "轉機櫃檯可以幫忙，就在咖啡店對面。"
      },
      {
        "term": "rebook",
        "meaning": "改訂",
        "example": "Could you rebook me on the next flight?",
        "translation": "可以幫我改訂下一班嗎？"
      },
      {
        "term": "available",
        "meaning": "可提供的",
        "example": "The noon flight is full, but a seat is available at four.",
        "translation": "中午那班客滿了，不過四點那班還有位子。"
      },
      {
        "term": "delay",
        "meaning": "延誤",
        "example": "We’ve had a long delay. You may miss your connection.",
        "translation": "我們遇到長時間的延誤。你可能會錯過轉機。"
      },
      {
        "term": "miss",
        "meaning": "錯過",
        "example": "We’ve had a long delay. You may miss your connection.",
        "translation": "我們遇到長時間的延誤。你可能會錯過轉機。"
      },
      {
        "term": "fully booked",
        "meaning": "客滿",
        "example": "We can rebook you for tomorrow. Tonight’s flight is fully booked.",
        "translation": "我們可以幫你改訂明天的班機。今晚已經客滿了。"
      },
      {
        "term": "meal voucher",
        "meaning": "餐券",
        "example": "Here’s a meal voucher. It’s valid until midnight.",
        "translation": "這是餐券。到午夜前都有效。"
      }
    ],
    "questions": [
      {
        "prompt": "要去哪裡求助？",
        "options": [
          "咖啡店裡",
          "咖啡店對面",
          "出口旁"
        ],
        "answer": 1,
        "evidence": "The transfer desk can help. It's opposite the café.",
        "explanation": "轉機櫃檯可以幫忙，就在咖啡店對面。（transfer desk：轉機櫃檯）"
      },
      {
        "prompt": "哪班還有位子？",
        "options": [
          "中午十二點",
          "下午四點",
          "早上六點"
        ],
        "answer": 1,
        "evidence": "The noon flight is full, but a seat is available at four.",
        "explanation": "中午那班客滿了，不過四點那班還有位子。（available：可提供的）"
      }
    ],
    "setting": "搭機、轉機與入境",
    "passage": "My first flight was delayed. I missed my connection to Queenstown.\nThe transfer desk can help. It's opposite the café.\nCould you rebook me on the next flight?\nThe noon flight is full, but a seat is available at four.",
    "translation": "我的第一段航班延誤了，沒趕上飛往皇后鎮的班機。\n轉機櫃檯可以幫忙，就在咖啡店對面。\n可以幫我改訂下一班嗎？\n中午那班客滿了，不過四點那班還有位子。",
    "phrase": "Could you rebook me on the next flight?",
    "phraseZh": "可以幫我改訂下一班嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We’ve had a long delay. You may miss your connection. We can rebook you for tomorrow. Tonight’s flight is fully booked.",
        "translation": "我們遇到長時間的延誤。你可能會錯過轉機。我們可以幫你改訂明天的班機。今晚已經客滿了。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "delay",
              "meal voucher",
              "waiting list"
            ],
            "answer": 0,
            "evidence": "We’ve had a long delay. You may miss your connection.",
            "explanation": "delay 在這裡指「延誤」。我們遇到長時間的延誤。你可能會錯過轉機。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "更早的班機",
              "客滿",
              "錯過"
            ],
            "answer": 1,
            "evidence": "We can rebook you for tomorrow. Tonight’s flight is fully booked.",
            "explanation": "fully booked 在這裡指「客滿」。我們可以幫你改訂明天的班機。今晚已經客滿了。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Here’s a meal voucher. It’s valid until midnight. Could you put me on the waiting list for an earlier flight?",
        "translation": "這是餐券。到午夜前都有效。可以讓我登記候補名單，搭更早的班機嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "delay",
              "rebook",
              "meal voucher"
            ],
            "answer": 2,
            "evidence": "Here’s a meal voucher. It’s valid until midnight.",
            "explanation": "meal voucher 在這裡指「餐券」。這是餐券。到午夜前都有效。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "更早的班機",
              "客滿",
              "有效"
            ],
            "answer": 0,
            "evidence": "Could you put me on the waiting list for an earlier flight?",
            "explanation": "earlier flight 在這裡指「更早的班機」。可以讓我登記候補名單，搭更早的班機嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your new flight leaves at noon. We’ve booked a hotel for tonight, but breakfast isn’t included.",
        "translation": "新航班中午起飛。今晚訂了旅館，但不含早餐。",
        "questions": [
          {
            "prompt": "何時起飛？",
            "options": [
              "早上",
              "中午",
              "午夜"
            ],
            "answer": 1,
            "evidence": "Your new flight leaves at noon. We’ve booked a hotel for tonight, but breakfast isn’t included.",
            "explanation": "新航班中午起飛。今晚訂了旅館，但不含早餐。"
          },
          {
            "prompt": "哪一項未包含？",
            "options": [
              "早餐",
              "住宿",
              "新班機"
            ],
            "answer": 0,
            "evidence": "Your new flight leaves at noon. We’ve booked a hotel for tonight, but breakfast isn’t included.",
            "explanation": "新航班中午起飛。今晚訂了旅館，但不含早餐。"
          }
        ]
      }
    ]
  },
  {
    "day": 7,
    "title": "週複習：完成登機、轉機與入境對話",
    "subtitle": "From check-in to arrivals",
    "goal": "分別扮演報到人員和入境旅客，說出轉機與申報需求。",
    "words": [
      {
        "term": "window seat",
        "meaning": "靠窗座位",
        "example": "Could I have a window seat on both flights?",
        "translation": "兩段航班都能給我靠窗的位子嗎？"
      },
      {
        "term": "connecting flight",
        "meaning": "轉接航班",
        "example": "Only on the second one. Check the screen for your connecting flight in Sydney.",
        "translation": "只有第二段可以。在雪梨請看螢幕確認轉接航班。"
      },
      {
        "term": "declare",
        "meaning": "申報",
        "example": "We've landed in Christchurch. Where can I declare these snacks?",
        "translation": "我們到基督城了。這些零食要去哪裡申報？"
      },
      {
        "term": "inspection",
        "meaning": "檢查",
        "example": "Speak to the officer by the inspection sign and show your declaration.",
        "translation": "請找檢查標誌旁的人員，出示申報資料。"
      },
      {
        "term": "boarding pass",
        "meaning": "登機證",
        "example": "Keep your boarding pass handy. We’ll scan it at the departure gate.",
        "translation": "把登機證放在手邊。我們會在登機口掃描。"
      },
      {
        "term": "departure gate",
        "meaning": "登機口",
        "example": "Keep your boarding pass handy. We’ll scan it at the departure gate.",
        "translation": "把登機證放在手邊。我們會在登機口掃描。"
      },
      {
        "term": "transfer desk",
        "meaning": "轉機櫃檯",
        "example": "Your connecting flight is late. The transfer desk can explain your options.",
        "translation": "你的轉接航班晚了。轉機櫃檯能說明有哪些選擇。"
      },
      {
        "term": "collect",
        "meaning": "領取",
        "example": "Please collect your bags first. Show your passport to the officer.",
        "translation": "先領取行李。向人員出示護照。"
      }
    ],
    "questions": [
      {
        "prompt": "哪一段有靠窗座位？",
        "options": [
          "兩段都有",
          "第二段",
          "第一段"
        ],
        "answer": 1,
        "evidence": "Only on the second one. Check the screen for your connecting flight in Sydney.",
        "explanation": "只有第二段可以。在雪梨請看螢幕確認轉接航班。（connecting flight：轉接航班）"
      },
      {
        "prompt": "誰能協助確認零食申報？",
        "options": [
          "檢查標誌旁的人員",
          "登機口人員",
          "接駁車司機"
        ],
        "answer": 0,
        "evidence": "Speak to the officer by the inspection sign and show your declaration.",
        "explanation": "請找檢查標誌旁的人員，出示申報資料。（inspection：檢查）"
      }
    ],
    "setting": "搭機、轉機與入境",
    "passage": "Could I have a window seat on both flights?\nOnly on the second one. Check the screen for your connecting flight in Sydney.\nWe've landed in Christchurch. Where can I declare these snacks?\nSpeak to the officer by the inspection sign and show your declaration.",
    "translation": "兩段航班都能給我靠窗的位子嗎？\n只有第二段可以。在雪梨請看螢幕確認轉接航班。\n我們到基督城了。這些零食要去哪裡申報？\n請找檢查標誌旁的人員，出示申報資料。",
    "phrase": "We've landed in Christchurch. Where can I declare these snacks?",
    "phraseZh": "我們到基督城了。這些零食要去哪裡申報？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Keep your boarding pass handy. We’ll scan it at the departure gate. Your connecting flight is late. The transfer desk can explain your options.",
        "translation": "把登機證放在手邊。我們會在登機口掃描。你的轉接航班晚了。轉機櫃檯能說明有哪些選擇。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "collect",
              "boarding pass",
              "unsure"
            ],
            "answer": 1,
            "evidence": "Keep your boarding pass handy. We’ll scan it at the departure gate.",
            "explanation": "boarding pass 在這裡指「登機證」。把登機證放在手邊。我們會在登機口掃描。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "申報",
              "轉機櫃檯",
              "登機口"
            ],
            "answer": 1,
            "evidence": "Your connecting flight is late. The transfer desk can explain your options.",
            "explanation": "transfer desk 在這裡指「轉機櫃檯」。你的轉接航班晚了。轉機櫃檯能說明有哪些選擇。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Please collect your bags first. Show your passport to the officer. I’m unsure about these snacks. Should I declare them?",
        "translation": "先領取行李。向人員出示護照。這些零食我不確定，需要申報嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "collect",
              "boarding pass",
              "connecting flight"
            ],
            "answer": 0,
            "evidence": "Please collect your bags first. Show your passport to the officer.",
            "explanation": "collect 在這裡指「領取」。先領取行李。向人員出示護照。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "申報",
              "轉機櫃檯",
              "護照"
            ],
            "answer": 0,
            "evidence": "I’m unsure about these snacks. Should I declare them?",
            "explanation": "declare 在這裡指「申報」。這些零食我不確定，需要申報嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your bag is on the next plane. Leave your hotel address and we’ll deliver it tonight.",
        "translation": "行李在下一班飛機上。留下旅館地址，今晚送達。",
        "questions": [
          {
            "prompt": "需要留下什麼？",
            "options": [
              "房卡",
              "護照",
              "旅館地址"
            ],
            "answer": 2,
            "evidence": "Your bag is on the next plane. Leave your hotel address and we’ll deliver it tonight.",
            "explanation": "行李在下一班飛機上。留下旅館地址，今晚送達。"
          },
          {
            "prompt": "何時送達？",
            "options": [
              "今晚",
              "明早",
              "中午"
            ],
            "answer": 0,
            "evidence": "Your bag is on the next plane. Leave your hotel address and we’ll deliver it tonight.",
            "explanation": "行李在下一班飛機上。留下旅館地址，今晚送達。"
          }
        ]
      }
    ]
  },
  {
    "day": 8,
    "title": "取車時的油量與保險",
    "subtitle": "Picking up your rental car",
    "setting": "租車櫃檯・合約確認",
    "goal": "分清楚保證金與保險自負額，確認油品及還車要求。",
    "words": [
      {
        "term": "bond",
        "meaning": "保證金／押金",
        "example": "How much is the bond?",
        "translation": "保證金是多少？"
      },
      {
        "term": "excess",
        "meaning": "保險自負額",
        "example": "What is the insurance excess?",
        "translation": "保險自負額是多少？"
      },
      {
        "term": "unleaded petrol",
        "meaning": "無鉛汽油",
        "example": "Does this car use unleaded petrol?",
        "translation": "這輛車使用無鉛汽油嗎？"
      },
      {
        "term": "full tank",
        "meaning": "滿油箱",
        "example": "Should I return it with a full tank?",
        "translation": "還車時需要加滿油嗎？"
      },
      {
        "term": "fuel gauge",
        "meaning": "油量表",
        "example": "The fuel gauge shows half a tank.",
        "translation": "油量表顯示還有半桶油。"
      },
      {
        "term": "scratch",
        "meaning": "刮痕",
        "example": "There is a scratch on the door.",
        "translation": "車門上有一道刮痕。"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "Can I get a receipt for the petrol?",
        "translation": "可以給我加油收據嗎？"
      },
      {
        "term": "key drop box",
        "meaning": "鑰匙投遞箱",
        "example": "Where is the key drop box?",
        "translation": "鑰匙投遞箱在哪裡？"
      }
    ],
    "passage": "This car uses unleaded petrol. Please return it with a full tank. Your agreement shows the bond and the insurance excess. They are different amounts. Before you sign, please check the fuel policy and the return location. If you do not understand a charge, ask us to explain it. You can also ask which types of damage your cover includes.",
    "translation": "這輛車使用無鉛汽油，還車時請加滿油。你的合約列出了保證金與保險自負額，兩者是不同的金額。簽名前請確認油量規定及還車地點。如果不明白某筆費用，請我們解釋。你也可以詢問保障包含哪些損壞類型。",
    "phrase": "Could you explain the insurance excess, please?",
    "phraseZh": "可以請你解釋保險自負額嗎？",
    "questions": [
      {
        "prompt": "根據這份練習說明，還車時需要做什麼？",
        "options": [
          "把油用完",
          "將車加滿油",
          "直接停在任何機場停車場"
        ],
        "answer": 1,
        "evidence": "Please return it with a full tank.",
        "explanation": "return it 是還車，with a full tank 是油箱加滿的狀態。"
      },
      {
        "prompt": "bond 與 insurance excess 的關係為何？",
        "options": [
          "完全相同的費用",
          "兩者都代表油費",
          "不同的金額與概念"
        ],
        "answer": 2,
        "evidence": "They are different amounts.",
        "explanation": "bond 是保證金，excess 是保險自負額，不能互相代換。"
      }
    ],
    "note": "此為虛構租車說明，並非任何公司的條款。油品、保險、保障與還車政策都需依你實際的車輛及合約確認。",
    "source": {
      "title": "NZTA：海外旅客在紐西蘭開車",
      "url": "https://www.nzta.govt.nz/travelling-on-our-roads/visitors-and-new-residents/visiting-new-zealand"
    },
    "listening": [
      {
        "title": "取車前的車況紀錄",
        "passage": "We’ve already noted the scratch on the back door. If you spot any other damage, take a photo and email it to us before you leave the car park. You’ll find our email address at the top of your rental agreement.",
        "translation": "後車門的刮痕已登記。如果看到其他車損，請在離開停車場前拍照並寄給我們。電子郵件地址在租車合約最上方。",
        "questions": [
          {
            "prompt": "哪一處車損已經登記？",
            "options": [
              "前車門刮痕",
              "後車門刮痕",
              "後保險桿凹痕"
            ],
            "answer": 1,
            "evidence": "already noted the scratch on the back door",
            "explanation": "already noted 表示已經記錄過。"
          },
          {
            "prompt": "發現其他車損，何時要寄出照片？",
            "options": [
              "離開停車場前",
              "還車後",
              "收到帳單後"
            ],
            "answer": 0,
            "evidence": "before you leave the car park",
            "explanation": "before 後面接的是寄照片的期限。"
          }
        ]
      },
      {
        "title": "油量與還車約定",
        "passage": "I’ve checked the fuel gauge. It’s only half full, so I’ve changed your agreement. You can bring the car back with half a tank. If you’ve already paid for a full tank, show me your receipt and I’ll arrange a refund.",
        "translation": "我看過油量表，油箱只有半滿，所以已修改合約。還車時有半桶油就可以。如果已付整桶油的錢，請出示收據，我會安排退款。",
        "questions": [
          {
            "prompt": "依這份修改過的合約，還車時要留多少油？",
            "options": [
              "滿桶",
              "四分之一桶",
              "半桶"
            ],
            "answer": 2,
            "evidence": "bring the car back with half a tank",
            "explanation": "bring the car back 指還車，half a tank 是半桶油。"
          },
          {
            "prompt": "已付整桶油的錢，要出示什麼申請退款？",
            "options": [
              "駕照",
              "收據",
              "油量表照片"
            ],
            "answer": 1,
            "evidence": "show me your receipt",
            "explanation": "receipt 是付款證明，refund 是退款。"
          }
        ]
      },
      {
        "title": "打烊後還車",
        "passage": "Our office closes at six. If you arrive later, park in a space marked Returns, then put the keys in the key drop box beside the office door. The last airport shuttle leaves at seven thirty from the bus stop across the road.",
        "translation": "辦公室六點關門。晚到的話，請停在標示 Returns 的車位，再將鑰匙投入辦公室門旁的鑰匙箱。最後一班機場接駁車七點半從馬路對面的公車站出發。",
        "questions": [
          {
            "prompt": "晚到時，鑰匙要放哪裡？",
            "options": [
              "辦公室門旁的投遞箱",
              "車內",
              "公車站旁的投遞箱"
            ],
            "answer": 0,
            "evidence": "key drop box beside the office door",
            "explanation": "beside 是緊鄰，注意門旁和馬路對面的差別。"
          },
          {
            "prompt": "最後一班接駁車何時開？",
            "options": [
              "六點",
              "七點",
              "七點半"
            ],
            "answer": 2,
            "evidence": "last airport shuttle leaves at seven thirty",
            "explanation": "six 是關門時間，leaves 後才是發車時間。"
          }
        ]
      }
    ]
  },
  {
    "day": 9,
    "title": "讀懂租車合約欄位",
    "subtitle": "Reading the agreement",
    "goal": "簽約前核對駕駛、租期和里程限制。",
    "words": [
      {
        "term": "rental agreement",
        "meaning": "租車合約",
        "example": "Where do I put my name on the rental agreement?",
        "translation": "租車合約上哪裡填名字？"
      },
      {
        "term": "main driver",
        "meaning": "主要駕駛人",
        "example": "Under main driver. The dates beside it cover five days.",
        "translation": "填在主要駕駛人欄位，旁邊的日期涵蓋五天。"
      },
      {
        "term": "unlimited kilometres",
        "meaning": "不限里程",
        "example": "Does this rate include unlimited kilometres?",
        "translation": "這個費率包含不限里程嗎？"
      },
      {
        "term": "sign",
        "meaning": "簽名",
        "example": "Yes. Please check the return date before you sign.",
        "translation": "包含。簽名前請核對還車日期。"
      },
      {
        "term": "driver’s name",
        "meaning": "駕駛人姓名",
        "example": "Here’s your rental agreement. Check the spelling of the driver’s name.",
        "translation": "這是租車合約。請核對駕駛人姓名的拼法。"
      },
      {
        "term": "daily rate",
        "meaning": "每日租金",
        "example": "The daily rate is on page one. It includes unlimited kilometres.",
        "translation": "每日租金在第一頁。費用包含不限里程。"
      },
      {
        "term": "return date",
        "meaning": "還車日期",
        "example": "Look at the return date. There’s a space for your signature below it.",
        "translation": "看看還車日期。下方留有簽名欄。"
      },
      {
        "term": "signature",
        "meaning": "簽名",
        "example": "Look at the return date. There’s a space for your signature below it.",
        "translation": "看看還車日期。下方留有簽名欄。"
      }
    ],
    "questions": [
      {
        "prompt": "租期有多長？",
        "options": [
          "五週",
          "三天",
          "五天"
        ],
        "answer": 2,
        "evidence": "Under main driver. The dates beside it cover five days.",
        "explanation": "填在主要駕駛人欄位，旁邊的日期涵蓋五天。（main driver：主要駕駛人）"
      },
      {
        "prompt": "簽名前要再確認什麼？",
        "options": [
          "還車日期",
          "油品",
          "航班"
        ],
        "answer": 0,
        "evidence": "Yes. Please check the return date before you sign.",
        "explanation": "包含。簽名前請核對還車日期。（sign：簽名）"
      }
    ],
    "setting": "把租車的細節問清楚",
    "passage": "Where do I put my name on the rental agreement?\nUnder main driver. The dates beside it cover five days.\nDoes this rate include unlimited kilometres?\nYes. Please check the return date before you sign.",
    "translation": "租車合約上哪裡填名字？\n填在主要駕駛人欄位，旁邊的日期涵蓋五天。\n這個費率包含不限里程嗎？\n包含。簽名前請核對還車日期。",
    "phrase": "Where do I put my name on the rental agreement?",
    "phraseZh": "租車合約上哪裡填名字？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Here’s your rental agreement. Check the spelling of the driver’s name. The daily rate is on page one. It includes unlimited kilometres.",
        "translation": "這是租車合約。請核對駕駛人姓名的拼法。每日租金在第一頁。費用包含不限里程。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "return date",
              "copy",
              "rental agreement"
            ],
            "answer": 2,
            "evidence": "Here’s your rental agreement. Check the spelling of the driver’s name.",
            "explanation": "rental agreement 在這裡指「租車合約」。這是租車合約。請核對駕駛人姓名的拼法。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "不限里程",
              "總費用",
              "駕駛人姓名"
            ],
            "answer": 0,
            "evidence": "The daily rate is on page one. It includes unlimited kilometres.",
            "explanation": "unlimited kilometres 在這裡指「不限里程」。每日租金在第一頁。費用包含不限里程。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Look at the return date. There’s a space for your signature below it. Can I have a copy showing the total cost?",
        "translation": "看看還車日期。下方留有簽名欄。可以給我一份列出總費用的副本嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "rental agreement",
              "return date",
              "daily rate"
            ],
            "answer": 1,
            "evidence": "Look at the return date. There’s a space for your signature below it.",
            "explanation": "return date 在這裡指「還車日期」。看看還車日期。下方留有簽名欄。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "不限里程",
              "總費用",
              "簽名"
            ],
            "answer": 1,
            "evidence": "Can I have a copy showing the total cost?",
            "explanation": "total cost 在這裡指「總費用」。可以給我一份列出總費用的副本嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The price is for three days. Adding a fourth day costs sixty dollars, including tax.",
        "translation": "價格含三天。多租一天含稅六十元。",
        "questions": [
          {
            "prompt": "原價含幾天？",
            "options": [
              "三天",
              "四天",
              "六天"
            ],
            "answer": 0,
            "evidence": "The price is for three days. Adding a fourth day costs sixty dollars, including tax.",
            "explanation": "價格含三天。多租一天含稅六十元。"
          },
          {
            "prompt": "加一天多少錢？",
            "options": [
              "十六元",
              "六十元",
              "四十元"
            ],
            "answer": 1,
            "evidence": "The price is for three days. Adding a fourth day costs sixty dollars, including tax.",
            "explanation": "價格含三天。多租一天含稅六十元。"
          }
        ]
      }
    ]
  },
  {
    "day": 10,
    "title": "核對車損與拍照紀錄",
    "subtitle": "Before driving away",
    "goal": "把取車前就有的刮痕記在車況表上。",
    "words": [
      {
        "term": "scratch",
        "meaning": "刮痕",
        "example": "There's a scratch on the left rear door.",
        "translation": "左後車門上有一道刮痕。"
      },
      {
        "term": "condition report",
        "meaning": "車況表",
        "example": "I see it. It's missing from the condition report.",
        "translation": "我看到了，車況表上漏記了。"
      },
      {
        "term": "mark",
        "meaning": "標記",
        "example": "Could you mark it on the diagram while I take a photo?",
        "translation": "我拍照時，可以請你在圖上標出來嗎？"
      },
      {
        "term": "copy",
        "meaning": "副本",
        "example": "Done. I'll email you a copy before you leave.",
        "translation": "標好了，你離開前我會寄一份副本到你的信箱。"
      },
      {
        "term": "bumper",
        "meaning": "保險桿",
        "example": "Walk around the car with me. Check the bumper for a dent.",
        "translation": "跟我繞車看看。檢查保險桿有沒有凹痕。"
      },
      {
        "term": "dent",
        "meaning": "凹痕",
        "example": "Walk around the car with me. Check the bumper for a dent.",
        "translation": "跟我繞車看看。檢查保險桿有沒有凹痕。"
      },
      {
        "term": "chip",
        "meaning": "缺口",
        "example": "There’s a small chip in the windscreen. We’ve marked it in red.",
        "translation": "擋風玻璃有個小缺口。我們已用紅色標記。"
      },
      {
        "term": "windscreen",
        "meaning": "擋風玻璃",
        "example": "There’s a small chip in the windscreen. We’ve marked it in red.",
        "translation": "擋風玻璃有個小缺口。我們已用紅色標記。"
      }
    ],
    "questions": [
      {
        "prompt": "刮痕在哪裡？",
        "options": [
          "左後車門",
          "後車廂",
          "右前車門"
        ],
        "answer": 0,
        "evidence": "There's a scratch on the left rear door.",
        "explanation": "左後車門上有一道刮痕。（scratch：刮痕）"
      },
      {
        "prompt": "如何收到更新的車況表？",
        "options": [
          "電子郵件",
          "簡訊連結",
          "郵寄紙本"
        ],
        "answer": 0,
        "evidence": "Done. I'll email you a copy before you leave.",
        "explanation": "標好了，你離開前我會寄一份副本到你的信箱。（copy：副本）"
      }
    ],
    "setting": "把租車的細節問清楚",
    "passage": "There's a scratch on the left rear door.\nI see it. It's missing from the condition report.\nCould you mark it on the diagram while I take a photo?\nDone. I'll email you a copy before you leave.",
    "translation": "左後車門上有一道刮痕。\n我看到了，車況表上漏記了。\n我拍照時，可以請你在圖上標出來嗎？\n標好了，你離開前我會寄一份副本到你的信箱。",
    "phrase": "Could you mark it on the diagram while I take a photo?",
    "phraseZh": "我拍照時，可以請你在圖上標出來嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Walk around the car with me. Check the bumper for a dent. There’s a small chip in the windscreen. We’ve marked it in red.",
        "translation": "跟我繞車看看。檢查保險桿有沒有凹痕。擋風玻璃有個小缺口。我們已用紅色標記。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bumper",
              "existing damage",
              "crack"
            ],
            "answer": 0,
            "evidence": "Walk around the car with me. Check the bumper for a dent.",
            "explanation": "bumper 在這裡指「保險桿」。跟我繞車看看。檢查保險桿有沒有凹痕。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "擋風玻璃",
              "車況報告",
              "凹痕"
            ],
            "answer": 0,
            "evidence": "There’s a small chip in the windscreen. We’ve marked it in red.",
            "explanation": "windscreen 在這裡指「擋風玻璃」。擋風玻璃有個小缺口。我們已用紅色標記。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Please photograph the existing damage. Include the number plate in one photo. Could you add this crack to the condition report?",
        "translation": "請拍下既有車損。其中一張要拍到車牌。可以把這條裂縫加到車況報告嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bumper",
              "existing damage",
              "chip"
            ],
            "answer": 1,
            "evidence": "Please photograph the existing damage. Include the number plate in one photo.",
            "explanation": "existing damage 在這裡指「既有車損」。請拍下既有車損。其中一張要拍到車牌。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "擋風玻璃",
              "車牌",
              "車況報告"
            ],
            "answer": 2,
            "evidence": "Could you add this crack to the condition report?",
            "explanation": "condition report 在這裡指「車況報告」。可以把這條裂縫加到車況報告嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The seat has a small stain. I’ll note it now and send you a copy by email.",
        "translation": "座椅有小污漬。我現在登記，副本用電郵寄給你。",
        "questions": [
          {
            "prompt": "哪裡有污漬？",
            "options": [
              "車門",
              "座椅",
              "車窗"
            ],
            "answer": 1,
            "evidence": "The seat has a small stain. I’ll note it now and send you a copy by email.",
            "explanation": "座椅有小污漬。我現在登記，副本用電郵寄給你。"
          },
          {
            "prompt": "怎麼收到副本？",
            "options": [
              "郵寄",
              "現場列印",
              "電子郵件"
            ],
            "answer": 2,
            "evidence": "The seat has a small stain. I’ll note it now and send you a copy by email.",
            "explanation": "座椅有小污漬。我現在登記，副本用電郵寄給你。"
          }
        ]
      }
    ]
  },
  {
    "day": 11,
    "title": "詢問保障與不保事項",
    "subtitle": "What's covered?",
    "goal": "問出輪胎和擋風玻璃是否分別受保障。",
    "words": [
      {
        "term": "cover",
        "meaning": "保障",
        "example": "Does the basic cover include damage to the windscreen?",
        "translation": "基本保障包含擋風玻璃損壞嗎？"
      },
      {
        "term": "tyre damage",
        "meaning": "輪胎損壞",
        "example": "Yes, but tyre damage is excluded from this plan.",
        "translation": "包含，但這個方案不保輪胎損壞。"
      },
      {
        "term": "add-on",
        "meaning": "加購項目",
        "example": "Is there an add-on for that?",
        "translation": "有針對這部分的加購方案嗎？"
      },
      {
        "term": "exclusions",
        "meaning": "除外事項",
        "example": "Yes. Check the exclusions on page three before you decide.",
        "translation": "有，決定前先看第三頁的除外事項。"
      },
      {
        "term": "theft",
        "meaning": "失竊",
        "example": "We offer two types of cover. The first includes theft.",
        "translation": "我們提供兩種保障。第一種包含失竊。"
      },
      {
        "term": "premium plan",
        "meaning": "進階方案",
        "example": "Our premium plan costs more. It also covers the undercarriage.",
        "translation": "我們的進階方案較貴。它也保障車底底盤。"
      },
      {
        "term": "undercarriage",
        "meaning": "車底底盤",
        "example": "Our premium plan costs more. It also covers the undercarriage.",
        "translation": "我們的進階方案較貴。它也保障車底底盤。"
      },
      {
        "term": "policy",
        "meaning": "保單",
        "example": "Does this policy cover a broken side mirror?",
        "translation": "這份保單是否保障破損的後視鏡？"
      }
    ],
    "questions": [
      {
        "prompt": "這個基本方案不保什麼？",
        "options": [
          "兩者都不保",
          "輪胎損壞",
          "擋風玻璃損壞"
        ],
        "answer": 1,
        "evidence": "Yes, but tyre damage is excluded from this plan.",
        "explanation": "包含，但這個方案不保輪胎損壞。（tyre damage：輪胎損壞）"
      },
      {
        "prompt": "哪一頁有除外事項？",
        "options": [
          "第二頁",
          "第一頁",
          "第三頁"
        ],
        "answer": 2,
        "evidence": "Yes. Check the exclusions on page three before you decide.",
        "explanation": "有，決定前先看第三頁的除外事項。（exclusions：除外事項）"
      }
    ],
    "setting": "把租車的細節問清楚",
    "passage": "Does the basic cover include damage to the windscreen?\nYes, but tyre damage is excluded from this plan.\nIs there an add-on for that?\nYes. Check the exclusions on page three before you decide.",
    "translation": "基本保障包含擋風玻璃損壞嗎？\n包含，但這個方案不保輪胎損壞。\n有針對這部分的加購方案嗎？\n有，決定前先看第三頁的除外事項。",
    "phrase": "Is there an add-on for that?",
    "phraseZh": "有針對這部分的加購方案嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We offer two types of cover. The first includes theft. Look under exclusions. You’ll see that tyre damage isn’t included.",
        "translation": "我們提供兩種保障。第一種包含失竊。看看不保事項。你會發現沒有包含輪胎損壞。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cover",
              "premium plan",
              "policy"
            ],
            "answer": 0,
            "evidence": "We offer two types of cover. The first includes theft.",
            "explanation": "cover 在這裡指「保障」。我們提供兩種保障。第一種包含失竊。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "後視鏡",
              "輪胎損壞",
              "失竊"
            ],
            "answer": 1,
            "evidence": "Look under exclusions. You’ll see that tyre damage isn’t included.",
            "explanation": "tyre damage 在這裡指「輪胎損壞」。看看不保事項。你會發現沒有包含輪胎損壞。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Our premium plan costs more. It also covers the undercarriage. Does this policy cover a broken side mirror?",
        "translation": "我們的進階方案較貴。它也保障車底底盤。這份保單是否保障破損的後視鏡？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cover",
              "exclusions",
              "premium plan"
            ],
            "answer": 2,
            "evidence": "Our premium plan costs more. It also covers the undercarriage.",
            "explanation": "premium plan 在這裡指「進階方案」。我們的進階方案較貴。它也保障車底底盤。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "後視鏡",
              "輪胎損壞",
              "車底底盤"
            ],
            "answer": 0,
            "evidence": "Does this policy cover a broken side mirror?",
            "explanation": "side mirror 在這裡指「後視鏡」。這份保單是否保障破損的後視鏡？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The basic option covers the windows but not the tyres. Adding tyre cover costs five dollars per day.",
        "translation": "基本方案保車窗，不保輪胎。輪胎加保每天五元。",
        "questions": [
          {
            "prompt": "基本方案保障什麼？",
            "options": [
              "輪胎",
              "車窗",
              "鑰匙"
            ],
            "answer": 1,
            "evidence": "The basic option covers the windows but not the tyres. Adding tyre cover costs five dollars per day.",
            "explanation": "基本方案保車窗，不保輪胎。輪胎加保每天五元。"
          },
          {
            "prompt": "五元怎麼計算？",
            "options": [
              "每天",
              "每次租車",
              "每小時"
            ],
            "answer": 0,
            "evidence": "The basic option covers the windows but not the tyres. Adding tyre cover costs five dollars per day.",
            "explanation": "基本方案保車窗，不保輪胎。輪胎加保每天五元。"
          }
        ]
      }
    ]
  },
  {
    "day": 12,
    "title": "加駕駛人與必要文件",
    "subtitle": "Sharing the driving",
    "goal": "替同行者登記，聽懂需要哪些文件。",
    "words": [
      {
        "term": "additional driver",
        "meaning": "額外駕駛人",
        "example": "Can I list my sister as an additional driver?",
        "translation": "能把我妹妹列為額外駕駛人嗎？"
      },
      {
        "term": "original licence",
        "meaning": "駕照正本",
        "example": "Yes, we need to see her original licence and a translation.",
        "translation": "可以，我們要看她的駕照正本和譯本。"
      },
      {
        "term": "in person",
        "meaning": "本人親自",
        "example": "Does she need to come to the counter in person?",
        "translation": "需要她本人親自到櫃檯嗎？"
      },
      {
        "term": "take the wheel",
        "meaning": "接手開車",
        "example": "Yes, she must sign the form before she can take the wheel.",
        "translation": "需要，她必須先簽表格才能接手開車。"
      },
      {
        "term": "translation",
        "meaning": "翻譯本",
        "example": "We need a translation too. Please check the expiry date.",
        "translation": "我們也需要翻譯本。請確認到期日。"
      },
      {
        "term": "expiry date",
        "meaning": "到期日",
        "example": "We need a translation too. Please check the expiry date.",
        "translation": "我們也需要翻譯本。請確認到期日。"
      },
      {
        "term": "home address",
        "meaning": "住家地址",
        "example": "Fill in your home address. Then add a contact number.",
        "translation": "填入住家地址。再加上聯絡電話。"
      },
      {
        "term": "contact number",
        "meaning": "聯絡電話",
        "example": "Fill in your home address. Then add a contact number.",
        "translation": "填入住家地址。再加上聯絡電話。"
      }
    ],
    "questions": [
      {
        "prompt": "櫃檯要求看什麼？",
        "options": [
          "訂房單",
          "只有譯本",
          "駕照正本與譯本"
        ],
        "answer": 2,
        "evidence": "Yes, we need to see her original licence and a translation.",
        "explanation": "可以，我們要看她的駕照正本和譯本。（original licence：駕照正本）"
      },
      {
        "prompt": "妹妹何時才能接手開車？",
        "options": [
          "抵達機場前",
          "簽完表格後",
          "口頭告知後"
        ],
        "answer": 1,
        "evidence": "Yes, she must sign the form before she can take the wheel.",
        "explanation": "需要，她必須先簽表格才能接手開車。（take the wheel：接手開車）"
      }
    ],
    "setting": "把租車的細節問清楚",
    "passage": "Can I list my sister as an additional driver?\nYes, we need to see her original licence and a translation.\nDoes she need to come to the counter in person?\nYes, she must sign the form before she can take the wheel.",
    "translation": "能把我妹妹列為額外駕駛人嗎？\n可以，我們要看她的駕照正本和譯本。\n需要她本人親自到櫃檯嗎？\n需要，她必須先簽表格才能接手開車。",
    "phrase": "Does she need to come to the counter in person?",
    "phraseZh": "需要她本人親自到櫃檯嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "An additional driver must come to the desk. Bring the original licence. We need a translation too. Please check the expiry date.",
        "translation": "額外駕駛人要到櫃檯。請帶駕照正本。我們也需要翻譯本。請確認到期日。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "home address",
              "additional driver",
              "minimum age"
            ],
            "answer": 1,
            "evidence": "An additional driver must come to the desk. Bring the original licence.",
            "explanation": "additional driver 在這裡指「額外駕駛人」。額外駕駛人要到櫃檯。請帶駕照正本。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "第二位駕駛人",
              "到期日",
              "駕照正本"
            ],
            "answer": 1,
            "evidence": "We need a translation too. Please check the expiry date.",
            "explanation": "expiry date 在這裡指「到期日」。我們也需要翻譯本。請確認到期日。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Fill in your home address. Then add a contact number. Is there a minimum age for the second driver?",
        "translation": "填入住家地址。再加上聯絡電話。第二位駕駛人有最低年齡限制嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "home address",
              "additional driver",
              "translation"
            ],
            "answer": 0,
            "evidence": "Fill in your home address. Then add a contact number.",
            "explanation": "home address 在這裡指「住家地址」。填入住家地址。再加上聯絡電話。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "第二位駕駛人",
              "到期日",
              "聯絡電話"
            ],
            "answer": 0,
            "evidence": "Is there a minimum age for the second driver?",
            "explanation": "second driver 在這裡指「第二位駕駛人」。第二位駕駛人有最低年齡限制嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your partner can register tomorrow. Please come together and bring both licences.",
        "translation": "同行者明天能登記。請一起來，帶兩人的駕照。",
        "questions": [
          {
            "prompt": "何時登記？",
            "options": [
              "今晚",
              "下週",
              "明天"
            ],
            "answer": 2,
            "evidence": "Your partner can register tomorrow. Please come together and bring both licences.",
            "explanation": "同行者明天能登記。請一起來，帶兩人的駕照。"
          },
          {
            "prompt": "需要帶什麼？",
            "options": [
              "兩人駕照",
              "一張駕照",
              "兩張機票"
            ],
            "answer": 0,
            "evidence": "Your partner can register tomorrow. Please come together and bring both licences.",
            "explanation": "同行者明天能登記。請一起來，帶兩人的駕照。"
          }
        ]
      }
    ]
  },
  {
    "day": 13,
    "title": "還車地點與逾時規定",
    "subtitle": "Returning late",
    "goal": "確認還車分店與遲還費用的起算時間。",
    "words": [
      {
        "term": "depot",
        "meaning": "租車站",
        "example": "Is the airport depot open after six?",
        "translation": "機場租車站六點後還開著嗎？"
      },
      {
        "term": "due back",
        "meaning": "應歸還",
        "example": "Yes, until eight. Your car is due back at six, though.",
        "translation": "有，開到八點。不過你的車六點就該還了。"
      },
      {
        "term": "late fee",
        "meaning": "逾時費",
        "example": "Is there a late fee if I arrive at seven?",
        "translation": "如果七點到會收逾時費嗎？"
      },
      {
        "term": "extension",
        "meaning": "延長租期",
        "example": "Yes. Call us before six to ask for an extension.",
        "translation": "會。請在六點前打電話詢問延長租期。"
      },
      {
        "term": "return location",
        "meaning": "還車地點",
        "example": "The return location has changed. Use the entrance on Lake Street.",
        "translation": "還車地點改了。請走湖街的入口。"
      },
      {
        "term": "entrance",
        "meaning": "入口",
        "example": "The return location has changed. Use the entrance on Lake Street.",
        "translation": "還車地點改了。請走湖街的入口。"
      },
      {
        "term": "drop-off time",
        "meaning": "還車時間",
        "example": "Your drop-off time is noon. There’s a fifteen-minute grace period.",
        "translation": "你的還車時間是中午。有十五分鐘的寬限期。"
      },
      {
        "term": "grace period",
        "meaning": "寬限期",
        "example": "Your drop-off time is noon. There’s a fifteen-minute grace period.",
        "translation": "你的還車時間是中午。有十五分鐘的寬限期。"
      }
    ],
    "questions": [
      {
        "prompt": "合約約定幾點還車？",
        "options": [
          "六點",
          "七點",
          "八點"
        ],
        "answer": 0,
        "evidence": "Yes, until eight. Your car is due back at six, though.",
        "explanation": "有，開到八點。不過你的車六點就該還了。（due back：應歸還）"
      },
      {
        "prompt": "預計晚到應如何處理？",
        "options": [
          "直接延到隔天",
          "六點前打電話",
          "八點後留言"
        ],
        "answer": 1,
        "evidence": "Yes. Call us before six to ask for an extension.",
        "explanation": "會。請在六點前打電話詢問延長租期。（extension：延長租期）"
      }
    ],
    "setting": "把租車的細節問清楚",
    "passage": "Is the airport depot open after six?\nYes, until eight. Your car is due back at six, though.\nIs there a late fee if I arrive at seven?\nYes. Call us before six to ask for an extension.",
    "translation": "機場租車站六點後還開著嗎？\n有，開到八點。不過你的車六點就該還了。\n如果七點到會收逾時費嗎？\n會。請在六點前打電話詢問延長租期。",
    "phrase": "Is there a late fee if I arrive at seven?",
    "phraseZh": "如果七點到會收逾時費嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The return location has changed. Use the entrance on Lake Street. Your drop-off time is noon. There’s a fifteen-minute grace period.",
        "translation": "還車地點改了。請走湖街的入口。你的還車時間是中午。有十五分鐘的寬限期。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "extension",
              "return location",
              "airport shuttle"
            ],
            "answer": 1,
            "evidence": "The return location has changed. Use the entrance on Lake Street.",
            "explanation": "return location 在這裡指「還車地點」。還車地點改了。請走湖街的入口。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "營業時間外",
              "入口",
              "寬限期"
            ],
            "answer": 2,
            "evidence": "Your drop-off time is noon. There’s a fifteen-minute grace period.",
            "explanation": "grace period 在這裡指「寬限期」。你的還車時間是中午。有十五分鐘的寬限期。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Call us for an extension. Otherwise a late fee may apply. Does the airport shuttle run after hours?",
        "translation": "請打電話申請延期。否則可能產生逾時費。機場接駁車在營業時間外有行駛嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "extension",
              "return location",
              "drop-off time"
            ],
            "answer": 0,
            "evidence": "Call us for an extension. Otherwise a late fee may apply.",
            "explanation": "extension 在這裡指「延期」。請打電話申請延期。否則可能產生逾時費。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "寬限期",
              "營業時間外",
              "逾時費"
            ],
            "answer": 1,
            "evidence": "Does the airport shuttle run after hours?",
            "explanation": "after hours 在這裡指「營業時間外」。機場接駁車在營業時間外有行駛嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Our city office shuts at five. The airport branch stays open until nine tonight.",
        "translation": "市區門市五點關門。機場分店今晚開到九點。",
        "questions": [
          {
            "prompt": "哪裡較晚關門？",
            "options": [
              "機場分店",
              "市區門市",
              "同時關門"
            ],
            "answer": 0,
            "evidence": "Our city office shuts at five. The airport branch stays open until nine tonight.",
            "explanation": "市區門市五點關門。機場分店今晚開到九點。"
          },
          {
            "prompt": "市區幾點打烊？",
            "options": [
              "九點",
              "五點",
              "七點"
            ],
            "answer": 1,
            "evidence": "Our city office shuts at five. The airport branch stays open until nine tonight.",
            "explanation": "市區門市五點關門。機場分店今晚開到九點。"
          }
        ]
      }
    ]
  },
  {
    "day": 14,
    "title": "週複習：完成取車對話",
    "subtitle": "At the rental desk",
    "goal": "輪流練習確認押金、油量與舊車損。",
    "words": [
      {
        "term": "bond",
        "meaning": "押金",
        "example": "How much is the bond for this car?",
        "translation": "這輛車的押金是多少？"
      },
      {
        "term": "full tank",
        "meaning": "滿油箱",
        "example": "We’ll hold three hundred dollars on your card. Please return the car with a full tank.",
        "translation": "會在你的卡上預扣三百元。還車時請把油加滿。"
      },
      {
        "term": "dent",
        "meaning": "凹痕",
        "example": "Could we check this dent above the wheel together?",
        "translation": "可以一起確認輪子上方這處凹痕嗎？"
      },
      {
        "term": "condition report",
        "meaning": "車況表",
        "example": "It's already on the condition report. Here's your copy.",
        "translation": "已經記在車況表上了，這是你的副本。"
      },
      {
        "term": "rental agreement",
        "meaning": "租車合約",
        "example": "Your rental agreement shows the bond. We’ll hold that amount on your card.",
        "translation": "租車合約列出了押金。我們會在卡上預扣這筆金額。"
      },
      {
        "term": "bumper",
        "meaning": "保險桿",
        "example": "See that dent on the bumper? We’ve taken a photo already.",
        "translation": "看到保險桿上的凹痕了嗎？我們已經拍過照片。"
      },
      {
        "term": "unleaded petrol",
        "meaning": "無鉛汽油",
        "example": "Please use unleaded petrol. Bring the car back with a full tank.",
        "translation": "請加無鉛汽油。還車要滿油箱。"
      },
      {
        "term": "return location",
        "meaning": "還車地點",
        "example": "Can you confirm the return location and the drop-off time?",
        "translation": "能確認還車地點與還車時間嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "還車時油量要多少？",
        "options": [
          "一半",
          "加滿",
          "四分之一"
        ],
        "answer": 1,
        "evidence": "We’ll hold three hundred dollars on your card. Please return the car with a full tank.",
        "explanation": "會在你的卡上預扣三百元。還車時請把油加滿。（full tank：滿油箱）"
      },
      {
        "prompt": "凹痕目前如何處理？",
        "options": [
          "等還車才記錄",
          "已記錄",
          "已修好"
        ],
        "answer": 1,
        "evidence": "It's already on the condition report. Here's your copy.",
        "explanation": "已經記在車況表上了，這是你的副本。（condition report：車況表）"
      }
    ],
    "setting": "把租車的細節問清楚",
    "passage": "How much is the bond for this car?\nWe’ll hold three hundred dollars on your card. Please return the car with a full tank.\nCould we check this dent above the wheel together?\nIt's already on the condition report. Here's your copy.",
    "translation": "這輛車的押金是多少？\n會在你的卡上預扣三百元。還車時請把油加滿。\n可以一起確認輪子上方這處凹痕嗎？\n已經記在車況表上了，這是你的副本。",
    "phrase": "Could we check this dent above the wheel together?",
    "phraseZh": "可以一起確認輪子上方這處凹痕嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your rental agreement shows the bond. We’ll hold that amount on your card. See that dent on the bumper? We’ve taken a photo already.",
        "translation": "租車合約列出了押金。我們會在卡上預扣這筆金額。看到保險桿上的凹痕了嗎？我們已經拍過照片。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "unleaded petrol",
              "return location",
              "rental agreement"
            ],
            "answer": 2,
            "evidence": "Your rental agreement shows the bond. We’ll hold that amount on your card.",
            "explanation": "rental agreement 在這裡指「租車合約」。租車合約列出了押金。我們會在卡上預扣這筆金額。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "保險桿",
              "還車時間",
              "押金"
            ],
            "answer": 0,
            "evidence": "See that dent on the bumper? We’ve taken a photo already.",
            "explanation": "bumper 在這裡指「保險桿」。看到保險桿上的凹痕了嗎？我們已經拍過照片。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Please use unleaded petrol. Bring the car back with a full tank. Can you confirm the return location and the drop-off time?",
        "translation": "請加無鉛汽油。還車要滿油箱。能確認還車地點與還車時間嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "rental agreement",
              "unleaded petrol",
              "dent"
            ],
            "answer": 1,
            "evidence": "Please use unleaded petrol. Bring the car back with a full tank.",
            "explanation": "unleaded petrol 在這裡指「無鉛汽油」。請加無鉛汽油。還車要滿油箱。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "保險桿",
              "還車時間",
              "滿油箱"
            ],
            "answer": 1,
            "evidence": "Can you confirm the return location and the drop-off time?",
            "explanation": "drop-off time 在這裡指「還車時間」。能確認還車地點與還車時間嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ve moved your car to bay twelve. The keys are still at reception, next to the map.",
        "translation": "車移到十二號位了。鑰匙還在接待處地圖旁。",
        "questions": [
          {
            "prompt": "車在哪裡？",
            "options": [
              "十二號位",
              "二號位",
              "十號位"
            ],
            "answer": 0,
            "evidence": "We’ve moved your car to bay twelve. The keys are still at reception, next to the map.",
            "explanation": "車移到十二號位了。鑰匙還在接待處地圖旁。"
          },
          {
            "prompt": "鑰匙在哪裡？",
            "options": [
              "車內",
              "接待處",
              "信箱"
            ],
            "answer": 1,
            "evidence": "We’ve moved your car to bay twelve. The keys are still at reception, next to the map.",
            "explanation": "車移到十二號位了。鑰匙還在接待處地圖旁。"
          }
        ]
      }
    ]
  },
  {
    "day": 15,
    "title": "核對預訂姓名、人數與房型",
    "subtitle": "A room for two",
    "goal": "區分兩張單人床和一張雙人床。",
    "words": [
      {
        "term": "booking",
        "meaning": "預訂",
        "example": "I have a booking under Chen for two adults.",
        "translation": "我姓陳，訂了兩位成人的房間。"
      },
      {
        "term": "double room",
        "meaning": "一張雙人床的房間",
        "example": "I have you down for a double room for three nights.",
        "translation": "我這裡登記的是一張雙人床，住三晚。"
      },
      {
        "term": "twin room",
        "meaning": "兩張單人床的房間",
        "example": "We requested a twin room. Could you check again?",
        "translation": "我們要的是兩張單人床，可以再查一下嗎？"
      },
      {
        "term": "single beds",
        "meaning": "單人床",
        "example": "You're right. Room six has two single beds.",
        "translation": "你說得對。六號房有兩張單人床。"
      },
      {
        "term": "motel",
        "meaning": "汽車旅館",
        "example": "Welcome to our motel. I found your reservation for two nights.",
        "translation": "歡迎來到本汽車旅館。我找到你住兩晚的預訂了。"
      },
      {
        "term": "reservation",
        "meaning": "預訂",
        "example": "Welcome to our motel. I found your reservation for two nights.",
        "translation": "歡迎來到本汽車旅館。我找到你住兩晚的預訂了。"
      },
      {
        "term": "surname",
        "meaning": "姓氏",
        "example": "Please check your surname. We’ve listed three guests.",
        "translation": "請核對姓氏。我們登記了三位房客。"
      },
      {
        "term": "guests",
        "meaning": "房客",
        "example": "Please check your surname. We’ve listed three guests.",
        "translation": "請核對姓氏。我們登記了三位房客。"
      }
    ],
    "questions": [
      {
        "prompt": "預計住多久？",
        "options": [
          "三晚",
          "兩晚",
          "六晚"
        ],
        "answer": 0,
        "evidence": "I have you down for a double room for three nights.",
        "explanation": "我這裡登記的是一張雙人床，住三晚。（double room：一張雙人床的房間）"
      },
      {
        "prompt": "六號房是哪種配置？",
        "options": [
          "一張雙人床",
          "一張單人床",
          "兩張單人床"
        ],
        "answer": 2,
        "evidence": "You're right. Room six has two single beds.",
        "explanation": "你說得對。六號房有兩張單人床。（single beds：單人床）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "I have a booking under Chen for two adults.\nI have you down for a double room for three nights.\nWe requested a twin room. Could you check again?\nYou're right. Room six has two single beds.",
    "translation": "我姓陳，訂了兩位成人的房間。\n我這裡登記的是一張雙人床，住三晚。\n我們要的是兩張單人床，可以再查一下嗎？\n你說得對。六號房有兩張單人床。",
    "phrase": "I have a booking under Chen for two adults.",
    "phraseZh": "我姓陳，訂了兩位成人的房間。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Welcome to our motel. I found your reservation for two nights. Please check your surname. We’ve listed three guests.",
        "translation": "歡迎來到本汽車旅館。我找到你住兩晚的預訂了。請核對姓氏。我們登記了三位房客。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "motel",
              "twin room",
              "double room"
            ],
            "answer": 0,
            "evidence": "Welcome to our motel. I found your reservation for two nights.",
            "explanation": "motel 在這裡指「汽車旅館」。歡迎來到本汽車旅館。我找到你住兩晚的預訂了。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "房客",
              "湖景",
              "預訂"
            ],
            "answer": 0,
            "evidence": "Please check your surname. We’ve listed three guests.",
            "explanation": "guests 在這裡指「房客」。請核對姓氏。我們登記了三位房客。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You booked a twin room. It has two single beds. Could we get a double room with a lake view?",
        "translation": "你訂的是雙床房。裡面有兩張單人床。能給我們一間雙人床房，可以看湖景嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "motel",
              "twin room",
              "surname"
            ],
            "answer": 1,
            "evidence": "You booked a twin room. It has two single beds.",
            "explanation": "twin room 在這裡指「雙床房」。你訂的是雙床房。裡面有兩張單人床。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "房客",
              "單人床",
              "湖景"
            ],
            "answer": 2,
            "evidence": "Could we get a double room with a lake view?",
            "explanation": "lake view 在這裡指「湖景」。能給我們一間雙人床房，可以看湖景嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The room is ready early. You’re on the second floor, and breakfast starts at seven.",
        "translation": "房間提早好了。在二樓，早餐七點開始。",
        "questions": [
          {
            "prompt": "房間在哪層？",
            "options": [
              "一樓",
              "二樓",
              "七樓"
            ],
            "answer": 1,
            "evidence": "The room is ready early. You’re on the second floor, and breakfast starts at seven.",
            "explanation": "房間提早好了。在二樓，早餐七點開始。"
          },
          {
            "prompt": "早餐幾點開始？",
            "options": [
              "八點",
              "六點",
              "七點"
            ],
            "answer": 2,
            "evidence": "The room is ready early. You’re on the second floor, and breakfast starts at seven.",
            "explanation": "房間提早好了。在二樓，早餐七點開始。"
          }
        ]
      }
    ]
  },
  {
    "day": 16,
    "title": "詢問空房、價格與預訂條件",
    "subtitle": "A vacancy tonight",
    "goal": "確認房價是按房還是按人計算。",
    "words": [
      {
        "term": "vacancies",
        "meaning": "空房",
        "example": "Do you have any vacancies for tonight?",
        "translation": "今晚有空房嗎？"
      },
      {
        "term": "nightly rate",
        "meaning": "每晚房價",
        "example": "One studio is left at a nightly rate of a hundred and sixty dollars.",
        "translation": "還有一間套房，每晚一百六十元。"
      },
      {
        "term": "per person",
        "meaning": "每人",
        "example": "Is that per person or for the whole room?",
        "translation": "這是每人價格還是整間的價格？"
      },
      {
        "term": "payment in advance",
        "meaning": "預先付款",
        "example": "It's for the room. We require payment in advance to secure it.",
        "translation": "是整間的價格，需預付才能保留。"
      },
      {
        "term": "availability",
        "meaning": "空房",
        "example": "We still have availability tonight. One studio is free.",
        "translation": "今晚還有空房。有一間套房可訂。"
      },
      {
        "term": "studio",
        "meaning": "套房",
        "example": "We still have availability tonight. One studio is free.",
        "translation": "今晚還有空房。有一間套房可訂。"
      },
      {
        "term": "night",
        "meaning": "晚",
        "example": "The price is per night. It includes a continental breakfast.",
        "translation": "價格按每晚計算。包含歐陸式早餐。"
      },
      {
        "term": "continental breakfast",
        "meaning": "歐陸式早餐",
        "example": "The price is per night. It includes a continental breakfast.",
        "translation": "價格按每晚計算。包含歐陸式早餐。"
      }
    ],
    "questions": [
      {
        "prompt": "剩下幾間套房？",
        "options": [
          "兩間",
          "一間",
          "沒有"
        ],
        "answer": 1,
        "evidence": "One studio is left at a nightly rate of a hundred and sixty dollars.",
        "explanation": "還有一間套房，每晚一百六十元。（nightly rate：每晚房價）"
      },
      {
        "prompt": "如何保留房間？",
        "options": [
          "只留名字",
          "先付款",
          "抵達後再付"
        ],
        "answer": 1,
        "evidence": "It's for the room. We require payment in advance to secure it.",
        "explanation": "是整間的價格，需預付才能保留。（payment in advance：預先付款）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "Do you have any vacancies for tonight?\nOne studio is left at a nightly rate of a hundred and sixty dollars.\nIs that per person or for the whole room?\nIt's for the room. We require payment in advance to secure it.",
    "translation": "今晚有空房嗎？\n還有一間套房，每晚一百六十元。\n這是每人價格還是整間的價格？\n是整間的價格，需預付才能保留。",
    "phrase": "Is that per person or for the whole room?",
    "phraseZh": "這是每人價格還是整間的價格？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We still have availability tonight. One studio is free. The price is per night. It includes a continental breakfast.",
        "translation": "今晚還有空房。有一間套房可訂。價格按每晚計算。包含歐陸式早餐。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "availability",
              "non-refundable",
              "deposit"
            ],
            "answer": 0,
            "evidence": "We still have availability tonight. One studio is free.",
            "explanation": "availability 在這裡指「空房」。今晚還有空房。有一間套房可訂。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "週末住宿",
              "歐陸式早餐",
              "套房"
            ],
            "answer": 1,
            "evidence": "The price is per night. It includes a continental breakfast.",
            "explanation": "continental breakfast 在這裡指「歐陸式早餐」。價格按每晚計算。包含歐陸式早餐。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "This rate is non-refundable. The flexible rate costs ten dollars more. Is a deposit required for a weekend stay?",
        "translation": "這個房價不可退款。彈性房價多十元。週末住宿需要付訂金嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "availability",
              "night",
              "non-refundable"
            ],
            "answer": 2,
            "evidence": "This rate is non-refundable. The flexible rate costs ten dollars more.",
            "explanation": "non-refundable 在這裡指「不可退款」。這個房價不可退款。彈性房價多十元。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "週末住宿",
              "歐陸式早餐",
              "彈性房價"
            ],
            "answer": 0,
            "evidence": "Is a deposit required for a weekend stay?",
            "explanation": "weekend stay 在這裡指「週末住宿」。週末住宿需要付訂金嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We only have a cabin for Saturday. It sleeps four, but you’ll need your own towels.",
        "translation": "週六只剩小木屋。能睡四人，但要自備毛巾。",
        "questions": [
          {
            "prompt": "能住幾人？",
            "options": [
              "兩人",
              "四人",
              "五人"
            ],
            "answer": 1,
            "evidence": "We only have a cabin for Saturday. It sleeps four, but you’ll need your own towels.",
            "explanation": "週六只剩小木屋。能睡四人，但要自備毛巾。"
          },
          {
            "prompt": "要自備什麼？",
            "options": [
              "毛巾",
              "枕頭",
              "餐具"
            ],
            "answer": 0,
            "evidence": "We only have a cabin for Saturday. It sleeps four, but you’ll need your own towels.",
            "explanation": "週六只剩小木屋。能睡四人，但要自備毛巾。"
          }
        ]
      }
    ]
  },
  {
    "day": 17,
    "title": "晚到與領取鑰匙",
    "subtitle": "After reception closes",
    "goal": "晚到時問清門鎖密碼會寄到哪裡。",
    "words": [
      {
        "term": "reception",
        "meaning": "接待櫃檯",
        "example": "Our flight lands at nine. Will reception still be open?",
        "translation": "我們九點才降落，櫃檯還開著嗎？"
      },
      {
        "term": "lockbox",
        "meaning": "鑰匙保管盒",
        "example": "We close at eight, but there's a lockbox beside the front door.",
        "translation": "八點就關了，不過正門旁有鑰匙盒。"
      },
      {
        "term": "access code",
        "meaning": "開鎖密碼",
        "example": "How will I get the access code?",
        "translation": "我會怎麼收到開鎖密碼？"
      },
      {
        "term": "text",
        "meaning": "傳簡訊給",
        "example": "We'll text you the code on the morning of your arrival.",
        "translation": "入住當天早上我們會傳簡訊給你。"
      },
      {
        "term": "late check-in",
        "meaning": "晚到入住",
        "example": "We’ve arranged late check-in. The reception desk closes at eight.",
        "translation": "已安排晚到入住。接待櫃檯八點關閉。"
      },
      {
        "term": "reception desk",
        "meaning": "接待櫃檯",
        "example": "We’ve arranged late check-in. The reception desk closes at eight.",
        "translation": "已安排晚到入住。接待櫃檯八點關閉。"
      },
      {
        "term": "side entrance",
        "meaning": "側門",
        "example": "Use the side entrance. Your room is on the ground floor.",
        "translation": "請走側門。你的房間在地面層。"
      },
      {
        "term": "ground floor",
        "meaning": "地面層",
        "example": "Use the side entrance. Your room is on the ground floor.",
        "translation": "請走側門。你的房間在地面層。"
      }
    ],
    "questions": [
      {
        "prompt": "鑰匙盒在哪裡？",
        "options": [
          "車庫後面",
          "正門旁",
          "房間內"
        ],
        "answer": 1,
        "evidence": "We close at eight, but there's a lockbox beside the front door.",
        "explanation": "八點就關了，不過正門旁有鑰匙盒。（lockbox：鑰匙保管盒）"
      },
      {
        "prompt": "何時會收到密碼？",
        "options": [
          "入住當天早上",
          "入住前一晚",
          "隔天退房時"
        ],
        "answer": 0,
        "evidence": "We'll text you the code on the morning of your arrival.",
        "explanation": "入住當天早上我們會傳簡訊給你。（text：傳簡訊給）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "Our flight lands at nine. Will reception still be open?\nWe close at eight, but there's a lockbox beside the front door.\nHow will I get the access code?\nWe'll text you the code on the morning of your arrival.",
    "translation": "我們九點才降落，櫃檯還開著嗎？\n八點就關了，不過正門旁有鑰匙盒。\n我會怎麼收到開鎖密碼？\n入住當天早上我們會傳簡訊給你。",
    "phrase": "How will I get the access code?",
    "phraseZh": "我會怎麼收到開鎖密碼？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We’ve arranged late check-in. The reception desk closes at eight. There’s a lockbox beside the door. We’ll text you the access code.",
        "translation": "已安排晚到入住。接待櫃檯八點關閉。門旁有密碼鑰匙盒。我們會傳簡訊告知開門密碼。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "side entrance",
              "late check-in",
              "key card"
            ],
            "answer": 1,
            "evidence": "We’ve arranged late check-in. The reception desk closes at eight.",
            "explanation": "late check-in 在這裡指「晚到入住」。已安排晚到入住。接待櫃檯八點關閉。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "運作",
              "開門密碼",
              "接待櫃檯"
            ],
            "answer": 1,
            "evidence": "There’s a lockbox beside the door. We’ll text you the access code.",
            "explanation": "access code 在這裡指「開門密碼」。門旁有密碼鑰匙盒。我們會傳簡訊告知開門密碼。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Use the side entrance. Your room is on the ground floor. Who can I call if the key card doesn’t work?",
        "translation": "請走側門。你的房間在地面層。如果房卡不能運作，我可以打給誰？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "side entrance",
              "late check-in",
              "lockbox"
            ],
            "answer": 0,
            "evidence": "Use the side entrance. Your room is on the ground floor.",
            "explanation": "side entrance 在這裡指「側門」。請走側門。你的房間在地面層。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "運作",
              "開門密碼",
              "地面層"
            ],
            "answer": 0,
            "evidence": "Who can I call if the key card doesn’t work?",
            "explanation": "work 在這裡指「運作」。如果房卡不能運作，我可以打給誰？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your key is in box nine. Use the last four digits of your phone number to open it.",
        "translation": "鑰匙在九號盒。用手機末四碼開啟。",
        "questions": [
          {
            "prompt": "鑰匙在哪裡？",
            "options": [
              "四號盒",
              "房門上",
              "九號盒"
            ],
            "answer": 2,
            "evidence": "Your key is in box nine. Use the last four digits of your phone number to open it.",
            "explanation": "鑰匙在九號盒。用手機末四碼開啟。"
          },
          {
            "prompt": "密碼怎麼找？",
            "options": [
              "手機末四碼",
              "房號",
              "手機前四碼"
            ],
            "answer": 0,
            "evidence": "Your key is in box nine. Use the last four digits of your phone number to open it.",
            "explanation": "鑰匙在九號盒。用手機末四碼開啟。"
          }
        ]
      }
    ]
  },
  {
    "day": 18,
    "title": "暖氣、熱水、廚房與洗衣",
    "subtitle": "A chilly evening",
    "goal": "詢問暖氣、熱水與共用設備。",
    "words": [
      {
        "term": "heater",
        "meaning": "暖氣機",
        "example": "How do I turn on the heater in my room?",
        "translation": "房間的暖氣怎麼開？"
      },
      {
        "term": "hot water",
        "meaning": "熱水",
        "example": "Use the wall switch. The hot water may take a minute too.",
        "translation": "用牆上的開關。熱水也可能要等一分鐘。"
      },
      {
        "term": "laundry",
        "meaning": "洗衣房",
        "example": "Where is the laundry? I need to dry a jacket.",
        "translation": "洗衣房在哪裡？我想烘一件外套。"
      },
      {
        "term": "shared kitchen",
        "meaning": "共用廚房",
        "example": "It's behind the shared kitchen and closes at nine.",
        "translation": "在共用廚房後方，九點關門。"
      },
      {
        "term": "dial",
        "meaning": "旋鈕",
        "example": "The heater is by the window. Turn the dial to adjust the temperature.",
        "translation": "暖氣機在窗邊。轉動旋鈕調溫。"
      },
      {
        "term": "kettle",
        "meaning": "快煮壺",
        "example": "The shared kitchen is downstairs. There’s a kettle in your room too.",
        "translation": "共用廚房在樓下。房裡也有快煮壺。"
      },
      {
        "term": "dryer",
        "meaning": "烘衣機",
        "example": "The laundry opens at seven. The dryer takes coins.",
        "translation": "洗衣間七點開放。烘衣機要投幣。"
      },
      {
        "term": "shower",
        "meaning": "淋浴間",
        "example": "How long does the hot water last in the shower?",
        "translation": "淋浴間的熱水能用多久？"
      }
    ],
    "questions": [
      {
        "prompt": "暖氣用什麼開啟？",
        "options": [
          "牆上開關",
          "床邊遙控器",
          "房卡"
        ],
        "answer": 0,
        "evidence": "Use the wall switch. The hot water may take a minute too.",
        "explanation": "用牆上的開關。熱水也可能要等一分鐘。（hot water：熱水）"
      },
      {
        "prompt": "洗衣房在哪裡？",
        "options": [
          "共用廚房後方",
          "浴室旁",
          "櫃檯樓上"
        ],
        "answer": 0,
        "evidence": "It's behind the shared kitchen and closes at nine.",
        "explanation": "在共用廚房後方，九點關門。（shared kitchen：共用廚房）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "How do I turn on the heater in my room?\nUse the wall switch. The hot water may take a minute too.\nWhere is the laundry? I need to dry a jacket.\nIt's behind the shared kitchen and closes at nine.",
    "translation": "房間的暖氣怎麼開？\n用牆上的開關。熱水也可能要等一分鐘。\n洗衣房在哪裡？我想烘一件外套。\n在共用廚房後方，九點關門。",
    "phrase": "How do I turn on the heater in my room?",
    "phraseZh": "房間的暖氣怎麼開？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The heater is by the window. Turn the dial to adjust the temperature. The shared kitchen is downstairs. There’s a kettle in your room too.",
        "translation": "暖氣機在窗邊。轉動旋鈕調溫。共用廚房在樓下。房裡也有快煮壺。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "laundry",
              "heater",
              "hot water"
            ],
            "answer": 1,
            "evidence": "The heater is by the window. Turn the dial to adjust the temperature.",
            "explanation": "heater 在這裡指「暖氣機」。暖氣機在窗邊。轉動旋鈕調溫。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "淋浴間",
              "旋鈕",
              "快煮壺"
            ],
            "answer": 2,
            "evidence": "The shared kitchen is downstairs. There’s a kettle in your room too.",
            "explanation": "kettle 在這裡指「快煮壺」。共用廚房在樓下。房裡也有快煮壺。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The laundry opens at seven. The dryer takes coins. How long does the hot water last in the shower?",
        "translation": "洗衣間七點開放。烘衣機要投幣。淋浴間的熱水能用多久？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "laundry",
              "heater",
              "shared kitchen"
            ],
            "answer": 0,
            "evidence": "The laundry opens at seven. The dryer takes coins.",
            "explanation": "laundry 在這裡指「洗衣間」。洗衣間七點開放。烘衣機要投幣。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "快煮壺",
              "淋浴間",
              "烘衣機"
            ],
            "answer": 1,
            "evidence": "How long does the hot water last in the shower?",
            "explanation": "shower 在這裡指「淋浴間」。淋浴間的熱水能用多久？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The washing machine takes two coins. You can buy washing powder at reception until eight.",
        "translation": "洗衣機要兩枚硬幣。八點前能到接待處買洗衣粉。",
        "questions": [
          {
            "prompt": "要投幾枚硬幣？",
            "options": [
              "兩枚",
              "一枚",
              "八枚"
            ],
            "answer": 0,
            "evidence": "The washing machine takes two coins. You can buy washing powder at reception until eight.",
            "explanation": "洗衣機要兩枚硬幣。八點前能到接待處買洗衣粉。"
          },
          {
            "prompt": "去哪裡買洗衣粉？",
            "options": [
              "廚房",
              "接待處",
              "洗衣間"
            ],
            "answer": 1,
            "evidence": "The washing machine takes two coins. You can buy washing powder at reception until eight.",
            "explanation": "洗衣機要兩枚硬幣。八點前能到接待處買洗衣粉。"
          }
        ]
      }
    ]
  },
  {
    "day": 19,
    "title": "設備故障、噪音與換房需求",
    "subtitle": "A noisy fan",
    "goal": "說明設備問題，禮貌要求換房。",
    "words": [
      {
        "term": "fan",
        "meaning": "排風扇",
        "example": "The bathroom fan won't turn off. We can't sleep.",
        "translation": "浴室的排風扇關不掉，我們沒辦法睡。"
      },
      {
        "term": "maintenance team",
        "meaning": "維修人員",
        "example": "I'm sorry. Our maintenance team won't be here until tomorrow.",
        "translation": "很抱歉，維修人員明天才會來。"
      },
      {
        "term": "switch rooms",
        "meaning": "換房",
        "example": "Could we switch rooms tonight instead?",
        "translation": "那今晚可以讓我們換房嗎？"
      },
      {
        "term": "quieter",
        "meaning": "比較安靜的",
        "example": "Yes, there's a quieter room across the courtyard.",
        "translation": "可以，中庭對面有間比較安靜的房間。"
      },
      {
        "term": "noise",
        "meaning": "噪音",
        "example": "Sorry about the noise. There’s a party next door.",
        "translation": "很抱歉有噪音。隔壁在開派對。"
      },
      {
        "term": "next door",
        "meaning": "隔壁",
        "example": "Sorry about the noise. There’s a party next door.",
        "translation": "很抱歉有噪音。隔壁在開派對。"
      },
      {
        "term": "leak",
        "meaning": "漏水",
        "example": "Our maintenance team has gone home. They can fix the leak tomorrow.",
        "translation": "維修人員已下班。明天能處理漏水。"
      },
      {
        "term": "quieter room",
        "meaning": "較安靜的房間",
        "example": "We have a quieter room upstairs. I can bring you fresh towels.",
        "translation": "樓上有較安靜的房間。我可以拿乾淨毛巾給你。"
      }
    ],
    "questions": [
      {
        "prompt": "維修人員何時到？",
        "options": [
          "下週",
          "明天",
          "今晚"
        ],
        "answer": 1,
        "evidence": "I'm sorry. Our maintenance team won't be here until tomorrow.",
        "explanation": "很抱歉，維修人員明天才會來。（maintenance team：維修人員）"
      },
      {
        "prompt": "替代房間在哪裡？",
        "options": [
          "中庭對面",
          "正樓上",
          "隔壁街"
        ],
        "answer": 0,
        "evidence": "Yes, there's a quieter room across the courtyard.",
        "explanation": "可以，中庭對面有間比較安靜的房間。（quieter：比較安靜的）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "The bathroom fan won't turn off. We can't sleep.\nI'm sorry. Our maintenance team won't be here until tomorrow.\nCould we switch rooms tonight instead?\nYes, there's a quieter room across the courtyard.",
    "translation": "浴室的排風扇關不掉，我們沒辦法睡。\n很抱歉，維修人員明天才會來。\n那今晚可以讓我們換房嗎？\n可以，中庭對面有間比較安靜的房間。",
    "phrase": "Could we switch rooms tonight instead?",
    "phraseZh": "那今晚可以讓我們換房嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Sorry about the noise. There’s a party next door. Our maintenance team has gone home. They can fix the leak tomorrow.",
        "translation": "很抱歉有噪音。隔壁在開派對。維修人員已下班。明天能處理漏水。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "quieter room",
              "change rooms",
              "noise"
            ],
            "answer": 2,
            "evidence": "Sorry about the noise. There’s a party next door.",
            "explanation": "noise 在這裡指「噪音」。很抱歉有噪音。隔壁在開派對。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "漏水",
              "壞了",
              "隔壁"
            ],
            "answer": 0,
            "evidence": "Our maintenance team has gone home. They can fix the leak tomorrow.",
            "explanation": "leak 在這裡指「漏水」。維修人員已下班。明天能處理漏水。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We have a quieter room upstairs. I can bring you fresh towels. Could we change rooms tonight? The fan is broken.",
        "translation": "樓上有較安靜的房間。我可以拿乾淨毛巾給你。今晚可以換房嗎？風扇壞了。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "noise",
              "quieter room",
              "maintenance team"
            ],
            "answer": 1,
            "evidence": "We have a quieter room upstairs. I can bring you fresh towels.",
            "explanation": "quieter room 在這裡指「較安靜的房間」。樓上有較安靜的房間。我可以拿乾淨毛巾給你。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "漏水",
              "壞了",
              "乾淨毛巾"
            ],
            "answer": 1,
            "evidence": "Could we change rooms tonight? The fan is broken.",
            "explanation": "broken 在這裡指「壞了」。今晚可以換房嗎？風扇壞了。"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ve moved you to room six. Leave your bags where they are and we’ll bring them up.",
        "translation": "已換到六號房。行李留在原地，我們會拿上去。",
        "questions": [
          {
            "prompt": "新房號是幾號？",
            "options": [
              "六號",
              "七號",
              "十六號"
            ],
            "answer": 0,
            "evidence": "We’ve moved you to room six. Leave your bags where they are and we’ll bring them up.",
            "explanation": "已換到六號房。行李留在原地，我們會拿上去。"
          },
          {
            "prompt": "誰搬行李？",
            "options": [
              "旅客本人",
              "住宿人員",
              "司機"
            ],
            "answer": 1,
            "evidence": "We’ve moved you to room six. Leave your bags where they are and we’ll bring them up.",
            "explanation": "已換到六號房。行李留在原地，我們會拿上去。"
          }
        ]
      }
    ]
  },
  {
    "day": 20,
    "title": "退房、延後退房與行李寄放",
    "subtitle": "A few extra hours",
    "goal": "分清退房期限和行李最晚領取時間。",
    "words": [
      {
        "term": "late checkout",
        "meaning": "延後退房",
        "example": "Could we have a late checkout at noon?",
        "translation": "我們能延到中午退房嗎？"
      },
      {
        "term": "latest",
        "meaning": "最晚",
        "example": "We can offer eleven at the latest. Another guest is arriving early.",
        "translation": "最晚只能到十一點，下一位客人會提早到。"
      },
      {
        "term": "leave our bags",
        "meaning": "寄放行李",
        "example": "Can we leave our bags here after checkout?",
        "translation": "退房後行李可以寄放在這裡嗎？"
      },
      {
        "term": "pick them up",
        "meaning": "取回它們",
        "example": "Yes, please pick them up by five this afternoon.",
        "translation": "可以，請最晚今天下午五點取回。"
      },
      {
        "term": "check-out",
        "meaning": "退房",
        "example": "Our usual check-out is at ten. Please leave the keys on the counter.",
        "translation": "一般退房時間是十點。請把鑰匙放在櫃檯。"
      },
      {
        "term": "counter",
        "meaning": "櫃檯",
        "example": "Our usual check-out is at ten. Please leave the keys on the counter.",
        "translation": "一般退房時間是十點。請把鑰匙放在櫃檯。"
      },
      {
        "term": "late check-out",
        "meaning": "延後退房",
        "example": "We can offer late check-out until noon. There’s a small charge.",
        "translation": "可以延後退房到中午。需付少許費用。"
      },
      {
        "term": "charge",
        "meaning": "費用",
        "example": "We can offer late check-out until noon. There’s a small charge.",
        "translation": "可以延後退房到中午。需付少許費用。"
      }
    ],
    "questions": [
      {
        "prompt": "最晚幾點退房？",
        "options": [
          "下午五點",
          "十一點",
          "中午十二點"
        ],
        "answer": 1,
        "evidence": "We can offer eleven at the latest. Another guest is arriving early.",
        "explanation": "最晚只能到十一點，下一位客人會提早到。（latest：最晚）"
      },
      {
        "prompt": "下午五點前要做什麼？",
        "options": [
          "預訂房間",
          "辦理入住",
          "取回行李"
        ],
        "answer": 2,
        "evidence": "Yes, please pick them up by five this afternoon.",
        "explanation": "可以，請最晚今天下午五點取回。（pick them up：取回它們）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "Could we have a late checkout at noon?\nWe can offer eleven at the latest. Another guest is arriving early.\nCan we leave our bags here after checkout?\nYes, please pick them up by five this afternoon.",
    "translation": "我們能延到中午退房嗎？\n最晚只能到十一點，下一位客人會提早到。\n退房後行李可以寄放在這裡嗎？\n可以，請最晚今天下午五點取回。",
    "phrase": "Can we leave our bags here after checkout?",
    "phraseZh": "退房後行李可以寄放在這裡嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Our usual check-out is at ten. Please leave the keys on the counter. We can offer late check-out until noon. There’s a small charge.",
        "translation": "一般退房時間是十點。請把鑰匙放在櫃檯。可以延後退房到中午。需付少許費用。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "check-out",
              "luggage storage",
              "pick up"
            ],
            "answer": 0,
            "evidence": "Our usual check-out is at ten. Please leave the keys on the counter.",
            "explanation": "check-out 在這裡指「退房」。一般退房時間是十點。請把鑰匙放在櫃檯。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "費用",
              "晚餐前",
              "櫃檯"
            ],
            "answer": 0,
            "evidence": "We can offer late check-out until noon. There’s a small charge.",
            "explanation": "charge 在這裡指「費用」。可以延後退房到中午。需付少許費用。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We offer free luggage storage. Keep this claim ticket with you. Can I pick up my bags before dinner?",
        "translation": "我們提供免費行李寄放。請保留這張領取憑證。我可以在晚餐前來取回行李嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "check-out",
              "luggage storage",
              "late check-out"
            ],
            "answer": 1,
            "evidence": "We offer free luggage storage. Keep this claim ticket with you.",
            "explanation": "luggage storage 在這裡指「行李寄放」。我們提供免費行李寄放。請保留這張領取憑證。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "費用",
              "領取憑證",
              "晚餐前"
            ],
            "answer": 2,
            "evidence": "Can I pick up my bags before dinner?",
            "explanation": "before dinner 在這裡指「晚餐前」。我可以在晚餐前來取回行李嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Leave the bags behind the desk. Come back by four because we close early today.",
        "translation": "行李放櫃檯後方。今天提早關門，請四點前回來。",
        "questions": [
          {
            "prompt": "行李放哪裡？",
            "options": [
              "門外",
              "櫃檯後方",
              "樓梯下"
            ],
            "answer": 1,
            "evidence": "Leave the bags behind the desk. Come back by four because we close early today.",
            "explanation": "行李放櫃檯後方。今天提早關門，請四點前回來。"
          },
          {
            "prompt": "最晚幾點回來？",
            "options": [
              "五點",
              "六點",
              "四點"
            ],
            "answer": 2,
            "evidence": "Leave the bags behind the desk. Come back by four because we close early today.",
            "explanation": "行李放櫃檯後方。今天提早關門，請四點前回來。"
          }
        ]
      }
    ]
  },
  {
    "day": 21,
    "title": "週複習：和住宿人員完成入住對話",
    "subtitle": "Checking in by phone",
    "goal": "用電話核對晚到安排並追問設備問題。",
    "words": [
      {
        "term": "late arrival",
        "meaning": "晚到",
        "example": "I'm calling about a late arrival for the twin room under Lin.",
        "translation": "我姓林，打來確認雙床房的晚到安排。"
      },
      {
        "term": "lockbox",
        "meaning": "鑰匙保管盒",
        "example": "Your key is in the lockbox marked seven, beside reception.",
        "translation": "鑰匙在櫃檯旁標有七號的鑰匙盒。"
      },
      {
        "term": "heater",
        "meaning": "暖氣機",
        "example": "Who can I call if the heater isn't working?",
        "translation": "如果暖氣不能用，我可以打給誰？"
      },
      {
        "term": "after-hours number",
        "meaning": "非營業時間電話",
        "example": "Use the after-hours number printed on your key ring.",
        "translation": "請打鑰匙圈上印的非營業時間電話。"
      },
      {
        "term": "reservation",
        "meaning": "預訂",
        "example": "I’ve found your reservation. Could you spell your surname for me?",
        "translation": "我找到你的預訂了。能拼一下姓氏嗎？"
      },
      {
        "term": "surname",
        "meaning": "姓氏",
        "example": "I’ve found your reservation. Could you spell your surname for me?",
        "translation": "我找到你的預訂了。能拼一下姓氏嗎？"
      },
      {
        "term": "twin room",
        "meaning": "雙床房",
        "example": "You’re in a twin room. Use the key card to open the door.",
        "translation": "你住雙床房。用房卡開門。"
      },
      {
        "term": "key card",
        "meaning": "房卡",
        "example": "You’re in a twin room. Use the key card to open the door.",
        "translation": "你住雙床房。用房卡開門。"
      }
    ],
    "questions": [
      {
        "prompt": "要開哪個鑰匙盒？",
        "options": [
          "一號",
          "林先生隔壁的",
          "七號"
        ],
        "answer": 2,
        "evidence": "Your key is in the lockbox marked seven, beside reception.",
        "explanation": "鑰匙在櫃檯旁標有七號的鑰匙盒。（lockbox：鑰匙保管盒）"
      },
      {
        "prompt": "哪裡找得到求助電話？",
        "options": [
          "鑰匙圈",
          "暖氣背面",
          "大門上"
        ],
        "answer": 0,
        "evidence": "Use the after-hours number printed on your key ring.",
        "explanation": "請打鑰匙圈上印的非營業時間電話。（after-hours number：非營業時間電話）"
      }
    ],
    "setting": "安心入住與處理問題",
    "passage": "I'm calling about a late arrival for the twin room under Lin.\nYour key is in the lockbox marked seven, beside reception.\nWho can I call if the heater isn't working?\nUse the after-hours number printed on your key ring.",
    "translation": "我姓林，打來確認雙床房的晚到安排。\n鑰匙在櫃檯旁標有七號的鑰匙盒。\n如果暖氣不能用，我可以打給誰？\n請打鑰匙圈上印的非營業時間電話。",
    "phrase": "Who can I call if the heater isn't working?",
    "phraseZh": "如果暖氣不能用，我可以打給誰？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I’ve found your reservation. Could you spell your surname for me? You’re in a twin room. Use the key card to open the door.",
        "translation": "我找到你的預訂了。能拼一下姓氏嗎？你住雙床房。用房卡開門。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "reservation",
              "shared kitchen",
              "luggage storage"
            ],
            "answer": 0,
            "evidence": "I’ve found your reservation. Could you spell your surname for me?",
            "explanation": "reservation 在這裡指「預訂」。我找到你的預訂了。能拼一下姓氏嗎？"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "退房",
              "房卡",
              "姓氏"
            ],
            "answer": 1,
            "evidence": "You’re in a twin room. Use the key card to open the door.",
            "explanation": "key card 在這裡指「房卡」。你住雙床房。用房卡開門。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You can use the shared kitchen tonight. The laundry is closed for cleaning. Do you offer luggage storage after check-out?",
        "translation": "今晚可以使用共用廚房。洗衣間清潔中暫停開放。退房後能寄放行李嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "reservation",
              "twin room",
              "shared kitchen"
            ],
            "answer": 2,
            "evidence": "You can use the shared kitchen tonight. The laundry is closed for cleaning.",
            "explanation": "shared kitchen 在這裡指「共用廚房」。今晚可以使用共用廚房。洗衣間清潔中暫停開放。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "退房",
              "房卡",
              "洗衣間"
            ],
            "answer": 0,
            "evidence": "Do you offer luggage storage after check-out?",
            "explanation": "check-out 在這裡指「退房」。退房後能寄放行李嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Tonight’s rate includes parking. Breakfast is optional and costs twelve dollars each.",
        "translation": "今晚房價含停車。早餐選購，每人十二元。",
        "questions": [
          {
            "prompt": "房價包含什麼？",
            "options": [
              "早餐",
              "停車",
              "晚餐"
            ],
            "answer": 1,
            "evidence": "Tonight’s rate includes parking. Breakfast is optional and costs twelve dollars each.",
            "explanation": "今晚房價含停車。早餐選購，每人十二元。"
          },
          {
            "prompt": "早餐如何計費？",
            "options": [
              "每人十二元",
              "每房十二元",
              "每人二十元"
            ],
            "answer": 0,
            "evidence": "Tonight’s rate includes parking. Breakfast is optional and costs twelve dollars each.",
            "explanation": "今晚房價含停車。早餐選購，每人十二元。"
          }
        ]
      }
    ]
  },
  {
    "day": 22,
    "title": "詢問商品位置與庫存",
    "subtitle": "Looking for socks",
    "goal": "問清貨架位置以及缺貨時的選擇。",
    "words": [
      {
        "term": "aisle",
        "meaning": "走道",
        "example": "Which aisle are the walking socks in?",
        "translation": "健行襪在第幾條走道？"
      },
      {
        "term": "shelf",
        "meaning": "層架",
        "example": "Aisle four, on the bottom shelf.",
        "translation": "第四條走道，最下面那層。"
      },
      {
        "term": "in stock",
        "meaning": "有現貨",
        "example": "Do you have any black wool socks in stock?",
        "translation": "黑色羊毛款有現貨嗎？"
      },
      {
        "term": "sold out",
        "meaning": "售罄",
        "example": "Black has sold out, but we still have grey.",
        "translation": "黑色賣完了，還有灰色。"
      },
      {
        "term": "raincoats",
        "meaning": "雨衣",
        "example": "Our raincoats are upstairs. Look in the outdoor section.",
        "translation": "雨衣在樓上。請找戶外用品區。"
      },
      {
        "term": "outdoor section",
        "meaning": "戶外用品區",
        "example": "Our raincoats are upstairs. Look in the outdoor section.",
        "translation": "雨衣在樓上。請找戶外用品區。"
      },
      {
        "term": "branch",
        "meaning": "分店",
        "example": "This colour is sold out. Our other branch might have it.",
        "translation": "這個顏色售完了。另一家分店可能還有。"
      },
      {
        "term": "hold",
        "meaning": "保留",
        "example": "Could you hold one for me until closing time?",
        "translation": "能幫我保留一件到打烊時間嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "健行襪放哪一層？",
        "options": [
          "最上面",
          "中間",
          "最下面"
        ],
        "answer": 2,
        "evidence": "Aisle four, on the bottom shelf.",
        "explanation": "第四條走道，最下面那層。（shelf：層架）"
      },
      {
        "prompt": "哪種顏色還有貨？",
        "options": [
          "灰色",
          "白色",
          "黑色"
        ],
        "answer": 0,
        "evidence": "Black has sold out, but we still have grey.",
        "explanation": "黑色賣完了，還有灰色。（sold out：售罄）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "Which aisle are the walking socks in?\nAisle four, on the bottom shelf.\nDo you have any black wool socks in stock?\nBlack has sold out, but we still have grey.",
    "translation": "健行襪在第幾條走道？\n第四條走道，最下面那層。\n黑色羊毛款有現貨嗎？\n黑色賣完了，還有灰色。",
    "phrase": "Do you have any black wool socks in stock?",
    "phraseZh": "黑色羊毛款有現貨嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Our raincoats are upstairs. Look in the outdoor section. We have one blue jacket in stock. It’s on the top shelf.",
        "translation": "雨衣在樓上。請找戶外用品區。藍外套還有一件現貨。在最上層貨架。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "sold out",
              "raincoats",
              "hold"
            ],
            "answer": 1,
            "evidence": "Our raincoats are upstairs. Look in the outdoor section.",
            "explanation": "raincoats 在這裡指「雨衣」。雨衣在樓上。請找戶外用品區。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "打烊時間",
              "貨架",
              "戶外用品區"
            ],
            "answer": 1,
            "evidence": "We have one blue jacket in stock. It’s on the top shelf.",
            "explanation": "shelf 在這裡指「貨架」。藍外套還有一件現貨。在最上層貨架。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "This colour is sold out. Our other branch might have it. Could you hold one for me until closing time?",
        "translation": "這個顏色售完了。另一家分店可能還有。能幫我保留一件到打烊時間嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "sold out",
              "raincoats",
              "in stock"
            ],
            "answer": 0,
            "evidence": "This colour is sold out. Our other branch might have it.",
            "explanation": "sold out 在這裡指「售完」。這個顏色售完了。另一家分店可能還有。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "打烊時間",
              "貨架",
              "分店"
            ],
            "answer": 0,
            "evidence": "Could you hold one for me until closing time?",
            "explanation": "closing time 在這裡指「打烊時間」。能幫我保留一件到打烊時間嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We can order the red one today. It’ll arrive on Thursday, and we’ll call you then.",
        "translation": "今天能訂紅色款。週四到貨，屆時會打電話。",
        "questions": [
          {
            "prompt": "何時到貨？",
            "options": [
              "今天",
              "週二",
              "週四"
            ],
            "answer": 2,
            "evidence": "We can order the red one today. It’ll arrive on Thursday, and we’ll call you then.",
            "explanation": "今天能訂紅色款。週四到貨，屆時會打電話。"
          },
          {
            "prompt": "如何通知？",
            "options": [
              "電話",
              "簡訊",
              "電郵"
            ],
            "answer": 0,
            "evidence": "We can order the red one today. It’ll arrive on Thursday, and we’ll call you then.",
            "explanation": "今天能訂紅色款。週四到貨，屆時會打電話。"
          }
        ]
      }
    ]
  },
  {
    "day": 23,
    "title": "詢問尺寸、顏色與試穿",
    "subtitle": "Trying on a jacket",
    "goal": "用顏色和尺寸描述想試穿的外套。",
    "words": [
      {
        "term": "try on",
        "meaning": "試穿",
        "example": "Could I try on the green jacket in a medium?",
        "translation": "能試穿綠色的中號外套嗎？"
      },
      {
        "term": "fitting rooms",
        "meaning": "試衣間",
        "example": "Certainly. The fitting rooms are just behind you.",
        "translation": "當然，試衣間就在你身後。"
      },
      {
        "term": "sleeves",
        "meaning": "袖子",
        "example": "The sleeves are a bit short. Do you have a large?",
        "translation": "袖子有點短，有大號嗎？"
      },
      {
        "term": "size",
        "meaning": "尺寸",
        "example": "Only in navy. Would you like to see that size?",
        "translation": "大號只有深藍色，要看看那個尺寸嗎？"
      },
      {
        "term": "small",
        "meaning": "偏小",
        "example": "What size do you wear? This style runs small.",
        "translation": "你穿什麼尺寸？這款版型偏小。"
      },
      {
        "term": "fitting room",
        "meaning": "試衣間",
        "example": "The fitting room is free now. You can try on three items.",
        "translation": "試衣間空出來了。你能試穿三件。"
      },
      {
        "term": "longer",
        "meaning": "更長",
        "example": "These sleeves look short. The next size is a bit longer.",
        "translation": "這件的袖子看起來短。大一號會更長一些。"
      },
      {
        "term": "navy blue",
        "meaning": "深藍色",
        "example": "Do you have this in navy blue with a looser fit?",
        "translation": "這款有深藍色、較寬鬆的版型嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "為什麼想換大號？",
        "options": [
          "衣服太長",
          "領口太大",
          "袖子太短"
        ],
        "answer": 2,
        "evidence": "The sleeves are a bit short. Do you have a large?",
        "explanation": "袖子有點短，有大號嗎？（sleeves：袖子）"
      },
      {
        "prompt": "大號有什麼顏色？",
        "options": [
          "綠色",
          "紅色",
          "深藍色"
        ],
        "answer": 2,
        "evidence": "Only in navy. Would you like to see that size?",
        "explanation": "大號只有深藍色，要看看那個尺寸嗎？（size：尺寸）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "Could I try on the green jacket in a medium?\nCertainly. The fitting rooms are just behind you.\nThe sleeves are a bit short. Do you have a large?\nOnly in navy. Would you like to see that size?",
    "translation": "能試穿綠色的中號外套嗎？\n當然，試衣間就在你身後。\n袖子有點短，有大號嗎？\n大號只有深藍色，要看看那個尺寸嗎？",
    "phrase": "The sleeves are a bit short. Do you have a large?",
    "phraseZh": "袖子有點短，有大號嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "What size do you wear? This style runs small. The fitting room is free now. You can try on three items.",
        "translation": "你穿什麼尺寸？這款版型偏小。試衣間空出來了。你能試穿三件。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "sleeves",
              "size",
              "navy blue"
            ],
            "answer": 1,
            "evidence": "What size do you wear? This style runs small.",
            "explanation": "size 在這裡指「尺寸」。你穿什麼尺寸？這款版型偏小。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "較寬鬆的版型",
              "偏小",
              "試穿"
            ],
            "answer": 2,
            "evidence": "The fitting room is free now. You can try on three items.",
            "explanation": "try on 在這裡指「試穿」。試衣間空出來了。你能試穿三件。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "These sleeves look short. The next size is a bit longer. Do you have this in navy blue with a looser fit?",
        "translation": "這件的袖子看起來短。大一號會更長一些。這款有深藍色、較寬鬆的版型嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "sleeves",
              "size",
              "fitting room"
            ],
            "answer": 0,
            "evidence": "These sleeves look short. The next size is a bit longer.",
            "explanation": "sleeves 在這裡指「袖子」。這件的袖子看起來短。大一號會更長一些。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "試穿",
              "較寬鬆的版型",
              "更長"
            ],
            "answer": 1,
            "evidence": "Do you have this in navy blue with a looser fit?",
            "explanation": "looser fit 在這裡指「較寬鬆的版型」。這款有深藍色、較寬鬆的版型嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The green jacket fits better. The blue one is too tight across the shoulders.",
        "translation": "綠外套較合身。藍色那件肩膀太緊。",
        "questions": [
          {
            "prompt": "哪個顏色較合身？",
            "options": [
              "綠色",
              "藍色",
              "黑色"
            ],
            "answer": 0,
            "evidence": "The green jacket fits better. The blue one is too tight across the shoulders.",
            "explanation": "綠外套較合身。藍色那件肩膀太緊。"
          },
          {
            "prompt": "哪裡太緊？",
            "options": [
              "腰部",
              "肩膀",
              "袖口"
            ],
            "answer": 1,
            "evidence": "The green jacket fits better. The blue one is too tight across the shoulders.",
            "explanation": "綠外套較合身。藍色那件肩膀太緊。"
          }
        ]
      }
    ]
  },
  {
    "day": 24,
    "title": "價格、折扣與結帳金額",
    "subtitle": "The sale price",
    "goal": "確認折扣是否已經計入結帳金額。",
    "words": [
      {
        "term": "discount",
        "meaning": "折扣",
        "example": "Is the discount on these gloves still valid?",
        "translation": "這副手套還有折扣嗎？"
      },
      {
        "term": "price tag",
        "meaning": "價籤",
        "example": "Yes, the price tag says fifty, but they're twenty per cent off.",
        "translation": "有，標價五十元，現在打八折。"
      },
      {
        "term": "total",
        "meaning": "總額",
        "example": "So is forty dollars the total for one pair?",
        "translation": "所以一副總共是四十元嗎？"
      },
      {
        "term": "till",
        "meaning": "收銀機",
        "example": "That's right. The saving already shows on the till.",
        "translation": "沒錯，收銀機上已經顯示折抵金額。"
      },
      {
        "term": "on sale",
        "meaning": "特價",
        "example": "These gloves are on sale. The price tag shows the old price.",
        "translation": "這些手套在特價。價籤顯示的是原價。"
      },
      {
        "term": "half price",
        "meaning": "半價",
        "example": "You get a discount on the second pair. It’s half price today.",
        "translation": "第二雙有折扣。今天是半價。"
      },
      {
        "term": "subtotal",
        "meaning": "小計",
        "example": "Your subtotal is sixty dollars. I’ll take ten dollars off at the till.",
        "translation": "你的小計是六十元。結帳時會扣掉十元。"
      },
      {
        "term": "off",
        "meaning": "扣掉",
        "example": "Your subtotal is sixty dollars. I’ll take ten dollars off at the till.",
        "translation": "你的小計是六十元。結帳時會扣掉十元。"
      }
    ],
    "questions": [
      {
        "prompt": "折扣前多少錢？",
        "options": [
          "二十元",
          "四十元",
          "五十元"
        ],
        "answer": 2,
        "evidence": "Yes, the price tag says fifty, but they're twenty per cent off.",
        "explanation": "有，標價五十元，現在打八折。（price tag：價籤）"
      },
      {
        "prompt": "顧客確認的實付金額是多少？",
        "options": [
          "十元",
          "四十元",
          "五十元"
        ],
        "answer": 1,
        "evidence": "So is forty dollars the total for one pair?",
        "explanation": "所以一副總共是四十元嗎？（total：總額）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "Is the discount on these gloves still valid?\nYes, the price tag says fifty, but they're twenty per cent off.\nSo is forty dollars the total for one pair?\nThat's right. The saving already shows on the till.",
    "translation": "這副手套還有折扣嗎？\n有，標價五十元，現在打八折。\n所以一副總共是四十元嗎？\n沒錯，收銀機上已經顯示折抵金額。",
    "phrase": "So is forty dollars the total for one pair?",
    "phraseZh": "所以一副總共是四十元嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "These gloves are on sale. The price tag shows the old price. You get a discount on the second pair. It’s half price today.",
        "translation": "這些手套在特價。價籤顯示的是原價。第二雙有折扣。今天是半價。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "subtotal",
              "final price",
              "on sale"
            ],
            "answer": 2,
            "evidence": "These gloves are on sale. The price tag shows the old price.",
            "explanation": "on sale 在這裡指「特價」。這些手套在特價。價籤顯示的是原價。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "半價",
              "稅金",
              "價籤"
            ],
            "answer": 0,
            "evidence": "You get a discount on the second pair. It’s half price today.",
            "explanation": "half price 在這裡指「半價」。第二雙有折扣。今天是半價。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Your subtotal is sixty dollars. I’ll take ten dollars off at the till. Does the final price include tax?",
        "translation": "你的小計是六十元。結帳時會扣掉十元。最後價格包含稅金嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "on sale",
              "subtotal",
              "discount"
            ],
            "answer": 1,
            "evidence": "Your subtotal is sixty dollars. I’ll take ten dollars off at the till.",
            "explanation": "subtotal 在這裡指「小計」。你的小計是六十元。結帳時會扣掉十元。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "半價",
              "稅金",
              "扣掉"
            ],
            "answer": 1,
            "evidence": "Does the final price include tax?",
            "explanation": "tax 在這裡指「稅金」。最後價格包含稅金嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The hat was thirty dollars. Today it’s twenty, but the sale ends at noon.",
        "translation": "帽子原價三十。今天二十，特價中午結束。",
        "questions": [
          {
            "prompt": "特價多少？",
            "options": [
              "二十元",
              "三十元",
              "十元"
            ],
            "answer": 0,
            "evidence": "The hat was thirty dollars. Today it’s twenty, but the sale ends at noon.",
            "explanation": "帽子原價三十。今天二十，特價中午結束。"
          },
          {
            "prompt": "何時結束？",
            "options": [
              "午夜",
              "中午",
              "明早"
            ],
            "answer": 1,
            "evidence": "The hat was thirty dollars. Today it’s twenty, but the sale ends at noon.",
            "explanation": "帽子原價三十。今天二十，特價中午結束。"
          }
        ]
      }
    ]
  },
  {
    "day": 25,
    "title": "感應付款、附加費與付款失敗",
    "subtitle": "When tapping fails",
    "goal": "先問刷卡費，再聽懂感應失敗後的步驟。",
    "words": [
      {
        "term": "surcharge",
        "meaning": "附加費",
        "example": "Is there a surcharge for using this card?",
        "translation": "用這張卡要收附加費嗎？"
      },
      {
        "term": "tap",
        "meaning": "感應",
        "example": "No. You can tap it on the reader now.",
        "translation": "不用。現在可以把卡靠近讀卡機感應。"
      },
      {
        "term": "declined",
        "meaning": "交易遭拒",
        "example": "It says declined. Did the payment go through?",
        "translation": "螢幕顯示交易遭拒，有付款成功嗎？"
      },
      {
        "term": "insert",
        "meaning": "插入",
        "example": "No payment went through. Please insert the card and enter your PIN.",
        "translation": "沒有扣款，請插卡並輸入密碼。"
      },
      {
        "term": "contactless payment",
        "meaning": "感應付款",
        "example": "We accept contactless payment. Just tap your card here.",
        "translation": "我們接受感應付款。請在這裡輕觸卡片。"
      },
      {
        "term": "cash",
        "meaning": "現金",
        "example": "There’s a surcharge on credit cards. You can also pay in cash.",
        "translation": "信用卡有附加費。也可以付現金。"
      },
      {
        "term": "debit card",
        "meaning": "金融卡",
        "example": "Can I use a debit card and enter my PIN?",
        "translation": "能用金融卡並輸入個人密碼嗎？"
      },
      {
        "term": "PIN",
        "meaning": "個人密碼",
        "example": "Can I use a debit card and enter my PIN?",
        "translation": "能用金融卡並輸入個人密碼嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "使用這張卡的附加費是多少？",
        "options": [
          "一元",
          "不收費",
          "百分之二"
        ],
        "answer": 1,
        "evidence": "No. You can tap it on the reader now.",
        "explanation": "不用。現在可以把卡靠近讀卡機感應。（tap：感應）"
      },
      {
        "prompt": "下一步怎麼付？",
        "options": [
          "插卡輸入密碼",
          "再感應兩次",
          "簽收據"
        ],
        "answer": 0,
        "evidence": "No payment went through. Please insert the card and enter your PIN.",
        "explanation": "沒有扣款，請插卡並輸入密碼。（insert：插入）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "Is there a surcharge for using this card?\nNo. You can tap it on the reader now.\nIt says declined. Did the payment go through?\nNo payment went through. Please insert the card and enter your PIN.",
    "translation": "用這張卡要收附加費嗎？\n不用。現在可以把卡靠近讀卡機感應。\n螢幕顯示交易遭拒，有付款成功嗎？\n沒有扣款，請插卡並輸入密碼。",
    "phrase": "It says declined. Did the payment go through?",
    "phraseZh": "螢幕顯示交易遭拒，有付款成功嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We accept contactless payment. Just tap your card here. There’s a surcharge on credit cards. You can also pay in cash.",
        "translation": "我們接受感應付款。請在這裡輕觸卡片。信用卡有附加費。也可以付現金。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "contactless payment",
              "declined",
              "debit card"
            ],
            "answer": 0,
            "evidence": "We accept contactless payment. Just tap your card here.",
            "explanation": "contactless payment 在這裡指「感應付款」。我們接受感應付款。請在這裡輕觸卡片。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "現金",
              "個人密碼",
              "輕觸"
            ],
            "answer": 0,
            "evidence": "There’s a surcharge on credit cards. You can also pay in cash.",
            "explanation": "cash 在這裡指「現金」。信用卡有附加費。也可以付現金。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Your card was declined. Please insert it and try again. Can I use a debit card and enter my PIN?",
        "translation": "你的卡遭拒了。請插入卡片再試一次。能用金融卡並輸入個人密碼嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "contactless payment",
              "declined",
              "surcharge"
            ],
            "answer": 1,
            "evidence": "Your card was declined. Please insert it and try again.",
            "explanation": "declined 在這裡指「遭拒」。你的卡遭拒了。請插入卡片再試一次。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "現金",
              "插入",
              "個人密碼"
            ],
            "answer": 2,
            "evidence": "Can I use a debit card and enter my PIN?",
            "explanation": "PIN 在這裡指「個人密碼」。能用金融卡並輸入個人密碼嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your first payment went through. Please don’t tap again. I’ll print the receipt now.",
        "translation": "第一筆已付款成功。請別再感應，我現在印收據。",
        "questions": [
          {
            "prompt": "第一筆結果如何？",
            "options": [
              "失敗",
              "成功",
              "尚未送出"
            ],
            "answer": 1,
            "evidence": "Your first payment went through. Please don’t tap again. I’ll print the receipt now.",
            "explanation": "第一筆已付款成功。請別再感應，我現在印收據。"
          },
          {
            "prompt": "店員接著要做什麼？",
            "options": [
              "退款",
              "重新刷卡",
              "印收據"
            ],
            "answer": 2,
            "evidence": "Your first payment went through. Please don’t tap again. I’ll print the receipt now.",
            "explanation": "第一筆已付款成功。請別再感應，我現在印收據。"
          }
        ]
      }
    ]
  },
  {
    "day": 26,
    "title": "索取收據、購物袋與包裝",
    "subtitle": "A fragile gift",
    "goal": "請店員分開包裝易碎品並索取收據。",
    "words": [
      {
        "term": "wrap",
        "meaning": "包裝",
        "example": "Could you wrap these two mugs separately?",
        "translation": "可以把這兩個馬克杯分開包嗎？"
      },
      {
        "term": "fragile",
        "meaning": "易碎的",
        "example": "Of course. I'll use extra paper because they're fragile.",
        "translation": "當然，杯子易碎，我會多用些紙。"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "May I have a paper receipt as well?",
        "translation": "也可以給我紙本收據嗎？"
      },
      {
        "term": "shopping bag",
        "meaning": "購物袋",
        "example": "Here you are. I put it inside your shopping bag.",
        "translation": "給你，我把它放在你的購物袋裡了。"
      },
      {
        "term": "paper receipt",
        "meaning": "紙本收據",
        "example": "Would you like a paper receipt? We can email a digital copy instead.",
        "translation": "需要紙本收據嗎？我們也能寄電子副本。"
      },
      {
        "term": "digital copy",
        "meaning": "電子副本",
        "example": "Would you like a paper receipt? We can email a digital copy instead.",
        "translation": "需要紙本收據嗎？我們也能寄電子副本。"
      },
      {
        "term": "paper bag",
        "meaning": "紙袋",
        "example": "A paper bag costs twenty cents. That large reusable bag is two dollars.",
        "translation": "紙袋兩角。那個大的環保袋兩元。"
      },
      {
        "term": "reusable bag",
        "meaning": "環保袋",
        "example": "A paper bag costs twenty cents. That large reusable bag is two dollars.",
        "translation": "紙袋兩角。那個大的環保袋兩元。"
      }
    ],
    "questions": [
      {
        "prompt": "兩個杯子要怎麼包？",
        "options": [
          "分開包",
          "綁在一起",
          "不用包"
        ],
        "answer": 0,
        "evidence": "Could you wrap these two mugs separately?",
        "explanation": "可以把這兩個馬克杯分開包嗎？（wrap：包裝）"
      },
      {
        "prompt": "收據放在哪裡？",
        "options": [
          "收銀機旁",
          "杯子底下",
          "購物袋裡"
        ],
        "answer": 2,
        "evidence": "Here you are. I put it inside your shopping bag.",
        "explanation": "給你，我把它放在你的購物袋裡了。（shopping bag：購物袋）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "Could you wrap these two mugs separately?\nOf course. I'll use extra paper because they're fragile.\nMay I have a paper receipt as well?\nHere you are. I put it inside your shopping bag.",
    "translation": "可以把這兩個馬克杯分開包嗎？\n當然，杯子易碎，我會多用些紙。\n也可以給我紙本收據嗎？\n給你，我把它放在你的購物袋裡了。",
    "phrase": "May I have a paper receipt as well?",
    "phraseZh": "也可以給我紙本收據嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Would you like a paper receipt? We can email a digital copy instead. A paper bag costs twenty cents. That large reusable bag is two dollars.",
        "translation": "需要紙本收據嗎？我們也能寄電子副本。紙袋兩角。那個大的環保袋兩元。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "paper receipt",
              "fragile",
              "wrap"
            ],
            "answer": 0,
            "evidence": "Would you like a paper receipt? We can email a digital copy instead.",
            "explanation": "paper receipt 在這裡指「紙本收據」。需要紙本收據嗎？我們也能寄電子副本。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "分開",
              "環保袋",
              "電子副本"
            ],
            "answer": 1,
            "evidence": "A paper bag costs twenty cents. That large reusable bag is two dollars.",
            "explanation": "reusable bag 在這裡指「環保袋」。紙袋兩角。那個大的環保袋兩元。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "This bowl is fragile. I’ll wrap it in bubble wrap. Could you wrap these two gifts separately?",
        "translation": "這個碗易碎。我會用氣泡紙包好。能把這兩件禮物分開來包裝嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "paper receipt",
              "paper bag",
              "fragile"
            ],
            "answer": 2,
            "evidence": "This bowl is fragile. I’ll wrap it in bubble wrap.",
            "explanation": "fragile 在這裡指「易碎」。這個碗易碎。我會用氣泡紙包好。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "分開",
              "環保袋",
              "氣泡紙"
            ],
            "answer": 0,
            "evidence": "Could you wrap these two gifts separately?",
            "explanation": "separately 在這裡指「分開」。能把這兩件禮物分開來包裝嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "I’ve packed the mugs together. The gift receipt is in the smaller bag and doesn’t show the price.",
        "translation": "杯子裝一起。禮物收據在小袋裡，不顯示價格。",
        "questions": [
          {
            "prompt": "收據放在哪裡？",
            "options": [
              "大袋裡",
              "小袋裡",
              "杯子裡"
            ],
            "answer": 1,
            "evidence": "I’ve packed the mugs together. The gift receipt is in the smaller bag and doesn’t show the price.",
            "explanation": "杯子裝一起。禮物收據在小袋裡，不顯示價格。"
          },
          {
            "prompt": "收據省略了什麼？",
            "options": [
              "價格",
              "品名",
              "日期"
            ],
            "answer": 0,
            "evidence": "I’ve packed the mugs together. The gift receipt is in the smaller bag and doesn’t show the price.",
            "explanation": "杯子裝一起。禮物收據在小袋裡，不顯示價格。"
          }
        ]
      }
    ]
  },
  {
    "day": 27,
    "title": "詢問退換貨條件與退款方式",
    "subtitle": "Changing my mind",
    "goal": "問清改變心意時能否退現金。",
    "words": [
      {
        "term": "return policy",
        "meaning": "退貨規定",
        "example": "What's your return policy if I change my mind?",
        "translation": "如果我改變心意，你們的退貨規定是什麼？"
      },
      {
        "term": "unused",
        "meaning": "未使用的",
        "example": "Bring it back unused with the receipt within fourteen days.",
        "translation": "十四天內帶著收據，把未使用的商品拿回來。"
      },
      {
        "term": "refund",
        "meaning": "退款",
        "example": "Would I get a refund on my card?",
        "translation": "款項會退回我的卡裡嗎？"
      },
      {
        "term": "store credit",
        "meaning": "店內購物金",
        "example": "For a change of mind we offer store credit only.",
        "translation": "如果只是改變心意，我們只提供店內購物金。"
      },
      {
        "term": "proof of purchase",
        "meaning": "購買證明",
        "example": "Our return policy is on the back. Keep your proof of purchase.",
        "translation": "退貨規定在背面。請保留購買證明。"
      },
      {
        "term": "exchange",
        "meaning": "換貨",
        "example": "We can offer an exchange within a week. The shoes must be unworn.",
        "translation": "一週內可換貨。鞋子必須未穿過。"
      },
      {
        "term": "unworn",
        "meaning": "未穿過",
        "example": "We can offer an exchange within a week. The shoes must be unworn.",
        "translation": "一週內可換貨。鞋子必須未穿過。"
      },
      {
        "term": "original card",
        "meaning": "原付款卡",
        "example": "We’ll issue a refund today. It goes back to your original card.",
        "translation": "今天會辦理退款。款項會退回原付款卡。"
      }
    ],
    "questions": [
      {
        "prompt": "需在多久內帶回商品？",
        "options": [
          "十四天",
          "四十天",
          "七天"
        ],
        "answer": 0,
        "evidence": "Bring it back unused with the receipt within fourteen days.",
        "explanation": "十四天內帶著收據，把未使用的商品拿回來。（unused：未使用的）"
      },
      {
        "prompt": "這家店因改變心意提供什麼？",
        "options": [
          "店內購物金",
          "現金",
          "刷退"
        ],
        "answer": 0,
        "evidence": "For a change of mind we offer store credit only.",
        "explanation": "如果只是改變心意，我們只提供店內購物金。（store credit：店內購物金）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "What's your return policy if I change my mind?\nBring it back unused with the receipt within fourteen days.\nWould I get a refund on my card?\nFor a change of mind we offer store credit only.",
    "translation": "如果我改變心意，你們的退貨規定是什麼？\n十四天內帶著收據，把未使用的商品拿回來。\n款項會退回我的卡裡嗎？\n如果只是改變心意，我們只提供店內購物金。",
    "phrase": "Would I get a refund on my card?",
    "phraseZh": "款項會退回我的卡裡嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Our return policy is on the back. Keep your proof of purchase. We can offer an exchange within a week. The shoes must be unworn.",
        "translation": "退貨規定在背面。請保留購買證明。一週內可換貨。鞋子必須未穿過。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "refund",
              "return policy",
              "store credit"
            ],
            "answer": 1,
            "evidence": "Our return policy is on the back. Keep your proof of purchase.",
            "explanation": "return policy 在這裡指「退貨規定」。退貨規定在背面。請保留購買證明。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "包裝",
              "未穿過",
              "購買證明"
            ],
            "answer": 1,
            "evidence": "We can offer an exchange within a week. The shoes must be unworn.",
            "explanation": "unworn 在這裡指「未穿過」。一週內可換貨。鞋子必須未穿過。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ll issue a refund today. It goes back to your original card. Can I get store credit if I’ve lost the packaging?",
        "translation": "今天會辦理退款。款項會退回原付款卡。如果弄丟包裝，能換成店內抵用金嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "refund",
              "return policy",
              "exchange"
            ],
            "answer": 0,
            "evidence": "We’ll issue a refund today. It goes back to your original card.",
            "explanation": "refund 在這裡指「退款」。今天會辦理退款。款項會退回原付款卡。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "包裝",
              "未穿過",
              "原付款卡"
            ],
            "answer": 0,
            "evidence": "Can I get store credit if I’ve lost the packaging?",
            "explanation": "packaging 在這裡指「包裝」。如果弄丟包裝，能換成店內抵用金嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’re out of that size. We can post a replacement to your hotel on Monday.",
        "translation": "那個尺寸缺貨。週一能把替換品寄到旅館。",
        "questions": [
          {
            "prompt": "為何要寄送？",
            "options": [
              "店面打烊",
              "付款失敗",
              "尺寸缺貨"
            ],
            "answer": 2,
            "evidence": "We’re out of that size. We can post a replacement to your hotel on Monday.",
            "explanation": "那個尺寸缺貨。週一能把替換品寄到旅館。"
          },
          {
            "prompt": "何時寄出？",
            "options": [
              "週一",
              "週日",
              "今天"
            ],
            "answer": 0,
            "evidence": "We’re out of that size. We can post a replacement to your hotel on Monday.",
            "explanation": "那個尺寸缺貨。週一能把替換品寄到旅館。"
          }
        ]
      }
    ]
  },
  {
    "day": 28,
    "title": "週複習：從找商品到結帳與換貨",
    "subtitle": "Back to the shop",
    "goal": "先核對購買紀錄，再說明換貨需求。",
    "words": [
      {
        "term": "checkout",
        "meaning": "結帳櫃檯",
        "example": "I bought these boots at the checkout upstairs yesterday.",
        "translation": "我昨天在樓上的結帳櫃檯買了這雙靴子。"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "Do you have the receipt and the original box?",
        "translation": "你有收據和原來的盒子嗎？"
      },
      {
        "term": "exchange",
        "meaning": "換貨",
        "example": "Here they are. Could I exchange them for a smaller pair?",
        "translation": "都在這裡。能換小一號的嗎？"
      },
      {
        "term": "in stock",
        "meaning": "有現貨",
        "example": "Yes. We have your size in stock downstairs at the same price.",
        "translation": "可以，樓下有你的尺寸，價格相同。"
      },
      {
        "term": "fitting room",
        "meaning": "試衣間",
        "example": "This coat is in stock. The fitting room is over there.",
        "translation": "這件大衣有現貨。試衣間在那邊。"
      },
      {
        "term": "size",
        "meaning": "尺寸",
        "example": "The smaller size is on sale. I’ll check the price for you.",
        "translation": "較小的尺寸正在特價。我幫你查價格。"
      },
      {
        "term": "on sale",
        "meaning": "特價",
        "example": "The smaller size is on sale. I’ll check the price for you.",
        "translation": "較小的尺寸正在特價。我幫你查價格。"
      },
      {
        "term": "cash",
        "meaning": "現金",
        "example": "You can pay in cash. Here’s your paper receipt.",
        "translation": "可以付現金。這是你的紙本收據。"
      }
    ],
    "questions": [
      {
        "prompt": "店員要看哪兩樣東西？",
        "options": [
          "收據和購物袋",
          "護照和信用卡",
          "收據和原盒"
        ],
        "answer": 2,
        "evidence": "Do you have the receipt and the original box?",
        "explanation": "你有收據和原來的盒子嗎？（receipt：收據）"
      },
      {
        "prompt": "要去哪裡拿較小的靴子？",
        "options": [
          "隔壁分店",
          "樓上",
          "樓下"
        ],
        "answer": 2,
        "evidence": "Yes. We have your size in stock downstairs at the same price.",
        "explanation": "可以，樓下有你的尺寸，價格相同。（in stock：有現貨）"
      }
    ],
    "setting": "購物、付款與退換貨",
    "passage": "I bought these boots at the checkout upstairs yesterday.\nDo you have the receipt and the original box?\nHere they are. Could I exchange them for a smaller pair?\nYes. We have your size in stock downstairs at the same price.",
    "translation": "我昨天在樓上的結帳櫃檯買了這雙靴子。\n你有收據和原來的盒子嗎？\n都在這裡。能換小一號的嗎？\n可以，樓下有你的尺寸，價格相同。",
    "phrase": "Here they are. Could I exchange them for a smaller pair?",
    "phraseZh": "都在這裡。能換小一號的嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "This coat is in stock. The fitting room is over there. The smaller size is on sale. I’ll check the price for you.",
        "translation": "這件大衣有現貨。試衣間在那邊。較小的尺寸正在特價。我幫你查價格。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cash",
              "in stock",
              "exchange"
            ],
            "answer": 1,
            "evidence": "This coat is in stock. The fitting room is over there.",
            "explanation": "in stock 在這裡指「現貨」。這件大衣有現貨。試衣間在那邊。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "退款",
              "試衣間",
              "特價"
            ],
            "answer": 2,
            "evidence": "The smaller size is on sale. I’ll check the price for you.",
            "explanation": "on sale 在這裡指「特價」。較小的尺寸正在特價。我幫你查價格。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You can pay in cash. Here’s your paper receipt. Can I get an exchange or a refund?",
        "translation": "可以付現金。這是你的紙本收據。能換貨或退款嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cash",
              "in stock",
              "size"
            ],
            "answer": 0,
            "evidence": "You can pay in cash. Here’s your paper receipt.",
            "explanation": "cash 在這裡指「現金」。可以付現金。這是你的紙本收據。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "特價",
              "退款",
              "紙本收據"
            ],
            "answer": 1,
            "evidence": "Can I get an exchange or a refund?",
            "explanation": "refund 在這裡指「退款」。能換貨或退款嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Keep the tags on until you decide. You have fourteen days to bring the jacket back.",
        "translation": "決定前保留吊牌。十四天內可退回外套。",
        "questions": [
          {
            "prompt": "要保留什麼？",
            "options": [
              "吊牌",
              "提袋",
              "衣架"
            ],
            "answer": 0,
            "evidence": "Keep the tags on until you decide. You have fourteen days to bring the jacket back.",
            "explanation": "決定前保留吊牌。十四天內可退回外套。"
          },
          {
            "prompt": "期限多久？",
            "options": [
              "四天",
              "十四天",
              "四十天"
            ],
            "answer": 1,
            "evidence": "Keep the tags on until you decide. You have fourteen days to bring the jacket back.",
            "explanation": "決定前保留吊牌。十四天內可退回外套。"
          }
        ]
      }
    ]
  },
  {
    "day": 29,
    "title": "內用、外帶與點咖啡",
    "subtitle": "Coffee to go",
    "goal": "點一杯指定奶類和尺寸的外帶咖啡。",
    "words": [
      {
        "term": "flat white",
        "meaning": "馥列白咖啡",
        "example": "Could I get a small flat white, please?",
        "translation": "請給我一杯小杯馥列白。"
      },
      {
        "term": "have here",
        "meaning": "內用",
        "example": "Is that to have here or take away?",
        "translation": "內用還是外帶？"
      },
      {
        "term": "take away",
        "meaning": "外帶",
        "example": "To take away, please. Can I have oat milk?",
        "translation": "外帶，請問可以換燕麥奶嗎？"
      },
      {
        "term": "extra",
        "meaning": "額外的",
        "example": "Sure. That's fifty cents extra.",
        "translation": "可以，要多付五角。"
      },
      {
        "term": "dine in",
        "meaning": "內用",
        "example": "Are you here to dine in? We have a table for two outside.",
        "translation": "要內用嗎？外面有張雙人桌。"
      },
      {
        "term": "table for two",
        "meaning": "雙人桌",
        "example": "Are you here to dine in? We have a table for two outside.",
        "translation": "要內用嗎？外面有張雙人桌。"
      },
      {
        "term": "oat milk",
        "meaning": "燕麥奶",
        "example": "Your flat white is ready. We used oat milk as requested.",
        "translation": "你的馥列白咖啡好了。依要求用了燕麥奶。"
      },
      {
        "term": "takeaway",
        "meaning": "外帶",
        "example": "Here’s your takeaway order. I’ve put the lid on tightly.",
        "translation": "這是你的外帶餐點。杯蓋已蓋緊。"
      }
    ],
    "questions": [
      {
        "prompt": "客人要在哪裡喝？",
        "options": [
          "店內喝",
          "還沒決定",
          "帶走喝"
        ],
        "answer": 2,
        "evidence": "To take away, please. Can I have oat milk?",
        "explanation": "外帶，請問可以換燕麥奶嗎？（take away：外帶）"
      },
      {
        "prompt": "換奶要加多少？",
        "options": [
          "免費",
          "五元",
          "五角"
        ],
        "answer": 2,
        "evidence": "Sure. That's fifty cents extra.",
        "explanation": "可以，要多付五角。（extra：額外的）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "Could I get a small flat white, please?\nIs that to have here or take away?\nTo take away, please. Can I have oat milk?\nSure. That's fifty cents extra.",
    "translation": "請給我一杯小杯馥列白。\n內用還是外帶？\n外帶，請問可以換燕麥奶嗎？\n可以，要多付五角。",
    "phrase": "Could I get a small flat white, please?",
    "phraseZh": "請給我一杯小杯馥列白。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Are you here to dine in? We have a table for two outside. Your flat white is ready. We used oat milk as requested.",
        "translation": "要內用嗎？外面有張雙人桌。你的馥列白咖啡好了。依要求用了燕麥奶。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "takeaway",
              "small latte",
              "dine in"
            ],
            "answer": 2,
            "evidence": "Are you here to dine in? We have a table for two outside.",
            "explanation": "dine in 在這裡指「內用」。要內用嗎？外面有張雙人桌。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "燕麥奶",
              "多加一份濃縮咖啡",
              "雙人桌"
            ],
            "answer": 0,
            "evidence": "Your flat white is ready. We used oat milk as requested.",
            "explanation": "oat milk 在這裡指「燕麥奶」。你的馥列白咖啡好了。依要求用了燕麥奶。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Here’s your takeaway order. I’ve put the lid on tightly. Can I get a small latte with an extra shot?",
        "translation": "這是你的外帶餐點。杯蓋已蓋緊。能來杯小杯拿鐵，多加一份濃縮咖啡嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "dine in",
              "takeaway",
              "flat white"
            ],
            "answer": 1,
            "evidence": "Here’s your takeaway order. I’ve put the lid on tightly.",
            "explanation": "takeaway 在這裡指「外帶」。這是你的外帶餐點。杯蓋已蓋緊。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "燕麥奶",
              "多加一份濃縮咖啡",
              "杯蓋"
            ],
            "answer": 1,
            "evidence": "Can I get a small latte with an extra shot?",
            "explanation": "extra shot 在這裡指「多加一份濃縮咖啡」。能來杯小杯拿鐵，多加一份濃縮咖啡嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ve run out of oat milk. Would you prefer soy milk, or shall I make a black coffee instead?",
        "translation": "燕麥奶用完了。要換豆奶，或改成黑咖啡嗎？",
        "questions": [
          {
            "prompt": "什麼用完了？",
            "options": [
              "燕麥奶",
              "豆奶",
              "咖啡豆"
            ],
            "answer": 0,
            "evidence": "We’ve run out of oat milk. Would you prefer soy milk, or shall I make a black coffee instead?",
            "explanation": "燕麥奶用完了。要換豆奶，或改成黑咖啡嗎？"
          },
          {
            "prompt": "不加奶能改喝什麼？",
            "options": [
              "紅茶",
              "黑咖啡",
              "果汁"
            ],
            "answer": 1,
            "evidence": "We’ve run out of oat milk. Would you prefer soy milk, or shall I make a black coffee instead?",
            "explanation": "燕麥奶用完了。要換豆奶，或改成黑咖啡嗎？"
          }
        ]
      }
    ]
  },
  {
    "day": 30,
    "title": "菜單、份量與配餐",
    "subtitle": "Lunch for two",
    "goal": "問主餐份量，分辨附餐與加點。",
    "words": [
      {
        "term": "share",
        "meaning": "分食",
        "example": "Is the fish platter big enough to share?",
        "translation": "這份魚拼盤夠分著吃嗎？"
      },
      {
        "term": "portion",
        "meaning": "份量",
        "example": "Yes, it's a generous portion for two people.",
        "translation": "夠，兩個人吃份量很足。"
      },
      {
        "term": "come with",
        "meaning": "附帶",
        "example": "Does it come with chips or salad?",
        "translation": "有附薯條或沙拉嗎？"
      },
      {
        "term": "side dish",
        "meaning": "配菜",
        "example": "Salad is included. Chips are a separate side dish.",
        "translation": "有附沙拉，薯條要另外點。"
      },
      {
        "term": "menu",
        "meaning": "菜單",
        "example": "Here’s our lunch menu. Today’s special is grilled fish.",
        "translation": "這是午餐菜單。今日特餐是烤魚。"
      },
      {
        "term": "special",
        "meaning": "特餐",
        "example": "Here’s our lunch menu. Today’s special is grilled fish.",
        "translation": "這是午餐菜單。今日特餐是烤魚。"
      },
      {
        "term": "main course",
        "meaning": "主餐",
        "example": "The main course comes with chips. You can choose a side salad instead.",
        "translation": "主餐附薯條。也可以改選配菜沙拉。"
      },
      {
        "term": "side salad",
        "meaning": "配菜沙拉",
        "example": "The main course comes with chips. You can choose a side salad instead.",
        "translation": "主餐附薯條。也可以改選配菜沙拉。"
      }
    ],
    "questions": [
      {
        "prompt": "拼盤建議幾人吃？",
        "options": [
          "兩人",
          "一人",
          "四人"
        ],
        "answer": 0,
        "evidence": "Yes, it's a generous portion for two people.",
        "explanation": "夠，兩個人吃份量很足。（portion：份量）"
      },
      {
        "prompt": "哪樣需要另外點？",
        "options": [
          "沙拉",
          "薯條",
          "魚"
        ],
        "answer": 1,
        "evidence": "Salad is included. Chips are a separate side dish.",
        "explanation": "有附沙拉，薯條要另外點。（side dish：配菜）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "Is the fish platter big enough to share?\nYes, it's a generous portion for two people.\nDoes it come with chips or salad?\nSalad is included. Chips are a separate side dish.",
    "translation": "這份魚拼盤夠分著吃嗎？\n夠，兩個人吃份量很足。\n有附薯條或沙拉嗎？\n有附沙拉，薯條要另外點。",
    "phrase": "Does it come with chips or salad?",
    "phraseZh": "有附薯條或沙拉嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Here’s our lunch menu. Today’s special is grilled fish. That’s a generous portion. Two people can share it.",
        "translation": "這是午餐菜單。今日特餐是烤魚。這道的份量很多。兩個人能分食。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "menu",
              "main course",
              "dressing"
            ],
            "answer": 0,
            "evidence": "Here’s our lunch menu. Today’s special is grilled fish.",
            "explanation": "menu 在這裡指「菜單」。這是午餐菜單。今日特餐是烤魚。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "分食",
              "旁邊",
              "特餐"
            ],
            "answer": 0,
            "evidence": "That’s a generous portion. Two people can share it.",
            "explanation": "share 在這裡指「分食」。這道的份量很多。兩個人能分食。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The main course comes with chips. You can choose a side salad instead. Could I have the dressing on the side?",
        "translation": "主餐附薯條。也可以改選配菜沙拉。可以把沙拉醬另外放在旁邊嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "menu",
              "main course",
              "portion"
            ],
            "answer": 1,
            "evidence": "The main course comes with chips. You can choose a side salad instead.",
            "explanation": "main course 在這裡指「主餐」。主餐附薯條。也可以改選配菜沙拉。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "分食",
              "配菜沙拉",
              "旁邊"
            ],
            "answer": 2,
            "evidence": "Could I have the dressing on the side?",
            "explanation": "side 在這裡指「旁邊」。可以把沙拉醬另外放在旁邊嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The soup comes in two sizes. The large bowl includes bread, but the small one doesn’t.",
        "translation": "湯有兩種尺寸。大碗附麵包，小碗沒有。",
        "questions": [
          {
            "prompt": "湯有幾種尺寸？",
            "options": [
              "三種",
              "兩種",
              "一種"
            ],
            "answer": 1,
            "evidence": "The soup comes in two sizes. The large bowl includes bread, but the small one doesn’t.",
            "explanation": "湯有兩種尺寸。大碗附麵包，小碗沒有。"
          },
          {
            "prompt": "哪種附麵包？",
            "options": [
              "小碗",
              "兩種都附",
              "大碗"
            ],
            "answer": 2,
            "evidence": "The soup comes in two sizes. The large bowl includes bread, but the small one doesn’t.",
            "explanation": "湯有兩種尺寸。大碗附麵包，小碗沒有。"
          }
        ]
      }
    ]
  },
  {
    "day": 31,
    "title": "飲食需求與詢問食材",
    "subtitle": "Asking about nuts",
    "goal": "清楚說出食物過敏，追問醬汁和製作環境。",
    "words": [
      {
        "term": "peanut allergy",
        "meaning": "花生過敏",
        "example": "I have a severe peanut allergy. Could you check the sauce?",
        "translation": "我對花生嚴重過敏，能幫我確認醬汁嗎？"
      },
      {
        "term": "ingredients",
        "meaning": "食材",
        "example": "I'll ask the chef to check the ingredients.",
        "translation": "我會請廚師確認食材。"
      },
      {
        "term": "cross-contact",
        "meaning": "過敏原交叉接觸",
        "example": "Is there a risk of cross-contact in the kitchen?",
        "translation": "廚房有過敏原交叉接觸的風險嗎？"
      },
      {
        "term": "shared equipment",
        "meaning": "共用設備",
        "example": "Yes, we use shared equipment. We can't guarantee it's safe for you.",
        "translation": "有，我們共用設備，無法保證你吃了安全。"
      },
      {
        "term": "chef",
        "meaning": "主廚",
        "example": "Ask us about ingredients. We can check with the chef.",
        "translation": "有關食材請問我們。我們可以詢問主廚。"
      },
      {
        "term": "vegetarian",
        "meaning": "素食的",
        "example": "This soup is vegetarian. It does contain cream.",
        "translation": "這湯是素食的。確實有加鮮奶油。"
      },
      {
        "term": "cream",
        "meaning": "鮮奶油",
        "example": "This soup is vegetarian. It does contain cream.",
        "translation": "這湯是素食的。確實有加鮮奶油。"
      },
      {
        "term": "gluten-free bread",
        "meaning": "無麩質麵包",
        "example": "We have gluten-free bread. It comes in a sealed packet.",
        "translation": "我們有無麩質麵包。裝在密封的小包裝裡。"
      }
    ],
    "questions": [
      {
        "prompt": "客人特別想確認什麼？",
        "options": [
          "甜點",
          "飲料",
          "醬汁"
        ],
        "answer": 2,
        "evidence": "I have a severe peanut allergy. Could you check the sauce?",
        "explanation": "我對花生嚴重過敏，能幫我確認醬汁嗎？（peanut allergy：花生過敏）"
      },
      {
        "prompt": "為什麼無法保證安全？",
        "options": [
          "廚師休假",
          "共用設備",
          "菜單換了"
        ],
        "answer": 1,
        "evidence": "Yes, we use shared equipment. We can't guarantee it's safe for you.",
        "explanation": "有，我們共用設備，無法保證你吃了安全。（shared equipment：共用設備）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "I have a severe peanut allergy. Could you check the sauce?\nI'll ask the chef to check the ingredients.\nIs there a risk of cross-contact in the kitchen?\nYes, we use shared equipment. We can't guarantee it's safe for you.",
    "translation": "我對花生嚴重過敏，能幫我確認醬汁嗎？\n我會請廚師確認食材。\n廚房有過敏原交叉接觸的風險嗎？\n有，我們共用設備，無法保證你吃了安全。",
    "phrase": "Is there a risk of cross-contact in the kitchen?",
    "phraseZh": "廚房有過敏原交叉接觸的風險嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Ask us about ingredients. We can check with the chef. This soup is vegetarian. It does contain cream.",
        "translation": "有關食材請問我們。我們可以詢問主廚。這湯是素食的。確實有加鮮奶油。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "ingredients",
              "gluten-free bread",
              "sauce"
            ],
            "answer": 0,
            "evidence": "Ask us about ingredients. We can check with the chef.",
            "explanation": "ingredients 在這裡指「食材」。有關食材請問我們。我們可以詢問主廚。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "花生",
              "鮮奶油",
              "主廚"
            ],
            "answer": 1,
            "evidence": "This soup is vegetarian. It does contain cream.",
            "explanation": "cream 在這裡指「鮮奶油」。這湯是素食的。確實有加鮮奶油。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We have gluten-free bread. It comes in a sealed packet. Does the sauce contain peanuts?",
        "translation": "我們有無麩質麵包。裝在密封的小包裝裡。醬汁含有花生嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "ingredients",
              "vegetarian",
              "gluten-free bread"
            ],
            "answer": 2,
            "evidence": "We have gluten-free bread. It comes in a sealed packet.",
            "explanation": "gluten-free bread 在這裡指「無麩質麵包」。我們有無麩質麵包。裝在密封的小包裝裡。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "花生",
              "鮮奶油",
              "小包裝"
            ],
            "answer": 0,
            "evidence": "Does the sauce contain peanuts?",
            "explanation": "peanuts 在這裡指「花生」。醬汁含有花生嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The salad itself has no nuts. The dressing contains almonds, so I’ll ask the chef about other options.",
        "translation": "沙拉本身沒有堅果。醬料含杏仁，我會問主廚其他選擇。",
        "questions": [
          {
            "prompt": "哪裡有杏仁？",
            "options": [
              "生菜",
              "醬料",
              "麵包"
            ],
            "answer": 1,
            "evidence": "The salad itself has no nuts. The dressing contains almonds, so I’ll ask the chef about other options.",
            "explanation": "沙拉本身沒有堅果。醬料含杏仁，我會問主廚其他選擇。"
          },
          {
            "prompt": "店員接著要做什麼？",
            "options": [
              "詢問主廚",
              "直接上菜",
              "取消整桌訂單"
            ],
            "answer": 0,
            "evidence": "The salad itself has no nuts. The dressing contains almonds, so I’ll ask the chef about other options.",
            "explanation": "沙拉本身沒有堅果。醬料含杏仁，我會問主廚其他選擇。"
          }
        ]
      }
    ]
  },
  {
    "day": 32,
    "title": "超市數量、重量與單位價格",
    "subtitle": "Comparing apples",
    "goal": "先聽計價單位，再決定要買多少。",
    "words": [
      {
        "term": "per kilo",
        "meaning": "每公斤",
        "example": "Are these apples priced per kilo or per bag?",
        "translation": "蘋果是按公斤還是按袋計價？"
      },
      {
        "term": "loose",
        "meaning": "散裝的",
        "example": "The loose ones are four dollars a kilo.",
        "translation": "散裝的一公斤四元。"
      },
      {
        "term": "weigh",
        "meaning": "重達",
        "example": "How much does this bag weigh?",
        "translation": "這一袋有多重？"
      },
      {
        "term": "unit price",
        "meaning": "單價",
        "example": "Two kilos for six dollars. The unit price is lower.",
        "translation": "兩公斤六元，單價比較低。"
      },
      {
        "term": "kilo",
        "meaning": "公斤",
        "example": "These apples are sold by the kilo. Please weigh them here.",
        "translation": "這些蘋果按公斤賣。請在這裡秤重。"
      },
      {
        "term": "grams",
        "meaning": "公克",
        "example": "Check the unit price. It’s shown per hundred grams.",
        "translation": "請看單位價格。上面標的是每一百公克的價格。"
      },
      {
        "term": "bottle",
        "meaning": "瓶子",
        "example": "Milk comes in a two-litre bottle. Juice is sold by the carton.",
        "translation": "牛奶裝在兩公升的瓶子裡。果汁按紙盒出售。"
      },
      {
        "term": "carton",
        "meaning": "紙盒",
        "example": "Milk comes in a two-litre bottle. Juice is sold by the carton.",
        "translation": "牛奶裝在兩公升的瓶子裡。果汁按紙盒出售。"
      }
    ],
    "questions": [
      {
        "prompt": "散裝一公斤多少錢？",
        "options": [
          "兩元",
          "四元",
          "六元"
        ],
        "answer": 1,
        "evidence": "The loose ones are four dollars a kilo.",
        "explanation": "散裝的一公斤四元。（loose：散裝的）"
      },
      {
        "prompt": "哪種平均每公斤較便宜？",
        "options": [
          "袋裝",
          "一樣",
          "散裝"
        ],
        "answer": 0,
        "evidence": "Two kilos for six dollars. The unit price is lower.",
        "explanation": "兩公斤六元，單價比較低。（unit price：單價）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "Are these apples priced per kilo or per bag?\nThe loose ones are four dollars a kilo.\nHow much does this bag weigh?\nTwo kilos for six dollars. The unit price is lower.",
    "translation": "蘋果是按公斤還是按袋計價？\n散裝的一公斤四元。\n這一袋有多重？\n兩公斤六元，單價比較低。",
    "phrase": "Are these apples priced per kilo or per bag?",
    "phraseZh": "蘋果是按公斤還是按袋計價？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "These apples are sold by the kilo. Please weigh them here. Check the unit price. It’s shown per hundred grams.",
        "translation": "這些蘋果按公斤賣。請在這裡秤重。請看單位價格。上面標的是每一百公克的價格。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bottle",
              "kilo",
              "roll"
            ],
            "answer": 1,
            "evidence": "These apples are sold by the kilo. Please weigh them here.",
            "explanation": "kilo 在這裡指「公斤」。這些蘋果按公斤賣。請在這裡秤重。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "六入裝",
              "公克",
              "秤重"
            ],
            "answer": 1,
            "evidence": "Check the unit price. It’s shown per hundred grams.",
            "explanation": "grams 在這裡指「公克」。請看單位價格。上面標的是每一百公克的價格。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Milk comes in a two-litre bottle. Juice is sold by the carton. Can I buy a single roll instead of a six-pack?",
        "translation": "牛奶裝在兩公升的瓶子裡。果汁按紙盒出售。能買一個小圓麵包，不用買六入裝嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bottle",
              "kilo",
              "unit price"
            ],
            "answer": 0,
            "evidence": "Milk comes in a two-litre bottle. Juice is sold by the carton.",
            "explanation": "bottle 在這裡指「瓶子」。牛奶裝在兩公升的瓶子裡。果汁按紙盒出售。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "六入裝",
              "公克",
              "紙盒"
            ],
            "answer": 0,
            "evidence": "Can I buy a single roll instead of a six-pack?",
            "explanation": "six-pack 在這裡指「六入裝」。能買一個小圓麵包，不用買六入裝嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "These berries are four dollars a box. Buy two boxes today and pay just six dollars in total.",
        "translation": "莓果一盒四元。今天兩盒合計六元。",
        "questions": [
          {
            "prompt": "一盒多少？",
            "options": [
              "兩元",
              "六元",
              "四元"
            ],
            "answer": 2,
            "evidence": "These berries are four dollars a box. Buy two boxes today and pay just six dollars in total.",
            "explanation": "莓果一盒四元。今天兩盒合計六元。"
          },
          {
            "prompt": "買兩盒共多少？",
            "options": [
              "六元",
              "八元",
              "十二元"
            ],
            "answer": 0,
            "evidence": "These berries are four dollars a box. Buy two boxes today and pay just six dollars in total.",
            "explanation": "莓果一盒四元。今天兩盒合計六元。"
          }
        ]
      }
    ]
  },
  {
    "day": 33,
    "title": "點錯餐、漏餐與核對帳單",
    "subtitle": "Something missing",
    "goal": "指出漏送和多算的餐點，確認更正方式。",
    "words": [
      {
        "term": "missing",
        "meaning": "漏掉的",
        "example": "Our soup is missing, and we ordered tea instead of coffee.",
        "translation": "我們的湯還沒來，而且點的是茶，不是咖啡。"
      },
      {
        "term": "replace",
        "meaning": "更換",
        "example": "Sorry, I'll replace the coffee and bring your soup now.",
        "translation": "抱歉，我馬上換掉咖啡並把湯送來。"
      },
      {
        "term": "bill",
        "meaning": "帳單",
        "example": "Could you check the bill? It lists two soups.",
        "translation": "可以查一下帳單嗎？上面列了兩份湯。"
      },
      {
        "term": "take off",
        "meaning": "扣掉",
        "example": "I'll take off the second one. You only ordered one.",
        "translation": "我會扣掉第二份，你們只點了一份。"
      },
      {
        "term": "mix-up",
        "meaning": "弄混",
        "example": "Sorry about the mix-up. That was another table’s order.",
        "translation": "很抱歉弄混了。那是另一桌的餐點。"
      },
      {
        "term": "order",
        "meaning": "餐點",
        "example": "Sorry about the mix-up. That was another table’s order.",
        "translation": "很抱歉弄混了。那是另一桌的餐點。"
      },
      {
        "term": "straight away",
        "meaning": "馬上",
        "example": "Your soup is missing. I’ll bring it straight away.",
        "translation": "你的湯漏送了。我會馬上送來。"
      },
      {
        "term": "extra drink",
        "meaning": "多算的飲料",
        "example": "Here’s the bill. I’ve removed the extra drink.",
        "translation": "這是帳單。我已刪除多算的飲料。"
      }
    ],
    "questions": [
      {
        "prompt": "客人原本點了什麼飲料？",
        "options": [
          "果汁",
          "咖啡",
          "茶"
        ],
        "answer": 2,
        "evidence": "Our soup is missing, and we ordered tea instead of coffee.",
        "explanation": "我們的湯還沒來，而且點的是茶，不是咖啡。（missing：漏掉的）"
      },
      {
        "prompt": "最後要付幾份湯的錢？",
        "options": [
          "三份",
          "兩份",
          "一份"
        ],
        "answer": 2,
        "evidence": "I'll take off the second one. You only ordered one.",
        "explanation": "我會扣掉第二份，你們只點了一份。（take off：扣掉）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "Our soup is missing, and we ordered tea instead of coffee.\nSorry, I'll replace the coffee and bring your soup now.\nCould you check the bill? It lists two soups.\nI'll take off the second one. You only ordered one.",
    "translation": "我們的湯還沒來，而且點的是茶，不是咖啡。\n抱歉，我馬上換掉咖啡並把湯送來。\n可以查一下帳單嗎？上面列了兩份湯。\n我會扣掉第二份，你們只點了一份。",
    "phrase": "Could you check the bill? It lists two soups.",
    "phraseZh": "可以查一下帳單嗎？上面列了兩份湯。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Sorry about the mix-up. That was another table’s order. Your soup is missing. I’ll bring it straight away.",
        "translation": "很抱歉弄混了。那是另一桌的餐點。你的湯漏送了。我會馬上送來。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bill",
              "mix-up",
              "split"
            ],
            "answer": 1,
            "evidence": "Sorry about the mix-up. That was another table’s order.",
            "explanation": "mix-up 在這裡指「弄混」。很抱歉弄混了。那是另一桌的餐點。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "付款",
              "餐點",
              "馬上"
            ],
            "answer": 2,
            "evidence": "Your soup is missing. I’ll bring it straight away.",
            "explanation": "straight away 在這裡指「馬上」。你的湯漏送了。我會馬上送來。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Here’s the bill. I’ve removed the extra drink. Could we split the bill into two equal payments?",
        "translation": "這是帳單。我已刪除多算的飲料。可以把帳單拆分成兩筆等額付款嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bill",
              "mix-up",
              "missing"
            ],
            "answer": 0,
            "evidence": "Here’s the bill. I’ve removed the extra drink.",
            "explanation": "bill 在這裡指「帳單」。這是帳單。我已刪除多算的飲料。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "馬上",
              "付款",
              "多算的飲料"
            ],
            "answer": 1,
            "evidence": "Could we split the bill into two equal payments?",
            "explanation": "payments 在這裡指「付款」。可以把帳單拆分成兩筆等額付款嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We brought chips instead of rice. Your rice is coming, and there’s no charge for the chips.",
        "translation": "我們錯把飯送成薯條。飯快來了，薯條免費。",
        "questions": [
          {
            "prompt": "原本點的是什麼？",
            "options": [
              "飯",
              "薯條",
              "湯"
            ],
            "answer": 0,
            "evidence": "We brought chips instead of rice. Your rice is coming, and there’s no charge for the chips.",
            "explanation": "我們錯把飯送成薯條。飯快來了，薯條免費。"
          },
          {
            "prompt": "薯條如何計費？",
            "options": [
              "半價",
              "免費",
              "原價"
            ],
            "answer": 1,
            "evidence": "We brought chips instead of rice. Your rice is coming, and there’s no charge for the chips.",
            "explanation": "我們錯把飯送成薯條。飯快來了，薯條免費。"
          }
        ]
      }
    ]
  },
  {
    "day": 34,
    "title": "Dairy、toilets 與日常問路",
    "subtitle": "Around the corner",
    "goal": "聽懂紐西蘭人說的 dairy，沿路找公共廁所。",
    "words": [
      {
        "term": "dairy",
        "meaning": "社區便利商店",
        "example": "Is there a dairy nearby where I can buy some milk?",
        "translation": "附近有可以買牛奶的小商店嗎？"
      },
      {
        "term": "corner",
        "meaning": "街角",
        "example": "There's one on the corner next to the bakery.",
        "translation": "街角有一家，就在麵包店旁。"
      },
      {
        "term": "toilets",
        "meaning": "廁所",
        "example": "Are there any public toilets near there?",
        "translation": "那附近有公共廁所嗎？"
      },
      {
        "term": "opposite",
        "meaning": "在對面",
        "example": "Yes, opposite the bakery, inside the park.",
        "translation": "有，在麵包店對面的公園裡。"
      },
      {
        "term": "snacks",
        "meaning": "零食",
        "example": "There’s a dairy on the corner. You can buy snacks there.",
        "translation": "轉角有間小便利店。那裡可以買零食。"
      },
      {
        "term": "public toilets",
        "meaning": "公共廁所",
        "example": "The public toilets are behind the library. Follow the blue signs.",
        "translation": "公共廁所在圖書館後方。沿著藍色指標走。"
      },
      {
        "term": "blue signs",
        "meaning": "藍色指標",
        "example": "The public toilets are behind the library. Follow the blue signs.",
        "translation": "公共廁所在圖書館後方。沿著藍色指標走。"
      },
      {
        "term": "bakery",
        "meaning": "麵包店",
        "example": "Go past the bakery. The park is opposite the bank.",
        "translation": "經過麵包店。公園在銀行對面。"
      }
    ],
    "questions": [
      {
        "prompt": "小商店在哪裡？",
        "options": [
          "公園裡",
          "麵包店樓上",
          "麵包店旁"
        ],
        "answer": 2,
        "evidence": "There's one on the corner next to the bakery.",
        "explanation": "街角有一家，就在麵包店旁。（corner：街角）"
      },
      {
        "prompt": "公共廁所在哪裡？",
        "options": [
          "麵包店內",
          "便利商店內",
          "公園裡"
        ],
        "answer": 2,
        "evidence": "Yes, opposite the bakery, inside the park.",
        "explanation": "有，在麵包店對面的公園裡。（opposite：在對面）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "Is there a dairy nearby where I can buy some milk?\nThere's one on the corner next to the bakery.\nAre there any public toilets near there?\nYes, opposite the bakery, inside the park.",
    "translation": "附近有可以買牛奶的小商店嗎？\n街角有一家，就在麵包店旁。\n那附近有公共廁所嗎？\n有，在麵包店對面的公園裡。",
    "phrase": "Are there any public toilets near there?",
    "phraseZh": "那附近有公共廁所嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "There’s a dairy on the corner. You can buy snacks there. The public toilets are behind the library. Follow the blue signs.",
        "translation": "轉角有間小便利店。那裡可以買零食。公共廁所在圖書館後方。沿著藍色指標走。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "bakery",
              "drinking fountain",
              "dairy"
            ],
            "answer": 2,
            "evidence": "There’s a dairy on the corner. You can buy snacks there.",
            "explanation": "dairy 在這裡指「小便利店」。轉角有間小便利店。那裡可以買零食。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "藍色指標",
              "附近",
              "零食"
            ],
            "answer": 0,
            "evidence": "The public toilets are behind the library. Follow the blue signs.",
            "explanation": "blue signs 在這裡指「藍色指標」。公共廁所在圖書館後方。沿著藍色指標走。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Go past the bakery. The park is opposite the bank. Is there a drinking fountain nearby?",
        "translation": "經過麵包店。公園在銀行對面。附近有飲水機嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "dairy",
              "bakery",
              "public toilets"
            ],
            "answer": 1,
            "evidence": "Go past the bakery. The park is opposite the bank.",
            "explanation": "bakery 在這裡指「麵包店」。經過麵包店。公園在銀行對面。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "藍色指標",
              "附近",
              "對面"
            ],
            "answer": 1,
            "evidence": "Is there a drinking fountain nearby?",
            "explanation": "nearby 在這裡指「附近」。附近有飲水機嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The shop on the corner is shut. Try the one near the school, about five minutes away on foot.",
        "translation": "轉角那家關了。試試學校附近那家，步行約五分鐘。",
        "questions": [
          {
            "prompt": "建議去哪裡？",
            "options": [
              "學校附近",
              "轉角",
              "公園內"
            ],
            "answer": 0,
            "evidence": "The shop on the corner is shut. Try the one near the school, about five minutes away on foot.",
            "explanation": "轉角那家關了。試試學校附近那家，步行約五分鐘。"
          },
          {
            "prompt": "步行多久？",
            "options": [
              "十五分鐘",
              "五分鐘",
              "半小時"
            ],
            "answer": 1,
            "evidence": "The shop on the corner is shut. Try the one near the school, about five minutes away on foot.",
            "explanation": "轉角那家關了。試試學校附近那家，步行約五分鐘。"
          }
        ]
      }
    ]
  },
  {
    "day": 35,
    "title": "週複習：完成點餐與超市採買對話",
    "subtitle": "A picnic lunch",
    "goal": "先在咖啡店點外帶，再去超市算採買份量。",
    "words": [
      {
        "term": "take away",
        "meaning": "外帶",
        "example": "Can we get two sandwiches to take away without butter?",
        "translation": "我們可以外帶兩份不加奶油的三明治嗎？"
      },
      {
        "term": "wrap",
        "meaning": "包裝",
        "example": "Sure. I'll wrap them separately for your picnic.",
        "translation": "可以，我會分開包好方便你們野餐。"
      },
      {
        "term": "kilo",
        "meaning": "公斤",
        "example": "At the supermarket, shall we get half a kilo of grapes?",
        "translation": "到了超市，我們買半公斤葡萄好嗎？"
      },
      {
        "term": "bunch",
        "meaning": "串",
        "example": "Let's get one small bunch instead. We already have apples.",
        "translation": "改買一小串就好，我們已經有蘋果了。"
      },
      {
        "term": "flat white",
        "meaning": "馥列白咖啡",
        "example": "Your flat white is on the tray. Your takeaway lunch will be ready soon.",
        "translation": "你的馥列白咖啡在托盤上。外帶午餐快好了。"
      },
      {
        "term": "takeaway",
        "meaning": "外帶",
        "example": "Your flat white is on the tray. Your takeaway lunch will be ready soon.",
        "translation": "你的馥列白咖啡在托盤上。外帶午餐快好了。"
      },
      {
        "term": "ingredients",
        "meaning": "食材",
        "example": "Here’s a list of ingredients. Please ask the chef about changes.",
        "translation": "這是食材清單。更換材料請問主廚。"
      },
      {
        "term": "chef",
        "meaning": "主廚",
        "example": "Here’s a list of ingredients. Please ask the chef about changes.",
        "translation": "這是食材清單。更換材料請問主廚。"
      }
    ],
    "questions": [
      {
        "prompt": "三明治不要加什麼？",
        "options": [
          "奶油",
          "番茄",
          "雞蛋"
        ],
        "answer": 0,
        "evidence": "Can we get two sandwiches to take away without butter?",
        "explanation": "我們可以外帶兩份不加奶油的三明治嗎？（take away：外帶）"
      },
      {
        "prompt": "最後提議買多少葡萄？",
        "options": [
          "兩袋",
          "一公斤",
          "一小串"
        ],
        "answer": 2,
        "evidence": "Let's get one small bunch instead. We already have apples.",
        "explanation": "改買一小串就好，我們已經有蘋果了。（bunch：串）"
      }
    ],
    "setting": "餐飲、超市與日常溝通",
    "passage": "Can we get two sandwiches to take away without butter?\nSure. I'll wrap them separately for your picnic.\nAt the supermarket, shall we get half a kilo of grapes?\nLet's get one small bunch instead. We already have apples.",
    "translation": "我們可以外帶兩份不加奶油的三明治嗎？\n可以，我會分開包好方便你們野餐。\n到了超市，我們買半公斤葡萄好嗎？\n改買一小串就好，我們已經有蘋果了。",
    "phrase": "At the supermarket, shall we get half a kilo of grapes?",
    "phraseZh": "到了超市，我們買半公斤葡萄好嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your flat white is on the tray. Your takeaway lunch will be ready soon. Here’s a list of ingredients. Please ask the chef about changes.",
        "translation": "你的馥列白咖啡在托盤上。外帶午餐快好了。這是食材清單。更換材料請問主廚。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "flat white",
              "kilo",
              "bottle"
            ],
            "answer": 0,
            "evidence": "Your flat white is on the tray. Your takeaway lunch will be ready soon.",
            "explanation": "flat white 在這裡指「馥列白咖啡」。你的馥列白咖啡在托盤上。外帶午餐快好了。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "主廚",
              "帳單",
              "外帶"
            ],
            "answer": 0,
            "evidence": "Here’s a list of ingredients. Please ask the chef about changes.",
            "explanation": "chef 在這裡指「主廚」。這是食材清單。更換材料請問主廚。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We sell pears by the kilo. You can weigh them at the checkout. Can I add this bottle of water to the bill?",
        "translation": "梨子按公斤賣。可以在結帳處秤重。能把這瓶水也算進帳單嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "flat white",
              "kilo",
              "ingredients"
            ],
            "answer": 1,
            "evidence": "We sell pears by the kilo. You can weigh them at the checkout.",
            "explanation": "kilo 在這裡指「公斤」。梨子按公斤賣。可以在結帳處秤重。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "主廚",
              "秤重",
              "帳單"
            ],
            "answer": 2,
            "evidence": "Can I add this bottle of water to the bill?",
            "explanation": "bill 在這裡指「帳單」。能把這瓶水也算進帳單嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your coffee is ready now. The sandwiches need another ten minutes, so please take a seat.",
        "translation": "咖啡好了。三明治還要十分鐘，請先坐。",
        "questions": [
          {
            "prompt": "已備好什麼？",
            "options": [
              "三明治",
              "咖啡",
              "沙拉"
            ],
            "answer": 1,
            "evidence": "Your coffee is ready now. The sandwiches need another ten minutes, so please take a seat.",
            "explanation": "咖啡好了。三明治還要十分鐘，請先坐。"
          },
          {
            "prompt": "還要等多久？",
            "options": [
              "五分鐘",
              "二十分鐘",
              "十分鐘"
            ],
            "answer": 2,
            "evidence": "Your coffee is ready now. The sandwiches need another ten minutes, so please take a seat.",
            "explanation": "咖啡好了。三明治還要十分鐘，請先坐。"
          }
        ]
      }
    ]
  },
  {
    "day": 36,
    "title": "詢問機場接駁車與集合點",
    "subtitle": "The airport shuttle",
    "goal": "找出接駁車的候車點與班距。",
    "words": [
      {
        "term": "shuttle",
        "meaning": "接駁車",
        "example": "Where can I catch the shuttle to the hotel?",
        "translation": "往飯店的接駁車在哪裡搭？"
      },
      {
        "term": "meeting point",
        "meaning": "集合點",
        "example": "The meeting point is outside arrivals, beside the clock.",
        "translation": "集合點在入境大廳外的時鐘旁。"
      },
      {
        "term": "often",
        "meaning": "多常",
        "example": "How often does it run in the evening?",
        "translation": "晚上多久一班？"
      },
      {
        "term": "half hour",
        "meaning": "半小時",
        "example": "Every half hour until ten. The next one leaves at eight.",
        "translation": "每半小時一班，到十點。下一班八點開。"
      },
      {
        "term": "shuttle bus",
        "meaning": "接駁巴士",
        "example": "The shuttle bus leaves every half hour. Our meeting point is outside door four.",
        "translation": "接駁巴士每半小時一班。集合點在四號門外。"
      },
      {
        "term": "minibus",
        "meaning": "小巴",
        "example": "Look for a white minibus. The driver will hold a sign with your name.",
        "translation": "找白色的小巴。司機會舉著寫有你名字的牌子。"
      },
      {
        "term": "sign",
        "meaning": "牌子",
        "example": "Look for a white minibus. The driver will hold a sign with your name.",
        "translation": "找白色的小巴。司機會舉著寫有你名字的牌子。"
      },
      {
        "term": "seat",
        "meaning": "座位",
        "example": "We have one seat left. Large bags go in the trailer.",
        "translation": "還有一個座位。大行李放在拖車裡。"
      }
    ],
    "questions": [
      {
        "prompt": "要在哪個地標旁等？",
        "options": [
          "售票機",
          "噴水池",
          "時鐘"
        ],
        "answer": 2,
        "evidence": "The meeting point is outside arrivals, beside the clock.",
        "explanation": "集合點在入境大廳外的時鐘旁。（meeting point：集合點）"
      },
      {
        "prompt": "晚上班距多久？",
        "options": [
          "十分鐘",
          "三十分鐘",
          "一小時"
        ],
        "answer": 1,
        "evidence": "Every half hour until ten. The next one leaves at eight.",
        "explanation": "每半小時一班，到十點。下一班八點開。（half hour：半小時）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "Where can I catch the shuttle to the hotel?\nThe meeting point is outside arrivals, beside the clock.\nHow often does it run in the evening?\nEvery half hour until ten. The next one leaves at eight.",
    "translation": "往飯店的接駁車在哪裡搭？\n集合點在入境大廳外的時鐘旁。\n晚上多久一班？\n每半小時一班，到十點。下一班八點開。",
    "phrase": "How often does it run in the evening?",
    "phraseZh": "晚上多久一班？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The shuttle bus leaves every half hour. Our meeting point is outside door four. Look for a white minibus. The driver will hold a sign with your name.",
        "translation": "接駁巴士每半小時一班。集合點在四號門外。找白色的小巴。司機會舉著寫有你名字的牌子。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "shuttle bus",
              "seat",
              "book ahead"
            ],
            "answer": 0,
            "evidence": "The shuttle bus leaves every half hour. Our meeting point is outside door four.",
            "explanation": "shuttle bus 在這裡指「接駁巴士」。接駁巴士每半小時一班。集合點在四號門外。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "早班車",
              "牌子",
              "集合點"
            ],
            "answer": 1,
            "evidence": "Look for a white minibus. The driver will hold a sign with your name.",
            "explanation": "sign 在這裡指「牌子」。找白色的小巴。司機會舉著寫有你名字的牌子。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We have one seat left. Large bags go in the trailer. Do I need to book ahead for the morning service?",
        "translation": "還有一個座位。大行李放在拖車裡。搭早班車需要提前預訂嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "shuttle bus",
              "minibus",
              "seat"
            ],
            "answer": 2,
            "evidence": "We have one seat left. Large bags go in the trailer.",
            "explanation": "seat 在這裡指「座位」。還有一個座位。大行李放在拖車裡。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "早班車",
              "牌子",
              "拖車"
            ],
            "answer": 0,
            "evidence": "Do I need to book ahead for the morning service?",
            "explanation": "morning service 在這裡指「早班車」。搭早班車需要提前預訂嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Our driver is running late. Wait inside door three and look for a silver van in ten minutes.",
        "translation": "司機晚到了。在三號門內等，十分鐘後找銀色廂型車。",
        "questions": [
          {
            "prompt": "在哪裡等？",
            "options": [
              "三號門外",
              "三號門內",
              "十號門內"
            ],
            "answer": 1,
            "evidence": "Our driver is running late. Wait inside door three and look for a silver van in ten minutes.",
            "explanation": "司機晚到了。在三號門內等，十分鐘後找銀色廂型車。"
          },
          {
            "prompt": "車是什麼顏色？",
            "options": [
              "銀色",
              "白色",
              "藍色"
            ],
            "answer": 0,
            "evidence": "Our driver is running late. Wait inside door three and look for a silver van in ten minutes.",
            "explanation": "司機晚到了。在三號門內等，十分鐘後找銀色廂型車。"
          }
        ]
      }
    ]
  },
  {
    "day": 37,
    "title": "確認目的地、票價與下車站",
    "subtitle": "The right stop",
    "goal": "問清票價，再請司機提醒下車。",
    "words": [
      {
        "term": "town centre",
        "meaning": "市中心",
        "example": "Does this bus go to the town centre?",
        "translation": "這班公車到市中心嗎？"
      },
      {
        "term": "fare",
        "meaning": "票價",
        "example": "Yes, the adult fare is five dollars each way.",
        "translation": "有，成人單程五元。"
      },
      {
        "term": "get off",
        "meaning": "下車",
        "example": "Could you tell me when to get off for the museum?",
        "translation": "去博物館的話，能告訴我何時下車嗎？"
      },
      {
        "term": "stop",
        "meaning": "車站",
        "example": "I'll call out your stop just after we cross the river.",
        "translation": "過河後我就會喊你的站名。"
      },
      {
        "term": "destination",
        "meaning": "目的地",
        "example": "Tell me your destination. I’ll check the fare for you.",
        "translation": "告訴我你的目的地。我幫你查票價。"
      },
      {
        "term": "one-way ticket",
        "meaning": "單程票",
        "example": "A one-way ticket is eight dollars. A return ticket is fourteen.",
        "translation": "單程票八元。來回票十四元。"
      },
      {
        "term": "return ticket",
        "meaning": "來回票",
        "example": "A one-way ticket is eight dollars. A return ticket is fourteen.",
        "translation": "單程票八元。來回票十四元。"
      },
      {
        "term": "express bus",
        "meaning": "快車",
        "example": "This is an express bus. The next stop is the museum.",
        "translation": "這是快車。下一個停靠站是博物館。"
      }
    ],
    "questions": [
      {
        "prompt": "成人單程多少錢？",
        "options": [
          "五元",
          "三元",
          "十元"
        ],
        "answer": 0,
        "evidence": "Yes, the adult fare is five dollars each way.",
        "explanation": "有，成人單程五元。（fare：票價）"
      },
      {
        "prompt": "司機何時會提醒？",
        "options": [
          "到終點才提醒",
          "過河後",
          "過河前"
        ],
        "answer": 1,
        "evidence": "I'll call out your stop just after we cross the river.",
        "explanation": "過河後我就會喊你的站名。（stop：車站）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "Does this bus go to the town centre?\nYes, the adult fare is five dollars each way.\nCould you tell me when to get off for the museum?\nI'll call out your stop just after we cross the river.",
    "translation": "這班公車到市中心嗎？\n有，成人單程五元。\n去博物館的話，能告訴我何時下車嗎？\n過河後我就會喊你的站名。",
    "phrase": "Could you tell me when to get off for the museum?",
    "phraseZh": "去博物館的話，能告訴我何時下車嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Tell me your destination. I’ll check the fare for you. A one-way ticket is eight dollars. A return ticket is fourteen.",
        "translation": "告訴我你的目的地。我幫你查票價。單程票八元。來回票十四元。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "express bus",
              "destination",
              "get off"
            ],
            "answer": 1,
            "evidence": "Tell me your destination. I’ll check the fare for you.",
            "explanation": "destination 在這裡指「目的地」。告訴我你的目的地。我幫你查票價。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "市中心",
              "來回票",
              "票價"
            ],
            "answer": 1,
            "evidence": "A one-way ticket is eight dollars. A return ticket is fourteen.",
            "explanation": "return ticket 在這裡指「來回票」。單程票八元。來回票十四元。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "This is an express bus. The next stop is the museum. Could you tell me when to get off for the town centre?",
        "translation": "這是快車。下一個停靠站是博物館。去市中心能提醒我何時下車嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "express bus",
              "destination",
              "one-way ticket"
            ],
            "answer": 0,
            "evidence": "This is an express bus. The next stop is the museum.",
            "explanation": "express bus 在這裡指「快車」。這是快車。下一個停靠站是博物館。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "市中心",
              "來回票",
              "停靠站"
            ],
            "answer": 0,
            "evidence": "Could you tell me when to get off for the town centre?",
            "explanation": "town centre 在這裡指「市中心」。去市中心能提醒我何時下車嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "This bus skips the hospital. Get off at the library and take the number nine from there.",
        "translation": "這班不停醫院。在圖書館下車，改搭九號車。",
        "questions": [
          {
            "prompt": "哪站下車轉乘？",
            "options": [
              "醫院",
              "學校",
              "圖書館"
            ],
            "answer": 2,
            "evidence": "This bus skips the hospital. Get off at the library and take the number nine from there.",
            "explanation": "這班不停醫院。在圖書館下車，改搭九號車。"
          },
          {
            "prompt": "轉搭幾號車？",
            "options": [
              "九號",
              "五號",
              "十九號"
            ],
            "answer": 0,
            "evidence": "This bus skips the hospital. Get off at the library and take the number nine from there.",
            "explanation": "這班不停醫院。在圖書館下車，改搭九號車。"
          }
        ]
      }
    ]
  },
  {
    "day": 38,
    "title": "問路、出口、距離與方向",
    "subtitle": "On foot",
    "goal": "依出口、方位和距離找到旅遊中心。",
    "words": [
      {
        "term": "exit",
        "meaning": "出口",
        "example": "Which exit leads to the visitor centre?",
        "translation": "哪個出口通往旅遊中心？"
      },
      {
        "term": "straight ahead",
        "meaning": "直走",
        "example": "Take the west exit and walk straight ahead for two blocks.",
        "translation": "走西出口，再直走兩個街區。"
      },
      {
        "term": "traffic lights",
        "meaning": "紅綠燈",
        "example": "Do I turn at the traffic lights?",
        "translation": "我要在紅綠燈那裡轉彎嗎？"
      },
      {
        "term": "metres",
        "meaning": "公尺",
        "example": "Yes, turn left. It's about fifty metres along on your right.",
        "translation": "對，左轉，再走約五十公尺就會在右手邊看到。"
      },
      {
        "term": "main exit",
        "meaning": "主要出口",
        "example": "Take the main exit. Turn right at the traffic lights.",
        "translation": "走主要出口。在紅綠燈處右轉。"
      },
      {
        "term": "blocks",
        "meaning": "街區",
        "example": "Go straight ahead for two blocks. You’ll see a clock tower.",
        "translation": "直走兩個街區。你會看到鐘樓。"
      },
      {
        "term": "footbridge",
        "meaning": "人行天橋",
        "example": "Use the footbridge. The station is on your left.",
        "translation": "走人行天橋。車站就在左邊。"
      },
      {
        "term": "left",
        "meaning": "左邊",
        "example": "Use the footbridge. The station is on your left.",
        "translation": "走人行天橋。車站就在左邊。"
      }
    ],
    "questions": [
      {
        "prompt": "要走哪個出口？",
        "options": [
          "西",
          "東",
          "南"
        ],
        "answer": 0,
        "evidence": "Take the west exit and walk straight ahead for two blocks.",
        "explanation": "走西出口，再直走兩個街區。（straight ahead：直走）"
      },
      {
        "prompt": "在紅綠燈要往哪邊轉？",
        "options": [
          "左轉",
          "右轉",
          "迴轉"
        ],
        "answer": 0,
        "evidence": "Yes, turn left. It's about fifty metres along on your right.",
        "explanation": "對，左轉，再走約五十公尺就會在右手邊看到。（metres：公尺）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "Which exit leads to the visitor centre?\nTake the west exit and walk straight ahead for two blocks.\nDo I turn at the traffic lights?\nYes, turn left. It's about fifty metres along on your right.",
    "translation": "哪個出口通往旅遊中心？\n走西出口，再直走兩個街區。\n我要在紅綠燈那裡轉彎嗎？\n對，左轉，再走約五十公尺就會在右手邊看到。",
    "phrase": "Do I turn at the traffic lights?",
    "phraseZh": "我要在紅綠燈那裡轉彎嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Take the main exit. Turn right at the traffic lights. Go straight ahead for two blocks. You’ll see a clock tower.",
        "translation": "走主要出口。在紅綠燈處右轉。直走兩個街區。你會看到鐘樓。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "footbridge",
              "main exit",
              "bus station"
            ],
            "answer": 1,
            "evidence": "Take the main exit. Turn right at the traffic lights.",
            "explanation": "main exit 在這裡指「主要出口」。走主要出口。在紅綠燈處右轉。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "步行可達的距離",
              "紅綠燈",
              "街區"
            ],
            "answer": 2,
            "evidence": "Go straight ahead for two blocks. You’ll see a clock tower.",
            "explanation": "blocks 在這裡指「街區」。直走兩個街區。你會看到鐘樓。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Use the footbridge. The station is on your left. Is the bus station within walking distance?",
        "translation": "走人行天橋。車站就在左邊。巴士站在步行可達的距離內嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "footbridge",
              "main exit",
              "straight ahead"
            ],
            "answer": 0,
            "evidence": "Use the footbridge. The station is on your left.",
            "explanation": "footbridge 在這裡指「人行天橋」。走人行天橋。車站就在左邊。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "街區",
              "步行可達的距離",
              "左邊"
            ],
            "answer": 1,
            "evidence": "Is the bus station within walking distance?",
            "explanation": "walking distance 在這裡指「步行可達的距離」。巴士站在步行可達的距離內嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Turn left just before the bridge. The museum is the second building on your right.",
        "translation": "過橋前左轉。博物館在右邊第二棟。",
        "questions": [
          {
            "prompt": "在哪裡轉彎？",
            "options": [
              "橋前",
              "橋後",
              "橋中央"
            ],
            "answer": 0,
            "evidence": "Turn left just before the bridge. The museum is the second building on your right.",
            "explanation": "過橋前左轉。博物館在右邊第二棟。"
          },
          {
            "prompt": "博物館在哪裡？",
            "options": [
              "左邊第二棟",
              "右邊第二棟",
              "右邊第一棟"
            ],
            "answer": 1,
            "evidence": "Turn left just before the bridge. The museum is the second building on your right.",
            "explanation": "過橋前左轉。博物館在右邊第二棟。"
          }
        ]
      }
    ]
  },
  {
    "day": 39,
    "title": "詢問行李寄放與服務時間",
    "subtitle": "A bag for the day",
    "goal": "確認大型行李可寄放的位置與時間。",
    "words": [
      {
        "term": "locker",
        "meaning": "置物櫃",
        "example": "Will this suitcase fit in a locker?",
        "translation": "這個行李箱放得進置物櫃嗎？"
      },
      {
        "term": "luggage storage",
        "meaning": "行李寄放處",
        "example": "It's too large. Try the staffed luggage storage upstairs.",
        "translation": "太大了。試試樓上有人服務的行李寄放處。"
      },
      {
        "term": "opening hours",
        "meaning": "營業時間",
        "example": "What are your opening hours on Sundays?",
        "translation": "星期天的營業時間是幾點到幾點？"
      },
      {
        "term": "claim ticket",
        "meaning": "領取憑證",
        "example": "Nine to four. Keep your claim ticket for collection.",
        "translation": "九點到四點，請保留取件憑證。"
      },
      {
        "term": "lockers",
        "meaning": "置物櫃",
        "example": "There are lockers near platform one. Choose one with a green light.",
        "translation": "一號月台附近有置物櫃。選有綠色指示燈的。"
      },
      {
        "term": "light",
        "meaning": "指示燈",
        "example": "There are lockers near platform one. Choose one with a green light.",
        "translation": "一號月台附近有置物櫃。選有綠色指示燈的。"
      },
      {
        "term": "hour",
        "meaning": "小時",
        "example": "You pay by the hour. The maximum is twelve dollars a day.",
        "translation": "按小時付費。每天上限十二元。"
      },
      {
        "term": "maximum",
        "meaning": "上限",
        "example": "You pay by the hour. The maximum is twelve dollars a day.",
        "translation": "按小時付費。每天上限十二元。"
      }
    ],
    "questions": [
      {
        "prompt": "大型行李可以寄在哪裡？",
        "options": [
          "樓上寄放處",
          "小置物櫃",
          "地下室"
        ],
        "answer": 0,
        "evidence": "It's too large. Try the staffed luggage storage upstairs.",
        "explanation": "太大了。試試樓上有人服務的行李寄放處。（luggage storage：行李寄放處）"
      },
      {
        "prompt": "週日幾點關門？",
        "options": [
          "晚上九點",
          "下午四點",
          "下午五點"
        ],
        "answer": 1,
        "evidence": "Nine to four. Keep your claim ticket for collection.",
        "explanation": "九點到四點，請保留取件憑證。（claim ticket：領取憑證）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "Will this suitcase fit in a locker?\nIt's too large. Try the staffed luggage storage upstairs.\nWhat are your opening hours on Sundays?\nNine to four. Keep your claim ticket for collection.",
    "translation": "這個行李箱放得進置物櫃嗎？\n太大了。試試樓上有人服務的行李寄放處。\n星期天的營業時間是幾點到幾點？\n九點到四點，請保留取件憑證。",
    "phrase": "What are your opening hours on Sundays?",
    "phraseZh": "星期天的營業時間是幾點到幾點？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "There are lockers near platform one. Choose one with a green light. You pay by the hour. The maximum is twelve dollars a day.",
        "translation": "一號月台附近有置物櫃。選有綠色指示燈的。按小時付費。每天上限十二元。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "service desk",
              "opening hours",
              "lockers"
            ],
            "answer": 2,
            "evidence": "There are lockers near platform one. Choose one with a green light.",
            "explanation": "lockers 在這裡指「置物櫃」。一號月台附近有置物櫃。選有綠色指示燈的。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "上限",
              "國定假日",
              "指示燈"
            ],
            "answer": 0,
            "evidence": "You pay by the hour. The maximum is twelve dollars a day.",
            "explanation": "maximum 在這裡指「上限」。按小時付費。每天上限十二元。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Our service desk closes at five. Please collect your belongings by then. What are your opening hours on public holidays?",
        "translation": "服務台五點關閉。請在那之前領取隨身物品。國定假日的營業時間是幾點到幾點？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "lockers",
              "service desk",
              "hour"
            ],
            "answer": 1,
            "evidence": "Our service desk closes at five. Please collect your belongings by then.",
            "explanation": "service desk 在這裡指「服務台」。服務台五點關閉。請在那之前領取隨身物品。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "上限",
              "國定假日",
              "隨身物品"
            ],
            "answer": 1,
            "evidence": "What are your opening hours on public holidays?",
            "explanation": "public holidays 在這裡指「國定假日」。國定假日的營業時間是幾點到幾點？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Large lockers are full. We can keep your suitcase at the desk for three dollars until six.",
        "translation": "大櫃滿了。櫃檯可收三元幫你寄放到六點。",
        "questions": [
          {
            "prompt": "替代寄放處在哪？",
            "options": [
              "櫃檯",
              "小櫃",
              "月台"
            ],
            "answer": 0,
            "evidence": "Large lockers are full. We can keep your suitcase at the desk for three dollars until six.",
            "explanation": "大櫃滿了。櫃檯可收三元幫你寄放到六點。"
          },
          {
            "prompt": "能放到幾點？",
            "options": [
              "三點",
              "六點",
              "九點"
            ],
            "answer": 1,
            "evidence": "Large lockers are full. We can keep your suitcase at the desk for three dollars until six.",
            "explanation": "大櫃滿了。櫃檯可收三元幫你寄放到六點。"
          }
        ]
      }
    ]
  },
  {
    "day": 40,
    "title": "購買上網方案與請求設定協助",
    "subtitle": "Staying connected",
    "goal": "問清流量、效期和設定方式。",
    "words": [
      {
        "term": "data",
        "meaning": "行動數據流量",
        "example": "How much data comes with the travel SIM?",
        "translation": "這張旅遊卡有多少流量？"
      },
      {
        "term": "valid",
        "meaning": "有效的",
        "example": "Ten gigabytes, valid for thirty days from activation.",
        "translation": "十 GB，啟用起三十天有效。"
      },
      {
        "term": "set up",
        "meaning": "設定",
        "example": "Could you help me set up my phone before I leave?",
        "translation": "離開前能幫我設定手機嗎？"
      },
      {
        "term": "connection",
        "meaning": "連線",
        "example": "Yes, let's switch off Wi-Fi and test the mobile connection.",
        "translation": "可以，我們先關掉 Wi-Fi，測試行動網路連線。"
      },
      {
        "term": "prepaid plan",
        "meaning": "預付方案",
        "example": "This prepaid plan lasts a month. It includes ten gigabytes of data.",
        "translation": "這個預付方案能用一個月。包含十 GB 的網路流量。"
      },
      {
        "term": "SIM card",
        "meaning": "手機門號卡",
        "example": "We’ll install your SIM card. Please restart your phone afterwards.",
        "translation": "我們會安裝手機門號卡。之後請重新啟動手機。"
      },
      {
        "term": "restart",
        "meaning": "重新啟動",
        "example": "We’ll install your SIM card. Please restart your phone afterwards.",
        "translation": "我們會安裝手機門號卡。之後請重新啟動手機。"
      },
      {
        "term": "coverage map",
        "meaning": "訊號涵蓋圖",
        "example": "Check the coverage map. Some valleys have no signal.",
        "translation": "看看訊號涵蓋圖。部分山谷沒有訊號。"
      }
    ],
    "questions": [
      {
        "prompt": "從啟用算起可用多久？",
        "options": [
          "三天",
          "十天",
          "三十天"
        ],
        "answer": 2,
        "evidence": "Ten gigabytes, valid for thirty days from activation.",
        "explanation": "十 GB，啟用起三十天有效。（valid：有效的）"
      },
      {
        "prompt": "測試行動網路前先做什麼？",
        "options": [
          "移除卡片",
          "關機",
          "關閉 Wi-Fi"
        ],
        "answer": 2,
        "evidence": "Yes, let's switch off Wi-Fi and test the mobile connection.",
        "explanation": "可以，我們先關掉 Wi-Fi，測試行動網路連線。（connection：連線）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "How much data comes with the travel SIM?\nTen gigabytes, valid for thirty days from activation.\nCould you help me set up my phone before I leave?\nYes, let's switch off Wi-Fi and test the mobile connection.",
    "translation": "這張旅遊卡有多少流量？\n十 GB，啟用起三十天有效。\n離開前能幫我設定手機嗎？\n可以，我們先關掉 Wi-Fi，測試行動網路連線。",
    "phrase": "Could you help me set up my phone before I leave?",
    "phraseZh": "離開前能幫我設定手機嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "This prepaid plan lasts a month. It includes ten gigabytes of data. We’ll install your SIM card. Please restart your phone afterwards.",
        "translation": "這個預付方案能用一個月。包含十 GB 的網路流量。我們會安裝手機門號卡。之後請重新啟動手機。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "prepaid plan",
              "coverage map",
              "set up"
            ],
            "answer": 0,
            "evidence": "This prepaid plan lasts a month. It includes ten gigabytes of data.",
            "explanation": "prepaid plan 在這裡指「預付方案」。這個預付方案能用一個月。包含十 GB 的網路流量。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "重新啟動",
              "熱點",
              "網路流量"
            ],
            "answer": 0,
            "evidence": "We’ll install your SIM card. Please restart your phone afterwards.",
            "explanation": "restart 在這裡指「重新啟動」。我們會安裝手機門號卡。之後請重新啟動手機。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Check the coverage map. Some valleys have no signal. Could you help me set up a mobile hotspot?",
        "translation": "看看訊號涵蓋圖。部分山谷沒有訊號。能幫我設定行動熱點嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "prepaid plan",
              "coverage map",
              "SIM card"
            ],
            "answer": 1,
            "evidence": "Check the coverage map. Some valleys have no signal.",
            "explanation": "coverage map 在這裡指「訊號涵蓋圖」。看看訊號涵蓋圖。部分山谷沒有訊號。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "重新啟動",
              "訊號",
              "熱點"
            ],
            "answer": 2,
            "evidence": "Could you help me set up a mobile hotspot?",
            "explanation": "hotspot 在這裡指「熱點」。能幫我設定行動熱點嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your plan starts tonight. You’ll get a text when you have one gigabyte left.",
        "translation": "方案今晚啟用。剩一 GB 時會收到簡訊。",
        "questions": [
          {
            "prompt": "何時開始？",
            "options": [
              "現在",
              "今晚",
              "明早"
            ],
            "answer": 1,
            "evidence": "Your plan starts tonight. You’ll get a text when you have one gigabyte left.",
            "explanation": "方案今晚啟用。剩一 GB 時會收到簡訊。"
          },
          {
            "prompt": "收到簡訊時還剩多少？",
            "options": [
              "零 GB",
              "十 GB",
              "一 GB"
            ],
            "answer": 2,
            "evidence": "Your plan starts tonight. You’ll get a text when you have one gigabyte left.",
            "explanation": "方案今晚啟用。剩一 GB 時會收到簡訊。"
          }
        ]
      }
    ]
  },
  {
    "day": 41,
    "title": "電話溝通、拼名字與請對方寫下來",
    "subtitle": "Over the phone",
    "goal": "用字母和代表字拼姓氏，再請對方以文字確認。",
    "words": [
      {
        "term": "spell",
        "meaning": "拼出",
        "example": "Could you spell your surname for me?",
        "translation": "可以拼一下你的姓嗎？"
      },
      {
        "term": "as in",
        "meaning": "例如某字的開頭字母",
        "example": "Lin. L as in London, I as in India, N as in November.",
        "translation": "林，London 的 L、India 的 I、November 的 N。"
      },
      {
        "term": "write down",
        "meaning": "寫下",
        "example": "Could you write down the pickup address and send it to me?",
        "translation": "可以寫下接送地址傳給我嗎？"
      },
      {
        "term": "reference number",
        "meaning": "預訂編號",
        "example": "I'll send the address and your reference number by text.",
        "translation": "我會用簡訊傳地址和預訂編號。"
      },
      {
        "term": "line",
        "meaning": "通話線路",
        "example": "Sorry, the line is bad. Could you speak up a little?",
        "translation": "抱歉，通話線路不太好。能大聲說一點嗎？"
      },
      {
        "term": "speak up",
        "meaning": "大聲說",
        "example": "Sorry, the line is bad. Could you speak up a little?",
        "translation": "抱歉，通話線路不太好。能大聲說一點嗎？"
      },
      {
        "term": "letter",
        "meaning": "字母",
        "example": "Could you spell that name? I missed the last letter.",
        "translation": "可以拼出那個名字嗎？最後一個字母沒聽清楚。"
      },
      {
        "term": "read back",
        "meaning": "覆誦",
        "example": "I’ll read back the number. Tell me if any digits are wrong.",
        "translation": "我會覆誦號碼。如果有數字錯了請告訴我。"
      }
    ],
    "questions": [
      {
        "prompt": "姓氏最後一個字母是什麼？",
        "options": [
          "M",
          "N",
          "L"
        ],
        "answer": 1,
        "evidence": "Lin. L as in London, I as in India, N as in November.",
        "explanation": "林，London 的 L、India 的 I、November 的 N。（as in：例如某字的開頭字母）"
      },
      {
        "prompt": "除了地址還會收到什麼？",
        "options": [
          "司機照片",
          "預訂編號",
          "地圖"
        ],
        "answer": 1,
        "evidence": "I'll send the address and your reference number by text.",
        "explanation": "我會用簡訊傳地址和預訂編號。（reference number：預訂編號）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "Could you spell your surname for me?\nLin. L as in London, I as in India, N as in November.\nCould you write down the pickup address and send it to me?\nI'll send the address and your reference number by text.",
    "translation": "可以拼一下你的姓嗎？\n林，London 的 L、India 的 I、November 的 N。\n可以寫下接送地址傳給我嗎？\n我會用簡訊傳地址和預訂編號。",
    "phrase": "Could you write down the pickup address and send it to me?",
    "phraseZh": "可以寫下接送地址傳給我嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Sorry, the line is bad. Could you speak up a little? Could you spell that name? I missed the last letter.",
        "translation": "抱歉，通話線路不太好。能大聲說一點嗎？可以拼出那個名字嗎？最後一個字母沒聽清楚。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "line",
              "read back",
              "write down"
            ],
            "answer": 0,
            "evidence": "Sorry, the line is bad. Could you speak up a little?",
            "explanation": "line 在這裡指「通話線路」。抱歉，通話線路不太好。能大聲說一點嗎？"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "傳簡訊",
              "字母",
              "大聲說"
            ],
            "answer": 1,
            "evidence": "Could you spell that name? I missed the last letter.",
            "explanation": "letter 在這裡指「字母」。可以拼出那個名字嗎？最後一個字母沒聽清楚。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "I’ll read back the number. Tell me if any digits are wrong. Could you write down the address and text it to me?",
        "translation": "我會覆誦號碼。如果有數字錯了請告訴我。能寫下地址並傳簡訊給我嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "line",
              "spell",
              "read back"
            ],
            "answer": 2,
            "evidence": "I’ll read back the number. Tell me if any digits are wrong.",
            "explanation": "read back 在這裡指「覆誦」。我會覆誦號碼。如果有數字錯了請告訴我。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "傳簡訊",
              "字母",
              "數字"
            ],
            "answer": 0,
            "evidence": "Could you write down the address and text it to me?",
            "explanation": "text 在這裡指「傳簡訊」。能寫下地址並傳簡訊給我嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "That’s May with a Y, not Mae with an E. Please send the booking details by email.",
        "translation": "是 Y 結尾的 May，不是 E 結尾的 Mae。預訂資料請用電郵寄。",
        "questions": [
          {
            "prompt": "名字最後一個字母是什麼？",
            "options": [
              "E",
              "Y",
              "A"
            ],
            "answer": 1,
            "evidence": "That’s May with a Y, not Mae with an E. Please send the booking details by email.",
            "explanation": "是 Y 結尾的 May，不是 E 結尾的 Mae。預訂資料請用電郵寄。"
          },
          {
            "prompt": "資料如何傳送？",
            "options": [
              "電郵",
              "電話",
              "郵寄"
            ],
            "answer": 0,
            "evidence": "That’s May with a Y, not Mae with an E. Please send the booking details by email.",
            "explanation": "是 Y 結尾的 May，不是 E 結尾的 Mae。預訂資料請用電郵寄。"
          }
        ]
      }
    ]
  },
  {
    "day": 42,
    "title": "週複習：聽懂資訊並再次確認",
    "subtitle": "Let me check",
    "goal": "練習複誦時間和地點，找出聽錯的數字。",
    "words": [
      {
        "term": "confirm",
        "meaning": "確認",
        "example": "Let me confirm the shuttle time. Did you say eight fifty?",
        "translation": "我確認一下接駁時間，你說八點五十分嗎？"
      },
      {
        "term": "quarter past",
        "meaning": "過一刻",
        "example": "Eight fifteen, a quarter past eight. Please be there ten minutes early.",
        "translation": "八點十五分，八點一刻。請提早十分鐘到。"
      },
      {
        "term": "meeting point",
        "meaning": "集合點",
        "example": "Is the meeting point still the main entrance?",
        "translation": "集合點還是正門嗎？"
      },
      {
        "term": "exit",
        "meaning": "出口",
        "example": "No, use the east exit by the taxi rank.",
        "translation": "不是，請到計程車排班區旁的東出口。"
      },
      {
        "term": "shuttle bus",
        "meaning": "接駁巴士",
        "example": "Our shuttle bus is here. The meeting point is by the clock.",
        "translation": "接駁巴士到了。集合點在時鐘旁。"
      },
      {
        "term": "return ticket",
        "meaning": "來回票",
        "example": "Keep your return ticket. You’ll need it at the next stop.",
        "translation": "保留來回票。下一個停靠站會用到。"
      },
      {
        "term": "stop",
        "meaning": "停靠站",
        "example": "Keep your return ticket. You’ll need it at the next stop.",
        "translation": "保留來回票。下一個停靠站會用到。"
      },
      {
        "term": "belongings",
        "meaning": "隨身物品",
        "example": "Leave your belongings in the lockers. Take your phone with you.",
        "translation": "把隨身物品放在置物櫃裡。手機帶著。"
      }
    ],
    "questions": [
      {
        "prompt": "接駁車幾點開？",
        "options": [
          "八點十五分",
          "八點五十分",
          "八點五分"
        ],
        "answer": 0,
        "evidence": "Eight fifteen, a quarter past eight. Please be there ten minutes early.",
        "explanation": "八點十五分，八點一刻。請提早十分鐘到。（quarter past：過一刻）"
      },
      {
        "prompt": "要改去哪裡等？",
        "options": [
          "西出口",
          "東出口",
          "正門"
        ],
        "answer": 1,
        "evidence": "No, use the east exit by the taxi rank.",
        "explanation": "不是，請到計程車排班區旁的東出口。（exit：出口）"
      }
    ],
    "setting": "交通、問路與旅遊櫃檯",
    "passage": "Let me confirm the shuttle time. Did you say eight fifty?\nEight fifteen, a quarter past eight. Please be there ten minutes early.\nIs the meeting point still the main entrance?\nNo, use the east exit by the taxi rank.",
    "translation": "我確認一下接駁時間，你說八點五十分嗎？\n八點十五分，八點一刻。請提早十分鐘到。\n集合點還是正門嗎？\n不是，請到計程車排班區旁的東出口。",
    "phrase": "Is the meeting point still the main entrance?",
    "phraseZh": "集合點還是正門嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Our shuttle bus is here. The meeting point is by the clock. Keep your return ticket. You’ll need it at the next stop.",
        "translation": "接駁巴士到了。集合點在時鐘旁。保留來回票。下一個停靠站會用到。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "belongings",
              "shuttle bus",
              "read back"
            ],
            "answer": 1,
            "evidence": "Our shuttle bus is here. The meeting point is by the clock.",
            "explanation": "shuttle bus 在這裡指「接駁巴士」。接駁巴士到了。集合點在時鐘旁。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "聯絡電話",
              "停靠站",
              "集合點"
            ],
            "answer": 1,
            "evidence": "Keep your return ticket. You’ll need it at the next stop.",
            "explanation": "stop 在這裡指「停靠站」。保留來回票。下一個停靠站會用到。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Leave your belongings in the lockers. Take your phone with you. Could you read back the contact number?",
        "translation": "把隨身物品放在置物櫃裡。手機帶著。能覆誦一次聯絡電話嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "belongings",
              "shuttle bus",
              "return ticket"
            ],
            "answer": 0,
            "evidence": "Leave your belongings in the lockers. Take your phone with you.",
            "explanation": "belongings 在這裡指「隨身物品」。把隨身物品放在置物櫃裡。手機帶著。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "聯絡電話",
              "停靠站",
              "置物櫃"
            ],
            "answer": 0,
            "evidence": "Could you read back the contact number?",
            "explanation": "contact number 在這裡指「聯絡電話」。能覆誦一次聯絡電話嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "I’ll repeat that for you. Meet outside the station at eight, not inside the café at nine.",
        "translation": "再說一次，八點在車站外見，不是九點在咖啡館裡。",
        "questions": [
          {
            "prompt": "在哪裡見面？",
            "options": [
              "咖啡館內",
              "車站內",
              "車站外"
            ],
            "answer": 2,
            "evidence": "I’ll repeat that for you. Meet outside the station at eight, not inside the café at nine.",
            "explanation": "再說一次，八點在車站外見，不是九點在咖啡館裡。"
          },
          {
            "prompt": "何時集合？",
            "options": [
              "八點",
              "九點",
              "八點半"
            ],
            "answer": 0,
            "evidence": "I’ll repeat that for you. Meet outside the station at eight, not inside the café at nine.",
            "explanation": "再說一次，八點在車站外見，不是九點在咖啡館裡。"
          }
        ]
      }
    ]
  },
  {
    "day": 43,
    "title": "下雨時改變步道計畫",
    "subtitle": "A change of plans",
    "setting": "四月南島・遊客中心",
    "goal": "找出天候公告中的風險與建議，說出延後或更改計畫的需求。",
    "words": [
      {
        "term": "forecast",
        "meaning": "天氣預報",
        "example": "What is the forecast for this afternoon?",
        "translation": "今天下午的天氣預報如何？"
      },
      {
        "term": "waterproof",
        "meaning": "防水的",
        "example": "Bring a waterproof jacket.",
        "translation": "帶一件防水外套。"
      },
      {
        "term": "slippery",
        "meaning": "濕滑的",
        "example": "The track may be slippery.",
        "translation": "步道可能很濕滑。"
      },
      {
        "term": "postpone",
        "meaning": "延後",
        "example": "Can we postpone our walk?",
        "translation": "我們可以延後健行嗎？"
      },
      {
        "term": "track",
        "meaning": "步道",
        "example": "Is the lakeside track open?",
        "translation": "湖邊步道有開放嗎？"
      },
      {
        "term": "shelter",
        "meaning": "避雨處／遮蔽處",
        "example": "Is there a shelter nearby?",
        "translation": "附近有避雨的地方嗎？"
      },
      {
        "term": "guided walk",
        "meaning": "導覽健行",
        "example": "How long is the guided walk?",
        "translation": "這趟導覽健行要多久？"
      },
      {
        "term": "reschedule",
        "meaning": "改期",
        "example": "Can we reschedule for Friday?",
        "translation": "我們能改到星期五嗎？"
      }
    ],
    "passage": "The forecast for this afternoon is heavy rain and strong winds. The lakeside track may be slippery, and conditions can change quickly. Bring a warm layer and a waterproof jacket. Ask at the visitor centre for the latest track information. If conditions are poor, postpone your walk or choose a different activity. Do not use an old forecast to plan your day.",
    "translation": "今天下午的預報為大雨和強風。湖邊步道可能濕滑，而且環境變化很快。帶一件保暖衣物與防水外套，並到遊客中心詢問最新步道資訊。如果狀況不好，就延後健行或改做其他活動。不要用舊預報規劃當天行程。",
    "phrase": "Is there a safer option for today?",
    "phraseZh": "今天有比較安全的替代選擇嗎？",
    "questions": [
      {
        "prompt": "天候不佳時，這份練習通知建議怎麼做？",
        "options": [
          "照原計畫走完全程",
          "只帶一把傘就出發",
          "延後健行或換活動"
        ],
        "answer": 2,
        "evidence": "postpone your walk or choose a different activity",
        "explanation": "postpone 是延後；or 提供另一個選項。"
      },
      {
        "prompt": "應到哪裡詢問最新步道資訊？",
        "options": [
          "visitor centre",
          "petrol station",
          "rental counter"
        ],
        "answer": 0,
        "evidence": "Ask at the visitor centre for the latest track information.",
        "explanation": "visitor centre 是遊客中心，latest 是最新的。"
      }
    ],
    "note": "這是一份虛構天候通知，並非即時預報。出發前請另外查閱 DOC、MetService 及 NZTA 的最新公告。",
    "source": {
      "title": "DOC：步道與保育區公告",
      "url": "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/alerts/"
    },
    "listening": [
      {
        "title": "遊客中心的步道更新",
        "passage": "The lake track is closed today because part of the bridge is damaged. The forest track is still open, but it’s muddy. If you’d prefer to stay indoors, our free film about local birds starts in twenty minutes in the visitor centre.",
        "translation": "湖邊步道今天因橋梁局部損壞而關閉。森林步道仍開放，但很泥濘。如果想待在室內，遊客中心二十分鐘後會播放免費的當地鳥類影片。",
        "questions": [
          {
            "prompt": "湖邊步道為什麼關閉？",
            "options": [
              "步道泥濘",
              "正在拍影片",
              "橋梁受損"
            ],
            "answer": 2,
            "evidence": "part of the bridge is damaged",
            "explanation": "because 引出原因，泥濘描述的是另一條步道。"
          },
          {
            "prompt": "想留在室內，可以做什麼？",
            "options": [
              "看免費影片",
              "參加賞鳥健行",
              "到森林步道拍照"
            ],
            "answer": 0,
            "evidence": "our free film about local birds",
            "explanation": "film 是影片，about 後面是影片主題。"
          }
        ]
      },
      {
        "title": "雨天集合地點變更",
        "passage": "It’s raining quite hard, so we’ve changed the meeting point for the guided walk. Instead of waiting by the lake, please meet under the shelter behind the café at ten fifteen. We’ll set off at ten thirty as planned.",
        "translation": "雨下得很大，所以導覽健行改了集合地點。請別在湖邊等，十點十五分到咖啡館後方的避雨處集合。我們會按原計畫十點半出發。",
        "questions": [
          {
            "prompt": "現在要到哪裡集合？",
            "options": [
              "湖邊",
              "咖啡館後方的避雨處",
              "咖啡館裡"
            ],
            "answer": 1,
            "evidence": "under the shelter behind the café",
            "explanation": "instead of 後面是被取代的安排，behind 指後方。"
          },
          {
            "prompt": "幾點要到集合點？",
            "options": [
              "十點",
              "十點半",
              "十點十五分"
            ],
            "answer": 2,
            "evidence": "meet under the shelter behind the café at ten fifteen",
            "explanation": "meet 是集合，set off 才是出發。"
          }
        ]
      },
      {
        "title": "導覽公司的來電",
        "passage": "Hi, it’s Mia from the walking tour office. We’ve cancelled this afternoon’s walk due to strong winds. We can reschedule your booking for tomorrow morning at no extra cost. If you’re leaving town tonight, reply to our email to request a full refund.",
        "translation": "你好，我是健行導覽辦公室的 Mia。因為強風，今天下午的健行取消了。可以免費改到明天上午。如果今晚就要離開，請回覆電子郵件申請全額退款。",
        "questions": [
          {
            "prompt": "這通電話主要通知什麼？",
            "options": [
              "健行取消及後續選擇",
              "集合地點變更",
              "導覽費用調漲"
            ],
            "answer": 0,
            "evidence": "cancelled this afternoon’s walk due to strong winds",
            "explanation": "cancelled 表示已取消，接著才提出改期或退款的選擇。"
          },
          {
            "prompt": "今晚就要離開，如何申請退款？",
            "options": [
              "明早去櫃檯",
              "回覆電子郵件",
              "傳簡訊給導遊"
            ],
            "answer": 1,
            "evidence": "reply to our email to request a full refund",
            "explanation": "reply to 指回覆，full refund 是全額退款。"
          }
        ]
      }
    ]
  },
  {
    "day": 44,
    "title": "預報中的溫度與風雨",
    "subtitle": "A change in the weather",
    "goal": "聽出高低溫和陣雨出現的時段。",
    "words": [
      {
        "term": "high",
        "meaning": "最高溫",
        "example": "What's the expected high in Wānaka today?",
        "translation": "瓦納卡今天預計最高幾度？"
      },
      {
        "term": "degrees",
        "meaning": "度",
        "example": "Fourteen degrees this afternoon, dropping to three overnight.",
        "translation": "下午十四度，夜裡降到三度。"
      },
      {
        "term": "winds",
        "meaning": "風",
        "example": "Will the strong winds last all day?",
        "translation": "強風會持續一整天嗎？"
      },
      {
        "term": "showers",
        "meaning": "陣雨",
        "example": "They'll ease by noon, but expect showers after lunch.",
        "translation": "中午前風會減弱，不過午餐後預計有陣雨。"
      },
      {
        "term": "morning",
        "meaning": "早晨",
        "example": "It’s a chilly morning in town. The temperature is six degrees.",
        "translation": "鎮上的早晨有點冷。氣溫是六度。"
      },
      {
        "term": "temperature",
        "meaning": "氣溫",
        "example": "It’s a chilly morning in town. The temperature is six degrees.",
        "translation": "鎮上的早晨有點冷。氣溫是六度。"
      },
      {
        "term": "gusts",
        "meaning": "陣風",
        "example": "Expect strong gusts by the lake. The wind should ease tonight.",
        "translation": "湖邊預計有強烈陣風。今晚風勢應會減弱。"
      },
      {
        "term": "ease",
        "meaning": "減弱",
        "example": "Expect strong gusts by the lake. The wind should ease tonight.",
        "translation": "湖邊預計有強烈陣風。今晚風勢應會減弱。"
      }
    ],
    "questions": [
      {
        "prompt": "夜裡預計幾度？",
        "options": [
          "四十度",
          "十四度",
          "三度"
        ],
        "answer": 2,
        "evidence": "Fourteen degrees this afternoon, dropping to three overnight.",
        "explanation": "下午十四度，夜裡降到三度。（degrees：度）"
      },
      {
        "prompt": "何時可能有陣雨？",
        "options": [
          "只有半夜",
          "早餐前",
          "午餐後"
        ],
        "answer": 2,
        "evidence": "They'll ease by noon, but expect showers after lunch.",
        "explanation": "中午前風會減弱，不過午餐後預計有陣雨。（showers：陣雨）"
      }
    ],
    "setting": "四月的天氣與穿著",
    "passage": "What's the expected high in Wānaka today?\nFourteen degrees this afternoon, dropping to three overnight.\nWill the strong winds last all day?\nThey'll ease by noon, but expect showers after lunch.",
    "translation": "瓦納卡今天預計最高幾度？\n下午十四度，夜裡降到三度。\n強風會持續一整天嗎？\n中午前風會減弱，不過午餐後預計有陣雨。",
    "phrase": "What's the expected high in Wānaka today?",
    "phraseZh": "瓦納卡今天預計最高幾度？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "It’s a chilly morning in town. The temperature is six degrees. We expect showers around noon. The afternoon high is twelve.",
        "translation": "鎮上的早晨有點冷。氣溫是六度。中午前後預計有陣雨。下午最高溫十二度。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "gusts",
              "overnight low",
              "morning"
            ],
            "answer": 2,
            "evidence": "It’s a chilly morning in town. The temperature is six degrees.",
            "explanation": "morning 在這裡指「早晨」。鎮上的早晨有點冷。氣溫是六度。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "最高溫",
              "山谷",
              "氣溫"
            ],
            "answer": 0,
            "evidence": "We expect showers around noon. The afternoon high is twelve.",
            "explanation": "high 在這裡指「最高溫」。中午前後預計有陣雨。下午最高溫十二度。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Expect strong gusts by the lake. The wind should ease tonight. What’s the overnight low in the valley?",
        "translation": "湖邊預計有強烈陣風。今晚風勢應會減弱。山谷的夜間低溫是多少？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "morning",
              "gusts",
              "showers"
            ],
            "answer": 1,
            "evidence": "Expect strong gusts by the lake. The wind should ease tonight.",
            "explanation": "gusts 在這裡指「陣風」。湖邊預計有強烈陣風。今晚風勢應會減弱。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "最高溫",
              "山谷",
              "減弱"
            ],
            "answer": 1,
            "evidence": "What’s the overnight low in the valley?",
            "explanation": "valley 在這裡指「山谷」。山谷的夜間低溫是多少？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "It’s dry in town this morning. Rain is expected by the lake after two, with colder air tonight.",
        "translation": "今天早上市區乾燥。兩點後湖邊預計下雨，今晚轉冷。",
        "questions": [
          {
            "prompt": "下午哪裡可能下雨？",
            "options": [
              "湖邊",
              "市區",
              "山頂"
            ],
            "answer": 0,
            "evidence": "It’s dry in town this morning. Rain is expected by the lake after two, with colder air tonight.",
            "explanation": "今天早上市區乾燥。兩點後湖邊預計下雨，今晚轉冷。"
          },
          {
            "prompt": "晚上有什麼變化？",
            "options": [
              "轉熱",
              "轉冷",
              "完全無風"
            ],
            "answer": 1,
            "evidence": "It’s dry in town this morning. Rain is expected by the lake after two, with colder air tonight.",
            "explanation": "今天早上市區乾燥。兩點後湖邊預計下雨，今晚轉冷。"
          }
        ]
      }
    ]
  },
  {
    "day": 45,
    "title": "分層衣物與保暖用品",
    "subtitle": "What to pack",
    "goal": "解釋分層穿著的用途，替清晨船遊選衣物。",
    "words": [
      {
        "term": "base layer",
        "meaning": "底層衣物",
        "example": "What should I wear as a base layer for the morning cruise?",
        "translation": "早晨遊船的貼身層該穿什麼？"
      },
      {
        "term": "fleece",
        "meaning": "刷毛衣",
        "example": "Try a wool top and put a fleece over it for warmth.",
        "translation": "試試羊毛上衣，外面再穿刷毛衣保暖。"
      },
      {
        "term": "windproof",
        "meaning": "防風的",
        "example": "Should I pack a windproof jacket too?",
        "translation": "我還要帶防風外套嗎？"
      },
      {
        "term": "gloves",
        "meaning": "手套",
        "example": "Yes, and bring gloves for the cold wind on deck.",
        "translation": "要，也帶手套，甲板上的風很冷。"
      },
      {
        "term": "merino wool",
        "meaning": "美麗諾羊毛",
        "example": "Start with a thin base layer. This one is made of merino wool.",
        "translation": "先穿薄的貼身底層衣。這件是美麗諾羊毛做的。"
      },
      {
        "term": "rain jacket",
        "meaning": "雨衣外套",
        "example": "Try this fleece. It fits under your rain jacket.",
        "translation": "試穿這件刷毛衣。可以穿在雨衣外套裡。"
      },
      {
        "term": "beanies",
        "meaning": "毛帽",
        "example": "We sell warm gloves. The beanies are on the same shelf.",
        "translation": "我們有賣保暖手套。毛帽在同一層架上。"
      },
      {
        "term": "spare socks",
        "meaning": "備用襪子",
        "example": "Should I pack spare socks in a dry bag?",
        "translation": "該把備用襪子裝進防水袋嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "羊毛上衣外面加哪一件保暖？",
        "options": [
          "背心",
          "刷毛衣",
          "棉襯衫"
        ],
        "answer": 1,
        "evidence": "Try a wool top and put a fleece over it for warmth.",
        "explanation": "試試羊毛上衣，外面再穿刷毛衣保暖。（fleece：刷毛衣）"
      },
      {
        "prompt": "除了外套還建議帶什麼？",
        "options": [
          "泳帽",
          "手套",
          "拖鞋"
        ],
        "answer": 1,
        "evidence": "Yes, and bring gloves for the cold wind on deck.",
        "explanation": "要，也帶手套，甲板上的風很冷。（gloves：手套）"
      }
    ],
    "setting": "四月的天氣與穿著",
    "passage": "What should I wear as a base layer for the morning cruise?\nTry a wool top and put a fleece over it for warmth.\nShould I pack a windproof jacket too?\nYes, and bring gloves for the cold wind on deck.",
    "translation": "早晨遊船的貼身層該穿什麼？\n試試羊毛上衣，外面再穿刷毛衣保暖。\n我還要帶防風外套嗎？\n要，也帶手套，甲板上的風很冷。",
    "phrase": "Should I pack a windproof jacket too?",
    "phraseZh": "我還要帶防風外套嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Start with a thin base layer. This one is made of merino wool. Try this fleece. It fits under your rain jacket.",
        "translation": "先穿薄的貼身底層衣。這件是美麗諾羊毛做的。試穿這件刷毛衣。可以穿在雨衣外套裡。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "base layer",
              "gloves",
              "spare socks"
            ],
            "answer": 0,
            "evidence": "Start with a thin base layer. This one is made of merino wool.",
            "explanation": "base layer 在這裡指「貼身底層衣」。先穿薄的貼身底層衣。這件是美麗諾羊毛做的。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "雨衣外套",
              "防水袋",
              "美麗諾羊毛"
            ],
            "answer": 0,
            "evidence": "Try this fleece. It fits under your rain jacket.",
            "explanation": "rain jacket 在這裡指「雨衣外套」。試穿這件刷毛衣。可以穿在雨衣外套裡。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We sell warm gloves. The beanies are on the same shelf. Should I pack spare socks in a dry bag?",
        "translation": "我們有賣保暖手套。毛帽在同一層架上。該把備用襪子裝進防水袋嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "base layer",
              "gloves",
              "fleece"
            ],
            "answer": 1,
            "evidence": "We sell warm gloves. The beanies are on the same shelf.",
            "explanation": "gloves 在這裡指「手套」。我們有賣保暖手套。毛帽在同一層架上。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "雨衣外套",
              "毛帽",
              "防水袋"
            ],
            "answer": 2,
            "evidence": "Should I pack spare socks in a dry bag?",
            "explanation": "dry bag 在這裡指「防水袋」。該把備用襪子裝進防水袋嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "My jacket kept me dry, but my hands were cold. I’m going back for my gloves.",
        "translation": "外套讓我沒淋濕，但手很冷。我要回去拿手套。",
        "questions": [
          {
            "prompt": "哪裡覺得冷？",
            "options": [
              "腳",
              "手",
              "耳朵"
            ],
            "answer": 1,
            "evidence": "My jacket kept me dry, but my hands were cold. I’m going back for my gloves.",
            "explanation": "外套讓我沒淋濕，但手很冷。我要回去拿手套。"
          },
          {
            "prompt": "要回去拿什麼？",
            "options": [
              "外套",
              "雨傘",
              "手套"
            ],
            "answer": 2,
            "evidence": "My jacket kept me dry, but my hands were cold. I’m going back for my gloves.",
            "explanation": "外套讓我沒淋濕，但手很冷。我要回去拿手套。"
          }
        ]
      }
    ]
  },
  {
    "day": 46,
    "title": "濕滑、結冰與山口公告",
    "subtitle": "A pass notice",
    "goal": "辨認山口結冰公告與下一次更新時間。",
    "words": [
      {
        "term": "pass",
        "meaning": "山口",
        "example": "What does the notice say about the mountain pass?",
        "translation": "公告怎麼說山口的狀況？"
      },
      {
        "term": "ice",
        "meaning": "冰",
        "example": "It's closed because of ice on the upper section.",
        "translation": "上段路面結冰，所以封閉了。"
      },
      {
        "term": "reopen",
        "meaning": "重新開放",
        "example": "Will the road reopen at ten?",
        "translation": "十點會重新開放嗎？"
      },
      {
        "term": "update",
        "meaning": "最新消息",
        "example": "Ten is just the next update. Wait for official confirmation.",
        "translation": "十點只是下次更新的時間，請等官方確認。"
      },
      {
        "term": "latest update",
        "meaning": "最新消息",
        "example": "Here’s the latest update. The mountain pass is closed this morning.",
        "translation": "這是最新消息。今天上午山口封閉。"
      },
      {
        "term": "fog",
        "meaning": "霧",
        "example": "There’s ice on the bridge. Heavy fog is moving in too.",
        "translation": "橋上有冰。濃霧也正飄來。"
      },
      {
        "term": "notice",
        "meaning": "通知",
        "example": "The next notice is due at noon. Check the board for changes.",
        "translation": "下一則通知預計中午發布。請看公告板上的變動。"
      },
      {
        "term": "changes",
        "meaning": "變動",
        "example": "The next notice is due at noon. Check the board for changes.",
        "translation": "下一則通知預計中午發布。請看公告板上的變動。"
      }
    ],
    "questions": [
      {
        "prompt": "為什麼封路？",
        "options": [
          "上段結冰",
          "山下起霧",
          "橋梁施工"
        ],
        "answer": 0,
        "evidence": "It's closed because of ice on the upper section.",
        "explanation": "上段路面結冰，所以封閉了。（ice：冰）"
      },
      {
        "prompt": "十點代表什麼？",
        "options": [
          "發布新消息",
          "確定通車",
          "開始收費"
        ],
        "answer": 0,
        "evidence": "Ten is just the next update. Wait for official confirmation.",
        "explanation": "十點只是下次更新的時間，請等官方確認。（update：最新消息）"
      }
    ],
    "setting": "四月的天氣與穿著",
    "passage": "What does the notice say about the mountain pass?\nIt's closed because of ice on the upper section.\nWill the road reopen at ten?\nTen is just the next update. Wait for official confirmation.",
    "translation": "公告怎麼說山口的狀況？\n上段路面結冰，所以封閉了。\n十點會重新開放嗎？\n十點只是下次更新的時間，請等官方確認。",
    "phrase": "Will the road reopen at ten?",
    "phraseZh": "十點會重新開放嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Here’s the latest update. The mountain pass is closed this morning. There’s ice on the bridge. Heavy fog is moving in too.",
        "translation": "這是最新消息。今天上午山口封閉。橋上有冰。濃霧也正飄來。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "latest update",
              "notice",
              "reopened"
            ],
            "answer": 0,
            "evidence": "Here’s the latest update. The mountain pass is closed this morning.",
            "explanation": "latest update 在這裡指「最新消息」。這是最新消息。今天上午山口封閉。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "封閉",
              "霧",
              "山口"
            ],
            "answer": 1,
            "evidence": "There’s ice on the bridge. Heavy fog is moving in too.",
            "explanation": "fog 在這裡指「霧」。橋上有冰。濃霧也正飄來。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The next notice is due at noon. Check the board for changes. Has the road reopened since the closure?",
        "translation": "下一則通知預計中午發布。請看公告板上的變動。道路自封閉後已重新開放了嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "latest update",
              "ice",
              "notice"
            ],
            "answer": 2,
            "evidence": "The next notice is due at noon. Check the board for changes.",
            "explanation": "notice 在這裡指「通知」。下一則通知預計中午發布。請看公告板上的變動。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "封閉",
              "霧",
              "變動"
            ],
            "answer": 0,
            "evidence": "Has the road reopened since the closure?",
            "explanation": "closure 在這裡指「封閉」。道路自封閉後已重新開放了嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The pass is still closed. We’ll review the situation at noon and post an update at one.",
        "translation": "山口仍封閉。中午評估，一點發布消息。",
        "questions": [
          {
            "prompt": "目前狀態如何？",
            "options": [
              "已開放",
              "仍封閉",
              "單向通行"
            ],
            "answer": 1,
            "evidence": "The pass is still closed. We’ll review the situation at noon and post an update at one.",
            "explanation": "山口仍封閉。中午評估，一點發布消息。"
          },
          {
            "prompt": "幾點發布消息？",
            "options": [
              "一點",
              "中午",
              "兩點"
            ],
            "answer": 0,
            "evidence": "The pass is still closed. We’ll review the situation at noon and post an update at one.",
            "explanation": "山口仍封閉。中午評估，一點發布消息。"
          }
        ]
      }
    ]
  },
  {
    "day": 47,
    "title": "詢問行車條件與雪鏈",
    "subtitle": "Chains required",
    "goal": "區分車上要備有雪鏈和必須裝上雪鏈。",
    "words": [
      {
        "term": "carry",
        "meaning": "隨車攜帶",
        "example": "Do we just need to carry chains on this road?",
        "translation": "這段路只要車上備有雪鏈就好嗎？"
      },
      {
        "term": "snow chains",
        "meaning": "雪鏈",
        "example": "The sign says snow chains must be fitted beyond this point.",
        "translation": "標誌說過了這裡必須裝上雪鏈。"
      },
      {
        "term": "allow",
        "meaning": "允許",
        "example": "Our rental company doesn't allow chains. Is there another route?",
        "translation": "租車公司不准用雪鏈，有別條路嗎？"
      },
      {
        "term": "alternative route",
        "meaning": "替代路線",
        "example": "Check with the road crew about an alternative route before continuing.",
        "translation": "繼續前先向道路工作人員確認替代路線。"
      },
      {
        "term": "road conditions",
        "meaning": "路況",
        "example": "You asked about road conditions. There’s fresh snow near the summit.",
        "translation": "你問到路況。山頂附近有新雪。"
      },
      {
        "term": "snow",
        "meaning": "雪",
        "example": "You asked about road conditions. There’s fresh snow near the summit.",
        "translation": "你問到路況。山頂附近有新雪。"
      },
      {
        "term": "tyre size",
        "meaning": "輪胎尺寸",
        "example": "We rent snow chains. We’ll need your tyre size first.",
        "translation": "我們出租雪鏈。要先知道你的輪胎尺寸。"
      },
      {
        "term": "staff",
        "meaning": "工作人員",
        "example": "Our staff can show you the equipment. There’s a short demonstration at ten.",
        "translation": "工作人員能介紹裝備。十點有簡短的示範。"
      }
    ],
    "questions": [
      {
        "prompt": "這塊標誌要求什麼？",
        "options": [
          "裝上雪鏈",
          "卸下雪鏈",
          "只需攜帶"
        ],
        "answer": 0,
        "evidence": "The sign says snow chains must be fitted beyond this point.",
        "explanation": "標誌說過了這裡必須裝上雪鏈。（snow chains：雪鏈）"
      },
      {
        "prompt": "先向誰確認替代路線？",
        "options": [
          "道路工作人員",
          "商店顧客",
          "旅館房客"
        ],
        "answer": 0,
        "evidence": "Check with the road crew about an alternative route before continuing.",
        "explanation": "繼續前先向道路工作人員確認替代路線。（alternative route：替代路線）"
      }
    ],
    "setting": "四月的天氣與穿著",
    "passage": "Do we just need to carry chains on this road?\nThe sign says snow chains must be fitted beyond this point.\nOur rental company doesn't allow chains. Is there another route?\nCheck with the road crew about an alternative route before continuing.",
    "translation": "這段路只要車上備有雪鏈就好嗎？\n標誌說過了這裡必須裝上雪鏈。\n租車公司不准用雪鏈，有別條路嗎？\n繼續前先向道路工作人員確認替代路線。",
    "phrase": "Our rental company doesn't allow chains. Is there another route?",
    "phraseZh": "租車公司不准用雪鏈，有別條路嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "You asked about road conditions. There’s fresh snow near the summit. We rent snow chains. We’ll need your tyre size first.",
        "translation": "你問到路況。山頂附近有新雪。我們出租雪鏈。要先知道你的輪胎尺寸。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "staff",
              "road conditions",
              "required"
            ],
            "answer": 1,
            "evidence": "You asked about road conditions. There’s fresh snow near the summit.",
            "explanation": "road conditions 在這裡指「路況」。你問到路況。山頂附近有新雪。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "路線",
              "輪胎尺寸",
              "雪"
            ],
            "answer": 1,
            "evidence": "We rent snow chains. We’ll need your tyre size first.",
            "explanation": "tyre size 在這裡指「輪胎尺寸」。我們出租雪鏈。要先知道你的輪胎尺寸。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Our staff can show you the equipment. There’s a short demonstration at ten. Are chains required on this route today?",
        "translation": "工作人員能介紹裝備。十點有簡短的示範。這條路線今天必須使用雪鏈嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "staff",
              "road conditions",
              "snow chains"
            ],
            "answer": 0,
            "evidence": "Our staff can show you the equipment. There’s a short demonstration at ten.",
            "explanation": "staff 在這裡指「工作人員」。工作人員能介紹裝備。十點有簡短的示範。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "路線",
              "輪胎尺寸",
              "示範"
            ],
            "answer": 0,
            "evidence": "Are chains required on this route today?",
            "explanation": "route 在這裡指「路線」。這條路線今天必須使用雪鏈嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We have chains for small cars only. For a van, ask at the garage across the road.",
        "translation": "我們只有小車用雪鏈。廂型車請問對面修車廠。",
        "questions": [
          {
            "prompt": "現有雪鏈適合什麼車？",
            "options": [
              "廂型車",
              "巴士",
              "小車"
            ],
            "answer": 2,
            "evidence": "We have chains for small cars only. For a van, ask at the garage across the road.",
            "explanation": "我們只有小車用雪鏈。廂型車請問對面修車廠。"
          },
          {
            "prompt": "廂型車要去哪問？",
            "options": [
              "對面修車廠",
              "遊客中心",
              "旅館"
            ],
            "answer": 0,
            "evidence": "We have chains for small cars only. For a van, ask at the garage across the road.",
            "explanation": "我們只有小車用雪鏈。廂型車請問對面修車廠。"
          }
        ]
      }
    ]
  },
  {
    "day": 48,
    "title": "日落前完成行程",
    "subtitle": "Before dark",
    "goal": "從日落時間倒推折返時間，預留緩衝。",
    "words": [
      {
        "term": "sunset",
        "meaning": "日落",
        "example": "What time is sunset here today?",
        "translation": "這裡今天幾點日落？"
      },
      {
        "term": "return walk",
        "meaning": "回程步行",
        "example": "At six. Allow an hour for the return walk from the lookout.",
        "translation": "六點，從觀景台走回來要抓一小時。"
      },
      {
        "term": "turn back",
        "meaning": "折返",
        "example": "When should we turn back to leave some extra time?",
        "translation": "想多留點時間的話，幾點該折返？"
      },
      {
        "term": "buffer",
        "meaning": "緩衝時間",
        "example": "At four thirty. That gives you a thirty-minute buffer.",
        "translation": "四點半，這樣就有三十分鐘的緩衝。"
      },
      {
        "term": "daylight",
        "meaning": "日照時間",
        "example": "Today’s sunset is at six. There are three hours of daylight left.",
        "translation": "今天日落是六點。還剩三小時的日照時間。"
      },
      {
        "term": "round trip",
        "meaning": "來回行程",
        "example": "Allow two hours for the round trip. That includes a short break.",
        "translation": "來回行程預留兩小時。包含短暫休息。"
      },
      {
        "term": "break",
        "meaning": "休息",
        "example": "Allow two hours for the round trip. That includes a short break.",
        "translation": "來回行程預留兩小時。包含短暫休息。"
      },
      {
        "term": "lookout",
        "meaning": "觀景台",
        "example": "Our group will turn back at four. Meet at the lookout then.",
        "translation": "我們四點會折返。到時在觀景台集合。"
      }
    ],
    "questions": [
      {
        "prompt": "從觀景台回程要預留多久？",
        "options": [
          "十五分鐘",
          "一小時",
          "兩小時"
        ],
        "answer": 1,
        "evidence": "At six. Allow an hour for the return walk from the lookout.",
        "explanation": "六點，從觀景台走回來要抓一小時。（return walk：回程步行）"
      },
      {
        "prompt": "建議幾點折返？",
        "options": [
          "六點",
          "五點半",
          "四點半"
        ],
        "answer": 2,
        "evidence": "At four thirty. That gives you a thirty-minute buffer.",
        "explanation": "四點半，這樣就有三十分鐘的緩衝。（buffer：緩衝時間）"
      }
    ],
    "setting": "四月的天氣與穿著",
    "passage": "What time is sunset here today?\nAt six. Allow an hour for the return walk from the lookout.\nWhen should we turn back to leave some extra time?\nAt four thirty. That gives you a thirty-minute buffer.",
    "translation": "這裡今天幾點日落？\n六點，從觀景台走回來要抓一小時。\n想多留點時間的話，幾點該折返？\n四點半，這樣就有三十分鐘的緩衝。",
    "phrase": "When should we turn back to leave some extra time?",
    "phraseZh": "想多留點時間的話，幾點該折返？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Today’s sunset is at six. There are three hours of daylight left. Allow two hours for the round trip. That includes a short break.",
        "translation": "今天日落是六點。還剩三小時的日照時間。來回行程預留兩小時。包含短暫休息。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "turn back",
              "sunset",
              "car park"
            ],
            "answer": 1,
            "evidence": "Today’s sunset is at six. There are three hours of daylight left.",
            "explanation": "sunset 在這裡指「日落」。今天日落是六點。還剩三小時的日照時間。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "天黑",
              "日照時間",
              "休息"
            ],
            "answer": 2,
            "evidence": "Allow two hours for the round trip. That includes a short break.",
            "explanation": "break 在這裡指「休息」。來回行程預留兩小時。包含短暫休息。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Our group will turn back at four. Meet at the lookout then. Can we reach the car park before dark?",
        "translation": "我們四點會折返。到時在觀景台集合。能在天黑前抵達停車場嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "turn back",
              "sunset",
              "round trip"
            ],
            "answer": 0,
            "evidence": "Our group will turn back at four. Meet at the lookout then.",
            "explanation": "turn back 在這裡指「折返」。我們四點會折返。到時在觀景台集合。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "休息",
              "天黑",
              "觀景台"
            ],
            "answer": 1,
            "evidence": "Can we reach the car park before dark?",
            "explanation": "dark 在這裡指「天黑」。能在天黑前抵達停車場嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The last boat leaves at five. Our guide wants everyone back at the jetty by four thirty.",
        "translation": "末班船五點開。導遊要大家四點半前回棧橋。",
        "questions": [
          {
            "prompt": "幾點前要回來？",
            "options": [
              "四點半",
              "五點",
              "五點半"
            ],
            "answer": 0,
            "evidence": "The last boat leaves at five. Our guide wants everyone back at the jetty by four thirty.",
            "explanation": "末班船五點開。導遊要大家四點半前回棧橋。"
          },
          {
            "prompt": "在哪裡集合？",
            "options": [
              "停車場",
              "棧橋",
              "旅館"
            ],
            "answer": 1,
            "evidence": "The last boat leaves at five. Our guide wants everyone back at the jetty by four thirty.",
            "explanation": "末班船五點開。導遊要大家四點半前回棧橋。"
          }
        ]
      }
    ]
  },
  {
    "day": 49,
    "title": "週複習：讀秋季天氣通知",
    "subtitle": "The morning bulletin",
    "goal": "用自己的話重述秋季公告並調整行程。",
    "words": [
      {
        "term": "forecast",
        "meaning": "天氣預報",
        "example": "Does the forecast still mention frost near the lake?",
        "translation": "預報還有提到湖邊的霜嗎？"
      },
      {
        "term": "slippery",
        "meaning": "濕滑的",
        "example": "Yes, and the boardwalk may be slippery until noon.",
        "translation": "有，而且木棧道到中午前都可能很滑。"
      },
      {
        "term": "postpone",
        "meaning": "延後",
        "example": "Shall we postpone our walk and visit the gallery first?",
        "translation": "要不要延後散步，先去美術館？"
      },
      {
        "term": "update",
        "meaning": "最新消息",
        "example": "Good idea. Let's check the next update at eleven before deciding.",
        "translation": "好主意。十一點看完下一次更新再決定。"
      },
      {
        "term": "showers",
        "meaning": "陣雨",
        "example": "The forecast has changed. We expect showers after lunch.",
        "translation": "天氣預報變了。午餐後預計有陣雨。"
      },
      {
        "term": "track",
        "meaning": "步道",
        "example": "The track is wet. The steps may be slippery.",
        "translation": "步道濕了。階梯可能很濕滑。"
      },
      {
        "term": "shelter",
        "meaning": "避雨處",
        "example": "We’ll postpone the walk. Please wait in the shelter.",
        "translation": "我們會延後健行。請在避雨處等。"
      },
      {
        "term": "reschedule",
        "meaning": "改期",
        "example": "Can we reschedule the guided walk for tomorrow?",
        "translation": "能把導覽健行改期到明天嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "中午前哪裡可能很滑？",
        "options": [
          "木棧道",
          "美術館內",
          "停車場"
        ],
        "answer": 0,
        "evidence": "Yes, and the boardwalk may be slippery until noon.",
        "explanation": "有，而且木棧道到中午前都可能很滑。（slippery：濕滑的）"
      },
      {
        "prompt": "何時再查公告？",
        "options": [
          "十一點",
          "九點",
          "十二點"
        ],
        "answer": 0,
        "evidence": "Good idea. Let's check the next update at eleven before deciding.",
        "explanation": "好主意。十一點看完下一次更新再決定。（update：最新消息）"
      }
    ],
    "setting": "四月的天氣與穿著",
    "passage": "Does the forecast still mention frost near the lake?\nYes, and the boardwalk may be slippery until noon.\nShall we postpone our walk and visit the gallery first?\nGood idea. Let's check the next update at eleven before deciding.",
    "translation": "預報還有提到湖邊的霜嗎？\n有，而且木棧道到中午前都可能很滑。\n要不要延後散步，先去美術館？\n好主意。十一點看完下一次更新再決定。",
    "phrase": "Shall we postpone our walk and visit the gallery first?",
    "phraseZh": "要不要延後散步，先去美術館？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The forecast has changed. We expect showers after lunch. The track is wet. The steps may be slippery.",
        "translation": "天氣預報變了。午餐後預計有陣雨。步道濕了。階梯可能很濕滑。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "postpone",
              "reschedule",
              "forecast"
            ],
            "answer": 2,
            "evidence": "The forecast has changed. We expect showers after lunch.",
            "explanation": "forecast 在這裡指「天氣預報」。天氣預報變了。午餐後預計有陣雨。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "濕滑",
              "導覽健行",
              "陣雨"
            ],
            "answer": 0,
            "evidence": "The track is wet. The steps may be slippery.",
            "explanation": "slippery 在這裡指「濕滑」。步道濕了。階梯可能很濕滑。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ll postpone the walk. Please wait in the shelter. Can we reschedule the guided walk for tomorrow?",
        "translation": "我們會延後健行。請在避雨處等。能把導覽健行改期到明天嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "forecast",
              "postpone",
              "track"
            ],
            "answer": 1,
            "evidence": "We’ll postpone the walk. Please wait in the shelter.",
            "explanation": "postpone 在這裡指「延後」。我們會延後健行。請在避雨處等。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "濕滑",
              "導覽健行",
              "避雨處"
            ],
            "answer": 1,
            "evidence": "Can we reschedule the guided walk for tomorrow?",
            "explanation": "guided walk 在這裡指「導覽健行」。能把導覽健行改期到明天嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The morning walk is off because of fog. We’ve arranged a talk in the hall at eleven instead.",
        "translation": "上午健行因霧取消。改成十一點在大廳聽講座。",
        "questions": [
          {
            "prompt": "取消原因是什麼？",
            "options": [
              "霧",
              "下雪",
              "落石"
            ],
            "answer": 0,
            "evidence": "The morning walk is off because of fog. We’ve arranged a talk in the hall at eleven instead.",
            "explanation": "上午健行因霧取消。改成十一點在大廳聽講座。"
          },
          {
            "prompt": "改成什麼活動？",
            "options": [
              "遊船",
              "講座",
              "騎車"
            ],
            "answer": 1,
            "evidence": "The morning walk is off because of fog. We’ve arranged a talk in the hall at eleven instead.",
            "explanation": "上午健行因霧取消。改成十一點在大廳聽講座。"
          }
        ]
      }
    ]
  },
  {
    "day": 50,
    "title": "Keep left、Give way 與 Stop",
    "subtitle": "Three signs",
    "goal": "說出靠左、讓路與停車標誌的差異。",
    "words": [
      {
        "term": "keep left",
        "meaning": "靠左行駛",
        "example": "What does keep left mean on this road?",
        "translation": "這條路的靠左標誌是什麼意思？"
      },
      {
        "term": "complete stop",
        "meaning": "完全停止",
        "example": "Stay on the left. At a stop sign, come to a complete stop.",
        "translation": "靠左行駛。遇到停車標誌，車要完全停下。"
      },
      {
        "term": "give way",
        "meaning": "讓路",
        "example": "What about the give way sign ahead?",
        "translation": "前面的讓路標誌呢？"
      },
      {
        "term": "other traffic",
        "meaning": "其他車流",
        "example": "Slow down and stop if necessary to let other traffic go first.",
        "translation": "減速，必要時停車，讓應優先通行的車先走。"
      },
      {
        "term": "arrow",
        "meaning": "箭頭",
        "example": "Look at the first picture. The arrow points to the left lane.",
        "translation": "看第一張圖。箭頭指向左側車道。"
      },
      {
        "term": "left lane",
        "meaning": "左側車道",
        "example": "Look at the first picture. The arrow points to the left lane.",
        "translation": "看第一張圖。箭頭指向左側車道。"
      },
      {
        "term": "junction",
        "meaning": "交叉路口",
        "example": "The second sign says give way. It’s next to the junction.",
        "translation": "第二個標誌寫著讓路。它在交叉路口旁。"
      },
      {
        "term": "stop sign",
        "meaning": "停車再開標誌",
        "example": "Find the stop sign in the photo. There’s a white line below it.",
        "translation": "找出照片中的停車再開標誌。下面有條白線。"
      }
    ],
    "questions": [
      {
        "prompt": "遇到 Stop 要怎麼做？",
        "options": [
          "完全停車",
          "加速通過",
          "只需放慢"
        ],
        "answer": 0,
        "evidence": "Stay on the left. At a stop sign, come to a complete stop.",
        "explanation": "靠左行駛。遇到停車標誌，車要完全停下。（complete stop：完全停止）"
      },
      {
        "prompt": "讓路時何時需要停車？",
        "options": [
          "不用看車流",
          "只在夜間",
          "必要時"
        ],
        "answer": 2,
        "evidence": "Slow down and stop if necessary to let other traffic go first.",
        "explanation": "減速，必要時停車，讓應優先通行的車先走。（other traffic：其他車流）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "What does keep left mean on this road?\nStay on the left. At a stop sign, come to a complete stop.\nWhat about the give way sign ahead?\nSlow down and stop if necessary to let other traffic go first.",
    "translation": "這條路的靠左標誌是什麼意思？\n靠左行駛。遇到停車標誌，車要完全停下。\n前面的讓路標誌呢？\n減速，必要時停車，讓應優先通行的車先走。",
    "phrase": "What about the give way sign ahead?",
    "phraseZh": "前面的讓路標誌呢？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Look at the first picture. The arrow points to the left lane. The second sign says give way. It’s next to the junction.",
        "translation": "看第一張圖。箭頭指向左側車道。第二個標誌寫著讓路。它在交叉路口旁。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "arrow",
              "stop sign",
              "keep left"
            ],
            "answer": 0,
            "evidence": "Look at the first picture. The arrow points to the left lane.",
            "explanation": "arrow 在這裡指「箭頭」。看第一張圖。箭頭指向左側車道。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "交叉路口",
              "路標",
              "左側車道"
            ],
            "answer": 0,
            "evidence": "The second sign says give way. It’s next to the junction.",
            "explanation": "junction 在這裡指「交叉路口」。第二個標誌寫著讓路。它在交叉路口旁。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Find the stop sign in the photo. There’s a white line below it. What does keep left mean on this road sign?",
        "translation": "找出照片中的停車再開標誌。下面有條白線。這個路標上的靠左是什麼意思？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "arrow",
              "stop sign",
              "give way"
            ],
            "answer": 1,
            "evidence": "Find the stop sign in the photo. There’s a white line below it.",
            "explanation": "stop sign 在這裡指「停車再開標誌」。找出照片中的停車再開標誌。下面有條白線。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "交叉路口",
              "白線",
              "路標"
            ],
            "answer": 2,
            "evidence": "What does keep left mean on this road sign?",
            "explanation": "road sign 在這裡指「路標」。這個路標上的靠左是什麼意思？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "In the first photo you can see a red sign. The second photo shows an arrow painted on the road.",
        "translation": "首張照片有紅色標誌。第二張是畫在路面的箭頭。",
        "questions": [
          {
            "prompt": "第一張標誌是什麼顏色？",
            "options": [
              "黃色",
              "紅色",
              "藍色"
            ],
            "answer": 1,
            "evidence": "In the first photo you can see a red sign. The second photo shows an arrow painted on the road.",
            "explanation": "首張照片有紅色標誌。第二張是畫在路面的箭頭。"
          },
          {
            "prompt": "箭頭在哪裡？",
            "options": [
              "橋上方",
              "車窗",
              "路面"
            ],
            "answer": 2,
            "evidence": "In the first photo you can see a red sign. The second photo shows an arrow painted on the road.",
            "explanation": "首張照片有紅色標誌。第二張是畫在路面的箭頭。"
          }
        ]
      }
    ]
  },
  {
    "day": 51,
    "title": "單線橋的讓路與通行標示",
    "subtitle": "Across the river",
    "goal": "聽懂單線橋的優先通行提示。",
    "words": [
      {
        "term": "one-lane bridge",
        "meaning": "單線橋",
        "example": "Can two cars pass each other on this one-lane bridge?",
        "translation": "這座單線橋可以讓兩輛車交會嗎？"
      },
      {
        "term": "oncoming traffic",
        "meaning": "對向來車",
        "example": "No. Our sign says to give way to oncoming traffic.",
        "translation": "不行，我們這側的標誌要求讓對向來車先行。"
      },
      {
        "term": "priority",
        "meaning": "優先通行權",
        "example": "So the van has priority here?",
        "translation": "所以這裡是廂型車優先通行嗎？"
      },
      {
        "term": "clear",
        "meaning": "淨空的",
        "example": "Yes, wait until the bridge is clear and it's safe to cross.",
        "translation": "對，等橋上淨空且安全後再通過。"
      },
      {
        "term": "end",
        "meaning": "端",
        "example": "Our next photo shows a one-lane bridge. There’s a sign at each end.",
        "translation": "下一張照片是單線橋。兩端各有標誌。"
      },
      {
        "term": "opposite directions",
        "meaning": "相反方向",
        "example": "Look at the two arrows. They show traffic moving in opposite directions through a narrow space.",
        "translation": "看兩支箭頭。車流朝相反方向穿過狹窄的空間。"
      },
      {
        "term": "narrow",
        "meaning": "狹窄的",
        "example": "Look at the two arrows. They show traffic moving in opposite directions through a narrow space.",
        "translation": "看兩支箭頭。車流朝相反方向穿過狹窄的空間。"
      },
      {
        "term": "vehicle",
        "meaning": "車輛",
        "example": "Which vehicle has the right of way in this picture?",
        "translation": "圖中哪輛車輛有先行權？"
      }
    ],
    "questions": [
      {
        "prompt": "這側的標誌要求讓誰先行？",
        "options": [
          "我們自己",
          "後方車輛",
          "對向來車"
        ],
        "answer": 2,
        "evidence": "No. Our sign says to give way to oncoming traffic.",
        "explanation": "不行，我們這側的標誌要求讓對向來車先行。（oncoming traffic：對向來車）"
      },
      {
        "prompt": "什麼時候才可上橋？",
        "options": [
          "廂型車剛上橋",
          "兩車並排時",
          "淨空且安全時"
        ],
        "answer": 2,
        "evidence": "Yes, wait until the bridge is clear and it's safe to cross.",
        "explanation": "對，等橋上淨空且安全後再通過。（clear：淨空的）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "Can two cars pass each other on this one-lane bridge?\nNo. Our sign says to give way to oncoming traffic.\nSo the van has priority here?\nYes, wait until the bridge is clear and it's safe to cross.",
    "translation": "這座單線橋可以讓兩輛車交會嗎？\n不行，我們這側的標誌要求讓對向來車先行。\n所以這裡是廂型車優先通行嗎？\n對，等橋上淨空且安全後再通過。",
    "phrase": "So the van has priority here?",
    "phraseZh": "所以這裡是廂型車優先通行嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Our next photo shows a one-lane bridge. There’s a sign at each end. Look at the two arrows. They show traffic moving in opposite directions through a narrow space.",
        "translation": "下一張照片是單線橋。兩端各有標誌。看兩支箭頭。車流朝相反方向穿過狹窄的空間。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "one-lane bridge",
              "priority",
              "vehicle"
            ],
            "answer": 0,
            "evidence": "Our next photo shows a one-lane bridge. There’s a sign at each end.",
            "explanation": "one-lane bridge 在這裡指「單線橋」。下一張照片是單線橋。兩端各有標誌。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "先行權",
              "狹窄的",
              "端"
            ],
            "answer": 1,
            "evidence": "Look at the two arrows. They show traffic moving in opposite directions through a narrow space.",
            "explanation": "narrow 在這裡指「狹窄的」。看兩支箭頭。車流朝相反方向穿過狹窄的空間。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The guide mentions priority. Listen for the words oncoming traffic. Which vehicle has the right of way in this picture?",
        "translation": "導遊提到優先通行權。留意對向來車這個詞。圖中哪輛車輛有先行權？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "one-lane bridge",
              "opposite directions",
              "priority"
            ],
            "answer": 2,
            "evidence": "The guide mentions priority. Listen for the words oncoming traffic.",
            "explanation": "priority 在這裡指「優先通行權」。導遊提到優先通行權。留意對向來車這個詞。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "先行權",
              "狹窄的",
              "對向來車"
            ],
            "answer": 0,
            "evidence": "Which vehicle has the right of way in this picture?",
            "explanation": "right of way 在這裡指「先行權」。圖中哪輛車輛有先行權？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Our tour crosses two bridges. The first is wide, but the second has only one lane.",
        "translation": "行程經過兩座橋。第一座寬，第二座只有一線道。",
        "questions": [
          {
            "prompt": "經過幾座橋？",
            "options": [
              "一座",
              "兩座",
              "三座"
            ],
            "answer": 1,
            "evidence": "Our tour crosses two bridges. The first is wide, but the second has only one lane.",
            "explanation": "行程經過兩座橋。第一座寬，第二座只有一線道。"
          },
          {
            "prompt": "哪座是單線橋？",
            "options": [
              "第二座",
              "第一座",
              "兩座都是"
            ],
            "answer": 0,
            "evidence": "Our tour crosses two bridges. The first is wide, but the second has only one lane.",
            "explanation": "行程經過兩座橋。第一座寬，第二座只有一線道。"
          }
        ]
      }
    ]
  },
  {
    "day": 52,
    "title": "施工、繞道、碎石路與道路封閉",
    "subtitle": "A detour ahead",
    "goal": "詢問繞道是否經過未鋪面道路。",
    "words": [
      {
        "term": "roadworks",
        "meaning": "道路施工",
        "example": "Are the roadworks still causing delays?",
        "translation": "施工還在造成延誤嗎？"
      },
      {
        "term": "closed",
        "meaning": "封閉的",
        "example": "Yes, the main road is closed. Follow the orange signs.",
        "translation": "是的，主要道路封閉了，沿橘色標誌走。"
      },
      {
        "term": "detour",
        "meaning": "繞道",
        "example": "Does the detour include any unsealed roads?",
        "translation": "繞道途中有未鋪面的路嗎？"
      },
      {
        "term": "gravel",
        "meaning": "碎石",
        "example": "There's a short gravel section just after the farm.",
        "translation": "剛過農場有一小段碎石路。"
      },
      {
        "term": "wait",
        "meaning": "等候",
        "example": "There are roadworks near the lake. Expect a short wait.",
        "translation": "湖邊有道路施工。預計要短暫等候。"
      },
      {
        "term": "unsealed",
        "meaning": "未鋪面",
        "example": "Part of the road is unsealed. There’s loose gravel near the bend.",
        "translation": "部分道路未鋪面。彎道附近有鬆散的碎石。"
      },
      {
        "term": "alternative route",
        "meaning": "替代路線",
        "example": "Is there an alternative route to the coast?",
        "translation": "到海岸有替代路線嗎？"
      },
      {
        "term": "coast",
        "meaning": "海岸",
        "example": "Is there an alternative route to the coast?",
        "translation": "到海岸有替代路線嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "繞道看什麼顏色的標誌？",
        "options": [
          "橘色",
          "白色",
          "藍色"
        ],
        "answer": 0,
        "evidence": "Yes, the main road is closed. Follow the orange signs.",
        "explanation": "是的，主要道路封閉了，沿橘色標誌走。（closed：封閉的）"
      },
      {
        "prompt": "碎石路在哪裡？",
        "options": [
          "整段都是",
          "農場前",
          "過農場後"
        ],
        "answer": 2,
        "evidence": "There's a short gravel section just after the farm.",
        "explanation": "剛過農場有一小段碎石路。（gravel：碎石）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "Are the roadworks still causing delays?\nYes, the main road is closed. Follow the orange signs.\nDoes the detour include any unsealed roads?\nThere's a short gravel section just after the farm.",
    "translation": "施工還在造成延誤嗎？\n是的，主要道路封閉了，沿橘色標誌走。\n繞道途中有未鋪面的路嗎？\n剛過農場有一小段碎石路。",
    "phrase": "Does the detour include any unsealed roads?",
    "phraseZh": "繞道途中有未鋪面的路嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "There are roadworks near the lake. Expect a short wait. The main road is closed. A detour adds ten minutes.",
        "translation": "湖邊有道路施工。預計要短暫等候。主要道路封閉中。繞道會多花十分鐘。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "unsealed",
              "roadworks",
              "alternative route"
            ],
            "answer": 1,
            "evidence": "There are roadworks near the lake. Expect a short wait.",
            "explanation": "roadworks 在這裡指「道路施工」。湖邊有道路施工。預計要短暫等候。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "海岸",
              "繞道",
              "等候"
            ],
            "answer": 1,
            "evidence": "The main road is closed. A detour adds ten minutes.",
            "explanation": "detour 在這裡指「繞道」。主要道路封閉中。繞道會多花十分鐘。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Part of the road is unsealed. There’s loose gravel near the bend. Is there an alternative route to the coast?",
        "translation": "部分道路未鋪面。彎道附近有鬆散的碎石。到海岸有替代路線嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "unsealed",
              "roadworks",
              "closed"
            ],
            "answer": 0,
            "evidence": "Part of the road is unsealed. There’s loose gravel near the bend.",
            "explanation": "unsealed 在這裡指「未鋪面」。部分道路未鋪面。彎道附近有鬆散的碎石。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "海岸",
              "繞道",
              "碎石"
            ],
            "answer": 0,
            "evidence": "Is there an alternative route to the coast?",
            "explanation": "coast 在這裡指「海岸」。到海岸有替代路線嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The bus is taking a longer route today. We’ll reach the coast twenty minutes later than planned.",
        "translation": "巴士今天繞遠路。抵達海岸會晚二十分鐘。",
        "questions": [
          {
            "prompt": "目的地是哪裡？",
            "options": [
              "山區",
              "市區",
              "海岸"
            ],
            "answer": 2,
            "evidence": "The bus is taking a longer route today. We’ll reach the coast twenty minutes later than planned.",
            "explanation": "巴士今天繞遠路。抵達海岸會晚二十分鐘。"
          },
          {
            "prompt": "會晚多久？",
            "options": [
              "二十分鐘",
              "十二分鐘",
              "兩小時"
            ],
            "answer": 0,
            "evidence": "The bus is taking a longer route today. We’ll reach the coast twenty minutes later than planned.",
            "explanation": "巴士今天繞遠路。抵達海岸會晚二十分鐘。"
          }
        ]
      }
    ]
  },
  {
    "day": 53,
    "title": "確認油品、加油機號碼與付款",
    "subtitle": "At the petrol station",
    "goal": "先核對油箱蓋標籤，再報加油機號碼。",
    "words": [
      {
        "term": "fuel type",
        "meaning": "油品種類",
        "example": "Could you help me check the fuel type for this car?",
        "translation": "可以幫我確認這台車的油品嗎？"
      },
      {
        "term": "fuel flap",
        "meaning": "油箱外蓋",
        "example": "The label inside the fuel flap says ninety-one unleaded.",
        "translation": "油箱外蓋內側的標籤寫著九一無鉛汽油。"
      },
      {
        "term": "pump",
        "meaning": "加油機",
        "example": "I've finished at pump six. Where do I pay?",
        "translation": "我在六號機加好了，在哪裡付款？"
      },
      {
        "term": "counter",
        "meaning": "櫃檯",
        "example": "Pay at the counter inside and tell them your pump number.",
        "translation": "到裡面櫃檯付款，告訴他們加油機號碼。"
      },
      {
        "term": "diesel",
        "meaning": "柴油",
        "example": "The diesel price just changed. The new price is per litre.",
        "translation": "柴油剛調價。新價格是每公升的價格。"
      },
      {
        "term": "litre",
        "meaning": "公升",
        "example": "The diesel price just changed. The new price is per litre.",
        "translation": "柴油剛調價。新價格是每公升的價格。"
      },
      {
        "term": "self-service",
        "meaning": "自助式",
        "example": "This is a self-service station. The payment terminal is near the entrance.",
        "translation": "這是自助式加油站。付款機在入口附近。"
      },
      {
        "term": "payment terminal",
        "meaning": "付款機",
        "example": "This is a self-service station. The payment terminal is near the entrance.",
        "translation": "這是自助式加油站。付款機在入口附近。"
      }
    ],
    "questions": [
      {
        "prompt": "這台車的標籤寫什麼？",
        "options": [
          "九一無鉛",
          "柴油",
          "九八無鉛"
        ],
        "answer": 0,
        "evidence": "The label inside the fuel flap says ninety-one unleaded.",
        "explanation": "油箱外蓋內側的標籤寫著九一無鉛汽油。（fuel flap：油箱外蓋）"
      },
      {
        "prompt": "結帳時該報幾號機？",
        "options": [
          "一號",
          "九號",
          "六號"
        ],
        "answer": 2,
        "evidence": "I've finished at pump six. Where do I pay?",
        "explanation": "我在六號機加好了，在哪裡付款？（pump：加油機）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "Could you help me check the fuel type for this car?\nThe label inside the fuel flap says ninety-one unleaded.\nI've finished at pump six. Where do I pay?\nPay at the counter inside and tell them your pump number.",
    "translation": "可以幫我確認這台車的油品嗎？\n油箱外蓋內側的標籤寫著九一無鉛汽油。\n我在六號機加好了，在哪裡付款？\n到裡面櫃檯付款，告訴他們加油機號碼。",
    "phrase": "I've finished at pump six. Where do I pay?",
    "phraseZh": "我在六號機加好了，在哪裡付款？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "You’re at pump six. Please confirm the fuel type on the screen. The diesel price just changed. The new price is per litre.",
        "translation": "你在六號加油機。請確認螢幕上的油品種類。柴油剛調價。新價格是每公升的價格。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "self-service",
              "pump",
              "fill up"
            ],
            "answer": 1,
            "evidence": "You’re at pump six. Please confirm the fuel type on the screen.",
            "explanation": "pump 在這裡指「加油機」。你在六號加油機。請確認螢幕上的油品種類。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "店內",
              "油品種類",
              "公升"
            ],
            "answer": 2,
            "evidence": "The diesel price just changed. The new price is per litre.",
            "explanation": "litre 在這裡指「公升」。柴油剛調價。新價格是每公升的價格。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "This is a self-service station. The payment terminal is near the entrance. Can I fill up and pay inside?",
        "translation": "這是自助式加油站。付款機在入口附近。可以先加滿油再到店內付款嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "self-service",
              "pump",
              "diesel"
            ],
            "answer": 0,
            "evidence": "This is a self-service station. The payment terminal is near the entrance.",
            "explanation": "self-service 在這裡指「自助式」。這是自助式加油站。付款機在入口附近。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "公升",
              "店內",
              "付款機"
            ],
            "answer": 1,
            "evidence": "Can I fill up and pay inside?",
            "explanation": "inside 在這裡指「店內」。可以先加滿油再到店內付款嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "That’s forty dollars on pump two. Would you like a printed receipt or one by email?",
        "translation": "二號機四十元。要紙本收據還是電子郵件？",
        "questions": [
          {
            "prompt": "哪一台加油機？",
            "options": [
              "二號",
              "四號",
              "十四號"
            ],
            "answer": 0,
            "evidence": "That’s forty dollars on pump two. Would you like a printed receipt or one by email?",
            "explanation": "二號機四十元。要紙本收據還是電子郵件？"
          },
          {
            "prompt": "金額多少？",
            "options": [
              "十四元",
              "四十元",
              "二十元"
            ],
            "answer": 1,
            "evidence": "That’s forty dollars on pump two. Would you like a printed receipt or one by email?",
            "explanation": "二號機四十元。要紙本收據還是電子郵件？"
          }
        ]
      }
    ]
  },
  {
    "day": 54,
    "title": "停車限制、車牌輸入與停車繳費",
    "subtitle": "Pay by plate",
    "goal": "看懂停車時限，在機器輸入車牌。",
    "words": [
      {
        "term": "limit",
        "meaning": "上限",
        "example": "What's the time limit in this parking area?",
        "translation": "這個停車區的時間上限是多久？"
      },
      {
        "term": "number plate",
        "meaning": "車牌號碼",
        "example": "Two hours. Enter your number plate at the machine first.",
        "translation": "兩小時，先在機器輸入車牌號碼。"
      },
      {
        "term": "display",
        "meaning": "展示",
        "example": "Do I need to display a ticket on the dashboard?",
        "translation": "需要把停車票放在儀表板上嗎？"
      },
      {
        "term": "payment",
        "meaning": "付款",
        "example": "No, the machine records your payment against your plate.",
        "translation": "不用，機器會把付款紀錄連結到車牌。"
      },
      {
        "term": "parking zone",
        "meaning": "停車區",
        "example": "This is a parking zone for visitors. The time limit is two hours.",
        "translation": "這裡是訪客停車區。時間限制為兩小時。"
      },
      {
        "term": "time limit",
        "meaning": "時間限制",
        "example": "This is a parking zone for visitors. The time limit is two hours.",
        "translation": "這裡是訪客停車區。時間限制為兩小時。"
      },
      {
        "term": "parking meter",
        "meaning": "停車繳費機",
        "example": "Use the parking meter by the tree. Enter your registration number.",
        "translation": "使用樹旁的停車繳費機。輸入車牌號碼。"
      },
      {
        "term": "registration number",
        "meaning": "車牌號碼",
        "example": "Use the parking meter by the tree. Enter your registration number.",
        "translation": "使用樹旁的停車繳費機。輸入車牌號碼。"
      }
    ],
    "questions": [
      {
        "prompt": "最多能停多久？",
        "options": [
          "兩小時",
          "三小時",
          "一小時"
        ],
        "answer": 0,
        "evidence": "Two hours. Enter your number plate at the machine first.",
        "explanation": "兩小時，先在機器輸入車牌號碼。（number plate：車牌號碼）"
      },
      {
        "prompt": "付款紀錄跟什麼連結？",
        "options": [
          "車牌",
          "護照",
          "駕照"
        ],
        "answer": 0,
        "evidence": "No, the machine records your payment against your plate.",
        "explanation": "不用，機器會把付款紀錄連結到車牌。（payment：付款）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "What's the time limit in this parking area?\nTwo hours. Enter your number plate at the machine first.\nDo I need to display a ticket on the dashboard?\nNo, the machine records your payment against your plate.",
    "translation": "這個停車區的時間上限是多久？\n兩小時，先在機器輸入車牌號碼。\n需要把停車票放在儀表板上嗎？\n不用，機器會把付款紀錄連結到車牌。",
    "phrase": "Do I need to display a ticket on the dashboard?",
    "phraseZh": "需要把停車票放在儀表板上嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "This is a parking zone for visitors. The time limit is two hours. Use the parking meter by the tree. Enter your registration number.",
        "translation": "這裡是訪客停車區。時間限制為兩小時。使用樹旁的停車繳費機。輸入車牌號碼。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "duration",
              "free parking",
              "parking zone"
            ],
            "answer": 2,
            "evidence": "This is a parking zone for visitors. The time limit is two hours.",
            "explanation": "parking zone 在這裡指「停車區」。這裡是訪客停車區。時間限制為兩小時。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "車牌號碼",
              "星期日",
              "時間限制"
            ],
            "answer": 0,
            "evidence": "Use the parking meter by the tree. Enter your registration number.",
            "explanation": "registration number 在這裡指「車牌號碼」。使用樹旁的停車繳費機。輸入車牌號碼。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Select your duration. Press the green button to confirm. Is there free parking here on Sundays?",
        "translation": "選擇停留時長。按綠色按鈕確認。星期日這裡可以免費停車嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "parking zone",
              "duration",
              "parking meter"
            ],
            "answer": 1,
            "evidence": "Select your duration. Press the green button to confirm.",
            "explanation": "duration 在這裡指「停留時長」。選擇停留時長。按綠色按鈕確認。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "車牌號碼",
              "星期日",
              "確認"
            ],
            "answer": 1,
            "evidence": "Is there free parking here on Sundays?",
            "explanation": "Sundays 在這裡指「星期日」。星期日這裡可以免費停車嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The machine won’t take coins today. You can pay by card or use the app on your phone.",
        "translation": "機器今天不收硬幣。能刷卡或用手機應用程式。",
        "questions": [
          {
            "prompt": "不收哪種付款？",
            "options": [
              "硬幣",
              "卡片",
              "手機"
            ],
            "answer": 0,
            "evidence": "The machine won’t take coins today. You can pay by card or use the app on your phone.",
            "explanation": "機器今天不收硬幣。能刷卡或用手機應用程式。"
          },
          {
            "prompt": "手機要用什麼付款？",
            "options": [
              "簡訊",
              "應用程式",
              "電話"
            ],
            "answer": 1,
            "evidence": "The machine won’t take coins today. You can pay by card or use the app on your phone.",
            "explanation": "機器今天不收硬幣。能刷卡或用手機應用程式。"
          }
        ]
      }
    ]
  },
  {
    "day": 55,
    "title": "道路與步道告示中的危險、距離和時間",
    "subtitle": "Reading a warning",
    "goal": "區分來回步行時間和距離危險區的公尺數。",
    "words": [
      {
        "term": "one way",
        "meaning": "單程",
        "example": "Is the forty-minute walk one way or return?",
        "translation": "步行四十分鐘是單程還是來回？"
      },
      {
        "term": "round trip",
        "meaning": "來回全程",
        "example": "That's the round trip to the first viewing platform.",
        "translation": "那是到第一座觀景台再走回來的時間。"
      },
      {
        "term": "warning",
        "meaning": "警告",
        "example": "What does the warning sign say about the next section?",
        "translation": "警告牌怎麼說下一段路？"
      },
      {
        "term": "rockfall",
        "meaning": "落石",
        "example": "There's a rockfall hazard two hundred metres ahead. Don't go past the barrier.",
        "translation": "前方兩百公尺有落石危險，不要越過柵欄。"
      },
      {
        "term": "falling rocks",
        "meaning": "落石",
        "example": "Read the warning at the gate. It mentions falling rocks.",
        "translation": "讀入口的警告。上面提到落石。"
      },
      {
        "term": "distance",
        "meaning": "距離",
        "example": "The board shows the distance to the hut. It’s three kilometres.",
        "translation": "看板列出到山屋的距離。是三公里。"
      },
      {
        "term": "kilometres",
        "meaning": "公里",
        "example": "The board shows the distance to the hut. It’s three kilometres.",
        "translation": "看板列出到山屋的距離。是三公里。"
      },
      {
        "term": "estimated time",
        "meaning": "預估時間",
        "example": "Check the estimated time. The sign says forty minutes each way.",
        "translation": "確認預估時間。標誌寫著單程四十分鐘。"
      }
    ],
    "questions": [
      {
        "prompt": "四十分鐘指的是什麼？",
        "options": [
          "上山單程",
          "往返第一座觀景台",
          "開車時間"
        ],
        "answer": 1,
        "evidence": "That's the round trip to the first viewing platform.",
        "explanation": "那是到第一座觀景台再走回來的時間。（round trip：來回全程）"
      },
      {
        "prompt": "前方兩百公尺有什麼危險？",
        "options": [
          "路面結冰",
          "落石",
          "河水上漲"
        ],
        "answer": 1,
        "evidence": "There's a rockfall hazard two hundred metres ahead. Don't go past the barrier.",
        "explanation": "前方兩百公尺有落石危險，不要越過柵欄。（rockfall：落石）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "Is the forty-minute walk one way or return?\nThat's the round trip to the first viewing platform.\nWhat does the warning sign say about the next section?\nThere's a rockfall hazard two hundred metres ahead. Don't go past the barrier.",
    "translation": "步行四十分鐘是單程還是來回？\n那是到第一座觀景台再走回來的時間。\n警告牌怎麼說下一段路？\n前方兩百公尺有落石危險，不要越過柵欄。",
    "phrase": "What does the warning sign say about the next section?",
    "phraseZh": "警告牌怎麼說下一段路？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Read the warning at the gate. It mentions falling rocks. The board shows the distance to the hut. It’s three kilometres.",
        "translation": "讀入口的警告。上面提到落石。看板列出到山屋的距離。是三公里。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "warning",
              "estimated time",
              "map"
            ],
            "answer": 0,
            "evidence": "Read the warning at the gate. It mentions falling rocks.",
            "explanation": "warning 在這裡指「警告」。讀入口的警告。上面提到落石。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "公里",
              "陡坡路段",
              "落石"
            ],
            "answer": 0,
            "evidence": "The board shows the distance to the hut. It’s three kilometres.",
            "explanation": "kilometres 在這裡指「公里」。看板列出到山屋的距離。是三公里。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Check the estimated time. The sign says forty minutes each way. Does this map show the steep section?",
        "translation": "確認預估時間。標誌寫著單程四十分鐘。這張地圖有標示陡坡路段嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "warning",
              "estimated time",
              "distance"
            ],
            "answer": 1,
            "evidence": "Check the estimated time. The sign says forty minutes each way.",
            "explanation": "estimated time 在這裡指「預估時間」。確認預估時間。標誌寫著單程四十分鐘。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "公里",
              "單程",
              "陡坡路段"
            ],
            "answer": 2,
            "evidence": "Does this map show the steep section?",
            "explanation": "steep section 在這裡指「陡坡路段」。這張地圖有標示陡坡路段嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The sign says three hours return. That’s the walking time alone, so lunch breaks are extra.",
        "translation": "標誌寫來回三小時。只算走路，午休另計。",
        "questions": [
          {
            "prompt": "三小時指什麼？",
            "options": [
              "單程",
              "來回",
              "休息時間"
            ],
            "answer": 1,
            "evidence": "The sign says three hours return. That’s the walking time alone, so lunch breaks are extra.",
            "explanation": "標誌寫來回三小時。只算走路，午休另計。"
          },
          {
            "prompt": "哪項時間另計？",
            "options": [
              "回程",
              "去程",
              "午休"
            ],
            "answer": 2,
            "evidence": "The sign says three hours return. That’s the walking time alone, so lunch breaks are extra.",
            "explanation": "標誌寫來回三小時。只算走路，午休另計。"
          }
        ]
      }
    ]
  },
  {
    "day": 56,
    "title": "週複習：看懂路標並完成加油與停車",
    "subtitle": "A stop in town",
    "goal": "串起繞道、加油結帳和停車三項任務。",
    "words": [
      {
        "term": "detour",
        "meaning": "繞道",
        "example": "Did the detour bring us back to the main road?",
        "translation": "繞道後我們回到大路了嗎？"
      },
      {
        "term": "pump",
        "meaning": "加油機",
        "example": "Yes, and there's a petrol station on the left with a vacant pump.",
        "translation": "對，左邊有加油站，還有一台空著的加油機。"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "Can I pay for pump three and get a receipt for work?",
        "translation": "我想付三號機的油錢，能給我收據報帳嗎？"
      },
      {
        "term": "number plate",
        "meaning": "車牌號碼",
        "example": "Certainly. For the car park next door, enter your number plate at the kiosk.",
        "translation": "當然。要停隔壁停車場的話，在自助機輸入車牌。"
      },
      {
        "term": "roadworks",
        "meaning": "道路施工",
        "example": "The detour starts here. It goes past the roadworks.",
        "translation": "繞道從這裡開始。會經過道路施工處。"
      },
      {
        "term": "fuel type",
        "meaning": "油品種類",
        "example": "Check the pump number. Tell the cashier your fuel type.",
        "translation": "確認加油機號碼。告知收銀員你的油品種類。"
      },
      {
        "term": "parking meter",
        "meaning": "停車繳費機",
        "example": "This parking meter takes cards. Please enter your registration number.",
        "translation": "這台停車繳費機能刷卡。請輸入車牌號碼。"
      },
      {
        "term": "registration number",
        "meaning": "車牌號碼",
        "example": "This parking meter takes cards. Please enter your registration number.",
        "translation": "這台停車繳費機能刷卡。請輸入車牌號碼。"
      }
    ],
    "questions": [
      {
        "prompt": "顧客為何要收據？",
        "options": [
          "工作報帳",
          "退貨",
          "停車折抵"
        ],
        "answer": 0,
        "evidence": "Can I pay for pump three and get a receipt for work?",
        "explanation": "我想付三號機的油錢，能給我收據報帳嗎？（receipt：收據）"
      },
      {
        "prompt": "隔壁停車要輸入什麼？",
        "options": [
          "車牌",
          "加油機號碼",
          "收據號碼"
        ],
        "answer": 0,
        "evidence": "Certainly. For the car park next door, enter your number plate at the kiosk.",
        "explanation": "當然。要停隔壁停車場的話，在自助機輸入車牌。（number plate：車牌號碼）"
      }
    ],
    "setting": "自駕路標、加油與停車",
    "passage": "Did the detour bring us back to the main road?\nYes, and there's a petrol station on the left with a vacant pump.\nCan I pay for pump three and get a receipt for work?\nCertainly. For the car park next door, enter your number plate at the kiosk.",
    "translation": "繞道後我們回到大路了嗎？\n對，左邊有加油站，還有一台空著的加油機。\n我想付三號機的油錢，能給我收據報帳嗎？\n當然。要停隔壁停車場的話，在自助機輸入車牌。",
    "phrase": "Can I pay for pump three and get a receipt for work?",
    "phraseZh": "我想付三號機的油錢，能給我收據報帳嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The detour starts here. It goes past the roadworks. Check the pump number. Tell the cashier your fuel type.",
        "translation": "繞道從這裡開始。會經過道路施工處。確認加油機號碼。告知收銀員你的油品種類。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "detour",
              "parking meter",
              "time limit"
            ],
            "answer": 0,
            "evidence": "The detour starts here. It goes past the roadworks.",
            "explanation": "detour 在這裡指「繞道」。繞道從這裡開始。會經過道路施工處。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "星期日",
              "油品種類",
              "道路施工"
            ],
            "answer": 1,
            "evidence": "Check the pump number. Tell the cashier your fuel type.",
            "explanation": "fuel type 在這裡指「油品種類」。確認加油機號碼。告知收銀員你的油品種類。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "This parking meter takes cards. Please enter your registration number. Does the time limit apply on Sundays too?",
        "translation": "這台停車繳費機能刷卡。請輸入車牌號碼。星期日也有時間限制嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "detour",
              "pump",
              "parking meter"
            ],
            "answer": 2,
            "evidence": "This parking meter takes cards. Please enter your registration number.",
            "explanation": "parking meter 在這裡指「停車繳費機」。這台停車繳費機能刷卡。請輸入車牌號碼。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "星期日",
              "油品種類",
              "車牌號碼"
            ],
            "answer": 0,
            "evidence": "Does the time limit apply on Sundays too?",
            "explanation": "Sundays 在這裡指「星期日」。星期日也有時間限制嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We filled up near the airport. Now we’re looking for a car park that takes cash.",
        "translation": "我們在機場附近加滿油。現在找能付現的停車場。",
        "questions": [
          {
            "prompt": "在哪裡加油？",
            "options": [
              "停車場內",
              "機場附近",
              "市中心"
            ],
            "answer": 1,
            "evidence": "We filled up near the airport. Now we’re looking for a car park that takes cash.",
            "explanation": "我們在機場附近加滿油。現在找能付現的停車場。"
          },
          {
            "prompt": "想如何付停車費？",
            "options": [
              "現金",
              "刷卡",
              "手機"
            ],
            "answer": 0,
            "evidence": "We filled up near the airport. Now we’re looking for a car park that takes cash.",
            "explanation": "我們在機場附近加滿油。現在找能付現的停車場。"
          }
        ]
      }
    ]
  },
  {
    "day": 57,
    "title": "閱讀活動確認信",
    "subtitle": "Your cruise confirmation",
    "goal": "從確認信找出報到截止時間和訂位代碼。",
    "words": [
      {
        "term": "confirmation email",
        "meaning": "確認信",
        "example": "What does our confirmation email say about the cruise?",
        "translation": "確認信上怎麼說這趟遊船？"
      },
      {
        "term": "departure",
        "meaning": "出發",
        "example": "Our departure is at ten, but we must check in by nine thirty.",
        "translation": "十點出發，但我們最晚九點半要報到。"
      },
      {
        "term": "printed copy",
        "meaning": "紙本",
        "example": "Do we need a printed copy of the email?",
        "translation": "我們需要印出郵件嗎？"
      },
      {
        "term": "booking code",
        "meaning": "訂位代碼",
        "example": "No, just show the booking code on your phone.",
        "translation": "不用，出示手機上的訂位代碼就好。"
      },
      {
        "term": "cruise",
        "meaning": "遊船行程",
        "example": "Thanks for booking our cruise. Here’s your confirmation email.",
        "translation": "感謝預訂遊船行程。這是你的確認信。"
      },
      {
        "term": "attachment",
        "meaning": "附件",
        "example": "Open the attachment. Your electronic ticket is on page two.",
        "translation": "打開附件。你的電子票在第二頁。"
      },
      {
        "term": "electronic ticket",
        "meaning": "電子票",
        "example": "Open the attachment. Your electronic ticket is on page two.",
        "translation": "打開附件。你的電子票在第二頁。"
      },
      {
        "term": "departure date",
        "meaning": "出發日期",
        "example": "Please check the departure date. Tell us about any errors today.",
        "translation": "請核對出發日期。若有錯誤請今天通知我們。"
      }
    ],
    "questions": [
      {
        "prompt": "最晚幾點報到？",
        "options": [
          "十點半",
          "九點半",
          "十點"
        ],
        "answer": 1,
        "evidence": "Our departure is at ten, but we must check in by nine thirty.",
        "explanation": "十點出發，但我們最晚九點半要報到。（departure：出發）"
      },
      {
        "prompt": "要出示什麼？",
        "options": [
          "手機訂位代碼",
          "房卡",
          "紙本船票"
        ],
        "answer": 0,
        "evidence": "No, just show the booking code on your phone.",
        "explanation": "不用，出示手機上的訂位代碼就好。（booking code：訂位代碼）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "What does our confirmation email say about the cruise?\nOur departure is at ten, but we must check in by nine thirty.\nDo we need a printed copy of the email?\nNo, just show the booking code on your phone.",
    "translation": "確認信上怎麼說這趟遊船？\n十點出發，但我們最晚九點半要報到。\n我們需要印出郵件嗎？\n不用，出示手機上的訂位代碼就好。",
    "phrase": "Do we need a printed copy of the email?",
    "phraseZh": "我們需要印出郵件嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Thanks for booking our cruise. Here’s your confirmation email. Open the attachment. Your electronic ticket is on page two.",
        "translation": "感謝預訂遊船行程。這是你的確認信。打開附件。你的電子票在第二頁。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "departure date",
              "cruise",
              "print"
            ],
            "answer": 1,
            "evidence": "Thanks for booking our cruise. Here’s your confirmation email.",
            "explanation": "cruise 在這裡指「遊船行程」。感謝預訂遊船行程。這是你的確認信。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "兌換券",
              "電子票",
              "確認信"
            ],
            "answer": 1,
            "evidence": "Open the attachment. Your electronic ticket is on page two.",
            "explanation": "electronic ticket 在這裡指「電子票」。打開附件。你的電子票在第二頁。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Please check the departure date. Tell us about any errors today. Do I need to print the voucher?",
        "translation": "請核對出發日期。若有錯誤請今天通知我們。需要列印這張兌換券嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "departure date",
              "cruise",
              "attachment"
            ],
            "answer": 0,
            "evidence": "Please check the departure date. Tell us about any errors today.",
            "explanation": "departure date 在這裡指「出發日期」。請核對出發日期。若有錯誤請今天通知我們。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "兌換券",
              "電子票",
              "錯誤"
            ],
            "answer": 0,
            "evidence": "Do I need to print the voucher?",
            "explanation": "voucher 在這裡指「兌換券」。需要列印這張兌換券嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your ticket shows the sailing time. Please arrive thirty minutes earlier and show the code on your phone.",
        "translation": "票上是開船時間。請早三十分鐘到，出示手機上的代碼。",
        "questions": [
          {
            "prompt": "要提早多久？",
            "options": [
              "十三分鐘",
              "一小時",
              "三十分鐘"
            ],
            "answer": 2,
            "evidence": "Your ticket shows the sailing time. Please arrive thirty minutes earlier and show the code on your phone.",
            "explanation": "票上是開船時間。請早三十分鐘到，出示手機上的代碼。"
          },
          {
            "prompt": "要出示什麼？",
            "options": [
              "手機代碼",
              "紙本地圖",
              "信用卡"
            ],
            "answer": 0,
            "evidence": "Your ticket shows the sailing time. Please arrive thirty minutes earlier and show the code on your phone.",
            "explanation": "票上是開船時間。請早三十分鐘到，出示手機上的代碼。"
          }
        ]
      }
    ]
  },
  {
    "day": 58,
    "title": "集合時間與接送地點",
    "subtitle": "A pickup change",
    "goal": "確認接送車停在哪一側，避免在舊地點等候。",
    "words": [
      {
        "term": "pickup",
        "meaning": "接送",
        "example": "Is tomorrow's pickup still outside our hotel?",
        "translation": "明天還是在我們飯店外接人嗎？"
      },
      {
        "term": "bus shelter",
        "meaning": "候車亭",
        "example": "No, the coach will stop at the bus shelter across the street.",
        "translation": "不是，遊覽車會停在街對面的候車亭。"
      },
      {
        "term": "side",
        "meaning": "一側",
        "example": "Is that on the same side as the pharmacy?",
        "translation": "和藥局同一側嗎？"
      },
      {
        "term": "sharp",
        "meaning": "整點準時",
        "example": "Yes, please be there by seven sharp.",
        "translation": "對，請最晚七點整到那裡。"
      },
      {
        "term": "pick-up time",
        "meaning": "接送時間",
        "example": "Your pick-up time is seven. Please wait in the hotel lobby.",
        "translation": "接送時間是七點。請在飯店大廳等候。"
      },
      {
        "term": "lobby",
        "meaning": "大廳",
        "example": "Your pick-up time is seven. Please wait in the hotel lobby.",
        "translation": "接送時間是七點。請在飯店大廳等候。"
      },
      {
        "term": "coach",
        "meaning": "遊覽車",
        "example": "Look for a blue coach. Our guide will check your name.",
        "translation": "找藍色的遊覽車。導遊會核對姓名。"
      },
      {
        "term": "guide",
        "meaning": "導遊",
        "example": "Look for a blue coach. Our guide will check your name.",
        "translation": "找藍色的遊覽車。導遊會核對姓名。"
      }
    ],
    "questions": [
      {
        "prompt": "新的上車地點在哪裡？",
        "options": [
          "街對面候車亭",
          "飯店門口",
          "飯店大廳"
        ],
        "answer": 0,
        "evidence": "No, the coach will stop at the bus shelter across the street.",
        "explanation": "不是，遊覽車會停在街對面的候車亭。（bus shelter：候車亭）"
      },
      {
        "prompt": "最晚幾點要到？",
        "options": [
          "六點半",
          "七點整",
          "七點半"
        ],
        "answer": 1,
        "evidence": "Yes, please be there by seven sharp.",
        "explanation": "對，請最晚七點整到那裡。（sharp：整點準時）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "Is tomorrow's pickup still outside our hotel?\nNo, the coach will stop at the bus shelter across the street.\nIs that on the same side as the pharmacy?\nYes, please be there by seven sharp.",
    "translation": "明天還是在我們飯店外接人嗎？\n不是，遊覽車會停在街對面的候車亭。\n和藥局同一側嗎？\n對，請最晚七點整到那裡。",
    "phrase": "Is that on the same side as the pharmacy?",
    "phraseZh": "和藥局同一側嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your pick-up time is seven. Please wait in the hotel lobby. Look for a blue coach. Our guide will check your name.",
        "translation": "接送時間是七點。請在飯店大廳等候。找藍色的遊覽車。導遊會核對姓名。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "wharf",
              "pick-up time",
              "drop us off"
            ],
            "answer": 1,
            "evidence": "Your pick-up time is seven. Please wait in the hotel lobby.",
            "explanation": "pick-up time 在這裡指「接送時間」。接送時間是七點。請在飯店大廳等候。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "遊客中心",
              "大廳",
              "導遊"
            ],
            "answer": 2,
            "evidence": "Look for a blue coach. Our guide will check your name.",
            "explanation": "guide 在這裡指「導遊」。找藍色的遊覽車。導遊會核對姓名。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ll reach the wharf by eight. The boat leaves on time. Could you drop us off at the visitor centre?",
        "translation": "我們八點前會抵達碼頭。船會準時開。可以在遊客中心讓我們下車嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "wharf",
              "pick-up time",
              "coach"
            ],
            "answer": 0,
            "evidence": "We’ll reach the wharf by eight. The boat leaves on time.",
            "explanation": "wharf 在這裡指「碼頭」。我們八點前會抵達碼頭。船會準時開。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "導遊",
              "遊客中心",
              "準時"
            ],
            "answer": 1,
            "evidence": "Could you drop us off at the visitor centre?",
            "explanation": "visitor centre 在這裡指「遊客中心」。可以在遊客中心讓我們下車嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We can’t stop outside your hotel today. Walk to the library and wait beside the front steps.",
        "translation": "今天不能停在旅館外。請走到圖書館正門階梯旁等。",
        "questions": [
          {
            "prompt": "去哪裡等？",
            "options": [
              "圖書館",
              "旅館",
              "車站"
            ],
            "answer": 0,
            "evidence": "We can’t stop outside your hotel today. Walk to the library and wait beside the front steps.",
            "explanation": "今天不能停在旅館外。請走到圖書館正門階梯旁等。"
          },
          {
            "prompt": "具體位置在哪？",
            "options": [
              "後門",
              "正門階梯旁",
              "大廳"
            ],
            "answer": 1,
            "evidence": "We can’t stop outside your hotel today. Walk to the library and wait beside the front steps.",
            "explanation": "今天不能停在旅館外。請走到圖書館正門階梯旁等。"
          }
        ]
      }
    ]
  },
  {
    "day": 59,
    "title": "行程包含與自備項目",
    "subtitle": "What to bring",
    "goal": "釐清活動費含哪些裝備，還要自備什麼。",
    "words": [
      {
        "term": "included",
        "meaning": "包含在內",
        "example": "Is lunch included in the kayak tour?",
        "translation": "獨木舟行程有含午餐嗎？"
      },
      {
        "term": "packed lunch",
        "meaning": "自備餐盒",
        "example": "No, bring a packed lunch and a bottle of water.",
        "translation": "沒有，請帶餐盒和一瓶水。"
      },
      {
        "term": "provide",
        "meaning": "提供",
        "example": "Do you provide life jackets and dry bags?",
        "translation": "你們有提供救生衣和防水袋嗎？"
      },
      {
        "term": "change of clothes",
        "meaning": "換洗衣物",
        "example": "Yes, we supply both. Bring a change of clothes as well.",
        "translation": "有，兩樣都有。也請帶一套換洗衣物。"
      },
      {
        "term": "extra",
        "meaning": "另付費",
        "example": "A light lunch is included. Drinks cost extra.",
        "translation": "費用包含簡餐。飲料要另付費。"
      },
      {
        "term": "life jacket",
        "meaning": "救生衣",
        "example": "We’ll provide a life jacket. Bring your own swimsuit.",
        "translation": "我們會提供救生衣。請自備泳衣。"
      },
      {
        "term": "swimsuit",
        "meaning": "泳衣",
        "example": "We’ll provide a life jacket. Bring your own swimsuit.",
        "translation": "我們會提供救生衣。請自備泳衣。"
      },
      {
        "term": "towel",
        "meaning": "毛巾",
        "example": "Pack a towel for the boat. Leave your valuables at the hotel.",
        "translation": "搭船帶條毛巾。貴重物品留在飯店。"
      }
    ],
    "questions": [
      {
        "prompt": "午餐如何安排？",
        "options": [
          "船上供餐",
          "自己帶",
          "岸上餐廳供餐"
        ],
        "answer": 1,
        "evidence": "No, bring a packed lunch and a bottle of water.",
        "explanation": "沒有，請帶餐盒和一瓶水。（packed lunch：自備餐盒）"
      },
      {
        "prompt": "除了食物和水還要帶什麼？",
        "options": [
          "救生衣",
          "換洗衣物",
          "防水袋"
        ],
        "answer": 1,
        "evidence": "Yes, we supply both. Bring a change of clothes as well.",
        "explanation": "有，兩樣都有。也請帶一套換洗衣物。（change of clothes：換洗衣物）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "Is lunch included in the kayak tour?\nNo, bring a packed lunch and a bottle of water.\nDo you provide life jackets and dry bags?\nYes, we supply both. Bring a change of clothes as well.",
    "translation": "獨木舟行程有含午餐嗎？\n沒有，請帶餐盒和一瓶水。\n你們有提供救生衣和防水袋嗎？\n有，兩樣都有。也請帶一套換洗衣物。",
    "phrase": "Do you provide life jackets and dry bags?",
    "phraseZh": "你們有提供救生衣和防水袋嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "A light lunch is included. Drinks cost extra. We’ll provide a life jacket. Bring your own swimsuit.",
        "translation": "費用包含簡餐。飲料要另付費。我們會提供救生衣。請自備泳衣。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "towel",
              "provide",
              "included"
            ],
            "answer": 2,
            "evidence": "A light lunch is included. Drinks cost extra.",
            "explanation": "included 在這裡指「包含」。費用包含簡餐。飲料要另付費。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "泳衣",
              "外帶午餐",
              "另付費"
            ],
            "answer": 0,
            "evidence": "We’ll provide a life jacket. Bring your own swimsuit.",
            "explanation": "swimsuit 在這裡指「泳衣」。我們會提供救生衣。請自備泳衣。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Pack a towel for the boat. Leave your valuables at the hotel. Do you provide a packed lunch for children?",
        "translation": "搭船帶條毛巾。貴重物品留在飯店。你們會提供兒童外帶午餐嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "included",
              "towel",
              "life jacket"
            ],
            "answer": 1,
            "evidence": "Pack a towel for the boat. Leave your valuables at the hotel.",
            "explanation": "towel 在這裡指「毛巾」。搭船帶條毛巾。貴重物品留在飯店。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "泳衣",
              "外帶午餐",
              "貴重物品"
            ],
            "answer": 1,
            "evidence": "Do you provide a packed lunch for children?",
            "explanation": "packed lunch 在這裡指「外帶午餐」。你們會提供兒童外帶午餐嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We supply tea and coffee on board. Please bring lunch and a bottle of water for the walk.",
        "translation": "船上供應茶和咖啡。健行請自備午餐和一瓶水。",
        "questions": [
          {
            "prompt": "船上提供什麼？",
            "options": [
              "茶與咖啡",
              "午餐",
              "早餐"
            ],
            "answer": 0,
            "evidence": "We supply tea and coffee on board. Please bring lunch and a bottle of water for the walk.",
            "explanation": "船上供應茶和咖啡。健行請自備午餐和一瓶水。"
          },
          {
            "prompt": "健行要自備什麼？",
            "options": [
              "晚餐和茶",
              "午餐和水",
              "咖啡和早餐"
            ],
            "answer": 1,
            "evidence": "We supply tea and coffee on board. Please bring lunch and a bottle of water for the walk.",
            "explanation": "船上供應茶和咖啡。健行請自備午餐和一瓶水。"
          }
        ]
      }
    ]
  },
  {
    "day": 60,
    "title": "天氣取消與改期選項",
    "subtitle": "A windy afternoon",
    "goal": "確認哪個梯次取消，再選擇替代時段。",
    "words": [
      {
        "term": "going ahead",
        "meaning": "照常進行",
        "example": "Is this afternoon's boat trip going ahead?",
        "translation": "今天下午的船遊還會照常進行嗎？"
      },
      {
        "term": "cancel",
        "meaning": "取消",
        "example": "We've had to cancel it because of strong winds.",
        "translation": "風太強了，我們只好取消。"
      },
      {
        "term": "reschedule",
        "meaning": "改期",
        "example": "Can we reschedule for tomorrow morning instead?",
        "translation": "能改到明天早上嗎？"
      },
      {
        "term": "spots",
        "meaning": "名額",
        "example": "That session is full. We have two spots at two tomorrow afternoon.",
        "translation": "那一場滿了，明天下午兩點還有兩個名額。"
      },
      {
        "term": "cancelled",
        "meaning": "取消",
        "example": "The morning sailing is cancelled. We’re expecting rough seas.",
        "translation": "上午船班已取消。預計會有大風浪。"
      },
      {
        "term": "rough seas",
        "meaning": "大風浪",
        "example": "The morning sailing is cancelled. We’re expecting rough seas.",
        "translation": "上午船班已取消。預計會有大風浪。"
      },
      {
        "term": "move",
        "meaning": "移到",
        "example": "We can move your booking to tomorrow. There’s no change fee.",
        "translation": "可以把預訂移到明天。不收改期費。"
      },
      {
        "term": "change fee",
        "meaning": "改期費",
        "example": "We can move your booking to tomorrow. There’s no change fee.",
        "translation": "可以把預訂移到明天。不收改期費。"
      }
    ],
    "questions": [
      {
        "prompt": "取消原因是什麼？",
        "options": [
          "船隻故障",
          "強風",
          "人數不足"
        ],
        "answer": 1,
        "evidence": "We've had to cancel it because of strong winds.",
        "explanation": "風太強了，我們只好取消。（cancel：取消）"
      },
      {
        "prompt": "還有名額的是哪一場？",
        "options": [
          "明天早上",
          "明天下午兩點",
          "今天下午兩點"
        ],
        "answer": 1,
        "evidence": "That session is full. We have two spots at two tomorrow afternoon.",
        "explanation": "那一場滿了，明天下午兩點還有兩個名額。（spots：名額）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "Is this afternoon's boat trip going ahead?\nWe've had to cancel it because of strong winds.\nCan we reschedule for tomorrow morning instead?\nThat session is full. We have two spots at two tomorrow afternoon.",
    "translation": "今天下午的船遊還會照常進行嗎？\n風太強了，我們只好取消。\n能改到明天早上嗎？\n那一場滿了，明天下午兩點還有兩個名額。",
    "phrase": "Can we reschedule for tomorrow morning instead?",
    "phraseZh": "能改到明天早上嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The morning sailing is cancelled. We’re expecting rough seas. We can move your booking to tomorrow. There’s no change fee.",
        "translation": "上午船班已取消。預計會有大風浪。可以把預訂移到明天。不收改期費。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cancelled",
              "available",
              "let me know"
            ],
            "answer": 0,
            "evidence": "The morning sailing is cancelled. We’re expecting rough seas.",
            "explanation": "cancelled 在這裡指「取消」。上午船班已取消。預計會有大風浪。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "改期費",
              "決定",
              "大風浪"
            ],
            "answer": 0,
            "evidence": "We can move your booking to tomorrow. There’s no change fee.",
            "explanation": "change fee 在這裡指「改期費」。可以把預訂移到明天。不收改期費。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "An afternoon trip is still available. It depends on the weather. Could you let me know when you make a decision?",
        "translation": "下午行程仍可預訂。要看天氣。做出決定時能告訴我嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cancelled",
              "available",
              "move"
            ],
            "answer": 1,
            "evidence": "An afternoon trip is still available. It depends on the weather.",
            "explanation": "available 在這裡指「可預訂」。下午行程仍可預訂。要看天氣。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "改期費",
              "天氣",
              "決定"
            ],
            "answer": 2,
            "evidence": "Could you let me know when you make a decision?",
            "explanation": "decision 在這裡指「決定」。做出決定時能告訴我嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Tomorrow’s trip is full. We can take you on Saturday morning or refund your ticket today.",
        "translation": "明天滿了。能改到週六上午或今天退票。",
        "questions": [
          {
            "prompt": "哪個時段有位？",
            "options": [
              "明天",
              "週六上午",
              "週六晚上"
            ],
            "answer": 1,
            "evidence": "Tomorrow’s trip is full. We can take you on Saturday morning or refund your ticket today.",
            "explanation": "明天滿了。能改到週六上午或今天退票。"
          },
          {
            "prompt": "何時能退票？",
            "options": [
              "明天",
              "週六",
              "今天"
            ],
            "answer": 2,
            "evidence": "Tomorrow’s trip is full. We can take you on Saturday morning or refund your ticket today.",
            "explanation": "明天滿了。能改到週六上午或今天退票。"
          }
        ]
      }
    ]
  },
  {
    "day": 61,
    "title": "退款與取消條款",
    "subtitle": "The cancellation window",
    "goal": "比較旅客自行取消和業者取消的條款。",
    "words": [
      {
        "term": "deadline",
        "meaning": "截止時間",
        "example": "What's the deadline for cancelling without a fee?",
        "translation": "最晚何時取消才免手續費？"
      },
      {
        "term": "notice",
        "meaning": "提前通知",
        "example": "We need at least forty-eight hours' notice for a full refund.",
        "translation": "要全額退款，至少要提前四十八小時通知。"
      },
      {
        "term": "operator",
        "meaning": "業者",
        "example": "What if the operator cancels on the day?",
        "translation": "如果是業者在當天取消呢？"
      },
      {
        "term": "entitled to",
        "meaning": "有權獲得",
        "example": "Then you're entitled to a full refund even at short notice.",
        "translation": "那即使臨時通知，你也能獲得全額退款。"
      },
      {
        "term": "cancellation terms",
        "meaning": "取消條款",
        "example": "Please read the cancellation terms. The deadline is noon tomorrow.",
        "translation": "請讀取消條款。截止時間是明天中午。"
      },
      {
        "term": "full refund",
        "meaning": "全額退款",
        "example": "Cancel today for a full refund. After noon tomorrow we keep half the fare.",
        "translation": "今天取消可全額退款。明天中午後會收取一半票款。"
      },
      {
        "term": "half",
        "meaning": "一半",
        "example": "Cancel today for a full refund. After noon tomorrow we keep half the fare.",
        "translation": "今天取消可全額退款。明天中午後會收取一半票款。"
      },
      {
        "term": "working days",
        "meaning": "工作天",
        "example": "Refunds take five working days. We’ll send a notification by email.",
        "translation": "退款需五個工作天。我們會寄電子郵件通知。"
      }
    ],
    "questions": [
      {
        "prompt": "客人自行取消要提前多久才全額退款？",
        "options": [
          "兩小時",
          "十二小時",
          "至少四十八小時"
        ],
        "answer": 2,
        "evidence": "We need at least forty-eight hours' notice for a full refund.",
        "explanation": "要全額退款，至少要提前四十八小時通知。（notice：提前通知）"
      },
      {
        "prompt": "業者當天取消會怎樣？",
        "options": [
          "不能退款",
          "可全額退款",
          "只能退一半"
        ],
        "answer": 1,
        "evidence": "Then you're entitled to a full refund even at short notice.",
        "explanation": "那即使臨時通知，你也能獲得全額退款。（entitled to：有權獲得）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "What's the deadline for cancelling without a fee?\nWe need at least forty-eight hours' notice for a full refund.\nWhat if the operator cancels on the day?\nThen you're entitled to a full refund even at short notice.",
    "translation": "最晚何時取消才免手續費？\n要全額退款，至少要提前四十八小時通知。\n如果是業者在當天取消呢？\n那即使臨時通知，你也能獲得全額退款。",
    "phrase": "What if the operator cancels on the day?",
    "phraseZh": "如果是業者在當天取消呢？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Please read the cancellation terms. The deadline is noon tomorrow. Cancel today for a full refund. After noon tomorrow we keep half the fare.",
        "translation": "請讀取消條款。截止時間是明天中午。今天取消可全額退款。明天中午後會收取一半票款。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cancellation terms",
              "working days",
              "penalty"
            ],
            "answer": 0,
            "evidence": "Please read the cancellation terms. The deadline is noon tomorrow.",
            "explanation": "cancellation terms 在這裡指「取消條款」。請讀取消條款。截止時間是明天中午。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "未到場",
              "一半",
              "截止時間"
            ],
            "answer": 1,
            "evidence": "Cancel today for a full refund. After noon tomorrow we keep half the fare.",
            "explanation": "half 在這裡指「一半」。今天取消可全額退款。明天中午後會收取一半票款。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Refunds take five working days. We’ll send a notification by email. Is there a penalty for a no-show?",
        "translation": "退款需五個工作天。我們會寄電子郵件通知。未到場會有罰金嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cancellation terms",
              "full refund",
              "working days"
            ],
            "answer": 2,
            "evidence": "Refunds take five working days. We’ll send a notification by email.",
            "explanation": "working days 在這裡指「工作天」。退款需五個工作天。我們會寄電子郵件通知。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "未到場",
              "一半",
              "通知"
            ],
            "answer": 0,
            "evidence": "Is there a penalty for a no-show?",
            "explanation": "no-show 在這裡指「未到場」。未到場會有罰金嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "You cancelled before the deadline. We’ll refund the fare, but the booking fee stays on your bill.",
        "translation": "你在期限前取消。票款會退，訂位費仍會收。",
        "questions": [
          {
            "prompt": "能退什麼？",
            "options": [
              "訂位費",
              "票款",
              "全部費用"
            ],
            "answer": 1,
            "evidence": "You cancelled before the deadline. We’ll refund the fare, but the booking fee stays on your bill.",
            "explanation": "你在期限前取消。票款會退，訂位費仍會收。"
          },
          {
            "prompt": "取消時間如何？",
            "options": [
              "期限前",
              "期限後",
              "出發後"
            ],
            "answer": 0,
            "evidence": "You cancelled before the deadline. We’ll refund the fare, but the booking fee stays on your bill.",
            "explanation": "你在期限前取消。票款會退，訂位費仍會收。"
          }
        ]
      }
    ]
  },
  {
    "day": 62,
    "title": "人數更動與聯絡業者",
    "subtitle": "One more guest",
    "goal": "告知人數變化，確認加訂手續是否完成。",
    "words": [
      {
        "term": "add",
        "meaning": "增加",
        "example": "Can we add one adult to our booking for three?",
        "translation": "我們原訂三人，可以加一位成人嗎？"
      },
      {
        "term": "capacity",
        "meaning": "載客量",
        "example": "I'll check the boat's capacity. Yes, there's one seat left.",
        "translation": "我查一下船的載客量。可以，還剩一個座位。"
      },
      {
        "term": "revised",
        "meaning": "修訂後的",
        "example": "Could you send a revised confirmation for four people?",
        "translation": "可以寄一份更正為四人的確認信嗎？"
      },
      {
        "term": "balance",
        "meaning": "尾款",
        "example": "Yes, once you pay the balance using the link in your email.",
        "translation": "可以，等你用信裡的連結付完尾款就寄。"
      },
      {
        "term": "adult",
        "meaning": "成人",
        "example": "We can add another adult. There’s one child seat left too.",
        "translation": "可以再加一位成人。也還有一個兒童座椅。"
      },
      {
        "term": "child seat",
        "meaning": "兒童座椅",
        "example": "We can add another adult. There’s one child seat left too.",
        "translation": "可以再加一位成人。也還有一個兒童座椅。"
      },
      {
        "term": "group size",
        "meaning": "團體人數",
        "example": "Send us your group size today. Please include all children.",
        "translation": "今天請告知團體人數。請算入所有兒童。"
      },
      {
        "term": "children",
        "meaning": "兒童",
        "example": "Send us your group size today. Please include all children.",
        "translation": "今天請告知團體人數。請算入所有兒童。"
      }
    ],
    "questions": [
      {
        "prompt": "更改後有幾位？",
        "options": [
          "四位",
          "三位",
          "一位"
        ],
        "answer": 0,
        "evidence": "Could you send a revised confirmation for four people?",
        "explanation": "可以寄一份更正為四人的確認信嗎？（revised：修訂後的）"
      },
      {
        "prompt": "何時寄更新的確認信？",
        "options": [
          "付清尾款後",
          "登船後",
          "收到護照後"
        ],
        "answer": 0,
        "evidence": "Yes, once you pay the balance using the link in your email.",
        "explanation": "可以，等你用信裡的連結付完尾款就寄。（balance：尾款）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "Can we add one adult to our booking for three?\nI'll check the boat's capacity. Yes, there's one seat left.\nCould you send a revised confirmation for four people?\nYes, once you pay the balance using the link in your email.",
    "translation": "我們原訂三人，可以加一位成人嗎？\n我查一下船的載客量。可以，還剩一個座位。\n可以寄一份更正為四人的確認信嗎？\n可以，等你用信裡的連結付完尾款就寄。",
    "phrase": "Could you send a revised confirmation for four people?",
    "phraseZh": "可以寄一份更正為四人的確認信嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We can add another adult. There’s one child seat left too. Send us your group size today. Please include all children.",
        "translation": "可以再加一位成人。也還有一個兒童座椅。今天請告知團體人數。請算入所有兒童。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "operator",
              "adult",
              "update"
            ],
            "answer": 1,
            "evidence": "We can add another adult. There’s one child seat left too.",
            "explanation": "adult 在這裡指「成人」。可以再加一位成人。也還有一個兒童座椅。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "五人同行",
              "兒童",
              "兒童座椅"
            ],
            "answer": 1,
            "evidence": "Send us your group size today. Please include all children.",
            "explanation": "children 在這裡指「兒童」。今天請告知團體人數。請算入所有兒童。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "I’ll contact the operator. Expect a reply this afternoon. Could you update the booking for a party of five?",
        "translation": "我會聯絡業者。預計下午會有回覆。能更新預訂，改成五人同行嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "operator",
              "adult",
              "group size"
            ],
            "answer": 0,
            "evidence": "I’ll contact the operator. Expect a reply this afternoon.",
            "explanation": "operator 在這裡指「業者」。我會聯絡業者。預計下午會有回覆。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "五人同行",
              "兒童",
              "回覆"
            ],
            "answer": 0,
            "evidence": "Could you update the booking for a party of five?",
            "explanation": "party of five 在這裡指「五人同行」。能更新預訂，改成五人同行嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ve changed your booking from four guests to six. Please pay for the extra two when you arrive.",
        "translation": "預訂從四人改成六人。抵達時付新增兩人的費用。",
        "questions": [
          {
            "prompt": "現在共幾人？",
            "options": [
              "四人",
              "兩人",
              "六人"
            ],
            "answer": 2,
            "evidence": "We’ve changed your booking from four guests to six. Please pay for the extra two when you arrive.",
            "explanation": "預訂從四人改成六人。抵達時付新增兩人的費用。"
          },
          {
            "prompt": "何時補款？",
            "options": [
              "抵達時",
              "現在",
              "行程後"
            ],
            "answer": 0,
            "evidence": "We’ve changed your booking from four guests to six. Please pay for the extra two when you arrive.",
            "explanation": "預訂從四人改成六人。抵達時付新增兩人的費用。"
          }
        ]
      }
    ]
  },
  {
    "day": 63,
    "title": "週複習：處理一次活動取消",
    "subtitle": "Choosing a new sailing",
    "goal": "聽完兩種補救方案，選一種並確認新集合時間。",
    "words": [
      {
        "term": "sailing",
        "meaning": "船班",
        "example": "Our morning sailing was cancelled. What are our options?",
        "translation": "早上的船班取消了，我們有哪些選擇？"
      },
      {
        "term": "refund",
        "meaning": "退款",
        "example": "You can get a refund or join the sunset cruise at no extra cost.",
        "translation": "可以退款，或免費改搭日落船班。"
      },
      {
        "term": "pickup",
        "meaning": "接送",
        "example": "We'll take the later cruise. Is the pickup still at the hotel?",
        "translation": "我們選晚一班，還在飯店接嗎？"
      },
      {
        "term": "lobby",
        "meaning": "大廳",
        "example": "Yes, meet in the lobby at four, thirty minutes before departure.",
        "translation": "是的，四點在大廳集合，離出發還有三十分鐘。"
      },
      {
        "term": "cruise",
        "meaning": "遊船行程",
        "example": "Your cruise is cancelled. The wind is too strong today.",
        "translation": "你的遊船行程已取消。今天風太大了。"
      },
      {
        "term": "cancelled",
        "meaning": "取消",
        "example": "Your cruise is cancelled. The wind is too strong today.",
        "translation": "你的遊船行程已取消。今天風太大了。"
      },
      {
        "term": "move",
        "meaning": "移到",
        "example": "We can move you to Friday. There’s no change fee.",
        "translation": "能把行程移到星期五。免收改期費。"
      },
      {
        "term": "change fee",
        "meaning": "改期費",
        "example": "We can move you to Friday. There’s no change fee.",
        "translation": "能把行程移到星期五。免收改期費。"
      }
    ],
    "questions": [
      {
        "prompt": "旅客選了哪個方案？",
        "options": [
          "晚一班船",
          "退款",
          "隔天早班"
        ],
        "answer": 0,
        "evidence": "We'll take the later cruise. Is the pickup still at the hotel?",
        "explanation": "我們選晚一班，還在飯店接嗎？（pickup：接送）"
      },
      {
        "prompt": "幾點在飯店集合？",
        "options": [
          "三點半",
          "四點半",
          "四點"
        ],
        "answer": 2,
        "evidence": "Yes, meet in the lobby at four, thirty minutes before departure.",
        "explanation": "是的，四點在大廳集合，離出發還有三十分鐘。（lobby：大廳）"
      }
    ],
    "setting": "預訂與活動變更",
    "passage": "Our morning sailing was cancelled. What are our options?\nYou can get a refund or join the sunset cruise at no extra cost.\nWe'll take the later cruise. Is the pickup still at the hotel?\nYes, meet in the lobby at four, thirty minutes before departure.",
    "translation": "早上的船班取消了，我們有哪些選擇？\n可以退款，或免費改搭日落船班。\n我們選晚一班，還在飯店接嗎？\n是的，四點在大廳集合，離出發還有三十分鐘。",
    "phrase": "We'll take the later cruise. Is the pickup still at the hotel?",
    "phraseZh": "我們選晚一班，還在飯店接嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your cruise is cancelled. The wind is too strong today. We can move you to Friday. There’s no change fee.",
        "translation": "你的遊船行程已取消。今天風太大了。能把行程移到星期五。免收改期費。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "full refund",
              "cruise",
              "operator"
            ],
            "answer": 1,
            "evidence": "Your cruise is cancelled. The wind is too strong today.",
            "explanation": "cruise 在這裡指「遊船行程」。你的遊船行程已取消。今天風太大了。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "確認信",
              "取消",
              "改期費"
            ],
            "answer": 2,
            "evidence": "We can move you to Friday. There’s no change fee.",
            "explanation": "change fee 在這裡指「改期費」。能把行程移到星期五。免收改期費。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You can request a full refund. Please reply before the deadline. Will the operator send another confirmation email?",
        "translation": "你可以申請全額退款。請在截止時間前回覆。業者會再寄確認信嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "full refund",
              "cruise",
              "move"
            ],
            "answer": 0,
            "evidence": "You can request a full refund. Please reply before the deadline.",
            "explanation": "full refund 在這裡指「全額退款」。你可以申請全額退款。請在截止時間前回覆。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "改期費",
              "確認信",
              "截止時間"
            ],
            "answer": 1,
            "evidence": "Will the operator send another confirmation email?",
            "explanation": "confirmation email 在這裡指「確認信」。業者會再寄確認信嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We can’t sail today. If you want a refund instead of a new date, reply by five this afternoon.",
        "translation": "今天不能開船。不改期而要退款，請下午五點前回覆。",
        "questions": [
          {
            "prompt": "今天行程如何？",
            "options": [
              "停航",
              "照常",
              "延後一小時"
            ],
            "answer": 0,
            "evidence": "We can’t sail today. If you want a refund instead of a new date, reply by five this afternoon.",
            "explanation": "今天不能開船。不改期而要退款，請下午五點前回覆。"
          },
          {
            "prompt": "要求退款何時回覆？",
            "options": [
              "早上五點前",
              "下午五點前",
              "明天中午前"
            ],
            "answer": 1,
            "evidence": "We can’t sail today. If you want a refund instead of a new date, reply by five this afternoon.",
            "explanation": "今天不能開船。不改期而要退款，請下午五點前回覆。"
          }
        ]
      }
    ]
  },
  {
    "day": 64,
    "title": "爆胎、電瓶與儀表警示",
    "subtitle": "A warning on the dashboard",
    "goal": "回報儀表燈號，描述車子能否發動。",
    "words": [
      {
        "term": "warning light",
        "meaning": "警示燈",
        "example": "A red warning light came on, so we parked in a safe place.",
        "translation": "紅色警示燈亮了，我們把車停在安全的地方。"
      },
      {
        "term": "battery",
        "meaning": "電瓶",
        "example": "Does the symbol look like a battery or a tyre?",
        "translation": "圖案像電瓶還是輪胎？"
      },
      {
        "term": "flat tyre",
        "meaning": "沒氣的輪胎",
        "example": "It looks like a battery. We don't have a flat tyre.",
        "translation": "像電瓶。我們的輪胎沒有漏氣變扁。"
      },
      {
        "term": "engine",
        "meaning": "引擎",
        "example": "I'll send a mechanic. Please leave the engine off while you wait.",
        "translation": "我會派技師過去，等候時請保持熄火。"
      },
      {
        "term": "parking space",
        "meaning": "停車格",
        "example": "I’m calling about a flat tyre. The car is in a parking space.",
        "translation": "我要通報輪胎沒氣。車在停車格裡。"
      },
      {
        "term": "dashboard",
        "meaning": "儀表板",
        "example": "A warning light just came on. It’s on the dashboard.",
        "translation": "有個警示燈剛亮起。就在儀表板上。"
      },
      {
        "term": "photo",
        "meaning": "照片",
        "example": "Can I send a photo of the symbol?",
        "translation": "可以傳這個符號的照片嗎？"
      },
      {
        "term": "symbol",
        "meaning": "符號",
        "example": "Can I send a photo of the symbol?",
        "translation": "可以傳這個符號的照片嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "警示圖案像什麼？",
        "options": [
          "電瓶",
          "輪胎",
          "油箱"
        ],
        "answer": 0,
        "evidence": "It looks like a battery. We don't have a flat tyre.",
        "explanation": "像電瓶。我們的輪胎沒有漏氣變扁。（flat tyre：沒氣的輪胎）"
      },
      {
        "prompt": "這次通話中對方請旅客怎麼等？",
        "options": [
          "反覆發動",
          "繼續上路",
          "保持熄火"
        ],
        "answer": 2,
        "evidence": "I'll send a mechanic. Please leave the engine off while you wait.",
        "explanation": "我會派技師過去，等候時請保持熄火。（engine：引擎）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "A red warning light came on, so we parked in a safe place.\nDoes the symbol look like a battery or a tyre?\nIt looks like a battery. We don't have a flat tyre.\nI'll send a mechanic. Please leave the engine off while you wait.",
    "translation": "紅色警示燈亮了，我們把車停在安全的地方。\n圖案像電瓶還是輪胎？\n像電瓶。我們的輪胎沒有漏氣變扁。\n我會派技師過去，等候時請保持熄火。",
    "phrase": "A red warning light came on, so we parked in a safe place.",
    "phraseZh": "紅色警示燈亮了，我們把車停在安全的地方。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I’m calling about a flat tyre. The car is in a parking space. The engine won’t start. Could it be the battery?",
        "translation": "我要通報輪胎沒氣。車在停車格裡。引擎發不動。會是電瓶的問題嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "warning light",
              "photo",
              "flat tyre"
            ],
            "answer": 2,
            "evidence": "I’m calling about a flat tyre. The car is in a parking space.",
            "explanation": "flat tyre 在這裡指「輪胎沒氣」。我要通報輪胎沒氣。車在停車格裡。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "電瓶",
              "符號",
              "停車格"
            ],
            "answer": 0,
            "evidence": "The engine won’t start. Could it be the battery?",
            "explanation": "battery 在這裡指「電瓶」。引擎發不動。會是電瓶的問題嗎？"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "A warning light just came on. It’s on the dashboard. Can I send a photo of the symbol?",
        "translation": "有個警示燈剛亮起。就在儀表板上。可以傳這個符號的照片嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "flat tyre",
              "warning light",
              "engine"
            ],
            "answer": 1,
            "evidence": "A warning light just came on. It’s on the dashboard.",
            "explanation": "warning light 在這裡指「警示燈」。有個警示燈剛亮起。就在儀表板上。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "電瓶",
              "符號",
              "儀表板"
            ],
            "answer": 1,
            "evidence": "Can I send a photo of the symbol?",
            "explanation": "symbol 在這裡指「符號」。可以傳這個符號的照片嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The van won’t start. We’re outside a yellow café and the lights are still on.",
        "translation": "廂型車發不動。我們在黃色咖啡館外，車燈還亮著。",
        "questions": [
          {
            "prompt": "車子怎麼了？",
            "options": [
              "發不動",
              "爆胎",
              "車門打不開"
            ],
            "answer": 0,
            "evidence": "The van won’t start. We’re outside a yellow café and the lights are still on.",
            "explanation": "廂型車發不動。我們在黃色咖啡館外，車燈還亮著。"
          },
          {
            "prompt": "附近有什麼地標？",
            "options": [
              "紅色旅館",
              "黃色咖啡館",
              "藍色車站"
            ],
            "answer": 1,
            "evidence": "The van won’t start. We’re outside a yellow café and the lights are still on.",
            "explanation": "廂型車發不動。我們在黃色咖啡館外，車燈還亮著。"
          }
        ]
      }
    ]
  },
  {
    "day": 65,
    "title": "聯絡租車道路救援",
    "subtitle": "Calling for help",
    "goal": "打電話報出租車資料，問救援要等多久。",
    "words": [
      {
        "term": "roadside assistance",
        "meaning": "道路救援",
        "example": "Is this roadside assistance? Our rental car won't start.",
        "translation": "這是道路救援嗎？我們的租車發不動。"
      },
      {
        "term": "registration number",
        "meaning": "車牌號碼",
        "example": "Yes. Can I have your registration number and exact location?",
        "translation": "是的，請告訴我車牌號碼和確切位置。"
      },
      {
        "term": "wait time",
        "meaning": "等候時間",
        "example": "We're at the motel. The plate is KLM six two one. What's the wait time?",
        "translation": "在汽車旅館，車牌 KLM621。要等多久？"
      },
      {
        "term": "technician",
        "meaning": "技師",
        "example": "A technician should reach you in about forty minutes.",
        "translation": "技師大約四十分鐘後能到。"
      },
      {
        "term": "contract number",
        "meaning": "合約號碼",
        "example": "You’ve reached roadside assistance. May I have your contract number?",
        "translation": "這裡是道路救援。請提供合約號碼。"
      },
      {
        "term": "mechanic",
        "meaning": "技師",
        "example": "I’ll send a mechanic. The estimated arrival time is three.",
        "translation": "我會派技師過去。預計抵達時間是三點。"
      },
      {
        "term": "arrival time",
        "meaning": "抵達時間",
        "example": "I’ll send a mechanic. The estimated arrival time is three.",
        "translation": "我會派技師過去。預計抵達時間是三點。"
      },
      {
        "term": "tow truck",
        "meaning": "拖吊車",
        "example": "We’ve booked a tow truck. The driver will call back shortly.",
        "translation": "已安排拖吊車。司機稍後會回電。"
      }
    ],
    "questions": [
      {
        "prompt": "除了位置還要提供什麼？",
        "options": [
          "房價",
          "車牌",
          "航班"
        ],
        "answer": 1,
        "evidence": "Yes. Can I have your registration number and exact location?",
        "explanation": "是的，請告訴我車牌號碼和確切位置。（registration number：車牌號碼）"
      },
      {
        "prompt": "預計要等多久？",
        "options": [
          "兩小時",
          "四十分鐘",
          "十四分鐘"
        ],
        "answer": 1,
        "evidence": "A technician should reach you in about forty minutes.",
        "explanation": "技師大約四十分鐘後能到。（technician：技師）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "Is this roadside assistance? Our rental car won't start.\nYes. Can I have your registration number and exact location?\nWe're at the motel. The plate is KLM six two one. What's the wait time?\nA technician should reach you in about forty minutes.",
    "translation": "這是道路救援嗎？我們的租車發不動。\n是的，請告訴我車牌號碼和確切位置。\n在汽車旅館，車牌 KLM621。要等多久？\n技師大約四十分鐘後能到。",
    "phrase": "Is this roadside assistance? Our rental car won't start.",
    "phraseZh": "這是道路救援嗎？我們的租車發不動。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "You’ve reached roadside assistance. May I have your contract number? I’ll send a mechanic. The estimated arrival time is three.",
        "translation": "這裡是道路救援。請提供合約號碼。我會派技師過去。預計抵達時間是三點。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "roadside assistance",
              "tow truck",
              "replacement car"
            ],
            "answer": 0,
            "evidence": "You’ve reached roadside assistance. May I have your contract number?",
            "explanation": "roadside assistance 在這裡指「道路救援」。這裡是道路救援。請提供合約號碼。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "抵達時間",
              "維修",
              "合約號碼"
            ],
            "answer": 0,
            "evidence": "I’ll send a mechanic. The estimated arrival time is three.",
            "explanation": "arrival time 在這裡指「抵達時間」。我會派技師過去。預計抵達時間是三點。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ve booked a tow truck. The driver will call back shortly. Is a replacement car available during the repair?",
        "translation": "已安排拖吊車。司機稍後會回電。維修期間有替代車輛嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "roadside assistance",
              "tow truck",
              "mechanic"
            ],
            "answer": 1,
            "evidence": "We’ve booked a tow truck. The driver will call back shortly.",
            "explanation": "tow truck 在這裡指「拖吊車」。已安排拖吊車。司機稍後會回電。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "抵達時間",
              "回電",
              "維修"
            ],
            "answer": 2,
            "evidence": "Is a replacement car available during the repair?",
            "explanation": "repair 在這裡指「維修」。維修期間有替代車輛嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The truck is coming from town. It should arrive in forty minutes, and the driver will ring you first.",
        "translation": "拖吊車從鎮上過來。約四十分鐘到，司機會先打電話。",
        "questions": [
          {
            "prompt": "預計多久到？",
            "options": [
              "十四分鐘",
              "四十分鐘",
              "四分鐘"
            ],
            "answer": 1,
            "evidence": "The truck is coming from town. It should arrive in forty minutes, and the driver will ring you first.",
            "explanation": "拖吊車從鎮上過來。約四十分鐘到，司機會先打電話。"
          },
          {
            "prompt": "司機會先做什麼？",
            "options": [
              "寄電郵",
              "發帳單",
              "打電話"
            ],
            "answer": 2,
            "evidence": "The truck is coming from town. It should arrive in forty minutes, and the driver will ring you first.",
            "explanation": "拖吊車從鎮上過來。約四十分鐘到，司機會先打電話。"
          }
        ]
      }
    ]
  },
  {
    "day": 66,
    "title": "描述位置與行進方向",
    "subtitle": "Pinpointing the car",
    "goal": "說清行進方向、相對位置和附近地標。",
    "words": [
      {
        "term": "south",
        "meaning": "往南",
        "example": "We're heading south towards Timaru on State Highway One.",
        "translation": "我們在一號公路往南，朝提馬魯方向走。"
      },
      {
        "term": "landmark",
        "meaning": "地標",
        "example": "Can you see a landmark or a road sign nearby?",
        "translation": "附近看得到地標或路標嗎？"
      },
      {
        "term": "rest area",
        "meaning": "休息區",
        "example": "We're in a rest area just before the railway bridge.",
        "translation": "我們在鐵路橋前的休息區。"
      },
      {
        "term": "location pin",
        "meaning": "定位標記",
        "example": "Thanks. Could you share a location pin from your phone too?",
        "translation": "謝謝，還能用手機分享定位嗎？"
      },
      {
        "term": "north",
        "meaning": "北方",
        "example": "We’re heading north. We just passed a petrol station.",
        "translation": "我們往北方走。剛經過加油站。"
      },
      {
        "term": "petrol station",
        "meaning": "加油站",
        "example": "We’re heading north. We just passed a petrol station.",
        "translation": "我們往北方走。剛經過加油站。"
      },
      {
        "term": "bridge",
        "meaning": "橋",
        "example": "I can see a bridge from here. There’s a river below us.",
        "translation": "我能看見一座橋。下方有條河流。"
      },
      {
        "term": "river",
        "meaning": "河流",
        "example": "I can see a bridge from here. There’s a river below us.",
        "translation": "我能看見一座橋。下方有條河流。"
      }
    ],
    "questions": [
      {
        "prompt": "車子原本往哪走？",
        "options": [
          "北方",
          "西方",
          "南方"
        ],
        "answer": 2,
        "evidence": "We're heading south towards Timaru on State Highway One.",
        "explanation": "我們在一號公路往南，朝提馬魯方向走。（south：往南）"
      },
      {
        "prompt": "休息區和橋的相對位置？",
        "options": [
          "過橋前",
          "過橋後",
          "橋上"
        ],
        "answer": 0,
        "evidence": "We're in a rest area just before the railway bridge.",
        "explanation": "我們在鐵路橋前的休息區。（rest area：休息區）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "We're heading south towards Timaru on State Highway One.\nCan you see a landmark or a road sign nearby?\nWe're in a rest area just before the railway bridge.\nThanks. Could you share a location pin from your phone too?",
    "translation": "我們在一號公路往南，朝提馬魯方向走。\n附近看得到地標或路標嗎？\n我們在鐵路橋前的休息區。\n謝謝，還能用手機分享定位嗎？",
    "phrase": "We're in a rest area just before the railway bridge.",
    "phraseZh": "我們在鐵路橋前的休息區。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We’re heading north. We just passed a petrol station. I can see a bridge from here. There’s a river below us.",
        "translation": "我們往北方走。剛經過加油站。我能看見一座橋。下方有條河流。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "north",
              "landmark",
              "current location"
            ],
            "answer": 0,
            "evidence": "We’re heading north. We just passed a petrol station.",
            "explanation": "north 在這裡指「北方」。我們往北方走。剛經過加油站。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "地圖定位點",
              "河流",
              "加油站"
            ],
            "answer": 1,
            "evidence": "I can see a bridge from here. There’s a river below us.",
            "explanation": "river 在這裡指「河流」。我能看見一座橋。下方有條河流。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The nearest landmark is a red barn. It’s beside the highway. Can I share my current location with a map pin?",
        "translation": "最近的地標是紅色穀倉。就在公路旁。可以用地圖定位點分享目前位置嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "north",
              "bridge",
              "landmark"
            ],
            "answer": 2,
            "evidence": "The nearest landmark is a red barn. It’s beside the highway.",
            "explanation": "landmark 在這裡指「地標」。最近的地標是紅色穀倉。就在公路旁。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "地圖定位點",
              "河流",
              "公路"
            ],
            "answer": 0,
            "evidence": "Can I share my current location with a map pin?",
            "explanation": "map pin 在這裡指「地圖定位點」。可以用地圖定位點分享目前位置嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’re south of the bridge, near a farm gate. I can see the number fifty on the letterbox.",
        "translation": "我們在橋南邊的農場入口附近。信箱上寫著五十號。",
        "questions": [
          {
            "prompt": "人在橋的哪一側？",
            "options": [
              "北邊",
              "南邊",
              "東邊"
            ],
            "answer": 1,
            "evidence": "We’re south of the bridge, near a farm gate. I can see the number fifty on the letterbox.",
            "explanation": "我們在橋南邊的農場入口附近。信箱上寫著五十號。"
          },
          {
            "prompt": "信箱號碼多少？",
            "options": [
              "五十",
              "十五",
              "五"
            ],
            "answer": 0,
            "evidence": "We’re south of the bridge, near a farm gate. I can see the number fifty on the letterbox.",
            "explanation": "我們在橋南邊的農場入口附近。信箱上寫著五十號。"
          }
        ]
      }
    ]
  },
  {
    "day": 67,
    "title": "描述簡單症狀與求醫需求",
    "subtitle": "At a clinic",
    "goal": "說出症狀、開始時間和看診需求。",
    "words": [
      {
        "term": "sore throat",
        "meaning": "喉嚨痛",
        "example": "I'd like to see a doctor. I've had a sore throat since yesterday.",
        "translation": "我想看醫生，從昨天開始喉嚨痛。"
      },
      {
        "term": "fever",
        "meaning": "發燒",
        "example": "Have you had a fever as well?",
        "translation": "你也有發燒嗎？"
      },
      {
        "term": "appointment",
        "meaning": "預約時段",
        "example": "Yes, since last night. Is there an appointment today?",
        "translation": "有，從昨晚開始。今天還有看診時段嗎？"
      },
      {
        "term": "register",
        "meaning": "登記",
        "example": "There's a slot at three. Please arrive early to register.",
        "translation": "三點有空檔，請提早來登記。"
      },
      {
        "term": "clinic",
        "meaning": "診所",
        "example": "I’d like an appointment today. Is the clinic open?",
        "translation": "我想今天預約看診。診所有開嗎？"
      },
      {
        "term": "cough",
        "meaning": "咳嗽",
        "example": "I have a sore throat. I’ve also had a cough since Monday.",
        "translation": "我喉嚨痛。從星期一起也有咳嗽。"
      },
      {
        "term": "dizzy",
        "meaning": "頭暈",
        "example": "I feel dizzy when I stand up. I have a headache too.",
        "translation": "我站起來會頭暈。也有頭痛。"
      },
      {
        "term": "headache",
        "meaning": "頭痛",
        "example": "I feel dizzy when I stand up. I have a headache too.",
        "translation": "我站起來會頭暈。也有頭痛。"
      }
    ],
    "questions": [
      {
        "prompt": "發燒從什麼時候開始？",
        "options": [
          "上週",
          "今天中午",
          "昨晚"
        ],
        "answer": 2,
        "evidence": "Yes, since last night. Is there an appointment today?",
        "explanation": "有，從昨晚開始。今天還有看診時段嗎？（appointment：預約時段）"
      },
      {
        "prompt": "三點前要先做什麼？",
        "options": [
          "到診所登記",
          "去藥局領藥",
          "打電話取消"
        ],
        "answer": 0,
        "evidence": "There's a slot at three. Please arrive early to register.",
        "explanation": "三點有空檔，請提早來登記。（register：登記）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "I'd like to see a doctor. I've had a sore throat since yesterday.\nHave you had a fever as well?\nYes, since last night. Is there an appointment today?\nThere's a slot at three. Please arrive early to register.",
    "translation": "我想看醫生，從昨天開始喉嚨痛。\n你也有發燒嗎？\n有，從昨晚開始。今天還有看診時段嗎？\n三點有空檔，請提早來登記。",
    "phrase": "I'd like to see a doctor. I've had a sore throat since yesterday.",
    "phraseZh": "我想看醫生，從昨天開始喉嚨痛。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I’d like an appointment today. Is the clinic open? I have a sore throat. I’ve also had a cough since Monday.",
        "translation": "我想今天預約看診。診所有開嗎？我喉嚨痛。從星期一起也有咳嗽。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "dizzy",
              "appointment",
              "doctor"
            ],
            "answer": 1,
            "evidence": "I’d like an appointment today. Is the clinic open?",
            "explanation": "appointment 在這裡指「預約看診」。我想今天預約看診。診所有開嗎？"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "口譯員",
              "咳嗽",
              "診所"
            ],
            "answer": 1,
            "evidence": "I have a sore throat. I’ve also had a cough since Monday.",
            "explanation": "cough 在這裡指「咳嗽」。我喉嚨痛。從星期一起也有咳嗽。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "I feel dizzy when I stand up. I have a headache too. Could I see a doctor with an interpreter?",
        "translation": "我站起來會頭暈。也有頭痛。能讓我看醫生時有口譯員陪同嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "dizzy",
              "appointment",
              "sore throat"
            ],
            "answer": 0,
            "evidence": "I feel dizzy when I stand up. I have a headache too.",
            "explanation": "dizzy 在這裡指「頭暈」。我站起來會頭暈。也有頭痛。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "口譯員",
              "咳嗽",
              "頭痛"
            ],
            "answer": 0,
            "evidence": "Could I see a doctor with an interpreter?",
            "explanation": "interpreter 在這裡指「口譯員」。能讓我看醫生時有口譯員陪同嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Our next appointment is at two. Please come ten minutes early to fill in a form.",
        "translation": "下一個看診時段是兩點。請提早十分鐘來填表。",
        "questions": [
          {
            "prompt": "約診是幾點？",
            "options": [
              "一點五十分",
              "兩點十分",
              "兩點"
            ],
            "answer": 2,
            "evidence": "Our next appointment is at two. Please come ten minutes early to fill in a form.",
            "explanation": "下一個看診時段是兩點。請提早十分鐘來填表。"
          },
          {
            "prompt": "為何提早到？",
            "options": [
              "填表",
              "領藥",
              "排隊付款"
            ],
            "answer": 0,
            "evidence": "Our next appointment is at two. Please come ten minutes early to fill in a form.",
            "explanation": "下一個看診時段是兩點。請提早十分鐘來填表。"
          }
        ]
      }
    ]
  },
  {
    "day": 68,
    "title": "向藥師說明需求與過敏史",
    "subtitle": "Talking to a pharmacist",
    "goal": "主動說明過敏史和正在服用的藥物。",
    "words": [
      {
        "term": "pharmacist",
        "meaning": "藥師",
        "example": "Could I speak to the pharmacist about something for a cough?",
        "translation": "可以請教藥師咳嗽用藥嗎？"
      },
      {
        "term": "allergic to",
        "meaning": "對某物過敏",
        "example": "Certainly. Are you allergic to any medicines?",
        "translation": "當然。你對任何藥物過敏嗎？"
      },
      {
        "term": "medication list",
        "meaning": "用藥清單",
        "example": "I'm allergic to penicillin. Here's my current medication list.",
        "translation": "我對青黴素過敏，這是目前的用藥清單。"
      },
      {
        "term": "interactions",
        "meaning": "交互作用",
        "example": "Thank you. I'll check for possible interactions before we discuss options.",
        "translation": "謝謝，我先確認可能的交互作用，再討論選項。"
      },
      {
        "term": "pharmacy",
        "meaning": "藥局",
        "example": "Welcome to the pharmacy. Our pharmacist will be with you soon.",
        "translation": "歡迎來到藥局。藥師很快就來。"
      },
      {
        "term": "allergies",
        "meaning": "過敏史",
        "example": "Please list your allergies. Include any reactions to medicine.",
        "translation": "請列出過敏史。包括對藥物的反應。"
      },
      {
        "term": "medicine",
        "meaning": "藥物",
        "example": "Please list your allergies. Include any reactions to medicine.",
        "translation": "請列出過敏史。包括對藥物的反應。"
      },
      {
        "term": "prescription",
        "meaning": "處方箋",
        "example": "I have a prescription from home. The label is in Chinese.",
        "translation": "我有從家鄉帶來的處方箋。標籤是中文的。"
      }
    ],
    "questions": [
      {
        "prompt": "顧客對什麼過敏？",
        "options": [
          "花生",
          "青黴素",
          "牛奶"
        ],
        "answer": 1,
        "evidence": "I'm allergic to penicillin. Here's my current medication list.",
        "explanation": "我對青黴素過敏，這是目前的用藥清單。（medication list：用藥清單）"
      },
      {
        "prompt": "藥師會先確認什麼？",
        "options": [
          "藥物交互作用",
          "付款方式",
          "門診時間"
        ],
        "answer": 0,
        "evidence": "Thank you. I'll check for possible interactions before we discuss options.",
        "explanation": "謝謝，我先確認可能的交互作用，再討論選項。（interactions：交互作用）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "Could I speak to the pharmacist about something for a cough?\nCertainly. Are you allergic to any medicines?\nI'm allergic to penicillin. Here's my current medication list.\nThank you. I'll check for possible interactions before we discuss options.",
    "translation": "可以請教藥師咳嗽用藥嗎？\n當然。你對任何藥物過敏嗎？\n我對青黴素過敏，這是目前的用藥清單。\n謝謝，我先確認可能的交互作用，再討論選項。",
    "phrase": "I'm allergic to penicillin. Here's my current medication list.",
    "phraseZh": "我對青黴素過敏，這是目前的用藥清單。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Welcome to the pharmacy. Our pharmacist will be with you soon. Please list your allergies. Include any reactions to medicine.",
        "translation": "歡迎來到藥局。藥師很快就來。請列出過敏史。包括對藥物的反應。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "prescription",
              "pharmacy",
              "instructions"
            ],
            "answer": 1,
            "evidence": "Welcome to the pharmacy. Our pharmacist will be with you soon.",
            "explanation": "pharmacy 在這裡指「藥局」。歡迎來到藥局。藥師很快就來。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "副作用",
              "藥師",
              "藥物"
            ],
            "answer": 2,
            "evidence": "Please list your allergies. Include any reactions to medicine.",
            "explanation": "medicine 在這裡指「藥物」。請列出過敏史。包括對藥物的反應。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "I have a prescription from home. The label is in Chinese. Could you explain the instructions and possible side effects?",
        "translation": "我有從家鄉帶來的處方箋。標籤是中文的。能解釋使用說明和可能的副作用嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "prescription",
              "pharmacy",
              "allergies"
            ],
            "answer": 0,
            "evidence": "I have a prescription from home. The label is in Chinese.",
            "explanation": "prescription 在這裡指「處方箋」。我有從家鄉帶來的處方箋。標籤是中文的。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "藥物",
              "副作用",
              "標籤"
            ],
            "answer": 1,
            "evidence": "Could you explain the instructions and possible side effects?",
            "explanation": "side effects 在這裡指「副作用」。能解釋使用說明和可能的副作用嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "I’ve forgotten the name of the medicine. I have a photo of the box on my phone, though.",
        "translation": "我忘了藥名。不過手機裡有藥盒照片。",
        "questions": [
          {
            "prompt": "忘記什麼？",
            "options": [
              "藥名",
              "電話",
              "日期"
            ],
            "answer": 0,
            "evidence": "I’ve forgotten the name of the medicine. I have a photo of the box on my phone, though.",
            "explanation": "我忘了藥名。不過手機裡有藥盒照片。"
          },
          {
            "prompt": "手機裡有什麼？",
            "options": [
              "診所地址",
              "藥盒照片",
              "付款收據"
            ],
            "answer": 1,
            "evidence": "I’ve forgotten the name of the medicine. I have a photo of the box on my phone, though.",
            "explanation": "我忘了藥名。不過手機裡有藥盒照片。"
          }
        ]
      }
    ]
  },
  {
    "day": 69,
    "title": "緊急求助與說明所在位置",
    "subtitle": "An emergency call",
    "goal": "模擬紐西蘭緊急電話 111，先說所需服務與位置。",
    "words": [
      {
        "term": "Ambulance",
        "meaning": "救護車",
        "example": "Ambulance, please. A cyclist has fallen and needs urgent help.",
        "translation": "請派救護車，有位自行車騎士摔倒，急需協助。"
      },
      {
        "term": "address",
        "meaning": "地址",
        "example": "What is the exact address of the emergency?",
        "translation": "事發的確切地址在哪裡？"
      },
      {
        "term": "entrance",
        "meaning": "入口",
        "example": "We're outside the main entrance to the library at twelve Lake Road in Wānaka.",
        "translation": "我們在瓦納卡湖路十二號圖書館的正門外。"
      },
      {
        "term": "stay on the line",
        "meaning": "不要掛斷",
        "example": "Please stay on the line and answer my questions.",
        "translation": "請保持通話並回答我的問題。"
      },
      {
        "term": "accident",
        "meaning": "事故",
        "example": "There’s been an accident. We need an ambulance.",
        "translation": "發生了事故。我們需要救護車。"
      },
      {
        "term": "ambulance",
        "meaning": "救護車",
        "example": "There’s been an accident. We need an ambulance.",
        "translation": "發生了事故。我們需要救護車。"
      },
      {
        "term": "injured",
        "meaning": "受傷",
        "example": "Two people are injured. Both are awake.",
        "translation": "兩人受傷。兩人都醒著。"
      },
      {
        "term": "awake",
        "meaning": "醒著",
        "example": "Two people are injured. Both are awake.",
        "translation": "兩人受傷。兩人都醒著。"
      }
    ],
    "questions": [
      {
        "prompt": "來電者需要哪項服務？",
        "options": [
          "計程車",
          "租車救援",
          "救護車"
        ],
        "answer": 2,
        "evidence": "Ambulance, please. A cyclist has fallen and needs urgent help.",
        "explanation": "請派救護車，有位自行車騎士摔倒，急需協助。（Ambulance：救護車）"
      },
      {
        "prompt": "接線人員要求來電者做什麼？",
        "options": [
          "立刻掛斷",
          "改傳郵件",
          "保持通話"
        ],
        "answer": 2,
        "evidence": "Please stay on the line and answer my questions.",
        "explanation": "請保持通話並回答我的問題。（stay on the line：不要掛斷）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "Ambulance, please. A cyclist has fallen and needs urgent help.\nWhat is the exact address of the emergency?\nWe're outside the main entrance to the library at twelve Lake Road in Wānaka.\nPlease stay on the line and answer my questions.",
    "translation": "請派救護車，有位自行車騎士摔倒，急需協助。\n事發的確切地址在哪裡？\n我們在瓦納卡湖路十二號圖書館的正門外。\n請保持通話並回答我的問題。",
    "phrase": "We're outside the main entrance to the library at twelve Lake Road in Wānaka.",
    "phraseZh": "我們在瓦納卡湖路十二號圖書館的正門外。",
    "note": "紐西蘭緊急電話為 111。這是模擬對話，請勿撥號練習。遇到緊急狀況時請提供真實位置，並依接線人員指示行動。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "There’s been an accident. We need an ambulance. Two people are injured. Both are awake.",
        "translation": "發生了事故。我們需要救護車。兩人受傷。兩人都醒著。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "main gate",
              "repeat",
              "accident"
            ],
            "answer": 2,
            "evidence": "There’s been an accident. We need an ambulance.",
            "explanation": "accident 在這裡指「事故」。發生了事故。我們需要救護車。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "醒著",
              "緊急救援單位",
              "救護車"
            ],
            "answer": 0,
            "evidence": "Two people are injured. Both are awake.",
            "explanation": "awake 在這裡指「醒著」。兩人受傷。兩人都醒著。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’re outside the main gate. You’ll see a yellow fence. Could you repeat the address for the emergency services?",
        "translation": "我們在大門外。你會看見黃色圍欄。能向緊急救援單位再重複一次地址嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "accident",
              "main gate",
              "injured"
            ],
            "answer": 1,
            "evidence": "We’re outside the main gate. You’ll see a yellow fence.",
            "explanation": "main gate 在這裡指「大門」。我們在大門外。你會看見黃色圍欄。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "醒著",
              "緊急救援單位",
              "圍欄"
            ],
            "answer": 1,
            "evidence": "Could you repeat the address for the emergency services?",
            "explanation": "emergency services 在這裡指「緊急救援單位」。能向緊急救援單位再重複一次地址嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We need help at the sports centre. We’re beside the pool, not at the main entrance.",
        "translation": "體育中心有人需要幫忙。我們在泳池邊，不在正門。",
        "questions": [
          {
            "prompt": "哪個場所需要幫忙？",
            "options": [
              "體育中心",
              "學校",
              "旅館"
            ],
            "answer": 0,
            "evidence": "We need help at the sports centre. We’re beside the pool, not at the main entrance.",
            "explanation": "體育中心有人需要幫忙。我們在泳池邊，不在正門。"
          },
          {
            "prompt": "人在哪裡？",
            "options": [
              "正門",
              "泳池旁",
              "停車場"
            ],
            "answer": 1,
            "evidence": "We need help at the sports centre. We’re beside the pool, not at the main entrance.",
            "explanation": "體育中心有人需要幫忙。我們在泳池邊，不在正門。"
          }
        ]
      }
    ]
  },
  {
    "day": 70,
    "title": "週複習：把狀況說清楚",
    "subtitle": "Describing a breakdown",
    "goal": "分辨人員安全與車況，依序回報位置和需求。",
    "words": [
      {
        "term": "injured",
        "meaning": "受傷的",
        "example": "Is anyone injured, or do you just need roadside assistance?",
        "translation": "有人受傷嗎？還是只需要道路救援？"
      },
      {
        "term": "flat tyre",
        "meaning": "沒氣的輪胎",
        "example": "Nobody's hurt. We have a flat tyre at the lakeside rest area.",
        "translation": "沒有人受傷。我們在湖邊休息區，輪胎沒氣了。"
      },
      {
        "term": "direction",
        "meaning": "方向",
        "example": "Which direction were you travelling in before you stopped?",
        "translation": "停車前你們往哪個方向走？"
      },
      {
        "term": "technician",
        "meaning": "技師",
        "example": "We were heading north. Can you send a technician to the south entrance?",
        "translation": "我們原本往北走。能請技師來南入口嗎？"
      },
      {
        "term": "petrol station",
        "meaning": "加油站",
        "example": "We have a flat tyre. We’re near a petrol station.",
        "translation": "我們的輪胎沒氣了。人在加油站附近。"
      },
      {
        "term": "roadside assistance",
        "meaning": "道路救援",
        "example": "I’ve called roadside assistance. A mechanic is coming.",
        "translation": "我聯絡了道路救援。技師正在路上。"
      },
      {
        "term": "mechanic",
        "meaning": "技師",
        "example": "I’ve called roadside assistance. A mechanic is coming.",
        "translation": "我聯絡了道路救援。技師正在路上。"
      },
      {
        "term": "dizzy",
        "meaning": "頭暈",
        "example": "My friend feels dizzy. We’d like to find a clinic.",
        "translation": "朋友覺得頭暈。我們想找診所。"
      }
    ],
    "questions": [
      {
        "prompt": "這次需要處理什麼？",
        "options": [
          "乘客受傷",
          "電瓶故障",
          "輪胎沒氣"
        ],
        "answer": 2,
        "evidence": "Nobody's hurt. We have a flat tyre at the lakeside rest area.",
        "explanation": "沒有人受傷。我們在湖邊休息區，輪胎沒氣了。（flat tyre：沒氣的輪胎）"
      },
      {
        "prompt": "請技師到哪裡會合？",
        "options": [
          "湖中央",
          "南入口",
          "北入口"
        ],
        "answer": 1,
        "evidence": "We were heading north. Can you send a technician to the south entrance?",
        "explanation": "我們原本往北走。能請技師來南入口嗎？（technician：技師）"
      }
    ],
    "setting": "車況、求助與身體不適",
    "passage": "Is anyone injured, or do you just need roadside assistance?\nNobody's hurt. We have a flat tyre at the lakeside rest area.\nWhich direction were you travelling in before you stopped?\nWe were heading north. Can you send a technician to the south entrance?",
    "translation": "有人受傷嗎？還是只需要道路救援？\n沒有人受傷。我們在湖邊休息區，輪胎沒氣了。\n停車前你們往哪個方向走？\n我們原本往北走。能請技師來南入口嗎？",
    "phrase": "We were heading north. Can you send a technician to the south entrance?",
    "phraseZh": "我們原本往北走。能請技師來南入口嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We have a flat tyre. We’re near a petrol station. I’ve called roadside assistance. A mechanic is coming.",
        "translation": "我們的輪胎沒氣了。人在加油站附近。我聯絡了道路救援。技師正在路上。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "flat tyre",
              "dizzy",
              "current location"
            ],
            "answer": 0,
            "evidence": "We have a flat tyre. We’re near a petrol station.",
            "explanation": "flat tyre 在這裡指「輪胎沒氣」。我們的輪胎沒氣了。人在加油站附近。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "技師",
              "醫生",
              "加油站"
            ],
            "answer": 0,
            "evidence": "I’ve called roadside assistance. A mechanic is coming.",
            "explanation": "mechanic 在這裡指「技師」。我聯絡了道路救援。技師正在路上。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "My friend feels dizzy. We’d like to find a clinic. Could you send our current location to the doctor?",
        "translation": "朋友覺得頭暈。我們想找診所。能把目前位置傳給醫生嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "flat tyre",
              "dizzy",
              "roadside assistance"
            ],
            "answer": 1,
            "evidence": "My friend feels dizzy. We’d like to find a clinic.",
            "explanation": "dizzy 在這裡指「頭暈」。朋友覺得頭暈。我們想找診所。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "技師",
              "診所",
              "醫生"
            ],
            "answer": 2,
            "evidence": "Could you send our current location to the doctor?",
            "explanation": "doctor 在這裡指「醫生」。能把目前位置傳給醫生嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "My friend hurt her ankle. We’re in the visitor centre near the front desk, and she needs help.",
        "translation": "朋友腳踝受傷。我們在遊客中心櫃檯附近，她需要幫忙。",
        "questions": [
          {
            "prompt": "哪裡受傷？",
            "options": [
              "手腕",
              "腳踝",
              "膝蓋"
            ],
            "answer": 1,
            "evidence": "My friend hurt her ankle. We’re in the visitor centre near the front desk, and she needs help.",
            "explanation": "朋友腳踝受傷。我們在遊客中心櫃檯附近，她需要幫忙。"
          },
          {
            "prompt": "目前在哪裡？",
            "options": [
              "步道入口",
              "旅館外",
              "遊客中心內"
            ],
            "answer": 2,
            "evidence": "My friend hurt her ankle. We’re in the visitor centre near the front desk, and she needs help.",
            "explanation": "朋友腳踝受傷。我們在遊客中心櫃檯附近，她需要幫忙。"
          }
        ]
      }
    ]
  },
  {
    "day": 71,
    "title": "行李未到與行李服務櫃檯",
    "subtitle": "A missing suitcase",
    "goal": "描述未到的行李，拿到可追蹤的案件編號。",
    "words": [
      {
        "term": "carousel",
        "meaning": "行李轉盤",
        "example": "My suitcase hasn't come off the carousel. Where do I report it?",
        "translation": "轉盤上一直沒看到我的行李箱，要去哪裡通報？"
      },
      {
        "term": "bag tag",
        "meaning": "行李條",
        "example": "At baggage services. Please show your bag tag and describe the case.",
        "translation": "請到行李服務櫃檯。出示行李條並描述箱子。"
      },
      {
        "term": "hard-shell",
        "meaning": "硬殼的",
        "example": "It's a green hard-shell suitcase with a yellow ribbon.",
        "translation": "是綁著黃緞帶的綠色硬殼行李箱。"
      },
      {
        "term": "file reference",
        "meaning": "案件編號",
        "example": "Here's your file reference. Use it to track your bag online.",
        "translation": "這是案件編號，可以用它上網追蹤行李。"
      },
      {
        "term": "checked baggage",
        "meaning": "託運行李",
        "example": "Your checked baggage hasn’t arrived. Please visit the baggage office.",
        "translation": "你的託運行李還沒到。請前往行李服務處。"
      },
      {
        "term": "baggage office",
        "meaning": "行李服務處",
        "example": "Your checked baggage hasn’t arrived. Please visit the baggage office.",
        "translation": "你的託運行李還沒到。請前往行李服務處。"
      },
      {
        "term": "describe",
        "meaning": "描述",
        "example": "Please describe your bag. Does it have a strap around it?",
        "translation": "請描述你的行李。外面有束帶嗎？"
      },
      {
        "term": "strap",
        "meaning": "束帶",
        "example": "Please describe your bag. Does it have a strap around it?",
        "translation": "請描述你的行李。外面有束帶嗎？"
      }
    ],
    "questions": [
      {
        "prompt": "行李箱本身是什麼顏色？",
        "options": [
          "黑色",
          "黃色",
          "綠色"
        ],
        "answer": 2,
        "evidence": "It's a green hard-shell suitcase with a yellow ribbon.",
        "explanation": "是綁著黃緞帶的綠色硬殼行李箱。（hard-shell：硬殼的）"
      },
      {
        "prompt": "要用什麼在線上追蹤？",
        "options": [
          "案件編號",
          "護照號碼",
          "房號"
        ],
        "answer": 0,
        "evidence": "Here's your file reference. Use it to track your bag online.",
        "explanation": "這是案件編號，可以用它上網追蹤行李。（file reference：案件編號）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "My suitcase hasn't come off the carousel. Where do I report it?\nAt baggage services. Please show your bag tag and describe the case.\nIt's a green hard-shell suitcase with a yellow ribbon.\nHere's your file reference. Use it to track your bag online.",
    "translation": "轉盤上一直沒看到我的行李箱，要去哪裡通報？\n請到行李服務櫃檯。出示行李條並描述箱子。\n是綁著黃緞帶的綠色硬殼行李箱。\n這是案件編號，可以用它上網追蹤行李。",
    "phrase": "It's a green hard-shell suitcase with a yellow ribbon.",
    "phraseZh": "是綁著黃緞帶的綠色硬殼行李箱。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your checked baggage hasn’t arrived. Please visit the baggage office. Please describe your bag. Does it have a strap around it?",
        "translation": "你的託運行李還沒到。請前往行李服務處。請描述你的行李。外面有束帶嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "checked baggage",
              "delivery",
              "track my bag"
            ],
            "answer": 0,
            "evidence": "Your checked baggage hasn’t arrived. Please visit the baggage office.",
            "explanation": "checked baggage 在這裡指「託運行李」。你的託運行李還沒到。請前往行李服務處。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "案件編號",
              "束帶",
              "行李服務處"
            ],
            "answer": 1,
            "evidence": "Please describe your bag. Does it have a strap around it?",
            "explanation": "strap 在這裡指「束帶」。請描述你的行李。外面有束帶嗎？"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ll arrange delivery. Write your hotel name on this form. Can I track my bag using this file number?",
        "translation": "我們會安排配送。請在這份表格寫上旅館名稱。能用這個案件編號來追蹤行李嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "checked baggage",
              "describe",
              "delivery"
            ],
            "answer": 2,
            "evidence": "We’ll arrange delivery. Write your hotel name on this form.",
            "explanation": "delivery 在這裡指「配送」。我們會安排配送。請在這份表格寫上旅館名稱。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "案件編號",
              "束帶",
              "表格"
            ],
            "answer": 0,
            "evidence": "Can I track my bag using this file number?",
            "explanation": "file number 在這裡指「案件編號」。能用這個案件編號來追蹤行李嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your suitcase arrived this morning. We’ll deliver it after six, so please tell the hotel staff.",
        "translation": "行李箱今早到了。六點後配送，請告知旅館人員。",
        "questions": [
          {
            "prompt": "何時配送？",
            "options": [
              "上午",
              "六點後",
              "中午"
            ],
            "answer": 1,
            "evidence": "Your suitcase arrived this morning. We’ll deliver it after six, so please tell the hotel staff.",
            "explanation": "行李箱今早到了。六點後配送，請告知旅館人員。"
          },
          {
            "prompt": "要通知誰？",
            "options": [
              "旅館人員",
              "司機",
              "航空公司"
            ],
            "answer": 0,
            "evidence": "Your suitcase arrived this morning. We’ll deliver it after six, so please tell the hotel staff.",
            "explanation": "行李箱今早到了。六點後配送，請告知旅館人員。"
          }
        ]
      }
    ]
  },
  {
    "day": 72,
    "title": "找不到預訂與出示確認信",
    "subtitle": "No record of the booking",
    "goal": "找不到訂位時，用確認信和另一個姓氏查詢。",
    "words": [
      {
        "term": "system",
        "meaning": "系統",
        "example": "I can't find your name in our system. Did you book directly?",
        "translation": "系統查不到你的名字，你是直接跟我們訂的嗎？"
      },
      {
        "term": "agency",
        "meaning": "旅行社",
        "example": "I booked through an agency. Here's the confirmation email.",
        "translation": "我是透過旅行社訂的，這是確認信。"
      },
      {
        "term": "under",
        "meaning": "以某人名義",
        "example": "Could it be under your partner's surname instead?",
        "translation": "有沒有可能登記在同行伴侶的姓氏下？"
      },
      {
        "term": "voucher",
        "meaning": "憑證",
        "example": "Yes, try Wu. That's the name on the voucher.",
        "translation": "有，試試吳，憑證上是這個姓。"
      },
      {
        "term": "locate",
        "meaning": "找到",
        "example": "I can’t locate your booking. Which website did you use?",
        "translation": "我無法找到你的預訂。你用了哪個網站？"
      },
      {
        "term": "website",
        "meaning": "網站",
        "example": "I can’t locate your booking. Which website did you use?",
        "translation": "我無法找到你的預訂。你用了哪個網站？"
      },
      {
        "term": "screenshot",
        "meaning": "螢幕截圖",
        "example": "Please show me a screenshot. I’ll check our system again.",
        "translation": "請出示螢幕截圖。我再查一次系統。"
      },
      {
        "term": "record",
        "meaning": "紀錄",
        "example": "I found a record under another name. The dates match.",
        "translation": "我在另一個名字下找到紀錄。日期相符。"
      }
    ],
    "questions": [
      {
        "prompt": "透過什麼管道預訂？",
        "options": [
          "現場櫃檯",
          "飯店官網",
          "旅行社"
        ],
        "answer": 2,
        "evidence": "I booked through an agency. Here's the confirmation email.",
        "explanation": "我是透過旅行社訂的，這是確認信。（agency：旅行社）"
      },
      {
        "prompt": "接下來用哪個姓查？",
        "options": [
          "Wu",
          "Wang",
          "Lin"
        ],
        "answer": 0,
        "evidence": "Yes, try Wu. That's the name on the voucher.",
        "explanation": "有，試試吳，憑證上是這個姓。（voucher：憑證）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "I can't find your name in our system. Did you book directly?\nI booked through an agency. Here's the confirmation email.\nCould it be under your partner's surname instead?\nYes, try Wu. That's the name on the voucher.",
    "translation": "系統查不到你的名字，你是直接跟我們訂的嗎？\n我是透過旅行社訂的，這是確認信。\n有沒有可能登記在同行伴侶的姓氏下？\n有，試試吳，憑證上是這個姓。",
    "phrase": "I booked through an agency. Here's the confirmation email.",
    "phraseZh": "我是透過旅行社訂的，這是確認信。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I can’t locate your booking. Which website did you use? Please show me a screenshot. I’ll check our system again.",
        "translation": "我無法找到你的預訂。你用了哪個網站？請出示螢幕截圖。我再查一次系統。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "record",
              "locate",
              "search"
            ],
            "answer": 1,
            "evidence": "I can’t locate your booking. Which website did you use?",
            "explanation": "locate 在這裡指「找到」。我無法找到你的預訂。你用了哪個網站？"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "電子郵件地址",
              "系統",
              "網站"
            ],
            "answer": 1,
            "evidence": "Please show me a screenshot. I’ll check our system again.",
            "explanation": "system 在這裡指「系統」。請出示螢幕截圖。我再查一次系統。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "I found a record under another name. The dates match. Could you search using my email address?",
        "translation": "我在另一個名字下找到紀錄。日期相符。能用我的電子郵件地址來搜尋嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "record",
              "locate",
              "screenshot"
            ],
            "answer": 0,
            "evidence": "I found a record under another name. The dates match.",
            "explanation": "record 在這裡指「紀錄」。我在另一個名字下找到紀錄。日期相符。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "電子郵件地址",
              "系統",
              "日期"
            ],
            "answer": 0,
            "evidence": "Could you search using my email address?",
            "explanation": "email address 在這裡指「電子郵件地址」。能用我的電子郵件地址來搜尋嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "I found your room under your first name. The booking is for Sunday, not Saturday.",
        "translation": "用你的名字找到房間了。訂的是週日，不是週六。",
        "questions": [
          {
            "prompt": "用什麼找到訂房？",
            "options": [
              "電話",
              "護照號碼",
              "名字"
            ],
            "answer": 2,
            "evidence": "I found your room under your first name. The booking is for Sunday, not Saturday.",
            "explanation": "用你的名字找到房間了。訂的是週日，不是週六。"
          },
          {
            "prompt": "預訂哪一天？",
            "options": [
              "週日",
              "週六",
              "週一"
            ],
            "answer": 0,
            "evidence": "I found your room under your first name. The booking is for Sunday, not Saturday.",
            "explanation": "用你的名字找到房間了。訂的是週日，不是週六。"
          }
        ]
      }
    ]
  },
  {
    "day": 73,
    "title": "核對不明費用與重複扣款",
    "subtitle": "Two card entries",
    "goal": "分清暫時圈存和已經入帳的款項。",
    "words": [
      {
        "term": "charge",
        "meaning": "費用",
        "example": "I see the same charge twice on my card. Could you check?",
        "translation": "卡上有兩筆相同費用，能幫我查嗎？"
      },
      {
        "term": "pending",
        "meaning": "處理中",
        "example": "One is still pending, and the other has gone through.",
        "translation": "一筆還在處理中，另一筆已入帳。"
      },
      {
        "term": "hold",
        "meaning": "圈存",
        "example": "Is the first one just a temporary hold?",
        "translation": "第一筆只是暫時圈存嗎？"
      },
      {
        "term": "completed",
        "meaning": "已完成的",
        "example": "Yes. If both appear as completed payments, contact us again.",
        "translation": "是的，如果兩筆都顯示已完成付款，請再聯絡我們。"
      },
      {
        "term": "statement",
        "meaning": "對帳單",
        "example": "I’ve checked your statement. There are two similar transactions.",
        "translation": "我查過你的對帳單。有兩筆相似的交易。"
      },
      {
        "term": "transactions",
        "meaning": "交易",
        "example": "I’ve checked your statement. There are two similar transactions.",
        "translation": "我查過你的對帳單。有兩筆相似的交易。"
      },
      {
        "term": "processed",
        "meaning": "處理完成",
        "example": "One amount is still pending. The other has been processed.",
        "translation": "一筆仍在等待處理。另一筆已處理完成。"
      },
      {
        "term": "duplicate charge",
        "meaning": "重複扣款",
        "example": "We’ll investigate the duplicate charge. Please keep the invoice.",
        "translation": "我們會調查重複扣款。請保留發票。"
      }
    ],
    "questions": [
      {
        "prompt": "目前幾筆已經入帳？",
        "options": [
          "一筆",
          "兩筆",
          "零筆"
        ],
        "answer": 0,
        "evidence": "One is still pending, and the other has gone through.",
        "explanation": "一筆還在處理中，另一筆已入帳。（pending：處理中）"
      },
      {
        "prompt": "什麼情況要再聯絡？",
        "options": [
          "圈存消失",
          "兩筆都入帳",
          "只剩一筆入帳"
        ],
        "answer": 1,
        "evidence": "Yes. If both appear as completed payments, contact us again.",
        "explanation": "是的，如果兩筆都顯示已完成付款，請再聯絡我們。（completed：已完成的）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "I see the same charge twice on my card. Could you check?\nOne is still pending, and the other has gone through.\nIs the first one just a temporary hold?\nYes. If both appear as completed payments, contact us again.",
    "translation": "卡上有兩筆相同費用，能幫我查嗎？\n一筆還在處理中，另一筆已入帳。\n第一筆只是暫時圈存嗎？\n是的，如果兩筆都顯示已完成付款，請再聯絡我們。",
    "phrase": "Is the first one just a temporary hold?",
    "phraseZh": "第一筆只是暫時圈存嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I’ve checked your statement. There are two similar transactions. One amount is still pending. The other has been processed.",
        "translation": "我查過你的對帳單。有兩筆相似的交易。一筆仍在等待處理。另一筆已處理完成。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "duplicate charge",
              "statement",
              "explain"
            ],
            "answer": 1,
            "evidence": "I’ve checked your statement. There are two similar transactions.",
            "explanation": "statement 在這裡指「對帳單」。我查過你的對帳單。有兩筆相似的交易。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "陌生金額",
              "交易",
              "處理完成"
            ],
            "answer": 2,
            "evidence": "One amount is still pending. The other has been processed.",
            "explanation": "processed 在這裡指「處理完成」。一筆仍在等待處理。另一筆已處理完成。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ll investigate the duplicate charge. Please keep the invoice. Could you explain this unfamiliar amount?",
        "translation": "我們會調查重複扣款。請保留發票。能解釋這筆陌生金額嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "duplicate charge",
              "statement",
              "pending"
            ],
            "answer": 0,
            "evidence": "We’ll investigate the duplicate charge. Please keep the invoice.",
            "explanation": "duplicate charge 在這裡指「重複扣款」。我們會調查重複扣款。請保留發票。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "處理完成",
              "陌生金額",
              "發票"
            ],
            "answer": 1,
            "evidence": "Could you explain this unfamiliar amount?",
            "explanation": "unfamiliar amount 在這裡指「陌生金額」。能解釋這筆陌生金額嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The second amount is for parking. I’ll send you an itemised bill this afternoon.",
        "translation": "第二筆是停車費。下午會寄明細帳單。",
        "questions": [
          {
            "prompt": "第二筆是什麼？",
            "options": [
              "停車費",
              "早餐費",
              "押金"
            ],
            "answer": 0,
            "evidence": "The second amount is for parking. I’ll send you an itemised bill this afternoon.",
            "explanation": "第二筆是停車費。下午會寄明細帳單。"
          },
          {
            "prompt": "何時寄明細？",
            "options": [
              "明早",
              "下午",
              "下週"
            ],
            "answer": 1,
            "evidence": "The second amount is for parking. I’ll send you an itemised bill this afternoon.",
            "explanation": "第二筆是停車費。下午會寄明細帳單。"
          }
        ]
      }
    ]
  },
  {
    "day": 74,
    "title": "更改日期、人數與取消預訂",
    "subtitle": "A new dinner date",
    "goal": "改日期和人數時，確認原訂位已取消。",
    "words": [
      {
        "term": "move",
        "meaning": "改到",
        "example": "Could we move our dinner from Friday to Saturday?",
        "translation": "能把週五的晚餐改到週六嗎？"
      },
      {
        "term": "party of four",
        "meaning": "四人一組",
        "example": "We can fit a party of four in at eight on Saturday.",
        "translation": "週六八點能安排四人入座。"
      },
      {
        "term": "cancel",
        "meaning": "取消",
        "example": "There will only be three of us. Please cancel Friday's table too.",
        "translation": "我們只剩三人，也請取消週五的訂位。"
      },
      {
        "term": "reservation",
        "meaning": "訂位",
        "example": "Done. Your new reservation is for three at eight on Saturday.",
        "translation": "辦好了。新的訂位是週六八點三人。"
      },
      {
        "term": "amend",
        "meaning": "修改",
        "example": "We can amend the reservation. The new arrival date is Friday.",
        "translation": "我們能修改預訂。新抵達日期是星期五。"
      },
      {
        "term": "arrival date",
        "meaning": "抵達日期",
        "example": "We can amend the reservation. The new arrival date is Friday.",
        "translation": "我們能修改預訂。新抵達日期是星期五。"
      },
      {
        "term": "guest count",
        "meaning": "房客人數",
        "example": "Please check the guest count. We’ve removed one person.",
        "translation": "確認房客人數。我們減少了一人。"
      },
      {
        "term": "person",
        "meaning": "人",
        "example": "Please check the guest count. We’ve removed one person.",
        "translation": "確認房客人數。我們減少了一人。"
      }
    ],
    "questions": [
      {
        "prompt": "哪一天的訂位要取消？",
        "options": [
          "週五",
          "週六",
          "週日"
        ],
        "answer": 0,
        "evidence": "There will only be three of us. Please cancel Friday's table too.",
        "explanation": "我們只剩三人，也請取消週五的訂位。（cancel：取消）"
      },
      {
        "prompt": "最後訂位幾人？",
        "options": [
          "八人",
          "四人",
          "三人"
        ],
        "answer": 2,
        "evidence": "Done. Your new reservation is for three at eight on Saturday.",
        "explanation": "辦好了。新的訂位是週六八點三人。（reservation：訂位）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "Could we move our dinner from Friday to Saturday?\nWe can fit a party of four in at eight on Saturday.\nThere will only be three of us. Please cancel Friday's table too.\nDone. Your new reservation is for three at eight on Saturday.",
    "translation": "能把週五的晚餐改到週六嗎？\n週六八點能安排四人入座。\n我們只剩三人，也請取消週五的訂位。\n辦好了。新的訂位是週六八點三人。",
    "phrase": "There will only be three of us. Please cancel Friday's table too.",
    "phraseZh": "我們只剩三人，也請取消週五的訂位。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We can amend the reservation. The new arrival date is Friday. Please check the guest count. We’ve removed one person.",
        "translation": "我們能修改預訂。新抵達日期是星期五。確認房客人數。我們減少了一人。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cancel",
              "keep",
              "amend"
            ],
            "answer": 2,
            "evidence": "We can amend the reservation. The new arrival date is Friday.",
            "explanation": "amend 在這裡指「修改」。我們能修改預訂。新抵達日期是星期五。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "人",
              "縮短住宿",
              "抵達日期"
            ],
            "answer": 0,
            "evidence": "Please check the guest count. We’ve removed one person.",
            "explanation": "person 在這裡指「人」。確認房客人數。我們減少了一人。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You can cancel the last night. We need your request in writing. Can we keep the same room for a shorter stay?",
        "translation": "可取消最後一晚。請以書面方式提出。能保留原房間並縮短住宿嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "amend",
              "cancel",
              "guest count"
            ],
            "answer": 1,
            "evidence": "You can cancel the last night. We need your request in writing.",
            "explanation": "cancel 在這裡指「取消」。可取消最後一晚。請以書面方式提出。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "人",
              "縮短住宿",
              "以書面方式"
            ],
            "answer": 1,
            "evidence": "Can we keep the same room for a shorter stay?",
            "explanation": "shorter stay 在這裡指「縮短住宿」。能保留原房間並縮短住宿嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ve added one night to your stay. You’ll need to move to a different room on Friday.",
        "translation": "已加住一晚。週五需要換房。",
        "questions": [
          {
            "prompt": "多住多久？",
            "options": [
              "一晚",
              "兩晚",
              "三晚"
            ],
            "answer": 0,
            "evidence": "We’ve added one night to your stay. You’ll need to move to a different room on Friday.",
            "explanation": "已加住一晚。週五需要換房。"
          },
          {
            "prompt": "週五要做什麼？",
            "options": [
              "退房離店",
              "換房",
              "取消訂房"
            ],
            "answer": 1,
            "evidence": "We’ve added one night to your stay. You’ll need to move to a different room on Friday.",
            "explanation": "已加住一晚。週五需要換房。"
          }
        ]
      }
    ]
  },
  {
    "day": 75,
    "title": "詢問退款進度與後續聯絡方式",
    "subtitle": "Following up",
    "goal": "查詢退款處理日期，記下何時需要追蹤。",
    "words": [
      {
        "term": "follow up",
        "meaning": "追蹤進度",
        "example": "I'm calling to follow up on a refund for a cancelled trip.",
        "translation": "我打來想追蹤取消行程的退款進度。"
      },
      {
        "term": "processed",
        "meaning": "已處理",
        "example": "We processed it on Monday. Allow five working days.",
        "translation": "我們週一已處理，請預留五個工作天。"
      },
      {
        "term": "come through",
        "meaning": "入帳",
        "example": "Who should I contact if the money hasn't come through by then?",
        "translation": "到時錢還沒入帳的話要找誰？"
      },
      {
        "term": "accounts team",
        "meaning": "會計部門",
        "example": "Email our accounts team with your booking number.",
        "translation": "請把訂位編號用電子郵件寄給會計部門。"
      },
      {
        "term": "request",
        "meaning": "申請",
        "example": "We’ve received your request. Here’s the reference number.",
        "translation": "收到你的申請了。這是查詢編號。"
      },
      {
        "term": "reference number",
        "meaning": "查詢編號",
        "example": "We’ve received your request. Here’s the reference number.",
        "translation": "收到你的申請了。這是查詢編號。"
      },
      {
        "term": "approved",
        "meaning": "核准",
        "example": "The refund was approved yesterday. Please check your bank account on Friday.",
        "translation": "退款昨天核准了。星期五請查看銀行帳戶。"
      },
      {
        "term": "bank account",
        "meaning": "銀行帳戶",
        "example": "The refund was approved yesterday. Please check your bank account on Friday.",
        "translation": "退款昨天核准了。星期五請查看銀行帳戶。"
      }
    ],
    "questions": [
      {
        "prompt": "預計要等多久？",
        "options": [
          "五小時",
          "五個工作天",
          "兩週"
        ],
        "answer": 1,
        "evidence": "We processed it on Monday. Allow five working days.",
        "explanation": "我們週一已處理，請預留五個工作天。（processed：已處理）"
      },
      {
        "prompt": "信裡要附什麼？",
        "options": [
          "登機證",
          "信用卡密碼",
          "訂位編號"
        ],
        "answer": 2,
        "evidence": "Email our accounts team with your booking number.",
        "explanation": "請把訂位編號用電子郵件寄給會計部門。（accounts team：會計部門）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "I'm calling to follow up on a refund for a cancelled trip.\nWe processed it on Monday. Allow five working days.\nWho should I contact if the money hasn't come through by then?\nEmail our accounts team with your booking number.",
    "translation": "我打來想追蹤取消行程的退款進度。\n我們週一已處理，請預留五個工作天。\n到時錢還沒入帳的話要找誰？\n請把訂位編號用電子郵件寄給會計部門。",
    "phrase": "Who should I contact if the money hasn't come through by then?",
    "phraseZh": "到時錢還沒入帳的話要找誰？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We’ve received your request. Here’s the reference number. The refund was approved yesterday. Please check your bank account on Friday.",
        "translation": "收到你的申請了。這是查詢編號。退款昨天核准了。星期五請查看銀行帳戶。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "request",
              "follow up",
              "status"
            ],
            "answer": 0,
            "evidence": "We’ve received your request. Here’s the reference number.",
            "explanation": "request 在這裡指「申請」。收到你的申請了。這是查詢編號。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "銀行帳戶",
              "案件",
              "查詢編號"
            ],
            "answer": 0,
            "evidence": "The refund was approved yesterday. Please check your bank account on Friday.",
            "explanation": "bank account 在這裡指「銀行帳戶」。退款昨天核准了。星期五請查看銀行帳戶。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You can follow up by email. Our support team replies within a day. Could you check the status of my case?",
        "translation": "可以用電子郵件追問進度。客服團隊一天內會回覆。能查詢我的案件的處理狀態嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "request",
              "follow up",
              "approved"
            ],
            "answer": 1,
            "evidence": "You can follow up by email. Our support team replies within a day.",
            "explanation": "follow up 在這裡指「追問進度」。可以用電子郵件追問進度。客服團隊一天內會回覆。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "銀行帳戶",
              "客服團隊",
              "案件"
            ],
            "answer": 2,
            "evidence": "Could you check the status of my case?",
            "explanation": "case 在這裡指「案件」。能查詢我的案件的處理狀態嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your refund is on its way. If it hasn’t arrived by Tuesday, call us with your booking number.",
        "translation": "退款處理中。週二還沒收到，請備妥訂位號碼來電。",
        "questions": [
          {
            "prompt": "哪天還沒收到要聯絡？",
            "options": [
              "週四",
              "週二",
              "週日"
            ],
            "answer": 1,
            "evidence": "Your refund is on its way. If it hasn’t arrived by Tuesday, call us with your booking number.",
            "explanation": "退款處理中。週二還沒收到，請備妥訂位號碼來電。"
          },
          {
            "prompt": "要準備什麼？",
            "options": [
              "房卡",
              "駕照",
              "訂位號碼"
            ],
            "answer": 2,
            "evidence": "Your refund is on its way. If it hasn’t arrived by Tuesday, call us with your booking number.",
            "explanation": "退款處理中。週二還沒收到，請備妥訂位號碼來電。"
          }
        ]
      }
    ]
  },
  {
    "day": 76,
    "title": "遺失物品、尋求協助與留下聯絡資料",
    "subtitle": "Lost on the bus",
    "goal": "描述遺失物的外觀、位置與聯絡方式。",
    "words": [
      {
        "term": "handed in",
        "meaning": "交給失物招領處",
        "example": "Has anyone handed in a blue backpack from the airport bus?",
        "translation": "有人送來機場巴士上的藍色背包嗎？"
      },
      {
        "term": "distinctive feature",
        "meaning": "明顯特徵",
        "example": "Could you describe a distinctive feature and where you sat?",
        "translation": "能描述一個明顯特徵和你坐的位置嗎？"
      },
      {
        "term": "back row",
        "meaning": "最後一排",
        "example": "It has a silver zip. I sat in the back row by the window.",
        "translation": "背包有銀色拉鍊。我坐在最後一排靠窗。"
      },
      {
        "term": "contact details",
        "meaning": "聯絡資料",
        "example": "Please leave your contact details so we can call if it turns up.",
        "translation": "請留下聯絡資料，找到就打給你。"
      },
      {
        "term": "lost property",
        "meaning": "失物招領處",
        "example": "You’ve reached lost property. What did you leave behind?",
        "translation": "這裡是失物招領處。你遺落了什麼？"
      },
      {
        "term": "leave behind",
        "meaning": "遺落",
        "example": "You’ve reached lost property. What did you leave behind?",
        "translation": "這裡是失物招領處。你遺落了什麼？"
      },
      {
        "term": "wallet",
        "meaning": "皮夾",
        "example": "We found a brown wallet. There’s a zip on the front.",
        "translation": "找到一個棕色皮夾。正面有拉鍊。"
      },
      {
        "term": "zip",
        "meaning": "拉鍊",
        "example": "We found a brown wallet. There’s a zip on the front.",
        "translation": "找到一個棕色皮夾。正面有拉鍊。"
      }
    ],
    "questions": [
      {
        "prompt": "背包有什麼特徵？",
        "options": [
          "金色鎖",
          "藍色緞帶",
          "銀色拉鍊"
        ],
        "answer": 2,
        "evidence": "It has a silver zip. I sat in the back row by the window.",
        "explanation": "背包有銀色拉鍊。我坐在最後一排靠窗。（back row：最後一排）"
      },
      {
        "prompt": "對方打算如何通知？",
        "options": [
          "車站廣播",
          "打電話",
          "寄明信片"
        ],
        "answer": 1,
        "evidence": "Please leave your contact details so we can call if it turns up.",
        "explanation": "請留下聯絡資料，找到就打給你。（contact details：聯絡資料）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "Has anyone handed in a blue backpack from the airport bus?\nCould you describe a distinctive feature and where you sat?\nIt has a silver zip. I sat in the back row by the window.\nPlease leave your contact details so we can call if it turns up.",
    "translation": "有人送來機場巴士上的藍色背包嗎？\n能描述一個明顯特徵和你坐的位置嗎？\n背包有銀色拉鍊。我坐在最後一排靠窗。\n請留下聯絡資料，找到就打給你。",
    "phrase": "It has a silver zip. I sat in the back row by the window.",
    "phraseZh": "背包有銀色拉鍊。我坐在最後一排靠窗。",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "You’ve reached lost property. What did you leave behind? We found a brown wallet. There’s a zip on the front.",
        "translation": "這裡是失物招領處。你遺落了什麼？找到一個棕色皮夾。正面有拉鍊。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "lost property",
              "contact details",
              "friend"
            ],
            "answer": 0,
            "evidence": "You’ve reached lost property. What did you leave behind?",
            "explanation": "lost property 在這裡指「失物招領處」。這裡是失物招領處。你遺落了什麼？"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "代替",
              "拉鍊",
              "遺落"
            ],
            "answer": 1,
            "evidence": "We found a brown wallet. There’s a zip on the front.",
            "explanation": "zip 在這裡指「拉鍊」。找到一個棕色皮夾。正面有拉鍊。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Please leave your contact details. We’ll call the owner later. Can my friend collect it on my behalf?",
        "translation": "請留下聯絡資料。我們稍後會打給失主。我朋友可以代替我來領嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "lost property",
              "wallet",
              "contact details"
            ],
            "answer": 2,
            "evidence": "Please leave your contact details. We’ll call the owner later.",
            "explanation": "contact details 在這裡指「聯絡資料」。請留下聯絡資料。我們稍後會打給失主。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "代替",
              "拉鍊",
              "失主"
            ],
            "answer": 0,
            "evidence": "Can my friend collect it on my behalf?",
            "explanation": "on my behalf 在這裡指「代替」。我朋友可以代替我來領嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We found your scarf on the bus. Collect it at the station before four and bring some identification.",
        "translation": "在巴士上找到你的圍巾。請四點前攜帶證件到車站領。",
        "questions": [
          {
            "prompt": "在哪裡領？",
            "options": [
              "巴士上",
              "車站",
              "警局"
            ],
            "answer": 1,
            "evidence": "We found your scarf on the bus. Collect it at the station before four and bring some identification.",
            "explanation": "在巴士上找到你的圍巾。請四點前攜帶證件到車站領。"
          },
          {
            "prompt": "要帶什麼？",
            "options": [
              "身分證件",
              "車票",
              "收據"
            ],
            "answer": 0,
            "evidence": "We found your scarf on the bus. Collect it at the station before four and bring some identification.",
            "explanation": "在巴士上找到你的圍巾。請四點前攜帶證件到車站領。"
          }
        ]
      }
    ]
  },
  {
    "day": 77,
    "title": "週複習：把問題說清楚並確認下一步",
    "subtitle": "A duplicate payment",
    "goal": "把重複扣款問題說清楚，約定回覆方式與期限。",
    "words": [
      {
        "term": "completed",
        "meaning": "已完成的",
        "example": "Both entries are now completed. I think I've paid twice.",
        "translation": "兩筆現在都完成了，我想我付了兩次。"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "Could you send a receipt showing the original amount?",
        "translation": "可以寄一張顯示原始金額的收據嗎？"
      },
      {
        "term": "reply",
        "meaning": "回覆",
        "example": "I've sent it. When should I expect a reply?",
        "translation": "寄出了。預計何時能收到回覆？"
      },
      {
        "term": "accounts team",
        "meaning": "會計部門",
        "example": "Our accounts team will email you by Friday with the next steps.",
        "translation": "會計部門最晚週五會寄信告訴你後續步驟。"
      },
      {
        "term": "locate",
        "meaning": "找到",
        "example": "I can’t locate the booking. May I see your screenshot?",
        "translation": "我無法找到預訂。能看你的螢幕截圖嗎？"
      },
      {
        "term": "screenshot",
        "meaning": "螢幕截圖",
        "example": "I can’t locate the booking. May I see your screenshot?",
        "translation": "我無法找到預訂。能看你的螢幕截圖嗎？"
      },
      {
        "term": "duplicate charge",
        "meaning": "重複扣款",
        "example": "I see a duplicate charge. I’ll check the invoice.",
        "translation": "有筆重複扣款。我會核對發票。"
      },
      {
        "term": "invoice",
        "meaning": "發票",
        "example": "I see a duplicate charge. I’ll check the invoice.",
        "translation": "有筆重複扣款。我會核對發票。"
      }
    ],
    "questions": [
      {
        "prompt": "對方要求提供什麼？",
        "options": [
          "原始金額的收據",
          "護照影本",
          "新信用卡"
        ],
        "answer": 0,
        "evidence": "Could you send a receipt showing the original amount?",
        "explanation": "可以寄一張顯示原始金額的收據嗎？（receipt：收據）"
      },
      {
        "prompt": "最晚週五會收到什麼？",
        "options": [
          "說明後續步驟的信",
          "保證全額退款",
          "新的付款要求"
        ],
        "answer": 0,
        "evidence": "Our accounts team will email you by Friday with the next steps.",
        "explanation": "會計部門最晚週五會寄信告訴你後續步驟。（accounts team：會計部門）"
      }
    ],
    "setting": "旅行問題與協商",
    "passage": "Both entries are now completed. I think I've paid twice.\nCould you send a receipt showing the original amount?\nI've sent it. When should I expect a reply?\nOur accounts team will email you by Friday with the next steps.",
    "translation": "兩筆現在都完成了，我想我付了兩次。\n可以寄一張顯示原始金額的收據嗎？\n寄出了。預計何時能收到回覆？\n會計部門最晚週五會寄信告訴你後續步驟。",
    "phrase": "I've sent it. When should I expect a reply?",
    "phraseZh": "寄出了。預計何時能收到回覆？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I can’t locate the booking. May I see your screenshot? I see a duplicate charge. I’ll check the invoice.",
        "translation": "我無法找到預訂。能看你的螢幕截圖嗎？有筆重複扣款。我會核對發票。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "request",
              "locate",
              "follow up"
            ],
            "answer": 1,
            "evidence": "I can’t locate the booking. May I see your screenshot?",
            "explanation": "locate 在這裡指「找到」。我無法找到預訂。能看你的螢幕截圖嗎？"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "客服團隊",
              "發票",
              "螢幕截圖"
            ],
            "answer": 1,
            "evidence": "I see a duplicate charge. I’ll check the invoice.",
            "explanation": "invoice 在這裡指「發票」。有筆重複扣款。我會核對發票。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ve logged your request. Keep this reference number. Can I follow up with your support team tomorrow?",
        "translation": "已登記你的申請。請保留查詢編號。明天能向客服團隊再追問進度嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "request",
              "locate",
              "duplicate charge"
            ],
            "answer": 0,
            "evidence": "We’ve logged your request. Keep this reference number.",
            "explanation": "request 在這裡指「申請」。已登記你的申請。請保留查詢編號。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "客服團隊",
              "發票",
              "查詢編號"
            ],
            "answer": 0,
            "evidence": "Can I follow up with your support team tomorrow?",
            "explanation": "support team 在這裡指「客服團隊」。明天能向客服團隊再追問進度嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your case is still open. Our manager will call tomorrow morning rather than send another email.",
        "translation": "案件還沒結案。主管明早會打電話，不再寄電郵。",
        "questions": [
          {
            "prompt": "目前進度如何？",
            "options": [
              "已結案",
              "查無紀錄",
              "尚未結案"
            ],
            "answer": 2,
            "evidence": "Your case is still open. Our manager will call tomorrow morning rather than send another email.",
            "explanation": "案件還沒結案。主管明早會打電話，不再寄電郵。"
          },
          {
            "prompt": "下一步是什麼？",
            "options": [
              "主管來電",
              "收到電郵",
              "到店面談"
            ],
            "answer": 0,
            "evidence": "Your case is still open. Our manager will call tomorrow morning rather than send another email.",
            "explanation": "案件還沒結案。主管明早會打電話，不再寄電郵。"
          }
        ]
      }
    ]
  },
  {
    "day": 78,
    "title": "登機、轉機與抵達後接駁",
    "subtitle": "Two airports in one day",
    "goal": "按時間順序複述兩段航班與抵達後的接駁。",
    "words": [
      {
        "term": "boarding pass",
        "meaning": "登機證",
        "example": "Do I need a second boarding pass for the flight from Auckland?",
        "translation": "從奧克蘭出發那段要另一張登機證嗎？"
      },
      {
        "term": "recheck",
        "meaning": "重新託運",
        "example": "Yes, here are both. In Auckland, collect your bag and recheck it after clearance.",
        "translation": "要，兩張都給你。在奧克蘭領回行李，通關後再託運。"
      },
      {
        "term": "shuttle",
        "meaning": "接駁車",
        "example": "Once I land in Christchurch, where does the hotel shuttle leave from?",
        "translation": "到了基督城，飯店接駁車從哪裡開？"
      },
      {
        "term": "arrivals hall",
        "meaning": "抵達大廳",
        "example": "Look for the blue sign outside the arrivals hall, near door five.",
        "translation": "找抵達大廳外五號門附近的藍色標誌。"
      },
      {
        "term": "outbound flight",
        "meaning": "去程航班",
        "example": "Your outbound flight leaves at nine. Boarding starts in thirty minutes.",
        "translation": "去程航班九點出發。三十分鐘後登機。"
      },
      {
        "term": "thirty minutes",
        "meaning": "三十分鐘",
        "example": "Your outbound flight leaves at nine. Boarding starts in thirty minutes.",
        "translation": "去程航班九點出發。三十分鐘後登機。"
      },
      {
        "term": "layover",
        "meaning": "轉機停留時間",
        "example": "You have a short layover. Follow the transfer signs upstairs.",
        "translation": "你有短暫的轉機停留時間。跟著轉機指標上樓。"
      },
      {
        "term": "transfer signs",
        "meaning": "轉機指標",
        "example": "You have a short layover. Follow the transfer signs upstairs.",
        "translation": "你有短暫的轉機停留時間。跟著轉機指標上樓。"
      }
    ],
    "questions": [
      {
        "prompt": "在哪裡重新託運？",
        "options": [
          "飯店",
          "基督城",
          "奧克蘭"
        ],
        "answer": 2,
        "evidence": "Yes, here are both. In Auckland, collect your bag and recheck it after clearance.",
        "explanation": "要，兩張都給你。在奧克蘭領回行李，通關後再託運。（recheck：重新託運）"
      },
      {
        "prompt": "抵達基督城後找哪個地標？",
        "options": [
          "登機口的時鐘",
          "二號門內的紅色標誌",
          "五號門外的藍色標誌"
        ],
        "answer": 2,
        "evidence": "Look for the blue sign outside the arrivals hall, near door five.",
        "explanation": "找抵達大廳外五號門附近的藍色標誌。（arrivals hall：抵達大廳）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "Do I need a second boarding pass for the flight from Auckland?\nYes, here are both. In Auckland, collect your bag and recheck it after clearance.\nOnce I land in Christchurch, where does the hotel shuttle leave from?\nLook for the blue sign outside the arrivals hall, near door five.",
    "translation": "從奧克蘭出發那段要另一張登機證嗎？\n要，兩張都給你。在奧克蘭領回行李，通關後再託運。\n到了基督城，飯店接駁車從哪裡開？\n找抵達大廳外五號門附近的藍色標誌。",
    "phrase": "Once I land in Christchurch, where does the hotel shuttle leave from?",
    "phraseZh": "到了基督城，飯店接駁車從哪裡開？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your outbound flight leaves at nine. Boarding starts in thirty minutes. You have a short layover. Follow the transfer signs upstairs.",
        "translation": "去程航班九點出發。三十分鐘後登機。你有短暫的轉機停留時間。跟著轉機指標上樓。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "arrivals hall",
              "outbound flight",
              "shuttle ride"
            ],
            "answer": 1,
            "evidence": "Your outbound flight leaves at nine. Boarding starts in thirty minutes.",
            "explanation": "outbound flight 在這裡指「去程航班」。去程航班九點出發。三十分鐘後登機。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "旅遊套裝行程",
              "三十分鐘",
              "轉機指標"
            ],
            "answer": 2,
            "evidence": "You have a short layover. Follow the transfer signs upstairs.",
            "explanation": "transfer signs 在這裡指「轉機指標」。你有短暫的轉機停留時間。跟著轉機指標上樓。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The driver is in the arrivals hall. Look for the hotel logo. Is the shuttle ride part of my travel package?",
        "translation": "司機在入境大廳。請找飯店標誌。接駁車程包含在旅遊套裝行程裡嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "arrivals hall",
              "outbound flight",
              "layover"
            ],
            "answer": 0,
            "evidence": "The driver is in the arrivals hall. Look for the hotel logo.",
            "explanation": "arrivals hall 在這裡指「入境大廳」。司機在入境大廳。請找飯店標誌。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "轉機指標",
              "旅遊套裝行程",
              "飯店標誌"
            ],
            "answer": 1,
            "evidence": "Is the shuttle ride part of my travel package?",
            "explanation": "travel package 在這裡指「旅遊套裝行程」。接駁車程包含在旅遊套裝行程裡嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your flight lands at six. The last hotel bus leaves at seven from outside domestic arrivals.",
        "translation": "班機六點降落。飯店末班車七點從國內抵達區外出發。",
        "questions": [
          {
            "prompt": "接駁車幾點開？",
            "options": [
              "七點",
              "六點",
              "八點"
            ],
            "answer": 0,
            "evidence": "Your flight lands at six. The last hotel bus leaves at seven from outside domestic arrivals.",
            "explanation": "班機六點降落。飯店末班車七點從國內抵達區外出發。"
          },
          {
            "prompt": "在哪裡搭？",
            "options": [
              "國際出發區",
              "國內抵達區外",
              "飯店門口"
            ],
            "answer": 1,
            "evidence": "Your flight lands at six. The last hotel bus leaves at seven from outside domestic arrivals.",
            "explanation": "班機六點降落。飯店末班車七點從國內抵達區外出發。"
          }
        ]
      }
    ]
  },
  {
    "day": 79,
    "title": "取車、查路況與加油出發",
    "subtitle": "Ready for the road",
    "goal": "出發前把租車油品、路況與加油地點串起來。",
    "words": [
      {
        "term": "depot",
        "meaning": "租車站",
        "example": "Before we leave the depot, can we check which fuel to use?",
        "translation": "離開租車站前能確認油品嗎？"
      },
      {
        "term": "diesel",
        "meaning": "柴油",
        "example": "This van takes diesel. The bridge on the usual route is closed today.",
        "translation": "這輛廂型車加柴油。平常走的橋今天封閉。"
      },
      {
        "term": "detour",
        "meaning": "繞道",
        "example": "Is there a petrol station along the detour?",
        "translation": "繞道路線上有加油站嗎？"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "Yes, just before the tunnel. Keep the fuel receipt for your records.",
        "translation": "有，就在隧道前，記得留加油收據備查。"
      },
      {
        "term": "rental car",
        "meaning": "租用車輛",
        "example": "Your rental car is ready. We’ve upgraded you to an automatic.",
        "translation": "你的租用車輛好了。我們幫你升級成自排車。"
      },
      {
        "term": "automatic",
        "meaning": "自排車",
        "example": "Your rental car is ready. We’ve upgraded you to an automatic.",
        "translation": "你的租用車輛好了。我們幫你升級成自排車。"
      },
      {
        "term": "road report",
        "meaning": "道路報告",
        "example": "Check the road report before leaving. There’s a temporary closure near town.",
        "translation": "離開前查道路報告。鎮附近有臨時封路。"
      },
      {
        "term": "temporary closure",
        "meaning": "臨時封路",
        "example": "Check the road report before leaving. There’s a temporary closure near town.",
        "translation": "離開前查道路報告。鎮附近有臨時封路。"
      }
    ],
    "questions": [
      {
        "prompt": "這部車用哪種油？",
        "options": [
          "柴油",
          "九一無鉛",
          "九八無鉛"
        ],
        "answer": 0,
        "evidence": "This van takes diesel. The bridge on the usual route is closed today.",
        "explanation": "這輛廂型車加柴油。平常走的橋今天封閉。（diesel：柴油）"
      },
      {
        "prompt": "沿途哪裡能加油？",
        "options": [
          "封閉的橋上",
          "隧道前",
          "隧道後"
        ],
        "answer": 1,
        "evidence": "Yes, just before the tunnel. Keep the fuel receipt for your records.",
        "explanation": "有，就在隧道前，記得留加油收據備查。（receipt：收據）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "Before we leave the depot, can we check which fuel to use?\nThis van takes diesel. The bridge on the usual route is closed today.\nIs there a petrol station along the detour?\nYes, just before the tunnel. Keep the fuel receipt for your records.",
    "translation": "離開租車站前能確認油品嗎？\n這輛廂型車加柴油。平常走的橋今天封閉。\n繞道路線上有加油站嗎？\n有，就在隧道前，記得留加油收據備查。",
    "phrase": "Is there a petrol station along the detour?",
    "phraseZh": "繞道路線上有加油站嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your rental car is ready. We’ve upgraded you to an automatic. Check the road report before leaving. There’s a temporary closure near town.",
        "translation": "你的租用車輛好了。我們幫你升級成自排車。離開前查道路報告。鎮附近有臨時封路。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "service station",
              "fuel cap",
              "rental car"
            ],
            "answer": 2,
            "evidence": "Your rental car is ready. We’ve upgraded you to an automatic.",
            "explanation": "rental car 在這裡指「租用車輛」。你的租用車輛好了。我們幫你升級成自排車。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "臨時封路",
              "後車廂",
              "自排車"
            ],
            "answer": 0,
            "evidence": "Check the road report before leaving. There’s a temporary closure near town.",
            "explanation": "temporary closure 在這裡指「臨時封路」。離開前查道路報告。鎮附近有臨時封路。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "There’s a service station on the way. It’s beside the roundabout. Could you show me the fuel cap and the boot?",
        "translation": "沿途有加油服務站。就在圓環旁。能指給我看油箱蓋和後車廂嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "rental car",
              "service station",
              "road report"
            ],
            "answer": 1,
            "evidence": "There’s a service station on the way. It’s beside the roundabout.",
            "explanation": "service station 在這裡指「加油服務站」。沿途有加油服務站。就在圓環旁。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "臨時封路",
              "後車廂",
              "圓環"
            ],
            "answer": 1,
            "evidence": "Could you show me the fuel cap and the boot?",
            "explanation": "boot 在這裡指「後車廂」。能指給我看油箱蓋和後車廂嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The road beside the lake is closed. Our driver took the inland route and stopped for fuel in town.",
        "translation": "湖邊路封閉。司機改走內陸，在鎮上加油。",
        "questions": [
          {
            "prompt": "改走哪條路？",
            "options": [
              "內陸路線",
              "湖邊道路",
              "海岸公路"
            ],
            "answer": 0,
            "evidence": "The road beside the lake is closed. Our driver took the inland route and stopped for fuel in town.",
            "explanation": "湖邊路封閉。司機改走內陸，在鎮上加油。"
          },
          {
            "prompt": "在哪裡加油？",
            "options": [
              "湖邊",
              "鎮上",
              "機場"
            ],
            "answer": 1,
            "evidence": "The road beside the lake is closed. Our driver took the inland route and stopped for fuel in town.",
            "explanation": "湖邊路封閉。司機改走內陸，在鎮上加油。"
          }
        ]
      }
    ]
  },
  {
    "day": 80,
    "title": "點餐、購物與退換貨",
    "subtitle": "A lunch break downtown",
    "goal": "切換餐廳與商店用語，說明兩種不同需求。",
    "words": [
      {
        "term": "bill",
        "meaning": "帳單",
        "example": "Can I order the soup without cream and get the bill straight away?",
        "translation": "能點不加鮮奶油的湯，並且直接結帳嗎？"
      },
      {
        "term": "take away",
        "meaning": "外帶",
        "example": "Yes, we can serve it to take away if you're in a hurry.",
        "translation": "可以，如果趕時間也能幫你做外帶。"
      },
      {
        "term": "exchange",
        "meaning": "換貨",
        "example": "Thanks. I need to exchange this shirt next door. When does the shop close?",
        "translation": "謝謝，我要去隔壁換這件襯衫。店幾點關？"
      },
      {
        "term": "counter",
        "meaning": "櫃檯",
        "example": "At five. Their returns counter is upstairs, next to the shoes.",
        "translation": "五點。他們的退換貨櫃檯在樓上鞋區旁。"
      },
      {
        "term": "sandwich",
        "meaning": "三明治",
        "example": "Your sandwich is ready. I’ve put a napkin in the bag.",
        "translation": "你的三明治好了。袋子裡放了餐巾紙。"
      },
      {
        "term": "napkin",
        "meaning": "餐巾紙",
        "example": "Your sandwich is ready. I’ve put a napkin in the bag.",
        "translation": "你的三明治好了。袋子裡放了餐巾紙。"
      },
      {
        "term": "gift shop",
        "meaning": "禮品店",
        "example": "The gift shop is upstairs. Local souvenirs are by the stairs.",
        "translation": "禮品店在樓上。當地紀念品在樓梯旁。"
      },
      {
        "term": "souvenirs",
        "meaning": "紀念品",
        "example": "The gift shop is upstairs. Local souvenirs are by the stairs.",
        "translation": "禮品店在樓上。當地紀念品在樓梯旁。"
      }
    ],
    "questions": [
      {
        "prompt": "湯裡不想加什麼？",
        "options": [
          "鮮奶油",
          "洋蔥",
          "胡椒"
        ],
        "answer": 0,
        "evidence": "Can I order the soup without cream and get the bill straight away?",
        "explanation": "能點不加鮮奶油的湯，並且直接結帳嗎？（bill：帳單）"
      },
      {
        "prompt": "換襯衫要去哪裡？",
        "options": [
          "一樓門口",
          "樓上鞋區旁",
          "餐廳收銀台"
        ],
        "answer": 1,
        "evidence": "At five. Their returns counter is upstairs, next to the shoes.",
        "explanation": "五點。他們的退換貨櫃檯在樓上鞋區旁。（counter：櫃檯）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "Can I order the soup without cream and get the bill straight away?\nYes, we can serve it to take away if you're in a hurry.\nThanks. I need to exchange this shirt next door. When does the shop close?\nAt five. Their returns counter is upstairs, next to the shoes.",
    "translation": "能點不加鮮奶油的湯，並且直接結帳嗎？\n可以，如果趕時間也能幫你做外帶。\n謝謝，我要去隔壁換這件襯衫。店幾點關？\n五點。他們的退換貨櫃檯在樓上鞋區旁。",
    "phrase": "Can I order the soup without cream and get the bill straight away?",
    "phraseZh": "能點不加鮮奶油的湯，並且直接結帳嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your sandwich is ready. I’ve put a napkin in the bag. The gift shop is upstairs. Local souvenirs are by the stairs.",
        "translation": "你的三明治好了。袋子裡放了餐巾紙。禮品店在樓上。當地紀念品在樓梯旁。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "sandwich",
              "faulty item",
              "swap"
            ],
            "answer": 0,
            "evidence": "Your sandwich is ready. I’ve put a napkin in the bag.",
            "explanation": "sandwich 在這裡指「三明治」。你的三明治好了。袋子裡放了餐巾紙。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "紀念品",
              "大一號的",
              "餐巾紙"
            ],
            "answer": 0,
            "evidence": "The gift shop is upstairs. Local souvenirs are by the stairs.",
            "explanation": "souvenirs 在這裡指「紀念品」。禮品店在樓上。當地紀念品在樓梯旁。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We can replace a faulty item. Bring it to the returns desk. Can I swap this shirt for a larger one?",
        "translation": "我們能更換瑕疵品。請帶到退貨櫃檯。這件上衣可以換成大一號的嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "sandwich",
              "faulty item",
              "gift shop"
            ],
            "answer": 1,
            "evidence": "We can replace a faulty item. Bring it to the returns desk.",
            "explanation": "faulty item 在這裡指「瑕疵品」。我們能更換瑕疵品。請帶到退貨櫃檯。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "紀念品",
              "退貨櫃檯",
              "大一號的"
            ],
            "answer": 2,
            "evidence": "Can I swap this shirt for a larger one?",
            "explanation": "larger one 在這裡指「大一號的」。這件上衣可以換成大一號的嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "I bought this mug after lunch. The handle is cracked, so I’d like another one in the same colour.",
        "translation": "午餐後買了這個杯子。杯把裂了，想換同色的。",
        "questions": [
          {
            "prompt": "哪裡有問題？",
            "options": [
              "杯底",
              "杯把",
              "杯蓋"
            ],
            "answer": 1,
            "evidence": "I bought this mug after lunch. The handle is cracked, so I’d like another one in the same colour.",
            "explanation": "午餐後買了這個杯子。杯把裂了，想換同色的。"
          },
          {
            "prompt": "顧客想怎麼處理？",
            "options": [
              "換別色",
              "退款",
              "換同色"
            ],
            "answer": 2,
            "evidence": "I bought this mug after lunch. The handle is cracked, so I’d like another one in the same colour.",
            "explanation": "午餐後買了這個杯子。杯把裂了，想換同色的。"
          }
        ]
      }
    ]
  },
  {
    "day": 81,
    "title": "詢問步道、天候與活動變更",
    "subtitle": "Plans for a wet day",
    "goal": "根據步道公告和船班選擇，安排新的行程。",
    "words": [
      {
        "term": "track",
        "meaning": "步道",
        "example": "Has the lakeside track reopened after last night's rain?",
        "translation": "昨夜下雨後，湖邊步道重新開放了嗎？"
      },
      {
        "term": "flooding",
        "meaning": "淹水",
        "example": "No, there's still flooding near the bridge. The boat tour is running, though.",
        "translation": "還沒，橋附近還在淹水。不過遊船有開。"
      },
      {
        "term": "booking",
        "meaning": "預訂",
        "example": "Could we switch our booking from the afternoon to this morning?",
        "translation": "能把下午預訂的船班換到今天上午嗎？"
      },
      {
        "term": "sailing",
        "meaning": "船班",
        "example": "Yes, there's room on the eleven o'clock sailing. Check in by ten thirty.",
        "translation": "可以，十一點的船還有位子。最晚十點半報到。"
      },
      {
        "term": "walking track",
        "meaning": "健行步道",
        "example": "The walking track is open. The waterfall is an hour away.",
        "translation": "健行步道開放中。到瀑布要一小時。"
      },
      {
        "term": "waterfall",
        "meaning": "瀑布",
        "example": "The walking track is open. The waterfall is an hour away.",
        "translation": "健行步道開放中。到瀑布要一小時。"
      },
      {
        "term": "heavy rain",
        "meaning": "大雨",
        "example": "We’re expecting heavy rain. The afternoon outing is off.",
        "translation": "預計有大雨。下午的出遊活動取消了。"
      },
      {
        "term": "outing",
        "meaning": "出遊活動",
        "example": "We’re expecting heavy rain. The afternoon outing is off.",
        "translation": "預計有大雨。下午的出遊活動取消了。"
      }
    ],
    "questions": [
      {
        "prompt": "為什麼步道還沒開？",
        "options": [
          "橋附近淹水",
          "風太強",
          "正在鋪路"
        ],
        "answer": 0,
        "evidence": "No, there's still flooding near the bridge. The boat tour is running, though.",
        "explanation": "還沒，橋附近還在淹水。不過遊船有開。（flooding：淹水）"
      },
      {
        "prompt": "最晚何時報到？",
        "options": [
          "十點半",
          "十一點半",
          "十一點"
        ],
        "answer": 0,
        "evidence": "Yes, there's room on the eleven o'clock sailing. Check in by ten thirty.",
        "explanation": "可以，十一點的船還有位子。最晚十點半報到。（sailing：船班）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "Has the lakeside track reopened after last night's rain?\nNo, there's still flooding near the bridge. The boat tour is running, though.\nCould we switch our booking from the afternoon to this morning?\nYes, there's room on the eleven o'clock sailing. Check in by ten thirty.",
    "translation": "昨夜下雨後，湖邊步道重新開放了嗎？\n還沒，橋附近還在淹水。不過遊船有開。\n能把下午預訂的船班換到今天上午嗎？\n可以，十一點的船還有位子。最晚十點半報到。",
    "phrase": "Could we switch our booking from the afternoon to this morning?",
    "phraseZh": "能把下午預訂的船班換到今天上午嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The walking track is open. The waterfall is an hour away. We’re expecting heavy rain. The afternoon outing is off.",
        "translation": "健行步道開放中。到瀑布要一小時。預計有大雨。下午的出遊活動取消了。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "walking track",
              "indoor exhibition",
              "morning tour"
            ],
            "answer": 0,
            "evidence": "The walking track is open. The waterfall is an hour away.",
            "explanation": "walking track 在這裡指「健行步道」。健行步道開放中。到瀑布要一小時。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "好轉",
              "出遊活動",
              "瀑布"
            ],
            "answer": 1,
            "evidence": "We’re expecting heavy rain. The afternoon outing is off.",
            "explanation": "outing 在這裡指「出遊活動」。預計有大雨。下午的出遊活動取消了。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Try the indoor exhibition instead. It’s next to the ticket office. Could we join a morning tour if the weather improves?",
        "translation": "可以改去看室內展覽。就在售票處旁。如果天氣好轉能參加上午導覽嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "walking track",
              "heavy rain",
              "indoor exhibition"
            ],
            "answer": 2,
            "evidence": "Try the indoor exhibition instead. It’s next to the ticket office.",
            "explanation": "indoor exhibition 在這裡指「室內展覽」。可以改去看室內展覽。就在售票處旁。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "好轉",
              "出遊活動",
              "售票處"
            ],
            "answer": 0,
            "evidence": "Could we join a morning tour if the weather improves?",
            "explanation": "improves 在這裡指「好轉」。如果天氣好轉能參加上午導覽嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The waterfall tour is off today. Your ticket now covers the museum and a hot drink.",
        "translation": "今天瀑布行程取消。票改含博物館和熱飲。",
        "questions": [
          {
            "prompt": "取消什麼行程？",
            "options": [
              "博物館",
              "瀑布",
              "遊湖"
            ],
            "answer": 1,
            "evidence": "The waterfall tour is off today. Your ticket now covers the museum and a hot drink.",
            "explanation": "今天瀑布行程取消。票改含博物館和熱飲。"
          },
          {
            "prompt": "另外包含什麼？",
            "options": [
              "熱飲",
              "午餐",
              "接送"
            ],
            "answer": 0,
            "evidence": "The waterfall tour is off today. Your ticket now covers the museum and a hot drink.",
            "explanation": "今天瀑布行程取消。票改含博物館和熱飲。"
          }
        ]
      }
    ]
  },
  {
    "day": 82,
    "title": "晚入住、住宿問題與退房",
    "subtitle": "A short stay",
    "goal": "確認深夜入住的備援方式與隔天退房安排。",
    "words": [
      {
        "term": "check in",
        "meaning": "辦理入住",
        "example": "We'll arrive after midnight. Can we still check in?",
        "translation": "我們午夜後才到，還能辦入住嗎？"
      },
      {
        "term": "lockbox",
        "meaning": "鑰匙保管盒",
        "example": "Yes, use the lockbox by the office and call the night manager if it sticks.",
        "translation": "可以，請用辦公室旁的鑰匙盒，卡住就打給夜班經理。"
      },
      {
        "term": "drop off",
        "meaning": "交還",
        "example": "We leave before breakfast. Where do we drop off the key?",
        "translation": "我們早餐前就走，鑰匙交到哪裡？"
      },
      {
        "term": "invoice",
        "meaning": "發票",
        "example": "Use the key slot beside the door. We'll email your invoice at noon.",
        "translation": "投入門旁的還鑰匙口，中午會把發票寄給你。"
      },
      {
        "term": "arrival details",
        "meaning": "抵達資訊",
        "example": "We’ve received your arrival details. I’ll send a door code shortly.",
        "translation": "已收到抵達資訊。稍後會寄大門密碼。"
      },
      {
        "term": "door code",
        "meaning": "大門密碼",
        "example": "We’ve received your arrival details. I’ll send a door code shortly.",
        "translation": "已收到抵達資訊。稍後會寄大門密碼。"
      },
      {
        "term": "heating",
        "meaning": "暖氣系統",
        "example": "There’s a problem with the heating. I’ll bring an extra blanket.",
        "translation": "暖氣系統有問題。我會送來額外的毯子。"
      },
      {
        "term": "extra blanket",
        "meaning": "額外的毯子",
        "example": "There’s a problem with the heating. I’ll bring an extra blanket.",
        "translation": "暖氣系統有問題。我會送來額外的毯子。"
      }
    ],
    "questions": [
      {
        "prompt": "鑰匙盒卡住要找誰？",
        "options": [
          "司機",
          "早餐廚師",
          "夜班經理"
        ],
        "answer": 2,
        "evidence": "Yes, use the lockbox by the office and call the night manager if it sticks.",
        "explanation": "可以，請用辦公室旁的鑰匙盒，卡住就打給夜班經理。（lockbox：鑰匙保管盒）"
      },
      {
        "prompt": "清早離開時鑰匙放哪？",
        "options": [
          "早餐桌",
          "床頭",
          "門旁投遞口"
        ],
        "answer": 2,
        "evidence": "Use the key slot beside the door. We'll email your invoice at noon.",
        "explanation": "投入門旁的還鑰匙口，中午會把發票寄給你。（invoice：發票）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "We'll arrive after midnight. Can we still check in?\nYes, use the lockbox by the office and call the night manager if it sticks.\nWe leave before breakfast. Where do we drop off the key?\nUse the key slot beside the door. We'll email your invoice at noon.",
    "translation": "我們午夜後才到，還能辦入住嗎？\n可以，請用辦公室旁的鑰匙盒，卡住就打給夜班經理。\n我們早餐前就走，鑰匙交到哪裡？\n投入門旁的還鑰匙口，中午會把發票寄給你。",
    "phrase": "We leave before breakfast. Where do we drop off the key?",
    "phraseZh": "我們早餐前就走，鑰匙交到哪裡？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "We’ve received your arrival details. I’ll send a door code shortly. There’s a problem with the heating. I’ll bring an extra blanket.",
        "translation": "已收到抵達資訊。稍後會寄大門密碼。暖氣系統有問題。我會送來額外的毯子。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "balance",
              "arrival details",
              "room key"
            ],
            "answer": 1,
            "evidence": "We’ve received your arrival details. I’ll send a door code shortly.",
            "explanation": "arrival details 在這裡指「抵達資訊」。已收到抵達資訊。稍後會寄大門密碼。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "信箱",
              "額外的毯子",
              "大門密碼"
            ],
            "answer": 1,
            "evidence": "There’s a problem with the heating. I’ll bring an extra blanket.",
            "explanation": "extra blanket 在這裡指「額外的毯子」。暖氣系統有問題。我會送來額外的毯子。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Please settle the balance tomorrow. We accept card payments. Can I leave my room key in the mailbox?",
        "translation": "明天請結清餘額。我們接受刷卡付款。能把房間鑰匙留在信箱嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "balance",
              "arrival details",
              "heating"
            ],
            "answer": 0,
            "evidence": "Please settle the balance tomorrow. We accept card payments.",
            "explanation": "balance 在這裡指「餘額」。明天請結清餘額。我們接受刷卡付款。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "信箱",
              "額外的毯子",
              "刷卡付款"
            ],
            "answer": 0,
            "evidence": "Can I leave my room key in the mailbox?",
            "explanation": "mailbox 在這裡指「信箱」。能把房間鑰匙留在信箱嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ll leave the key with the night manager. Please see us before breakfast to finish checking in.",
        "translation": "鑰匙交給夜班主管。早餐前請來辦完入住。",
        "questions": [
          {
            "prompt": "找誰拿鑰匙？",
            "options": [
              "清潔人員",
              "餐廳服務生",
              "夜班主管"
            ],
            "answer": 2,
            "evidence": "We’ll leave the key with the night manager. Please see us before breakfast to finish checking in.",
            "explanation": "鑰匙交給夜班主管。早餐前請來辦完入住。"
          },
          {
            "prompt": "何時補辦入住？",
            "options": [
              "早餐前",
              "早餐後",
              "退房時"
            ],
            "answer": 0,
            "evidence": "We’ll leave the key with the night manager. Please see us before breakfast to finish checking in.",
            "explanation": "鑰匙交給夜班主管。早餐前請來辦完入住。"
          }
        ]
      }
    ]
  },
  {
    "day": 83,
    "title": "還車、行李與回程搭機",
    "subtitle": "Flying home",
    "goal": "估算還車後接駁與託運之間的時間。",
    "words": [
      {
        "term": "shuttle",
        "meaning": "接駁車",
        "example": "How long does the shuttle take from the rental depot to departures?",
        "translation": "從租車站搭接駁車到出境大廳要多久？"
      },
      {
        "term": "inspection",
        "meaning": "檢查",
        "example": "About twenty minutes once you're on board. Leave time for the car inspection too.",
        "translation": "上車後約二十分鐘，也要留時間驗車。"
      },
      {
        "term": "bag drop",
        "meaning": "行李託運櫃檯",
        "example": "Our bag drop closes at noon. Could we return the car at nine?",
        "translation": "我們中午截止託運，九點能還車嗎？"
      },
      {
        "term": "carry-on",
        "meaning": "隨身行李",
        "example": "Yes, we'll be open. Keep your carry-on with you on the bus.",
        "translation": "可以，那時已經營業。隨身行李請帶上車。"
      },
      {
        "term": "returns area",
        "meaning": "還車區",
        "example": "Park in the returns area. Remember to check the back seat.",
        "translation": "停在還車區。記得檢查後座。"
      },
      {
        "term": "back seat",
        "meaning": "後座",
        "example": "Park in the returns area. Remember to check the back seat.",
        "translation": "停在還車區。記得檢查後座。"
      },
      {
        "term": "check-in kiosk",
        "meaning": "自助報到機",
        "example": "Take your bags to the bag drop. It’s beside the check-in kiosk.",
        "translation": "把行李拿到託運處。就在自助報到機旁。"
      },
      {
        "term": "return flight",
        "meaning": "回程航班",
        "example": "Your return flight leaves from gate nine. We’ll board by row.",
        "translation": "回程航班從九號門出發。會按座位排數登機。"
      }
    ],
    "questions": [
      {
        "prompt": "二十分鐘是哪一段時間？",
        "options": [
          "驗車時間",
          "上車後的車程",
          "等候託運時間"
        ],
        "answer": 1,
        "evidence": "About twenty minutes once you're on board. Leave time for the car inspection too.",
        "explanation": "上車後約二十分鐘，也要留時間驗車。（inspection：檢查）"
      },
      {
        "prompt": "託運何時截止？",
        "options": [
          "下午兩點",
          "中午十二點",
          "早上九點"
        ],
        "answer": 1,
        "evidence": "Our bag drop closes at noon. Could we return the car at nine?",
        "explanation": "我們中午截止託運，九點能還車嗎？（bag drop：行李託運櫃檯）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "How long does the shuttle take from the rental depot to departures?\nAbout twenty minutes once you're on board. Leave time for the car inspection too.\nOur bag drop closes at noon. Could we return the car at nine?\nYes, we'll be open. Keep your carry-on with you on the bus.",
    "translation": "從租車站搭接駁車到出境大廳要多久？\n上車後約二十分鐘，也要留時間驗車。\n我們中午截止託運，九點能還車嗎？\n可以，那時已經營業。隨身行李請帶上車。",
    "phrase": "Our bag drop closes at noon. Could we return the car at nine?",
    "phraseZh": "我們中午截止託運，九點能還車嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Park in the returns area. Remember to check the back seat. Take your bags to the bag drop. It’s beside the check-in kiosk.",
        "translation": "停在還車區。記得檢查後座。把行李拿到託運處。就在自助報到機旁。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "return flight",
              "returns area",
              "aisle seat"
            ],
            "answer": 1,
            "evidence": "Park in the returns area. Remember to check the back seat.",
            "explanation": "returns area 在這裡指「還車區」。停在還車區。記得檢查後座。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "前方",
              "後座",
              "自助報到機"
            ],
            "answer": 2,
            "evidence": "Take your bags to the bag drop. It’s beside the check-in kiosk.",
            "explanation": "check-in kiosk 在這裡指「自助報到機」。把行李拿到託運處。就在自助報到機旁。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Your return flight leaves from gate nine. We’ll board by row. Is there an aisle seat near the front?",
        "translation": "回程航班從九號門出發。會按座位排數登機。前方有走道座位嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "return flight",
              "returns area",
              "bag drop"
            ],
            "answer": 0,
            "evidence": "Your return flight leaves from gate nine. We’ll board by row.",
            "explanation": "return flight 在這裡指「回程航班」。回程航班從九號門出發。會按座位排數登機。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "自助報到機",
              "前方",
              "排數"
            ],
            "answer": 1,
            "evidence": "Is there an aisle seat near the front?",
            "explanation": "front 在這裡指「前方」。前方有走道座位嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The airport bus stops on level two. Take the lift with your luggage and get off beside the café.",
        "translation": "機場巴士停在二樓。帶行李搭電梯，在咖啡館旁出電梯。",
        "questions": [
          {
            "prompt": "車停在哪層？",
            "options": [
              "二樓",
              "一樓",
              "地下室"
            ],
            "answer": 0,
            "evidence": "The airport bus stops on level two. Take the lift with your luggage and get off beside the café.",
            "explanation": "機場巴士停在二樓。帶行李搭電梯，在咖啡館旁出電梯。"
          },
          {
            "prompt": "建議搭什麼上樓？",
            "options": [
              "電扶梯",
              "電梯",
              "樓梯"
            ],
            "answer": 1,
            "evidence": "The airport bus stops on level two. Take the lift with your luggage and get off beside the café.",
            "explanation": "機場巴士停在二樓。帶行李搭電梯，在咖啡館旁出電梯。"
          }
        ]
      }
    ]
  },
  {
    "day": 84,
    "title": "週複習：完成多情境溝通任務",
    "subtitle": "One last change",
    "goal": "用一段電話同時確認行李、交通與用餐安排。",
    "words": [
      {
        "term": "luggage storage",
        "meaning": "行李寄放處",
        "example": "Our train is late. Can we still use your luggage storage after six?",
        "translation": "火車晚點了，六點後還能寄放行李嗎？"
      },
      {
        "term": "shuttle",
        "meaning": "接駁車",
        "example": "Yes, until eight. The last free shuttle leaves the station at seven.",
        "translation": "可以，開到八點。最後一班免費接駁車七點離開車站。"
      },
      {
        "term": "reservation",
        "meaning": "訂位",
        "example": "Could you also move our dinner reservation to seven thirty?",
        "translation": "也能把晚餐訂位改到七點半嗎？"
      },
      {
        "term": "delay",
        "meaning": "延誤",
        "example": "Certainly. Please let us know if there's another delay.",
        "translation": "沒問題。如果再延誤，請通知我們。"
      },
      {
        "term": "rental car",
        "meaning": "租用車輛",
        "example": "Your rental car is outside. The keys are in the lockbox.",
        "translation": "租用車輛在外面。鑰匙在密碼鑰匙盒裡。"
      },
      {
        "term": "lockbox",
        "meaning": "密碼鑰匙盒",
        "example": "Your rental car is outside. The keys are in the lockbox.",
        "translation": "租用車輛在外面。鑰匙在密碼鑰匙盒裡。"
      },
      {
        "term": "morning tour",
        "meaning": "上午導覽",
        "example": "The morning tour is full. Try the indoor exhibition instead.",
        "translation": "上午導覽滿了。改去看室內展覽吧。"
      },
      {
        "term": "indoor exhibition",
        "meaning": "室內展覽",
        "example": "The morning tour is full. Try the indoor exhibition instead.",
        "translation": "上午導覽滿了。改去看室內展覽吧。"
      }
    ],
    "questions": [
      {
        "prompt": "末班接駁車幾點離開？",
        "options": [
          "七點",
          "八點",
          "六點"
        ],
        "answer": 0,
        "evidence": "Yes, until eight. The last free shuttle leaves the station at seven.",
        "explanation": "可以，開到八點。最後一班免費接駁車七點離開車站。（shuttle：接駁車）"
      },
      {
        "prompt": "晚餐想改到幾點？",
        "options": [
          "七點",
          "七點半",
          "八點半"
        ],
        "answer": 1,
        "evidence": "Could you also move our dinner reservation to seven thirty?",
        "explanation": "也能把晚餐訂位改到七點半嗎？（reservation：訂位）"
      }
    ],
    "setting": "串起完整的旅行一天",
    "passage": "Our train is late. Can we still use your luggage storage after six?\nYes, until eight. The last free shuttle leaves the station at seven.\nCould you also move our dinner reservation to seven thirty?\nCertainly. Please let us know if there's another delay.",
    "translation": "火車晚點了，六點後還能寄放行李嗎？\n可以，開到八點。最後一班免費接駁車七點離開車站。\n也能把晚餐訂位改到七點半嗎？\n沒問題。如果再延誤，請通知我們。",
    "phrase": "Could you also move our dinner reservation to seven thirty?",
    "phraseZh": "也能把晚餐訂位改到七點半嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your rental car is outside. The keys are in the lockbox. The morning tour is full. Try the indoor exhibition instead.",
        "translation": "租用車輛在外面。鑰匙在密碼鑰匙盒裡。上午導覽滿了。改去看室內展覽吧。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "room key",
              "shuttle ride",
              "rental car"
            ],
            "answer": 2,
            "evidence": "Your rental car is outside. The keys are in the lockbox.",
            "explanation": "rental car 在這裡指「租用車輛」。租用車輛在外面。鑰匙在密碼鑰匙盒裡。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "室內展覽",
              "回程航班",
              "密碼鑰匙盒"
            ],
            "answer": 0,
            "evidence": "The morning tour is full. Try the indoor exhibition instead.",
            "explanation": "indoor exhibition 在這裡指「室內展覽」。上午導覽滿了。改去看室內展覽吧。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Collect your room key here. We’ve left an extra blanket upstairs. Can I book a shuttle ride for my return flight?",
        "translation": "在此領取房間鑰匙。樓上放了額外的毯子。能預約配合回程航班的接駁車程嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "rental car",
              "room key",
              "morning tour"
            ],
            "answer": 1,
            "evidence": "Collect your room key here. We’ve left an extra blanket upstairs.",
            "explanation": "room key 在這裡指「房間鑰匙」。在此領取房間鑰匙。樓上放了額外的毯子。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "室內展覽",
              "回程航班",
              "額外的毯子"
            ],
            "answer": 1,
            "evidence": "Can I book a shuttle ride for my return flight?",
            "explanation": "return flight 在這裡指「回程航班」。能預約配合回程航班的接駁車程嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ll check out at nine and return the car by ten. Our flight isn’t until two this afternoon.",
        "translation": "九點退房，十點前還車。班機下午兩點才起飛。",
        "questions": [
          {
            "prompt": "最先做什麼？",
            "options": [
              "退房",
              "還車",
              "搭機"
            ],
            "answer": 0,
            "evidence": "We’ll check out at nine and return the car by ten. Our flight isn’t until two this afternoon.",
            "explanation": "九點退房，十點前還車。班機下午兩點才起飛。"
          },
          {
            "prompt": "幾點前還車？",
            "options": [
              "九點",
              "十點",
              "下午兩點"
            ],
            "answer": 1,
            "evidence": "We’ll check out at nine and return the car by ten. Our flight isn’t until two this afternoon.",
            "explanation": "九點退房，十點前還車。班機下午兩點才起飛。"
          }
        ]
      }
    ]
  },
  {
    "day": 85,
    "title": "總演練：登機、轉機與入境",
    "subtitle": "From gate to border",
    "goal": "不看提示，說出新登機口、轉機時的行李步驟，再詢問食物申報。",
    "words": [
      {
        "term": "boarding pass",
        "meaning": "登機證",
        "example": "My boarding pass says gate six, but the screen says sixteen. Which is right?",
        "translation": "登機證寫六號，螢幕卻寫十六號。哪個才對？"
      },
      {
        "term": "collect",
        "meaning": "領取",
        "example": "Use gate sixteen. At your connection, collect your bag before checking it in again.",
        "translation": "到十六號登機口。轉機時請領回行李，再重新託運。"
      },
      {
        "term": "declare",
        "meaning": "申報",
        "example": "I have some dried fruit to declare on arrival. Should I keep it handy?",
        "translation": "我有果乾要在入境時申報，需要放在容易拿的地方嗎？"
      },
      {
        "term": "officer",
        "meaning": "查驗人員",
        "example": "Yes, keep it where you can show it to the officer along with your declaration.",
        "translation": "要，放在能和申報資料一起出示給查驗人員的地方。"
      },
      {
        "term": "gate change",
        "meaning": "更換登機口",
        "example": "There’s a gate change for your connecting flight. Please head to gate ten.",
        "translation": "你的轉接航班有更換登機口。請到十號門。"
      },
      {
        "term": "connecting flight",
        "meaning": "轉接航班",
        "example": "There’s a gate change for your connecting flight. Please head to gate ten.",
        "translation": "你的轉接航班有更換登機口。請到十號門。"
      },
      {
        "term": "baggage claim",
        "meaning": "行李提領區",
        "example": "Go to baggage claim downstairs. Your bags are on carousel four.",
        "translation": "到樓下的行李提領區。行李在四號行李轉盤。"
      },
      {
        "term": "carousel",
        "meaning": "行李轉盤",
        "example": "Go to baggage claim downstairs. Your bags are on carousel four.",
        "translation": "到樓下的行李提領區。行李在四號行李轉盤。"
      }
    ],
    "questions": [
      {
        "prompt": "現在哪個登機口才對？",
        "options": [
          "六十號",
          "十六號",
          "六號"
        ],
        "answer": 1,
        "evidence": "Use gate sixteen. At your connection, collect your bag before checking it in again.",
        "explanation": "到十六號登機口。轉機時請領回行李，再重新託運。（collect：領取）"
      },
      {
        "prompt": "旅客準備申報什麼？",
        "options": [
          "肉乾",
          "果乾",
          "登山鞋"
        ],
        "answer": 1,
        "evidence": "I have some dried fruit to declare on arrival. Should I keep it handy?",
        "explanation": "我有果乾要在入境時申報，需要放在容易拿的地方嗎？（declare：申報）"
      }
    ],
    "setting": "出發前總演練",
    "passage": "My boarding pass says gate six, but the screen says sixteen. Which is right?\nUse gate sixteen. At your connection, collect your bag before checking it in again.\nI have some dried fruit to declare on arrival. Should I keep it handy?\nYes, keep it where you can show it to the officer along with your declaration.",
    "translation": "登機證寫六號，螢幕卻寫十六號。哪個才對？\n到十六號登機口。轉機時請領回行李，再重新託運。\n我有果乾要在入境時申報，需要放在容易拿的地方嗎？\n要，放在能和申報資料一起出示給查驗人員的地方。",
    "phrase": "I have some dried fruit to declare on arrival. Should I keep it handy?",
    "phraseZh": "我有果乾要在入境時申報，需要放在容易拿的地方嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "There’s a gate change for your connecting flight. Please head to gate ten. Go to baggage claim downstairs. Your bags are on carousel four.",
        "translation": "你的轉接航班有更換登機口。請到十號門。到樓下的行李提領區。行李在四號行李轉盤。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "gate change",
              "passport",
              "declare"
            ],
            "answer": 0,
            "evidence": "There’s a gate change for your connecting flight. Please head to gate ten.",
            "explanation": "gate change 在這裡指「更換登機口」。你的轉接航班有更換登機口。請到十號門。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "行李轉盤",
              "戶外裝備",
              "轉接航班"
            ],
            "answer": 0,
            "evidence": "Go to baggage claim downstairs. Your bags are on carousel four.",
            "explanation": "carousel 在這裡指「行李轉盤」。到樓下的行李提領區。行李在四號行李轉盤。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Show your passport here. Take your boots to the inspection area. Do I need to declare this outdoor equipment?",
        "translation": "請在此出示護照。靴子帶去檢查區。需要申報這些戶外裝備嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "gate change",
              "passport",
              "baggage claim"
            ],
            "answer": 1,
            "evidence": "Show your passport here. Take your boots to the inspection area.",
            "explanation": "passport 在這裡指「護照」。請在此出示護照。靴子帶去檢查區。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "行李轉盤",
              "檢查",
              "戶外裝備"
            ],
            "answer": 2,
            "evidence": "Do I need to declare this outdoor equipment?",
            "explanation": "outdoor equipment 在這裡指「戶外裝備」。需要申報這些戶外裝備嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your flight has changed terminals. Take the free bus and keep your passport with you.",
        "translation": "航班改航廈了。搭免費巴士，護照隨身帶。",
        "questions": [
          {
            "prompt": "變更了什麼？",
            "options": [
              "日期",
              "航廈",
              "目的地"
            ],
            "answer": 1,
            "evidence": "Your flight has changed terminals. Take the free bus and keep your passport with you.",
            "explanation": "航班改航廈了。搭免費巴士，護照隨身帶。"
          },
          {
            "prompt": "怎麼過去？",
            "options": [
              "計程車",
              "火車",
              "免費巴士"
            ],
            "answer": 2,
            "evidence": "Your flight has changed terminals. Take the free bus and keep your passport with you.",
            "explanation": "航班改航廈了。搭免費巴士，護照隨身帶。"
          }
        ]
      }
    ]
  },
  {
    "day": 86,
    "title": "總演練：租車、自駕與加油",
    "subtitle": "A change of route",
    "goal": "扮演取車人，核對合約中的道路限制、油品和還車油量。",
    "words": [
      {
        "term": "rental agreement",
        "meaning": "租車合約",
        "example": "Does our rental agreement allow us to use the gravel shortcut?",
        "translation": "租車合約允許走那條碎石捷徑嗎？"
      },
      {
        "term": "sealed roads",
        "meaning": "鋪面道路",
        "example": "No, stay on sealed roads. Take the longer route through town.",
        "translation": "不行，請走鋪面道路。繞遠一點走鎮上那條路。"
      },
      {
        "term": "unleaded petrol",
        "meaning": "無鉛汽油",
        "example": "Where can we buy unleaded petrol on that route before returning the car?",
        "translation": "還車前那條路上哪裡能加無鉛汽油？"
      },
      {
        "term": "full tank",
        "meaning": "滿油箱",
        "example": "There's a station opposite the depot. We need the car back with a full tank.",
        "translation": "租車站對面有加油站，還車時油箱要加滿。"
      },
      {
        "term": "excess",
        "meaning": "保險自負額",
        "example": "Check the rental agreement. The excess is on the last page.",
        "translation": "查看租車合約。保險自負額在最後一頁。"
      },
      {
        "term": "roadworks",
        "meaning": "道路施工",
        "example": "There are roadworks ahead. Look for the detour on this map.",
        "translation": "前方有道路施工。在這張地圖找繞道。"
      },
      {
        "term": "detour",
        "meaning": "繞道",
        "example": "There are roadworks ahead. Look for the detour on this map.",
        "translation": "前方有道路施工。在這張地圖找繞道。"
      },
      {
        "term": "pump",
        "meaning": "加油機",
        "example": "You used pump three. Here’s your receipt.",
        "translation": "你用的是三號加油機。這是收據。"
      }
    ],
    "questions": [
      {
        "prompt": "依這份合約應走哪條路？",
        "options": [
          "碎石捷徑",
          "任何道路",
          "經過鎮上的鋪面道路"
        ],
        "answer": 2,
        "evidence": "No, stay on sealed roads. Take the longer route through town.",
        "explanation": "不行，請走鋪面道路。繞遠一點走鎮上那條路。（sealed roads：鋪面道路）"
      },
      {
        "prompt": "加油站和租車站的相對位置？",
        "options": [
          "正對面",
          "後方",
          "同一棟樓內"
        ],
        "answer": 0,
        "evidence": "There's a station opposite the depot. We need the car back with a full tank.",
        "explanation": "租車站對面有加油站，還車時油箱要加滿。（full tank：滿油箱）"
      }
    ],
    "setting": "出發前總演練",
    "passage": "Does our rental agreement allow us to use the gravel shortcut?\nNo, stay on sealed roads. Take the longer route through town.\nWhere can we buy unleaded petrol on that route before returning the car?\nThere's a station opposite the depot. We need the car back with a full tank.",
    "translation": "租車合約允許走那條碎石捷徑嗎？\n不行，請走鋪面道路。繞遠一點走鎮上那條路。\n還車前那條路上哪裡能加無鉛汽油？\n租車站對面有加油站，還車時油箱要加滿。",
    "phrase": "Where can we buy unleaded petrol on that route before returning the car?",
    "phraseZh": "還車前那條路上哪裡能加無鉛汽油？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Check the rental agreement. The excess is on the last page. There are roadworks ahead. Look for the detour on this map.",
        "translation": "查看租車合約。保險自負額在最後一頁。前方有道路施工。在這張地圖找繞道。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "rental agreement",
              "pump",
              "full tank"
            ],
            "answer": 0,
            "evidence": "Check the rental agreement. The excess is on the last page.",
            "explanation": "rental agreement 在這裡指「租車合約」。查看租車合約。保險自負額在最後一頁。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "無鉛汽油",
              "繞道",
              "保險自負額"
            ],
            "answer": 1,
            "evidence": "There are roadworks ahead. Look for the detour on this map.",
            "explanation": "detour 在這裡指「繞道」。前方有道路施工。在這張地圖找繞道。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "You used pump three. Here’s your receipt. Should I return the car with a full tank of unleaded petrol?",
        "translation": "你用的是三號加油機。這是收據。還車需要滿油箱，加的是無鉛汽油嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "rental agreement",
              "roadworks",
              "pump"
            ],
            "answer": 2,
            "evidence": "You used pump three. Here’s your receipt.",
            "explanation": "pump 在這裡指「加油機」。你用的是三號加油機。這是收據。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "無鉛汽油",
              "繞道",
              "收據"
            ],
            "answer": 0,
            "evidence": "Should I return the car with a full tank of unleaded petrol?",
            "explanation": "unleaded petrol 在這裡指「無鉛汽油」。還車需要滿油箱，加的是無鉛汽油嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Your car takes petrol. There’s a station near the return office, but it closes at eight.",
        "translation": "你的車用汽油。還車處附近有加油站，但八點打烊。",
        "questions": [
          {
            "prompt": "車用什麼油？",
            "options": [
              "柴油",
              "汽油",
              "未提到"
            ],
            "answer": 1,
            "evidence": "Your car takes petrol. There’s a station near the return office, but it closes at eight.",
            "explanation": "你的車用汽油。還車處附近有加油站，但八點打烊。"
          },
          {
            "prompt": "加油站何時關門？",
            "options": [
              "八點",
              "六點",
              "十點"
            ],
            "answer": 0,
            "evidence": "Your car takes petrol. There’s a station near the return office, but it closes at eight.",
            "explanation": "你的車用汽油。還車處附近有加油站，但八點打烊。"
          }
        ]
      }
    ]
  },
  {
    "day": 87,
    "title": "總演練：住宿、購物與餐飲",
    "subtitle": "A busy evening",
    "goal": "用自己的抵達時間，向旅館詢問領鑰匙、外帶晚餐和採買地點。",
    "words": [
      {
        "term": "takeaway",
        "meaning": "外帶餐點",
        "example": "We'll arrive at eight. Can we collect our key and order takeaway nearby?",
        "translation": "我們八點到，能領鑰匙並在附近買外帶晚餐嗎？"
      },
      {
        "term": "lockbox",
        "meaning": "鑰匙保管盒",
        "example": "Your key will be in the lockbox. The café takes orders until half past eight.",
        "translation": "鑰匙會放在鑰匙盒，咖啡店接單到八點半。"
      },
      {
        "term": "walking distance",
        "meaning": "步行可達的距離",
        "example": "Is there a shop within walking distance that sells rain jackets?",
        "translation": "走路能到的範圍內有賣雨衣的商店嗎？"
      },
      {
        "term": "receipt",
        "meaning": "收據",
        "example": "The outdoor store across the road opens at nine tomorrow. Keep the receipt for exchanges.",
        "translation": "馬路對面的戶外用品店明早九點開門，換貨要留收據。"
      },
      {
        "term": "twin room",
        "meaning": "雙床房",
        "example": "Your twin room is ready. Breakfast is in the shared kitchen.",
        "translation": "你的雙床房好了。早餐在共用廚房。"
      },
      {
        "term": "shared kitchen",
        "meaning": "共用廚房",
        "example": "Your twin room is ready. Breakfast is in the shared kitchen.",
        "translation": "你的雙床房好了。早餐在共用廚房。"
      },
      {
        "term": "gloves",
        "meaning": "手套",
        "example": "These gloves are on sale. This is the only size left.",
        "translation": "這些手套在特價。只剩這個尺寸。"
      },
      {
        "term": "size",
        "meaning": "尺寸",
        "example": "These gloves are on sale. This is the only size left.",
        "translation": "這些手套在特價。只剩這個尺寸。"
      }
    ],
    "questions": [
      {
        "prompt": "最晚幾點能向咖啡店點餐？",
        "options": [
          "晚上七點",
          "晚上八點半",
          "晚上九點"
        ],
        "answer": 1,
        "evidence": "Your key will be in the lockbox. The café takes orders until half past eight.",
        "explanation": "鑰匙會放在鑰匙盒，咖啡店接單到八點半。（lockbox：鑰匙保管盒）"
      },
      {
        "prompt": "為了方便換貨要保留什麼？",
        "options": [
          "鑰匙",
          "訂房單",
          "收據"
        ],
        "answer": 2,
        "evidence": "The outdoor store across the road opens at nine tomorrow. Keep the receipt for exchanges.",
        "explanation": "馬路對面的戶外用品店明早九點開門，換貨要留收據。（receipt：收據）"
      }
    ],
    "setting": "出發前總演練",
    "passage": "We'll arrive at eight. Can we collect our key and order takeaway nearby?\nYour key will be in the lockbox. The café takes orders until half past eight.\nIs there a shop within walking distance that sells rain jackets?\nThe outdoor store across the road opens at nine tomorrow. Keep the receipt for exchanges.",
    "translation": "我們八點到，能領鑰匙並在附近買外帶晚餐嗎？\n鑰匙會放在鑰匙盒，咖啡店接單到八點半。\n走路能到的範圍內有賣雨衣的商店嗎？\n馬路對面的戶外用品店明早九點開門，換貨要留收據。",
    "phrase": "Is there a shop within walking distance that sells rain jackets?",
    "phraseZh": "走路能到的範圍內有賣雨衣的商店嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Your twin room is ready. Breakfast is in the shared kitchen. These gloves are on sale. This is the only size left.",
        "translation": "你的雙床房好了。早餐在共用廚房。這些手套在特價。只剩這個尺寸。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "main course",
              "twin room",
              "bill"
            ],
            "answer": 1,
            "evidence": "Your twin room is ready. Breakfast is in the shared kitchen.",
            "explanation": "twin room 在這裡指「雙床房」。你的雙床房好了。早餐在共用廚房。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "現金",
              "尺寸",
              "共用廚房"
            ],
            "answer": 1,
            "evidence": "These gloves are on sale. This is the only size left.",
            "explanation": "size 在這裡指「尺寸」。這些手套在特價。只剩這個尺寸。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "The main course comes with a side salad. Drinks cost more. Can I pay the bill in cash?",
        "translation": "主餐附配菜沙拉。飲料另計。可以用現金付帳單嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "main course",
              "twin room",
              "gloves"
            ],
            "answer": 0,
            "evidence": "The main course comes with a side salad. Drinks cost more.",
            "explanation": "main course 在這裡指「主餐」。主餐附配菜沙拉。飲料另計。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "現金",
              "尺寸",
              "配菜沙拉"
            ],
            "answer": 0,
            "evidence": "Can I pay the bill in cash?",
            "explanation": "cash 在這裡指「現金」。可以用現金付帳單嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "The hotel kitchen is closed tonight. Show your room key at the café next door for a discount.",
        "translation": "飯店廚房今晚不開。到隔壁咖啡館出示房間鑰匙有折扣。",
        "questions": [
          {
            "prompt": "去哪裡享折扣？",
            "options": [
              "飯店廚房",
              "超市",
              "隔壁咖啡館"
            ],
            "answer": 2,
            "evidence": "The hotel kitchen is closed tonight. Show your room key at the café next door for a discount.",
            "explanation": "飯店廚房今晚不開。到隔壁咖啡館出示房間鑰匙有折扣。"
          },
          {
            "prompt": "出示什麼？",
            "options": [
              "房間鑰匙",
              "收據",
              "護照"
            ],
            "answer": 0,
            "evidence": "The hotel kitchen is closed tonight. Show your room key at the café next door for a discount.",
            "explanation": "飯店廚房今晚不開。到隔壁咖啡館出示房間鑰匙有折扣。"
          }
        ]
      }
    ]
  },
  {
    "day": 88,
    "title": "總演練：秋季天候、步道與活動",
    "subtitle": "A safer afternoon",
    "goal": "先複述步道警告，再用英文提出一個室內替代方案。",
    "words": [
      {
        "term": "forecast",
        "meaning": "天氣預報",
        "example": "With the afternoon forecast turning worse, is the ridge walk still open?",
        "translation": "下午預報變差了，稜線步道還開放嗎？"
      },
      {
        "term": "closure",
        "meaning": "封閉",
        "example": "No, strong gusts have forced a closure. The guided walk is off too.",
        "translation": "沒有，強陣風迫使步道封閉，導覽健行也取消了。"
      },
      {
        "term": "switch to",
        "meaning": "改參加",
        "example": "Could we switch to the indoor workshop instead of walking tomorrow?",
        "translation": "我們可以改參加室內工作坊，不改到明天健行嗎？"
      },
      {
        "term": "visitor centre",
        "meaning": "遊客中心",
        "example": "Yes, meet at the visitor centre by two and bring your booking code.",
        "translation": "可以，最晚兩點到遊客中心集合，記得帶訂位代碼。"
      },
      {
        "term": "gusts",
        "meaning": "陣風",
        "example": "The forecast mentions strong gusts. Our guide is checking the route.",
        "translation": "天氣預報提到強烈陣風。導遊正在確認路線。"
      },
      {
        "term": "track",
        "meaning": "步道",
        "example": "The track to the lookout is closed. We’ve changed our plans.",
        "translation": "通往觀景台的步道封閉。我們改變了計畫。"
      },
      {
        "term": "lookout",
        "meaning": "觀景台",
        "example": "The track to the lookout is closed. We’ve changed our plans.",
        "translation": "通往觀景台的步道封閉。我們改變了計畫。"
      },
      {
        "term": "rain jacket",
        "meaning": "雨衣外套",
        "example": "We’ll meet at the visitor centre. Bring a rain jacket.",
        "translation": "在遊客中心集合。帶上雨衣外套。"
      }
    ],
    "questions": [
      {
        "prompt": "什麼原因導致封閉？",
        "options": [
          "強陣風",
          "落石",
          "施工"
        ],
        "answer": 0,
        "evidence": "No, strong gusts have forced a closure. The guided walk is off too.",
        "explanation": "沒有，強陣風迫使步道封閉，導覽健行也取消了。（closure：封閉）"
      },
      {
        "prompt": "參加替代活動要帶什麼？",
        "options": [
          "車鑰匙",
          "訂位代碼",
          "雪鏈"
        ],
        "answer": 1,
        "evidence": "Yes, meet at the visitor centre by two and bring your booking code.",
        "explanation": "可以，最晚兩點到遊客中心集合，記得帶訂位代碼。（visitor centre：遊客中心）"
      }
    ],
    "setting": "出發前總演練",
    "passage": "With the afternoon forecast turning worse, is the ridge walk still open?\nNo, strong gusts have forced a closure. The guided walk is off too.\nCould we switch to the indoor workshop instead of walking tomorrow?\nYes, meet at the visitor centre by two and bring your booking code.",
    "translation": "下午預報變差了，稜線步道還開放嗎？\n沒有，強陣風迫使步道封閉，導覽健行也取消了。\n我們可以改參加室內工作坊，不改到明天健行嗎？\n可以，最晚兩點到遊客中心集合，記得帶訂位代碼。",
    "phrase": "Could we switch to the indoor workshop instead of walking tomorrow?",
    "phraseZh": "我們可以改參加室內工作坊，不改到明天健行嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "The forecast mentions strong gusts. Our guide is checking the route. The track to the lookout is closed. We’ve changed our plans.",
        "translation": "天氣預報提到強烈陣風。導遊正在確認路線。通往觀景台的步道封閉。我們改變了計畫。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "visitor centre",
              "forecast",
              "postpone"
            ],
            "answer": 1,
            "evidence": "The forecast mentions strong gusts. Our guide is checking the route.",
            "explanation": "forecast 在這裡指「天氣預報」。天氣預報提到強烈陣風。導遊正在確認路線。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "導覽健行",
              "陣風",
              "觀景台"
            ],
            "answer": 2,
            "evidence": "The track to the lookout is closed. We’ve changed our plans.",
            "explanation": "lookout 在這裡指「觀景台」。通往觀景台的步道封閉。我們改變了計畫。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "We’ll meet at the visitor centre. Bring a rain jacket. Can we postpone our guided walk until Friday?",
        "translation": "在遊客中心集合。帶上雨衣外套。我們可以延後這趟導覽健行到星期五嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "visitor centre",
              "forecast",
              "track"
            ],
            "answer": 0,
            "evidence": "We’ll meet at the visitor centre. Bring a rain jacket.",
            "explanation": "visitor centre 在這裡指「遊客中心」。在遊客中心集合。帶上雨衣外套。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "觀景台",
              "導覽健行",
              "雨衣外套"
            ],
            "answer": 1,
            "evidence": "Can we postpone our guided walk until Friday?",
            "explanation": "guided walk 在這裡指「導覽健行」。我們可以延後這趟導覽健行到星期五嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Strong winds have delayed the boat. We’ll meet inside the visitor centre at noon for an update.",
        "translation": "強風使船班延誤。中午到遊客中心內集合聽最新消息。",
        "questions": [
          {
            "prompt": "為何延誤？",
            "options": [
              "強風",
              "濃霧",
              "機械故障"
            ],
            "answer": 0,
            "evidence": "Strong winds have delayed the boat. We’ll meet inside the visitor centre at noon for an update.",
            "explanation": "強風使船班延誤。中午到遊客中心內集合聽最新消息。"
          },
          {
            "prompt": "何時集合？",
            "options": [
              "早上",
              "中午",
              "傍晚"
            ],
            "answer": 1,
            "evidence": "Strong winds have delayed the boat. We’ll meet inside the visitor centre at noon for an update.",
            "explanation": "強風使船班延誤。中午到遊客中心內集合聽最新消息。"
          }
        ]
      }
    ]
  },
  {
    "day": 89,
    "title": "總演練：取消、救援與求助",
    "subtitle": "Two calls to make",
    "goal": "分兩通電話練習，先說明安全狀況和位置，再向業者詢問取消條件。",
    "words": [
      {
        "term": "roadside assistance",
        "meaning": "道路救援",
        "example": "We're safely parked at the museum. Can you send roadside assistance?",
        "translation": "我們已安全停在博物館，能派道路救援嗎？"
      },
      {
        "term": "technician",
        "meaning": "技師",
        "example": "Yes, stay by the phone. The technician will ring when she's nearby.",
        "translation": "可以，請留意電話。技師快到時會打給你。"
      },
      {
        "term": "cancel",
        "meaning": "取消",
        "example": "Hello, we can't reach your tour in time. Can we cancel or move it to Friday?",
        "translation": "你好，我們來不及參加你們的行程，能取消或改到週五嗎？"
      },
      {
        "term": "refund",
        "meaning": "退款",
        "example": "It's too late for a refund, but I can move both tickets to Friday for free.",
        "translation": "已過退款期限，不過我能免費把兩張票改到週五。"
      },
      {
        "term": "reference number",
        "meaning": "查詢編號",
        "example": "I need to cancel my booking. Here’s my reference number.",
        "translation": "我要取消預訂。這是查詢編號。"
      },
      {
        "term": "engine",
        "meaning": "引擎",
        "example": "Our engine won’t start. We’ve called roadside assistance.",
        "translation": "我們的引擎發不動。已聯絡道路救援。"
      },
      {
        "term": "tow truck",
        "meaning": "拖吊車",
        "example": "A tow truck is coming. The driver needs a nearby landmark.",
        "translation": "拖吊車正在來的路上。司機需要附近的地標。"
      },
      {
        "term": "landmark",
        "meaning": "地標",
        "example": "A tow truck is coming. The driver needs a nearby landmark.",
        "translation": "拖吊車正在來的路上。司機需要附近的地標。"
      }
    ],
    "questions": [
      {
        "prompt": "技師接近時會怎麼做？",
        "options": [
          "打電話",
          "取消救援",
          "寄電子郵件"
        ],
        "answer": 0,
        "evidence": "Yes, stay by the phone. The technician will ring when she's nearby.",
        "explanation": "可以，請留意電話。技師快到時會打給你。（technician：技師）"
      },
      {
        "prompt": "業者能提供哪個方案？",
        "options": [
          "免費改到週五",
          "只有一人能改期",
          "全額退款"
        ],
        "answer": 0,
        "evidence": "It's too late for a refund, but I can move both tickets to Friday for free.",
        "explanation": "已過退款期限，不過我能免費把兩張票改到週五。（refund：退款）"
      }
    ],
    "setting": "出發前總演練",
    "passage": "We're safely parked at the museum. Can you send roadside assistance?\nYes, stay by the phone. The technician will ring when she's nearby.\nHello, we can't reach your tour in time. Can we cancel or move it to Friday?\nIt's too late for a refund, but I can move both tickets to Friday for free.",
    "translation": "我們已安全停在博物館，能派道路救援嗎？\n可以，請留意電話。技師快到時會打給你。\n你好，我們來不及參加你們的行程，能取消或改到週五嗎？\n已過退款期限，不過我能免費把兩張票改到週五。",
    "phrase": "We're safely parked at the museum. Can you send roadside assistance?",
    "phraseZh": "我們已安全停在博物館，能派道路救援嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "I need to cancel my booking. Here’s my reference number. Our engine won’t start. We’ve called roadside assistance.",
        "translation": "我要取消預訂。這是查詢編號。我們的引擎發不動。已聯絡道路救援。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "tow truck",
              "text",
              "cancel"
            ],
            "answer": 2,
            "evidence": "I need to cancel my booking. Here’s my reference number.",
            "explanation": "cancel 在這裡指「取消」。我要取消預訂。這是查詢編號。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "道路救援",
              "抵達時間",
              "查詢編號"
            ],
            "answer": 0,
            "evidence": "Our engine won’t start. We’ve called roadside assistance.",
            "explanation": "roadside assistance 在這裡指「道路救援」。我們的引擎發不動。已聯絡道路救援。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "A tow truck is coming. The driver needs a nearby landmark. Can you text me the arrival time?",
        "translation": "拖吊車正在來的路上。司機需要附近的地標。能傳簡訊告訴我抵達時間嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "cancel",
              "tow truck",
              "engine"
            ],
            "answer": 1,
            "evidence": "A tow truck is coming. The driver needs a nearby landmark.",
            "explanation": "tow truck 在這裡指「拖吊車」。拖吊車正在來的路上。司機需要附近的地標。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "道路救援",
              "抵達時間",
              "地標"
            ],
            "answer": 1,
            "evidence": "Can you text me the arrival time?",
            "explanation": "arrival time 在這裡指「抵達時間」。能傳簡訊告訴我抵達時間嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "We’ve sent help to the wrong entrance. Please tell the driver you’re by the east gate near the river.",
        "translation": "救援派錯入口了。請告訴司機你在河邊的東門。",
        "questions": [
          {
            "prompt": "要聯絡誰？",
            "options": [
              "司機",
              "旅館",
              "導遊"
            ],
            "answer": 0,
            "evidence": "We’ve sent help to the wrong entrance. Please tell the driver you’re by the east gate near the river.",
            "explanation": "救援派錯入口了。請告訴司機你在河邊的東門。"
          },
          {
            "prompt": "正確位置在哪？",
            "options": [
              "河邊西門",
              "河邊東門",
              "正門"
            ],
            "answer": 1,
            "evidence": "We’ve sent help to the wrong entrance. Please tell the driver you’re by the east gate near the river.",
            "explanation": "救援派錯入口了。請告訴司機你在河邊的東門。"
          }
        ]
      }
    ]
  },
  {
    "day": 90,
    "title": "出發前檢核與個人弱點複習",
    "subtitle": "A final rehearsal",
    "goal": "找出說不順的三個詞，各造一句，再不看原文重述改動後的安排。",
    "words": [
      {
        "term": "repeat",
        "meaning": "重複",
        "example": "I missed part of your message. Could you repeat the new pickup details slowly?",
        "translation": "你的留言我有一部分沒聽到，可以慢慢再說一次新的接送安排嗎？"
      },
      {
        "term": "entrance",
        "meaning": "入口",
        "example": "Meet at the east entrance at six fifteen, not six fifty. Bring your booking code.",
        "translation": "六點十五分在東入口見，不是六點五十分。帶上訂位代碼。"
      },
      {
        "term": "confirm",
        "meaning": "確認",
        "example": "Let me confirm that. East entrance, a quarter past six, with my code. Is that right?",
        "translation": "讓我確認一下。東入口，六點一刻，帶著代碼，對嗎？"
      },
      {
        "term": "in writing",
        "meaning": "以文字方式",
        "example": "Exactly. I'll also send those details in writing so you can check them later.",
        "translation": "完全正確。我也會把這些細節寫下來傳給你，方便稍後核對。"
      },
      {
        "term": "passport",
        "meaning": "護照",
        "example": "Start with your passport. Check the expiry date one more time.",
        "translation": "先拿出護照。再確認一次到期日。"
      },
      {
        "term": "expiry date",
        "meaning": "到期日",
        "example": "Start with your passport. Check the expiry date one more time.",
        "translation": "先拿出護照。再確認一次到期日。"
      },
      {
        "term": "confirmation email",
        "meaning": "確認信",
        "example": "Save your confirmation email. Keep a screenshot of the address too.",
        "translation": "儲存確認信。也保留地址的螢幕截圖。"
      },
      {
        "term": "screenshot",
        "meaning": "螢幕截圖",
        "example": "Save your confirmation email. Keep a screenshot of the address too.",
        "translation": "儲存確認信。也保留地址的螢幕截圖。"
      }
    ],
    "questions": [
      {
        "prompt": "正確的接送時間和地點？",
        "options": [
          "六點五十分在東入口",
          "六點十五分在西入口",
          "六點十五分在東入口"
        ],
        "answer": 2,
        "evidence": "Meet at the east entrance at six fifteen, not six fifty. Bring your booking code.",
        "explanation": "六點十五分在東入口見，不是六點五十分。帶上訂位代碼。（entrance：入口）"
      },
      {
        "prompt": "對方還會如何協助？",
        "options": [
          "更改訂位代碼",
          "再換一次地點",
          "傳送文字紀錄"
        ],
        "answer": 2,
        "evidence": "Exactly. I'll also send those details in writing so you can check them later.",
        "explanation": "完全正確。我也會把這些細節寫下來傳給你，方便稍後核對。（in writing：以文字方式）"
      }
    ],
    "setting": "出發前總演練",
    "passage": "I missed part of your message. Could you repeat the new pickup details slowly?\nMeet at the east entrance at six fifteen, not six fifty. Bring your booking code.\nLet me confirm that. East entrance, a quarter past six, with my code. Is that right?\nExactly. I'll also send those details in writing so you can check them later.",
    "translation": "你的留言我有一部分沒聽到，可以慢慢再說一次新的接送安排嗎？\n六點十五分在東入口見，不是六點五十分。帶上訂位代碼。\n讓我確認一下。東入口，六點一刻，帶著代碼，對嗎？\n完全正確。我也會把這些細節寫下來傳給你，方便稍後核對。",
    "phrase": "Let me confirm that. East entrance, a quarter past six, with my code. Is that right?",
    "phraseZh": "讓我確認一下。東入口，六點一刻，帶著代碼，對嗎？",
    "note": "本課是虛構的語言練習。實際時間、費用、規定與安全資訊，請向業者或相關主管機關確認。",
    "listening": [
      {
        "title": "聽懂情境",
        "passage": "Start with your passport. Check the expiry date one more time. Save your confirmation email. Keep a screenshot of the address too.",
        "translation": "先拿出護照。再確認一次到期日。儲存確認信。也保留地址的螢幕截圖。",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "passport",
              "meeting point",
              "repeat"
            ],
            "answer": 0,
            "evidence": "Start with your passport. Check the expiry date one more time.",
            "explanation": "passport 在這裡指「護照」。先拿出護照。再確認一次到期日。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "螢幕截圖",
              "寫下",
              "到期日"
            ],
            "answer": 0,
            "evidence": "Save your confirmation email. Keep a screenshot of the address too.",
            "explanation": "screenshot 在這裡指「螢幕截圖」。儲存確認信。也保留地址的螢幕截圖。"
          }
        ]
      },
      {
        "title": "現場應對",
        "passage": "Check your meeting point. Tell your friend the pick-up time. Could you repeat that and write down the details?",
        "translation": "確認集合點。把接送時間告訴朋友。能重複一次並寫下細節嗎？",
        "questions": [
          {
            "prompt": "前半段出現了哪個英文詞或詞組？",
            "options": [
              "passport",
              "meeting point",
              "confirmation email"
            ],
            "answer": 1,
            "evidence": "Check your meeting point. Tell your friend the pick-up time.",
            "explanation": "meeting point 在這裡指「集合點」。確認集合點。把接送時間告訴朋友。"
          },
          {
            "prompt": "後半段提到了哪個意思？",
            "options": [
              "螢幕截圖",
              "接送時間",
              "寫下"
            ],
            "answer": 2,
            "evidence": "Could you repeat that and write down the details?",
            "explanation": "write down 在這裡指「寫下」。能重複一次並寫下細節嗎？"
          }
        ]
      },
      {
        "title": "情境變化・聽細節",
        "passage": "Before you go, check the time on your ticket again. If anything is unclear, ask at the desk for written directions.",
        "translation": "出發前再看一次票面時間。不清楚就請櫃檯寫下指引。",
        "questions": [
          {
            "prompt": "先確認什麼？",
            "options": [
              "票價",
              "票面時間",
              "房號"
            ],
            "answer": 1,
            "evidence": "Before you go, check the time on your ticket again. If anything is unclear, ask at the desk for written directions.",
            "explanation": "出發前再看一次票面時間。不清楚就請櫃檯寫下指引。"
          },
          {
            "prompt": "聽不懂時要請對方做什麼？",
            "options": [
              "取消預訂",
              "打給朋友",
              "寫下指引"
            ],
            "answer": 2,
            "evidence": "Before you go, check the time on your ticket again. If anything is unclear, ask at the desk for written directions.",
            "explanation": "出發前再看一次票面時間。不清楚就請櫃檯寫下指引。"
          }
        ]
      }
    ]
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
