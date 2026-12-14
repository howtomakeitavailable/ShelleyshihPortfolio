// resume-data.js — CONTENT SSOT
// 純資料：禁止 DOM 操作、禁止函式邏輯。修改任何文案只改這個檔案。
// Pre-flight: PII ✅（已移除手機號碼；地點只到城市；未放內部價格與客戶資料）
//             用語 ✅（已對照 AGENTS.md 2.2 禁用詞表）
// 證據標示：已確認／已觀察／估算／概念階段 —— 估算與未驗證的數字一律標示，不當作正式成果。

const RESUME_DATA = Object.freeze({
  meta: {
    lang: "zh-Hant-TW",
    title: "Shelley Shih｜UX 與服務設計作品集",
    description: "從工作流程找問題、整理資訊架構，再用 AI 輔助做出可用原型。"
  },

  ui: {
    skipToContent: "跳到主要內容",
    themeToggle: "切換深色／淺色模式",
    themeLight: "淺色",
    themeDark: "深色",
    styleSwitcherLabel: "VISUAL STYLE",
    styleSwitcherHint: "全站視覺風格",
    styles: [
      { id: "swiss",     label: "Swiss Grid 極簡" },
      { id: "brutal",    label: "Neo-Brutalism 新野獸派" },
      { id: "terminal",  label: "Terminal 極客終端機" },
      { id: "editorial", label: "Editorial 雜誌社論" },
      { id: "paper",     label: "Warm Paper 溫潤紙感" },
      { id: "blueprint", label: "Blueprint 工程藍圖" },
      { id: "glass",     label: "Frosted Glass 透光玻璃" }
    ],
    studioOpen: "外觀與版面",
    studioTitle: "外觀與版面",
    studioClose: "關閉外觀與版面設定",
    layoutSwitcherLabel: "PAGE LAYOUT",
    layoutSwitcherHint: "全站版面結構",
    layouts: [
      { id: "classic",    label: "經典單頁流" },
      { id: "sidebar",    label: "左固定名片＋右作品集" },
      { id: "bento-page", label: "多欄 Bento 矩陣" }
    ],
    heroSkillsLabel: "技能",
    contactCardTitle: "CONTACT",
    contactEmailLabel: "Email",
    sendEmail: "寄送 Email",
    copyEmail: "複製位址",
    copyDone: "已複製",
    copyManual: "已選取，請按 Ctrl+C 複製",
    parProblem: "Problem",
    parAction: "Action",
    parResult: "Result",
    navLabel: "主要導覽",
    filterLabel: "依類型篩選作品",
    filterAll: "全部",
    readCase: "閱讀案例",
    closeDialog: "關閉",
    featured: "代表作",
    problem: "Problem｜真實痛點",
    action: "Action｜關鍵決策",
    result: "Result｜成果",
    limits: "還沒做到的事",
    reflection: "回顧",
    present: "至今",
    links: "相關連結",
    demo: "Demo｜互動展示",
    demoPending: "互動 Demo 準備中",
    openDemo: "在新分頁開啟",
    demoNeedsServer: "直接開啟檔案時，瀏覽器會擋住 Demo。請改雙擊「預覽網站.cmd」。",
    userFlow: "User Flow｜使用流程",
    flowAction: "使用者操作",
    flowSystem: "系統回應",
    flowRule: "規則／防錯",
    flowGap: "尚未做到",
    hasDemo: "Demo",
    hasFlow: "User Flow",
    tagsLabel: "作品類型",
    skillColName: "能力",
    skillColApplied: "用在哪裡",
    skillColSolved: "解決了什麼",
    emptyFilter: "這個分類目前沒有作品。",
    evidenceNote: "數字旁的標籤代表證據強度；估算不當作正式成果。",
    footer: "以原生 HTML、CSS 與 JavaScript 製作，免安裝即可瀏覽。"
  },

  sections: {
    highlights: "重點數字",
    projects: "作品案例",
    experience: "工作經歷",
    skills: "能力與應用",
    education: "學歷與課外活動",
    faq: "常見問題",
    contact: "聯絡方式",
    lookingFor: "OPEN TO WORK"
  },

  profile: {
    name: "Shelley SHIH",
    altName: "石愷萱",
    role: "跨語境資訊梳理 × 數位工具產品設計實踐者",
    location: "Taipei, Taiwan",
    languagesShort: "ZH / EN / JA",
    summary: "畢業於國立臺灣大學歷史學系（輔修日本語文學系），曾赴日本關西大學交換一年，具備中、英、日三語溝通與跨國團隊協作經驗。擅長從日常工作流程與生活使用斷點中發現問題，將複雜資訊重新拆解為結構清楚的資訊架構（IA）與互動流程，並運用 HTML / CSS / JavaScript、Motiff、Google AI Studio 與 AI 協作開發，把抽象構想落地為可實際操作的數位產品與工具。",
    lookingFor: [            // OPEN TO WORK；value 可為字串或陣列（陣列每個元素一行）
      { label: "目前專注領域", value: "工作流程優化、資訊架構（IA）設計、AI 輔助快速原型開發" },
      { label: "尋求職位目標", value: ["Product Designer / UX Designer / 數位產品企劃", "臺北・可全職或專案協作"] }
    ],
    links: [
      { label: "Email", url: "mailto:shelley.shih0509@gmail.com", display: "shelley.shih0509@gmail.com" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/shelleyshihsks/", display: "LinkedIn" }
    ]
  },

  highlights: [
    { value: "6 → 1", unit: "", label: "報價查詢畫面", context: "回覆報價原本要切換 6 個資料來源（已確認）" },
    { value: "100+", unit: "筆", label: "規格可一次批次查詢", context: "每行回傳最佳結果，可匯出 CSV（已確認）" },
    { value: "300", unit: "人", label: "跨文化社團會長", context: "任內舉辦 7 場 50–150 人活動（2024–2025）" },
    { value: "3", unit: "種語言", label: "中文・英文・日文", context: "中文母語；曾赴大阪關西大學交換一年" }
  ],

  projects: [
    {
      id: "pn-dashboard",
      code: "UX-002",
      featured: true,
      title: "PN 報價查詢 Dashboard",
      role: "發現問題・產品規劃・資訊架構・AI 輔助開發（獨力完成）",
      period: "2025 至今",
      tools: ["Claude", "Vibe Coding", "HTML"],
      tags: ["工作流程改善", "資訊架構", "AI 輔助開發"],
      summary: "6 個報價資料來源整合成一個畫面，可批次查上百筆規格。",
      problem: [
        "回一份報價要切 6 個視窗，資料不互通",
        "上百筆規格就要重複查上百次",
        "產品限制只能靠公告與記憶"
      ],
      action: [
        "找出最耗時的環節：跨系統切換、人工比對",
        "單一入口；季度價優先並標示來源",
        "批次查詢＋CSV，迭代到第 4 版"
      ],
      demo: {
        src: "demos/pn-dashboard/index.html?demo=1",
        device: "desktop",
        title: "PN 報價查詢 Dashboard 示範版",
        note: "200 筆隨機示範資料，不含公司價格與客戶資料。可試 Lookup 分頁。"
      },
      userFlow: {
        caption: "依目前第 4 版原型實際支援的功能重建。",
        stages: [
          {
            title: "1　準備資料",
            steps: [
              { kind: "action", text: "上傳四份來源檔：料號總表、季度價格表、報價紀錄、產地資料" },
              { kind: "action", text: "指定每份檔案的欄位對應（自動記在瀏覽器）" },
              { kind: "system", text: "建立搜尋索引，顯示各檔案讀到的筆數" },
              { kind: "rule", text: "索引建立前無法查詢，避免查到不完整的資料" }
            ]
          },
          {
            title: "2　查詢料號",
            steps: [
              { kind: "action", text: "選擇查詢方式：依規格、新料號或舊料號" },
              { kind: "action", text: "貼上客戶的規格文字，欄位自動填入" },
              { kind: "system", text: "顯示解析後的料號格式，使用者確認後才搜尋" },
              { kind: "rule", text: "價格規則：季度價格表優先 → 歷史最低價 → 查無資料" },
              { kind: "action", text: "或一次貼上上百筆規格，每行回傳一筆最佳結果" }
            ]
          },
          {
            title: "3　檢視與匯出",
            steps: [
              { kind: "system", text: "結果表：新舊料號、價格與來源、MOQ、產地、限制標籤" },
              { kind: "action", text: "依限制標籤、有無價格等條件篩選" },
              { kind: "action", text: "匯出 CSV" },
              { kind: "gap", text: "上傳的檔案不會保存，每次使用都要重新上傳" }
            ]
          }
        ]
      },
      result: [
        { metric: "報價查詢畫面", value: "6 → 1", note: "6 個來源整合為單一畫面", evidence: "已確認" },
        { metric: "批次查詢", value: "100+ 筆", note: "一次查完並匯出 CSV", evidence: "已確認" },
        { metric: "產品限制確認", value: "標籤化", note: "限制直接標在結果上", evidence: "已確認" },
        { metric: "整體效率", value: "約 3 倍", note: "個人估算，未正式測量", evidence: "估算" }
      ],
      limits: [
        "每次使用都要重新上傳檔案",
        "只有我在用，未評估錯誤率",
        "無法自行判斷資安風險"
      ],
      reflection: [
        "熟悉流程，所以做得出來",
        "但決策靠直覺，無法驗證對別人也有效",
        "這是我想學 UX 與服務設計的原因"
      ],
      links: []
    },
    {
      id: "group-drink",
      code: "UX-005",
      featured: true,
      title: "團購飲料點單工具",
      role: "發現問題・產品概念・互動設計・AI 輔助開發",
      period: "個人專案",
      tools: ["Google AI Studio"],
      tags: ["互動設計", "AI 輔助開發"],
      summary: "轉盤、投票、AI 推薦選飲料，自動算折扣分帳。",
      problem: [
        "在群組裡手動整理品項、算折扣",
        "選項太多，大家難以決定"
      ],
      action: [
        "拆成兩件事：算錢、選飲料",
        "3 種選擇方式：轉盤、投票、AI 推薦",
        "2 種折扣：整單折扣、平均分攤"
      ],
      demo: {
        src: "demos/group-drink/index.html",
        device: "mobile",
        title: "團訂飲料助手網頁示範版",
        note: "示範版改用內建規則、不連 AI。可按「示範：得正 8 杯」試分帳。"
      },
      userFlow: {
        caption: "一次團購從開團到算錢的流程。",
        stages: [
          {
            title: "開團",
            steps: [
              { kind: "action", text: "建立團購並分享給大家" }
            ]
          },
          {
            title: "決定喝什麼",
            steps: [
              { kind: "action", text: "轉盤抽選" },
              { kind: "action", text: "團體投票" },
              { kind: "system", text: "AI 推薦飲料" }
            ]
          },
          {
            title: "結帳",
            steps: [
              { kind: "action", text: "填入每個人的品項與價格" },
              { kind: "rule", text: "選擇折扣方式：整單折扣或平均分攤" },
              { kind: "system", text: "算出每個人應付的金額" }
            ]
          }
        ]
      },
      result: [
        { metric: "選擇機制", value: "3 種", note: "轉盤、投票、AI 推薦", evidence: "已確認" },
        { metric: "折扣分攤", value: "2 種", note: "整單折扣、平均分攤", evidence: "已確認" }
      ],
      limits: [
        "未經他人測試，計算未獨立驗證"
      ],
      reflection: "",
      links: []
    },
    {
      id: "sister-portfolio",
      code: "UX-004",
      featured: true,
      title: "妹妹的個人作品集網站",
      role: "需求訪談・品牌導向 UI 設計・網站實作",
      period: "個人委託",
      tools: ["AI 輔助開發"],
      tags: ["使用者訪談", "內容設計", "AI 輔助開發"],
      summary: "訪談需求，依個人品牌重新設計作品集網站。",
      problem: [
        "紙本作品集不能放影片、沒有互動",
        "視覺和她的個人風格不一致"
      ],
      action: [
        "訪談確認呈現方式與風格",
        "依個人品牌重設配色與介面",
        "規劃分類、介紹、圖片、影片",
        "依回饋反覆修改"
      ],
      demo: {
        src: "https://howtomakeitavailable.github.io/kaiching-portfolio/",
        device: "desktop",
        title: "妹妹的服裝設計作品集網站",
        note: "實際上線的網站，可捲動瀏覽作品分類。"
      },
      userFlow: {
        caption: "訪客瀏覽作品的流程。",
        stages: [
          {
            title: "訪客動線",
            steps: [
              { kind: "action", text: "進入首頁" },
              { kind: "action", text: "選擇作品分類" },
              { kind: "action", text: "開啟作品介紹" },
              { kind: "system", text: "瀏覽圖片與影片" }
            ]
          }
        ]
      },
      result: [
        { metric: "內容功能", value: "4 項", note: "分類、介紹、圖片、影片", evidence: "已確認" },
        { metric: "網站", value: "已上線", note: "符合個人品牌的介面", evidence: "已確認" }
      ],
      limits: [
        "沒有外部測試與瀏覽數據"
      ],
      reflection: "",
      links: []
    },
    {
      id: "blue-lock-mafia-paro",
      code: "UX-007",
      featured: false,
      title: "Blue Lock Mafia Paro 互動小說網站與電子書",
      role: "資訊架構・內容設計・前端實作",
      period: "2024.02 – 2024.06",
      tools: ["HTML", "CSS", "JavaScript"],
      tags: ["資訊架構", "內容設計", "前端實作"],
      summary: "臺大課程期末專案：原創小說的互動網站與電子書。",
      problem: [
        "新讀者難以理解架空的世界觀",
        "試閱、購買、作者資訊分散，沒有動線"
      ],
      action: [
        "拆成 5 個模組：世界觀、試閱、購買、作者、社群",
        "串成一條連續的閱讀動線",
        "親手寫網站，同步做電子書"
      ],
      demo: {
        src: "https://howtomakeitavailable.github.io/BL.mafia/HW/salesinfo.html",
        device: "desktop",
        title: "Blue Lock Mafia Paro 互動小說網站",
        note: "實際上線的課程作品，可用上方導覽切換頁面。"
      },
      userFlow: {
        caption: "讀者第一次進站的閱讀動線。",
        stages: [
          {
            title: "讀者動線",
            steps: [
              { kind: "action", text: "進入網站" },
              { kind: "action", text: "探索世界觀" },
              { kind: "action", text: "章節試閱" },
              { kind: "system", text: "看到購買資訊" },
              { kind: "action", text: "認識作者" },
              { kind: "action", text: "追蹤社群" }
            ]
          }
        ]
      },
      result: [
        { metric: "內容模組", value: "5 個", note: "一個網站完成探索與試閱", evidence: "已確認" },
        { metric: "出版格式", value: "2 種", note: "網站與電子書同步完成", evidence: "已確認" }
      ],
      limits: [
        "未做讀者測試，沒有轉換資料"
      ],
      reflection: "",
      links: []
    },
    {
      id: "boom",
      code: "UX-006",
      featured: false,
      title: "BoomAlbum｜聚會結束就自動解散的群組",
      role: "產品策略・服務設計・資料生命週期設計・MVP 開發（AI 輔助）",
      period: "個人專案・Phase 1 MVP",
      tools: ["Expo", "React Native", "Supabase", "AI 輔助開發"],
      tags: ["服務設計", "產品策略"],
      summary: "聚會結束 7 天後群組自動解散，只留共享相簿。",
      problem: [
        "聚會結束，群組沒用卻沒人退出",
        "照片綁在群組裡，只好一直留著"
      ],
      action: [
        "方向：過程即棄，回憶永存",
        "房間有置頂決策卡、出席、投票",
        "7 天後自動解散，只留相簿",
        "只有主辦人能延長或解散"
      ],
      demo: {
        src: "demos/boomalbum/index.html",
        device: "mobile",
        title: "BoomAlbum MVP 網頁示範版",
        note: "示範資料、沒有後端。可進房間、投票、看相簿；重新整理會重置。"
      },
      userFlow: {
        caption: "Phase 1 MVP 已實作的聚會生命週期。",
        stages: [
          {
            title: "聚會前與聚會中",
            steps: [
              { kind: "action", text: "主辦人建立聚會" },
              { kind: "action", text: "用邀請連結加入（上限 10 人）" },
              { kind: "action", text: "回覆是否出席" },
              { kind: "action", text: "投票決定時間與意見" },
              { kind: "system", text: "重要訊息置頂成決策卡" }
            ]
          },
          {
            title: "聚會後",
            steps: [
              { kind: "rule", text: "聚會結束後 7 天自動解散" },
              { kind: "system", text: "最後 24 小時進入倒數" },
              { kind: "action", text: "主辦人可延長 3 天或提前解散" },
              { kind: "system", text: "刪除訊息、投票與成員名單" },
              { kind: "system", text: "留下無聲相簿，成員仍可補傳照片" }
            ]
          }
        ]
      },
      result: [
        { metric: "MVP 完成度", value: "5 個畫面", note: "示範模式可完整操作", evidence: "已確認" },
        { metric: "自動解散", value: "7 天", note: "後端每 10 分鐘檢查到期", evidence: "已確認" },
        { metric: "資料保存規則", value: "2 類", note: "討論刪除、照片保留", evidence: "已確認" }
      ],
      limits: [
        "只有自己用過，規則還沒驗證",
        "分帳功能 Phase 1 沒做",
        "誤刪還沒有明確的確認流程"
      ],
      reflection: "",
      links: []
    },
    {
      id: "travel-expense",
      code: "UX-003",
      featured: false,
      title: "以旅程為單位的旅遊記帳 App",
      role: "產品概念・使用情境分析・功能規劃・原型製作",
      period: "個人專案",
      tools: ["Google AI Studio"],
      tags: ["產品策略", "資訊架構", "AI 輔助開發"],
      summary: "以「一趟旅程」為單位，整合記帳、清單與日記。",
      problem: [
        "旅遊花費混在日常記帳裡",
        "行程、清單、回憶分散在不同 App"
      ],
      action: [
        "以「一趟旅程」為核心單位",
        "整合 5 個功能：清單、資訊、記帳、日記、統計",
        "用 AI 輔助開發做出原型"
      ],
      demo: {
        src: "demos/travel-planner/index.html",
        device: "desktop",
        title: "旅遊記帳 App 線框圖與使用流程",
        note: "Android 原型的線框圖與使用流程，點左側切換 7 張圖。"
      },
      userFlow: {
        caption: "以一趟旅程為中心的使用流程。",
        stages: [
          {
            title: "出發前",
            steps: [
              { kind: "action", text: "建立一趟旅程" },
              { kind: "action", text: "整理願望清單與重要資訊" }
            ]
          },
          {
            title: "旅途中",
            steps: [
              { kind: "action", text: "記錄每筆支出" },
              { kind: "action", text: "寫日記、存照片與影片" }
            ]
          },
          {
            title: "回來後",
            steps: [
              { kind: "system", text: "自動統計這趟旅程的支出" },
              { kind: "action", text: "匯出 CSV" }
            ]
          }
        ]
      },
      result: [
        { metric: "功能模組", value: "5 個", note: "以旅程整合支出與紀錄", evidence: "已確認" },
        { metric: "主動詢問", value: "4 位", note: "朋友看過原型後想下載", evidence: "已觀察" }
      ],
      limits: [
        "尚未發布，沒有外部測試資料"
      ],
      reflection: "",
      links: []
    },
    {
      id: "disco-recruiting",
      code: "UX-001",
      featured: false,
      title: "招募需求管理系統提案",
      role: "人資實習生・發想・資訊架構・原型製作",
      period: "2025.03 – 2025.05",
      tools: ["Motiff"],
      tags: ["資訊架構", "團隊合作"],
      summary: "人資實習時提出招募系統，帶團隊做原型並簡報。",
      problem: [
        "公司沒有整合的招募需求系統",
        "職缺分散，人資難以集中管理"
      ],
      action: [
        "第一個提出具體方向",
        "依角色分人資、主管兩種介面",
        "提 5 項功能，含串接 104",
        "用 Motiff 做原型並簡報"
      ],
      demo: null,
      userFlow: {
        caption: "提案中的兩種角色流程，尚未確認是否正式採用。",
        stages: [
          {
            title: "部門主管",
            steps: [
              { kind: "action", text: "進入主管專屬介面" },
              { kind: "action", text: "發布職缺需求" }
            ]
          },
          {
            title: "人資",
            steps: [
              { kind: "system", text: "集中收到各部門的需求" },
              { kind: "action", text: "管理並刊登職缺" },
              { kind: "system", text: "同步刊登到 104 人力銀行（構想）" },
              { kind: "action", text: "檢視應徵者資料" }
            ]
          }
        ]
      },
      result: [
        { metric: "角色介面", value: "2 種", note: "人資與主管各一套介面", evidence: "已確認" },
        { metric: "功能構想", value: "5 項", note: "主管給予正面回饋", evidence: "已確認" }
      ],
      limits: [
        "停在提案階段，未做使用性測試"
      ],
      reflection: "",
      links: []
    }
  ],

  experience: [
    {
      company: "TAIWAN TAIYO YUDEN",
      title: "業務代表",
      location: "臺北市",
      period: { start: "2025-09", end: "present" },
      summary: "",
      achievements: [
        "負責電子元件訂單與報價",
        "與日本總公司及跨部門協調",
        "自製報價 Dashboard（案例 UX-002）"
      ]
    },
    {
      company: "DISCO HI-TEC TAIWAN",
      title: "人資部實習生",
      location: "臺北市",
      period: { start: "2025-03", end: "2025-05" },
      summary: "",
      achievements: [
        "翻譯總公司人資公告、製作校園徵才內容",
        "帶實習生團隊提出招募系統（案例 UX-001）"
      ]
    }
  ],

  skills: [
    { name: "工作流程分析", appliedIn: "PN 報價查詢 Dashboard", solved: "找出跨系統切換與人工比對最耗時" },
    { name: "資訊架構", appliedIn: "PN Dashboard、互動小說網站、招募系統提案", solved: "把分散資料整理成清楚的入口與模組" },
    { name: "AI 輔助原型開發", appliedIn: "Claude、Google AI Studio", solved: "不靠工程團隊，做出可用工具並迭代到第 4 版" },
    { name: "服務與流程設計", appliedIn: "BoomAlbum 限時聚會 App", solved: "討論 7 天後刪除，照片保留成相簿" },
    { name: "需求訪談", appliedIn: "妹妹的作品集網站", solved: "把個人偏好轉成配色、介面與功能" },
    { name: "HTML・CSS・JavaScript（基礎）", appliedIn: "Blue Lock Mafia Paro 互動小說網站", solved: "親手實作 5 個內容模組的網站" },
    { name: "跨文化溝通（中・英・日）", appliedIn: "日本總公司協調、台灣日本學生交流會", solved: "帶領臺日幹部團隊，舉辦 7 場活動" }
  ],

  education: [
    {
      school: "國立臺灣大學",
      degree: "歷史學系 學士｜日文輔系",
      period: { start: "2021-09", end: "2025-06" },
      notes: ["GPA 4.01 / 4.3", "書卷獎"]
    },
    {
      school: "日本關西大學（大阪）",
      degree: "交換學生一年",
      period: { start: "2023-09", end: "2024-07" },
      notes: []
    }
  ],

  activities: [
    {
      org: "台灣日本學生交流會（臺大）",
      title: "會長",
      period: { start: "2024-08", end: "2025-06" },
      achievements: [
        "帶領 300 人社團，辦 7 場 50–150 人活動",
        "負責臺日交流計畫與大型活動預算"
      ]
    },
    {
      org: "台灣日本學生交流會（臺大）",
      title: "成員",
      period: { start: "2022-09", end: "2023-07" },
      achievements: [
        "參加 10 場以上交流活動",
        "代表臺灣學生與筑波大學等交流"
      ]
    }
  ],

  languages: ["中文（母語）", "英文（流利）", "日文（流利）"],

  faq: [
    {
      q: "歷史系為什麼會走向使用者體驗設計？",
      a: [
        "歷史訓練：從零散資料整理出脈絡",
        "工作上自製工具解決報價問題",
        "想學會了解使用者、評估設計"
      ]
    },
    {
      q: "你會寫程式嗎？",
      a: [
        "會基礎 HTML、CSS、JS",
        "複雜工具用 AI 輔助：我定需求並測試",
        "限制：無法自行判斷資安風險"
      ]
    },
    {
      q: "作品裡的數字是怎麼來的？",
      a: [
        "每個數字都標了證據強度",
        "分成已確認、已觀察、估算、概念階段",
        "估算不當作正式成果"
      ]
    },
    {
      q: "可以用日文或英文工作嗎？",
      a: [
        "可以：曾在大阪交換一年",
        "工作常與日本總公司聯繫；英文流利"
      ]
    }
  ]});
