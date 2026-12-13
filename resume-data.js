// resume-data.js — CONTENT SSOT
// 純資料：禁止 DOM 操作、禁止函式邏輯。修改任何文案只改這個檔案。
// Pre-flight: PII ✅（已移除手機號碼；地點只到城市；未放內部價格與客戶資料）
//             用語 ✅（已對照 AGENTS.md 2.2 禁用詞表）
// 證據標示：已確認／已觀察／估算／概念階段 —— 估算與未驗證的數字一律標示，不當作正式成果。

const RESUME_DATA = Object.freeze({
  meta: {
    lang: "zh-Hant-TW",
    title: "Shelley Shih｜UX 與服務設計作品集",
    description: "從實際工作流程找問題，整理成清楚的資訊架構，再用 AI 輔助開發做出能用的原型。"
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
    demoNeedsServer: "現在是直接雙擊 index.html 開啟的，瀏覽器的安全限制會擋住 Demo。請關掉這個分頁，改雙擊專案資料夾裡的「預覽網站.cmd」，Demo 就會正常顯示。",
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
    evidenceNote: "數字旁的標籤代表證據強度：已確認、已觀察、估算、概念階段。估算數字不當作正式成果。",
    footer: "以原生 HTML、CSS 與 JavaScript 製作，免安裝即可瀏覽。"
  },

  sections: {
    highlights: "重點數字",
    projects: "作品案例",
    experience: "工作經歷",
    skills: "能力與應用",
    education: "學歷與課外活動",
    faq: "常見問題",
    contact: "聯絡方式"
  },

  profile: {
    name: "Shelley Shih",
    altName: "Kai-Hsuan Shih",
    role: "使用者體驗與服務設計",
    location: "臺北市",
    summary: [
      "臺大歷史系畢業，目前在電子元件公司擔任業務。因為每天報價都要在六個視窗之間來回切換，我自己用 AI 輔助開發了一套報價查詢工具，把六個資料來源整合成一個畫面。",
      "我習慣從實際的工作流程找問題，整理成清楚的資訊架構，再快速做出能操作的原型。接下來想補足的是「用證據做設計」的能力：了解自己以外的使用者、評估設計好不好用，並判斷做出來的東西有沒有風險。"
    ],
    links: [
      { label: "Email", url: "mailto:shelley.shih0509@gmail.com", display: "shelley.shih0509@gmail.com" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/shelleyshihsks/", display: "LinkedIn" }
    ]
  },

  highlights: [
    { value: "6 → 1", unit: "", label: "報價查詢畫面", context: "原本回覆一份報價要切換 6 個資料來源，整合成單一畫面（已確認）" },
    { value: "100+", unit: "筆", label: "規格可一次批次查詢", context: "PN 報價 Dashboard 批次查詢功能，每行回傳一筆最佳結果並可匯出 CSV（已確認）" },
    { value: "300", unit: "人", label: "跨文化社團會長", context: "台灣日本學生交流會，任內舉辦 7 場 50–150 人規模的活動（2024–2025）" },
    { value: "3", unit: "種語言", label: "中文・英文・日文", context: "中文為母語，英文、日文可流利溝通；曾赴大阪關西大學交換一年" }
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
      summary: "把報價時要來回切換的六個資料來源，整理成一個查詢畫面，並支援上百筆規格的批次查詢。",
      problem: "我負責電子元件的客戶訂單。每回覆一份報價需求，就要在六個視窗之間切換：客戶需求文件、官方產品規格網站、內部新舊料號系統、季度價格表（Excel）、內部報價紀錄網站，以及產地資料。這些來源彼此沒有串接，只能靠我記住料號、到下一個視窗重新搜尋，再手動比對價格優先順序和產地。遇到上百筆規格的詢價單，同樣的動作要重複上百次；公司新增的產品限制也沒有查詢管道，只能靠公告和個人記憶確認。",
      action: [
        "拆解自己每天的報價流程，找出「跨系統切換」和「人工比對」是最花時間的兩個環節。",
        "以客戶指定規格或料號作為唯一的查詢入口，把六個來源匯入同一份搜尋索引，在一列中同時呈現新舊料號、建議售價、MOQ、產地與限制標籤。",
        "訂出價格判斷規則：季度價格表優先，查不到才用報價紀錄中的最低價，並標示價格來源，避免報錯價。",
        "讓系統先把自由輸入的規格文字解析成料號格式、顯示給使用者確認後才搜尋；解析錯誤時可以手動修正，而不是讓系統默默猜。",
        "加入批次查詢：貼上或上傳上百筆規格，每行回傳一筆最佳結果，可匯出 CSV。",
        "用 Claude 反覆測試、修改到第 4 版；公司新政策公布後，再追加產品限制標籤。"
      ],
      demo: {
        src: "demos/pn-dashboard/index.html?demo=1",
        device: "desktop",
        title: "PN 報價查詢 Dashboard 示範版",
        note: "示範版：已自動載入 200 筆隨機產生的示範資料，不含任何公司內部價格或客戶資料；限制類別與推薦分類已改為通用名稱。可以試試 Lookup 與 Batch lookup 分頁。"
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
        { metric: "報價查詢畫面", value: "6 → 1", note: "六個資料來源整合為單一畫面，多數情況可在同一畫面確認報價資訊", evidence: "已確認" },
        { metric: "批次查詢", value: "100+ 筆", note: "一次處理上百筆規格並匯出 CSV；設計目標為五分鐘內完成，尚未正式計時", evidence: "已確認" },
        { metric: "產品限制確認", value: "標籤化", note: "限制資訊直接標在查詢結果上，不再依賴公告與個人記憶", evidence: "已確認" },
        { metric: "整體效率", value: "約 3 倍", note: "個人初步估算，尚未用標準化任務測試驗證", evidence: "估算" }
      ],
      limits: [
        "上傳的檔案只存在目前開啟的頁面，每次使用都要重新上傳。",
        "目前只有我自己使用，還沒推廣給同事，也還沒評估錯誤率。",
        "我無法自行閱讀程式碼，無法判斷處理內部價格資料時的資安風險。"
      ],
      reflection: "因為是為自己每天的工作而做，我很清楚流程細節，把這些知識整理成一個畫面，就省掉了大部分的視窗切換。但每個設計決定都靠直覺：我知道什麼對自己有用，卻沒有方法說明為什麼，也無法驗證對別人是否一樣有效。這正是我想進一步學習使用者體驗與服務設計的原因。",
      links: []
    },
    {
      id: "blue-lock-mafia-paro",
      code: "UX-007",
      featured: true,
      title: "Blue Lock Mafia Paro 互動小說網站與電子書",
      role: "資訊架構・內容設計・前端實作",
      period: "2024.02 – 2024.06",
      tools: ["HTML", "CSS", "JavaScript"],
      tags: ["資訊架構", "內容設計", "前端實作"],
      summary: "臺大「文學編輯與數位媒體」期末專案：把自己的原創小說做成可以探索世界觀、試閱、找到購買資訊的互動網站，並同步製作電子書。",
      problem: "純文字、單一格式的小說，很難讓第一次接觸的讀者快速理解架空的世界觀；試閱、作者介紹、購買管道與社群連結又分散在不同地方，讀者從「好奇」到「想買、想追蹤」之間沒有連續的動線。",
      action: [
        "以作者理想中的閱讀流程為起點，思考讀者第一次接觸作品時，該依什麼順序認識世界觀、進入正文。",
        "把內容拆成五個模組：世界觀探索、章節試閱、購買資訊、作者介紹、社群連結。",
        "規劃連續的閱讀動線：世界觀 → 試閱 → 購買管道 → 認識作者 → 追蹤社群。",
        "用課堂學到的 HTML、CSS、JavaScript 親手實作網站，並同步製作電子書版本。"
      ],
      demo: {
        src: "https://howtomakeitavailable.github.io/BL.mafia/HW/salesinfo.html",
        device: "desktop",
        title: "Blue Lock Mafia Paro 互動小說網站",
        note: "實際上線的課程作品，可以用上方導覽切換販售資訊、世界觀與作者介紹。"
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
        { metric: "內容模組", value: "5 個", note: "讀者可在單一網站完成探索、試閱與後續資訊查找", evidence: "已確認" },
        { metric: "出版格式", value: "2 種", note: "互動網站與電子書同步完成", evidence: "已確認" }
      ],
      limits: [
        "沒有做正式的讀者測試，也沒有閱讀完成率或購買轉換資料。"
      ],
      reflection: "",
      links: []
    },
    {
      id: "boom",
      code: "UX-006",
      featured: true,
      title: "BoomAlbum｜聚會結束就自動解散的群組",
      role: "產品策略・服務設計・資料生命週期設計・MVP 開發（AI 輔助）",
      period: "個人專案・Phase 1 MVP",
      tools: ["Expo", "React Native", "Supabase", "AI 輔助開發"],
      tags: ["服務設計", "產品策略"],
      summary: "每次聚餐、活動或旅遊，就多一個退不掉的閒置群組。BoomAlbum 讓群組在聚會結束 7 天後自動解散，只留下一本大家都能看的共享相簿。",
      problem: "朋友聚餐、活動或旅遊結束後，群組通常就沒用了，但很少人會主動退出或刪除，久了累積成社交和心理負擔。更麻煩的是，活動資訊和照片都綁在同一個群組裡，為了保留照片，大家只好繼續留著沒用的群組。活動本身有明確的開始與結束，群組卻沒有。",
      action: [
        "把產品方向定成「過程即棄，回憶永存」：聚會期間的討論是一次性的，聚會後真正想留的只有照片，所以把兩者拆開處理。",
        "設計聚會房間：置頂決策卡（最多 2 則，避免公告被洗掉）、出席回覆、時間與意見投票、輕量討論與廣播，讓約時間地點的事都在房間內完成。",
        "預設聚會結束 7 天後自動解散：最後 24 小時進入倒數提醒，主辦人可以延長 3 天或提前解散；解散時刪除所有訊息、投票與成員名單，邀請連結同時失效。",
        "解散後只保留「無聲相簿」：不能再留言或推播，成員仍可補傳照片、按讚，也能把相簿從自己的列表隱藏，不影響其他人。",
        "為了降低刪錯的風險，只有主辦人能延長或提前解散；主辦人不能直接退出房間，必須用解散來結束聚會。"
      ],
      demo: {
        src: "demos/boomalbum/index.html",
        device: "mobile",
        title: "BoomAlbum MVP 網頁示範版",
        note: "MVP 的網頁示範版，使用內建的示範資料，沒有連線後端。可以點進聚會房間、投票、切換到無聲相簿；重新整理後資料會回到初始狀態。"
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
        { metric: "MVP 完成度", value: "5 個畫面", note: "首頁、建立聚會、聚會房間、無聲相簿、邀請連結加入頁，可在示範模式完整操作", evidence: "已確認" },
        { metric: "自動解散", value: "7 天", note: "聚會結束後的預設保留期；後端每 10 分鐘檢查一次到期的聚會", evidence: "已確認" },
        { metric: "資料保存規則", value: "2 類", note: "討論、投票、成員名單在解散時刪除；照片轉為無聲相簿永久保留", evidence: "已確認" }      ],
      limits: [
        "目前只有自己操作過，還沒有其他人試用；7 天保留期與「解散後不能留言」的規則都還沒驗證。下一步是找一組朋友，用真實聚會走完一次完整流程。",
        "原本構想中的分帳與待收付款項，Phase 1 沒有做，之後要決定是否放回產品裡。",
        "解散後訊息無法復原；目前只靠倒數提醒與主辦人權限避免誤刪，還沒有設計更明確的確認流程。",
        "網頁示範版沒有連線後端，邀請連結與自動解散的排程只能在連上 Supabase 的版本測試。"
      ],
      reflection: "",      links: []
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
      summary: "把旅遊支出從日常記帳中獨立出來，並把願望清單、重要資訊、日記與統計都收進同一趟旅程裡。",
      problem: "日常記帳和旅遊花費混在一起，很難單獨看一趟旅程花了多少。旅行時除了記帳，還要管理行程、願望清單、重要資訊和回憶，這些資料分散在不同 App 裡。",
      action: [
        "以「一趟旅程」作為產品的核心單位，而不是只做一個記帳功能。",
        "每趟旅程包含五個功能：願望清單、重要資訊、支出紀錄、日記與影像紀錄、支出統計與 CSV 匯出。",
        "用 Google AI Studio 搭配 AI 輔助開發，做出可以實際操作的 App 原型。"
      ],
      demo: {
        src: "",
        device: "mobile",
        title: "旅遊記帳 App 原型",
        note: "這是 Android App，沒辦法在瀏覽器裡執行，之後會補上操作影片或畫面截圖。"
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
        { metric: "功能模組", value: "5 個", note: "以旅程為中心整合支出、規劃、資訊與紀錄", evidence: "已確認" },
        { metric: "主動詢問", value: "4 位", note: "朋友看過原型後主動詢問能否下載使用，屬於初步需求訊號", evidence: "已觀察" }
      ],
      limits: [
        "尚未正式發布，也沒有外部使用者測試或留存資料。"
      ],
      reflection: "",
      links: []
    },
    {
      id: "sister-portfolio",
      code: "UX-004",
      featured: false,
      title: "妹妹的個人作品集網站",
      role: "需求訪談・品牌導向 UI 設計・網站實作",
      period: "個人委託",
      tools: ["AI 輔助開發"],
      tags: ["使用者訪談", "內容設計", "AI 輔助開發"],
      summary: "訪談妹妹的需求，依她的個人品牌重新設計配色與介面，把紙本作品集變成可分類、可放圖片與影片的網站。",
      problem: "原本的作品集以紙本或靜態檔案呈現，無法放影片、缺乏互動，視覺也沒有和她的個人風格一致。",
      action: [
        "直接訪談妹妹，確認她想要的作品呈現方式、視覺風格與功能。",
        "依她的個人品牌重新設定配色並重新設計整體介面，而不是把紙本直接搬上網頁。",
        "規劃作品分類、個別作品介紹、圖片展示與影片嵌入四項內容功能。",
        "開發過程中持續和她確認，依意見反覆修改介面與呈現方式。"
      ],
      demo: {
        src: "https://howtomakeitavailable.github.io/kaiching-portfolio/",
        device: "desktop",
        title: "妹妹的服裝設計作品集網站",
        note: "實際上線的網站，可以直接捲動瀏覽作品分類。"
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
        { metric: "內容功能", value: "4 項", note: "作品分類、作品介紹、圖片展示、影片嵌入", evidence: "已確認" },
        { metric: "網站", value: "已上線", note: "完成符合個人品牌的整體介面重設與架設", evidence: "已確認" }
      ],
      limits: [
        "沒有外部使用者測試，也沒有瀏覽量或聯絡轉換資料。"
      ],
      reflection: "",
      links: []
    },
    {
      id: "group-drink",
      code: "UX-005",
      featured: false,
      title: "團購飲料點單工具",
      role: "發現問題・產品概念・互動設計・AI 輔助開發",
      period: "個人專案",
      tools: ["Google AI Studio"],
      tags: ["互動設計", "AI 輔助開發"],
      summary: "用轉盤、投票和 AI 推薦幫大家決定喝什麼，並自動算出折扣後每個人要付多少。",
      problem: "團購飲料時，要在群組裡用文字整理每個人的品項和價格，再手動算折扣後各自要付多少；選項太多時，大家也很難決定要喝什麼。現有工具沒辦法同時處理這兩件事。",
      action: [
        "把需求拆成兩個面向：訂單與折扣計算、選飲料的互動方式。",
        "設計三種選擇機制：轉盤抽選、團體投票、AI 推薦。",
        "支援整單折扣與每人平均分攤兩種計算方式，依實際團購情境切換。",
        "用 Google AI Studio 做出可以實際操作的版本。"
      ],
      demo: {
        src: "demos/group-drink/index.html",
        device: "mobile",
        title: "團訂飲料助手網頁示範版",
        note: "示範版沒有連線 AI：訂單解析改用內建規則，AI 推薦固定顯示三間店。可以按「示範：得正 8 杯」試試貼上訂單、自動分帳與折扣均攤，也可以切到「喝什麼決策」玩轉盤和投票。"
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
        { metric: "折扣分攤", value: "2 種", note: "整單折扣、每人平均分攤", evidence: "已確認" }
      ],
      limits: [
        "還沒給其他人實際測試，計算正確率也尚未獨立驗證。"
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
      summary: "在 DISCO 人資部實習時，提出依角色區分介面的招募系統構想，帶著實習生團隊做出原型並向主管簡報。",
      problem: "公司沒有整合的招募需求管理系統。人資和各部門主管各自發布招募需求，職缺資訊分散，人資難以集中管理，部門主管也沒有一致的提出需求方式。",
      action: [
        "在團隊討論中第一個提出具體的系統方向，把抽象的改善需求轉成可以討論的功能。",
        "依角色區分介面：人資的職缺管理介面、部門主管的需求發布介面。",
        "提出五項功能構想：角色專屬介面、職缺管理與刊登、主管發布需求、串接 104 人力銀行、應徵者檢視頁。",
        "用 Motiff 製作介面原型，和其他實習生一起延伸，最後向主管簡報。"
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
        { metric: "角色介面", value: "2 種", note: "人資與部門主管各自的操作介面", evidence: "已確認" },
        { metric: "功能構想", value: "5 項", note: "主管對提案方向給予正面回饋", evidence: "已確認" }
      ],
      limits: [
        "停留在實習生提案階段，無法確認是否正式採用，也沒有做使用性測試。"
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
      summary: "負責電子元件的客戶訂單與報價。",
      achievements: [
        "與業務、供應鏈、物流、產品團隊，以及日本總公司和海外據點協調，處理客戶需求。",
        "自行開發報價查詢 Dashboard，把六個資料來源整合成一個畫面，並支援上百筆規格的批次查詢（見案例 UX-002）。"
      ]
    },
    {
      company: "DISCO HI-TEC TAIWAN",
      title: "人資部實習生",
      location: "臺北市",
      period: { start: "2025-03", end: "2025-05" },
      summary: "參與招募相關工作。",
      achievements: [
        "翻譯日本總公司的人資公告，參與招募策略規劃，製作並發布校園徵才內容。",
        "帶領實習生團隊提出內部招募管理系統，從發想、討論、原型到向主管簡報（見案例 UX-001）。"
      ]
    }
  ],

  skills: [
    { name: "工作流程分析", appliedIn: "PN 報價查詢 Dashboard", solved: "拆解每天的報價步驟，找出跨系統切換與人工比對是最花時間的環節" },
    { name: "資訊架構", appliedIn: "PN Dashboard、互動小說網站、招募系統提案", solved: "把分散的資料與內容整理成清楚的查詢入口、模組與角色介面" },
    { name: "AI 輔助原型開發", appliedIn: "Claude、Google AI Studio", solved: "不靠工程團隊，把構想做成可以實際操作的工具並反覆修改到第 4 版" },
    { name: "服務與流程設計", appliedIn: "BoomAlbum 限時聚會 App", solved: "把聚會討論與照片拆成兩種保存規則：討論在聚會結束 7 天後刪除，照片轉為無聲相簿保留，並做成可操作的 MVP" },
    { name: "需求訪談", appliedIn: "妹妹的作品集網站", solved: "把個人偏好轉成具體的配色、介面與內容功能，並依回饋反覆修改" },
    { name: "HTML・CSS・JavaScript（基礎）", appliedIn: "Blue Lock Mafia Paro 互動小說網站", solved: "親手實作五個內容模組的網站，讓讀者在同一處完成探索與試閱" },
    { name: "跨文化溝通（中・英・日）", appliedIn: "日本總公司協調、台灣日本學生交流會", solved: "帶領臺日混合幹部團隊，處理文化差異並舉辦 7 場交流活動" }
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
        "帶領 300 人的跨文化社團與臺日混合幹部團隊，任內舉辦 7 場 50–150 人規模的活動。",
        "規劃與日本大學生的交流計畫，負責年末聚會等大型活動的場地、預算與成員參與。"
      ]
    },
    {
      org: "台灣日本學生交流會（臺大）",
      title: "成員",
      period: { start: "2022-09", end: "2023-07" },
      achievements: [
        "參加 10 場以上語言交換、城市導覽與主題討論活動，並代表臺灣學生與筑波大學及日美學生會議交流。"
      ]
    }
  ],

  languages: ["中文（母語）", "英文（流利）", "日文（流利）"],

  faq: [
    {
      q: "歷史系為什麼會走向使用者體驗設計？",
      a: "歷史訓練讓我習慣從零散的資料裡整理出脈絡。到了職場，我發現每天的報價工作就是在六個資料來源之間拼湊答案，於是自己做了工具解決。過程中我意識到，做得出東西和做得好是兩回事：我需要方法去了解其他使用者、評估設計，這就是我想深入 UX 與服務設計的原因。"
    },
    {
      q: "你會寫程式嗎？",
      a: "我有基礎的 HTML、CSS、JavaScript 能力，曾親手做過互動小說網站。較複雜的工具則是用 AI 輔助開發：由我定義需求與設計、測試每個版本並提出修改，程式碼由 AI 撰寫。我也清楚這種做法的限制，例如無法自行判斷資安風險。"
    },
    {
      q: "作品裡的數字是怎麼來的？",
      a: "每個數字都標了證據強度。「已確認」是可以直接查證的事實，例如資料來源數量；「已觀察」是實際使用時看到的變化；「估算」是我個人的推算，尚未正式測量；「概念階段」是提案中的設計參數。我不會把估算的效率提升當作正式成果。"
    },
    {
      q: "可以用日文或英文工作嗎？",
      a: "可以。我在大阪交換一年，目前工作上也經常與日本總公司聯繫；英文可以流利溝通與閱讀文件。"
    }
  ]
});
