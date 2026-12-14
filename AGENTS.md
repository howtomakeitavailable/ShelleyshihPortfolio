# AGENTS.md — 個人互動式履歷與作品集網站 專案治理規範

> 本檔是本專案的**最高準則**。任何人或 AI 代理在新增、修改、重構本專案前，都必須先讀完本檔並遵守。
> 架構代號：**輕量三層式雙軌 SSOT（單一事實來源）× 便當盒組裝架構**
>
> - **三層**：頂層憲法 → 雙軌 SSOT（內容／視覺）→ 底層組裝與守門防線
> - **雙軌 SSOT**：內容只存在 `resume-data.js`，視覺只存在 `style.css`
> - **便當盒**：每個檔案是一格，各裝各的菜，`app.js` 只負責把菜裝進盒子，不自己煮菜

當本檔與其他文件、註解或臨時指示衝突時，以本檔為準；若確實需要例外，必須先在本檔「變更紀錄」寫明原因，再動手。

---

## 第一層｜頂層憲法 ＆ 動工前檢核（Constitution & Pre-flight Check）

### 1.1 Zero-Build 免安裝邊界

整個網站只允許以下四個執行檔，直接用瀏覽器開 `index.html` 就能跑，不需要任何安裝或編譯步驟。

| 檔案 | 角色 | 允許內容 |
| --- | --- | --- |
| `index.html` | 骨架（盒子） | 語意化 HTML5 結構、空容器、`<script>` 與 `<link>` 引用 |
| `style.css` | 視覺基因（醬料） | CSS Variables、版面、元件樣式、深淺色主題、動態效果 |
| `resume-data.js` | 內容資料（菜色） | 單一全域常數物件，純資料，不含任何 DOM 操作 |
| `app.js` | 組裝渲染（裝盒） | 讀取資料、產生 DOM、事件綁定、主題切換 |

**禁止事項**

- 禁止 `package.json`、`node_modules`、`npm install`、`yarn`、`pnpm`。
- 禁止任何打包或編譯工具：Webpack、Vite、Rollup、Parcel、Babel、TypeScript 編譯、Sass/Less、PostCSS、Tailwind CLI。
- 禁止前端框架與函式庫：React、Vue、Svelte、Angular、jQuery、Alpine 等。
- 禁止 ES Module 以外的模組載入器；若使用 `type="module"`，必須能在本機直接開啟或用最簡單的靜態伺服器執行。
- 外部 CDN 資源原則上不使用；字型若必須外連，只能用 Google Fonts 這類純 CSS 引用，且要有系統字型後備。

**本機預覽工具（開發用，不屬於網站）**：`預覽網站.cmd` 與 `tools/preview-server.mjs`。

- 用途：直接雙擊 `index.html` 會以 `file://` 開啟，瀏覽器會擋住 sandbox iframe 裡的站內 Demo；雙擊 `預覽網站.cmd` 會以 `http://127.0.0.1` 開啟，行為與部署後一致。
- 只能使用 Node.js 內建模組，不得引入 `package.json` 或任何套件；網站本身仍不得依賴這個工具。
- 只綁定 `127.0.0.1`，並以白名單只提供 `index.html`、`style.css`、`app.js`、`resume-data.js`、favicon、`assets/`、`demos/`；原始素材與 App 原始碼資料夾一律回應 404。
- 部署時不需要上傳這兩個檔案。
**允許的靜態資產**：`assets/` 資料夾內的圖片（`.webp`、`.jpg`、`.png`、`.svg`）、`favicon`、可下載的履歷 PDF（須先通過 1.2 個資遮蔽）。

**案例 Demo（`demos/`）**：每個 Demo 是一份可直接開啟的獨立 HTML（同樣不得需要安裝或編譯），由 `app.js` 以 sandbox iframe 嵌入。放進 `demos/` 前必須：

- 只含示範資料，**不得**含公司內部價格、客戶資料或任何真實個資。
- 通過與 `resume-data.js` 相同的 Pre-flight Check。
- 不得從外部載入未經檢查的腳本。
- 外部 Demo 網址必須是 `https:`，並先確認該頁內容可以公開。
- **事先打包的 Demo**：原本以 React、Expo 等工具寫成的 App，可以在作品集**以外**（原始資料夾或暫存區）打包成純靜態檔案後，再把產出放進 `demos/`。作品集網站本身仍然不得需要安裝或編譯；`demos/` 內不得出現 `package.json`、`node_modules` 或原始碼。打包前必須拿掉伺服器端程式與所有 API 金鑰（AI 功能改用內建規則或固定示範結果，並在 `demo.note` 註明）。
- 站內 Demo 在沒有 `allow-same-origin` 的 sandbox 中執行，`localStorage` 無法使用，打包產出必須加上記憶體儲存的後備；資源路徑一律用相對路徑，不得寫死部署路徑。

### 1.2 動工前檢核（Pre-flight Check）

任何履歷內容（從 `CV.pdf`、作品集 PDF、`Cases.docx` 或口述）寫入專案之前，**必須依序通過以下兩關**。沒過關的內容不得進入 `resume-data.js`。

#### 關卡 A：敏感個資遮蔽

| 類別 | 處理方式 |
| --- | --- |
| 私人手機號碼 | **移除**，不得以任何形式出現（含部分遮蔽） |
| 詳細住家地址 | **移除**；最多保留到「城市」層級，例如「臺北市」 |
| 身分證字號、護照號碼、出生年月日 | **移除** |
| 未公開客戶名稱、內部專案代號、未公開營收或合約金額 | 改寫為產業描述，例如「某大型電商平台」「國內前三大金融業者」 |
| 未公開截圖中的真實使用者資料 | 打馬賽克或改用示意資料 |
| **可保留** | 公開 Email、LinkedIn、GitHub、Behance／Dribbble、個人作品集網址 |

#### 關卡 B：道地臺灣職場白話文檢核

逐句對照第二層 2.2 的禁用詞表，全部替換後才可寫入。檢核原則：

- 讀起來要像臺灣產品團隊在會議裡會講的話。
- 每一句都要能回答「做了什麼、為什麼、結果如何」，沒有資訊量的形容詞直接刪掉。
- 簡體字、中國大陸慣用詞一律轉為臺灣正體用語。

> 代理完成檢核後，在提交說明中註明：`Pre-flight: PII ✅ / 用語 ✅`。

---

## 第二層-A｜CONTENT SSOT（`resume-data.js` 內容資料單一來源）

### 2.1 單一事實來源

- 所有文字內容（姓名、職稱、自我介紹、經歷、量化亮點、代表作、技能應用、問答、聯絡連結）**只能**存放在 `resume-data.js`。
- `index.html` 內只能有空容器與無內容的結構標記，例如 `<section id="projects" aria-labelledby="projects-title"></section>`。
- `app.js` 內不得出現任何履歷文案字串；只允許介面用的固定字（例如「切換深色模式」這類按鈕無障礙標籤），且這類字也應集中在 `resume-data.js` 的 `ui` 區塊。
- 修改任何一段文案，**只需要改 `resume-data.js` 一個地方**，就能反映到整個網站。

#### 資料結構（Schema）

`resume-data.js` 只輸出一個凍結的全域常數，欄位如下。新增欄位必須同步更新本節。

```js
// resume-data.js — 純資料，禁止 DOM 操作、禁止函式邏輯
const RESUME_DATA = Object.freeze({
  meta: {
    lang: "zh-Hant-TW",
    title: "",            // 網頁 <title>
    description: ""       // SEO meta description
  },
  profile: {
    name: "",
    altName: "",          // 選填：其他寫法的姓名
    role: "",             // 例如「資深產品設計師」
    location: "",         // 最多到城市層級
    languagesShort: "",   // 選填：Hero 的語言標籤，例如 "ZH / EN / JA"
    summary: [""],        // 白話自我介紹；字串為段落，陣列為列點
    lookingFor: [         // 選填：OPEN TO WORK 小卡；value 可為字串或陣列（每個元素一行）
      { label: "", value: "" }
    ],
    links: [              // 僅限公開連結；display 為選填顯示文字
      { label: "Email",    url: "mailto:...", display: "" },
      { label: "LinkedIn", url: "https://..." },
      { label: "GitHub",   url: "https://..." }
    ]
  },
  sections: {             // 各區塊標題
    highlights: "", projects: "", experience: "", skills: "",
    education: "", faq: "", contact: "", lookingFor: ""
  },
  highlights: [           // 量化亮點，每項都要有評估依據
    { value: "", unit: "", label: "", context: "" }
  ],
  experience: [
    {
      company: "",        // 未公開者改寫為產業描述
      title: "",
      period: { start: "YYYY-MM", end: "YYYY-MM | present" },
      summary: "",
      achievements: [""]  // 動詞開頭、含數字
    }
  ],
  projects: [             // 代表作，必須符合 2.4 PAR 結構
    {
      id: "",             // kebab-case，供錨點與 DOM id 使用
      code: "",           // 案例編號，例如 "UX-002"
      featured: false,    // 是否標為代表作
      title: "",
      role: "",
      period: "",
      tools: [""],
      tags: [""],         // 同時作為篩選分類
      summary: "",        // 卡片上的一句話摘要
      cover: { src: "assets/...", alt: "" },   // 選填
      problem: [""],      // 字串或陣列；陣列顯示為列點
      action: [""],
      demo: {             // 選填；null 代表不顯示。src 空字串時顯示「準備中」與 note
        src: "",          // https: 網址或 demos/xxx.html
        device: "desktop | mobile", // desktop = 16:9 電腦框（1280×720）；mobile = 19.5:9 手機框（390×845）
        title: "",        // iframe 無障礙標題
        note: ""
      },
      userFlow: {         // 選填：使用流程圖
        caption: "",
        stages: [         // 只有一個 stage 時自動改為橫向線性流程
          { title: "", steps: [{ kind: "action | system | rule | gap", text: "" }] }
        ]
      },
      result: [{ metric: "", value: "", note: "", evidence: "" }],
      limits: [""],       // 選填：還沒做到或尚未驗證的事
      reflection: [""],   // 選填：回顧；字串或陣列
      links: [{ label: "", url: "" }]
    }
  ],
  skills: [               // 以應用情境呈現，禁止百分比
    { name: "", appliedIn: "", solved: "" }
  ],
  education: [
    { school: "", degree: "", period: { start: "", end: "" }, notes: [""] }
  ],
  activities: [
    { org: "", title: "", period: { start: "", end: "" }, achievements: [""] }
  ],
  languages: [""],
  faq: [
    { q: "", a: [""] }    // a 可為字串或陣列
  ],
  ui: {                   // 所有介面固定字（按鈕、標籤、無障礙文字）
    themeToggle: "切換深色／淺色模式",
    styleSwitcherLabel: "VISUAL STYLE",
    styles: [{ id: "swiss", label: "" }],   // 視覺風格清單，id 對應 style.css 的 [data-style]
    layouts: [{ id: "classic", label: "" }], // 版面結構清單，id 對應 style.css 的 [data-page-layout]
    skipToContent: "跳到主要內容"
    // ……其餘介面字串見 resume-data.js
  }
});
```

#### 證據標示（`result[].evidence`）

每個成果數字都必須標示證據強度，估算值不得包裝成正式成果：

| 標示 | 意義 |
| --- | --- |
| `已確認` | 可直接查證的事實，例如資料來源數量、已完成的功能 |
| `已觀察` | 實際使用中觀察到的變化或回饋 |
| `估算` | 個人推算，尚未正式測量；畫面上以虛線標籤呈現 |
| `概念階段` | 提案中的設計參數，尚未開發或驗證；畫面上以虛線標籤呈現 |

### 2.2 道地臺灣職場白話文

**一律使用**臺灣產品、設計與工程詞彙；**嚴禁**中國網路黑話與空洞套話。以下為強制對照表，代理在寫入前必須逐一比對。

| ❌ 禁用 | ✅ 改用 |
| --- | --- |
| 代碼 | 程式碼 |
| 高併發 | 高流量、大量同時連線 |
| 落庫 | 寫入資料庫 |
| 發版 | 部署上線、發布新版本 |
| 排查 | 問題追查、找出原因 |
| 復盤 | 事後檢討 |
| 全鏈路 | 整個流程、端到端、整個網站 |
| 賦能 | 協助、讓○○能夠…… |
| 抓手 | 切入點、具體做法 |
| 閉環 | 完整處理到結案、形成回饋循環 |
| 中台 | 共用平台、模組化平台 |
| 商家 | 合作店家 |
| 打通 | 串接、整合 |
| 沉澱 | 整理成文件、累積成知識庫 |
| 對齊 | 確認共識、同步 |
| 顆粒度 | 細節程度 |
| 質量 | 品質 |
| 用戶 | 使用者 |
| 項目 | 專案 |
| 視頻 | 影片 |
| 信息 | 資訊、訊息 |
| 優化 | 改善（可用，但須接具體對象與結果） |

**空洞套話也禁止**：「極致體驗」「深度賦能」「打造生態」「全方位提升」「助力業務增長」「降本增效」。每句話都要換成具體的動作與數字。

> 範例
> ❌ 通過全鏈路復盤，賦能業務方打造閉環，顯著優化用戶體驗。
> ✅ 帶著工程與客服一起做事後檢討，找出結帳流程的三個卡點，改版後結帳完成率從 62% 提升到 78%。

### 2.3 拒絕無效指標

- **嚴禁**技能百分比進度條、星等、圓餅圖（例如「Figma 90%」「React ★★★★☆」）。這類數字沒有評估標準，只會降低可信度。
- 技能改以「**在哪裡用過 × 解決了什麼問題**」呈現，對應 Schema 的 `skills[].appliedIn` 與 `skills[].solved`。

> ❌ `Figma ████████░░ 90%`
> ✅ `Figma｜在某電商平台建立 120+ 元件的設計系統，讓新頁面設計時間從 3 天縮短到 1 天`

- 量化亮點（`highlights`）的每個數字都必須附上 `context`，說明比較基準與時間範圍。沒有基準的數字不得放上網站。

### 2.3b 精簡列點（每個區塊 50 字內）

- 畫面上每個獨立的文字區塊（自我介紹、目前尋求職位、各案例的 Problem／Action／Result 說明／還沒做到的事／回顧、Demo 說明、每段經歷、每列技能、每題 FAQ）**合計少於 50 字**（不計空白）。
- 超過一句話的內容一律寫成陣列，由 `app.js` 顯示為列點；每點只講一件事。
- 精簡時優先保留：數字、證據標示、取捨理由、限制。

### 2.4 結構化因果拆解（Problem ➔ Action ➔ Result）

每個代表作（`projects[]`）**必須**完整拆成三段，缺一段就不得上線：

| 段落 | 要回答的問題 | 撰寫規則 |
| --- | --- | --- |
| **Problem** 真實痛點 | 誰、在什麼情境、遇到什麼困難？代價是什麼？ | 要有具體使用者或商業影響，不寫「體驗不佳」這種空話 |
| **Action** 關鍵研究與設計決策 | 做了哪些研究？為什麼選這個方案而不是別的？ | 2–5 點，動詞開頭，至少一點說明取捨理由 |
| **Result** 可驗證的量化成果 | 改變了什麼？怎麼量的？ | 至少一個數字，附比較基準；無法公開數字時寫相對變化並註明 |

---

## 第二層-B｜DESIGN & UI SSOT（`style.css` 視覺樣式單一來源）

### 3.1 單一來源原則

- 所有顏色、字型、間距、圓角、陰影、動態參數**只能**定義在 `style.css` 最上方的 `:root` 與主題區塊。
- 元件樣式只能引用 `var(--token)`，**禁止**在元件規則中寫死色碼或像素魔術數字。
- `index.html` 與 `app.js` **禁止**行內樣式（`style="..."`）與用 JS 直接設定視覺屬性；狀態切換一律用 class 或 `data-*` 屬性。

### 3.2 負面表列禁令

| 嚴禁 | 說明 |
| --- | --- |
| 紫藍霓虹發光漸層 | 不得使用紫色、藍紫色系漸層背景、文字漸層或 `box-shadow` 發光效果 |
| 厚重毛玻璃與陰影 | 不得使用 `backdrop-filter: blur()` 當主要視覺；不得使用大範圍、多層、深色擴散陰影 |
| 無意義 Emoji | 不得用 🚀、🔥、✨、💡、⚡ 等裝飾標題或段落；圖示一律使用單色線條 SVG |
| 大面積動畫 | 不得使用自動輪播、視差捲動、持續閃爍或無限循環的裝飾動畫 |

### 3.3 正面寫死 Design Tokens

以下 Token 為**強制基準**，命名與數值不得任意更動；需要新 Token 時，只能在此表新增並同步 `style.css`。

```css
:root {
  /* — 色彩：淺色主題（預設） — */
  --bg:        #FAFAF9;
  --surface:   #FFFFFF;
  --text:      #1C1C1A;
  --text-muted:#6B6B66;
  --border:    #E4E4E0;
  --accent:    #1F4E3D;   /* 單一沉穩強調色，不得為紫藍色系 */
  --focus:     #1F4E3D;

  /* — 字型 — */
  --font-sans: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace;

  /* — Swiss Grid 線條 — */
  --line: 1px solid var(--border);

  /* — 微倒角 — */
  --radius-card: 6px;
  --radius-btn:  4px;

  /* — 間距（8px 基準） — */
  --space-1: 4px;  --space-2: 8px;  --space-3: 16px;
  --space-4: 24px; --space-5: 40px; --space-6: 64px;

  /* — 動態 — */
  --ease:     cubic-bezier(0.22, 1, 0.36, 1);
  --duration: 320ms;
}

[data-theme="dark"] {
  --bg:        #121211;
  --surface:   #1A1A18;
  --text:      #EDEDEA;
  --text-muted:#9A9A94;
  --border:    #2E2E2B;
  --accent:    #8FC1A9;
  --focus:     #8FC1A9;
}
```

**使用規則**

| 項目 | 規則 |
| --- | --- |
| 邊框 | 卡片、分隔、表格一律 `border: var(--line)`（即 `1px solid var(--border)`），以線條而非陰影建立層次 |
| 圓角 | 卡片 `var(--radius-card)` = 6px；按鈕、標籤、輸入框 `var(--radius-btn)` = 4px；不得使用膠囊形或大圓角 |
| 數據標籤 | 數字、日期、指標、技術標籤一律 `font-family: var(--font-mono)`，搭配 `font-variant-numeric: tabular-nums` |
| 版面 | 以 12 欄 CSS Grid 為骨架，左對齊為主，留白充足 |
| 深淺色 | 以 `<html data-theme="light|dark">` 切換；首次載入依 `prefers-color-scheme`，使用者選擇存於 `localStorage` |
| 動態 | 所有 `transition` 與 `animation` 使用 `var(--ease)` 與 `var(--duration)`；只做淡入、位移 8px 以內等輕量效果 |
| 對比 | 文字與背景對比至少符合 WCAG AA（一般文字 4.5:1） |

### 3.4 全站視覺風格（`data-style`）

- 「外觀與版面」抽屜（見 3.6）裡的 VISUAL STYLE 選項切換 `<html data-style="swiss|brutal|terminal|editorial|paper|blueprint">`，選擇存在 `localStorage`（`portfolio-style`），列印時隱藏。風格名稱放在 `resume-data.js` 的 `ui.styles`。
- 每套風格**只能**在 `style.css` 第 1 節以 `[data-style="x"]`（淺色）與 `[data-style="x"][data-theme="dark"]`（深色）覆寫 Token；元件規則不得出現 `[data-style]` 選擇器。
- 為了讓各風格只換 Token，新增以下 Token（預設值即 Swiss Grid，不改變原本外觀）：`--border-width`、`--font-serif`、`--font-display`、`--shadow-card`、`--shadow-btn`、`--accent-fill`、`--on-accent-fill`、`--accent-fill-border`、`--chip-active-bg`、`--chip-active-fg`、`--highlight-bg`、`--bg-pattern`、`--bg-pattern-size`、`--section-prefix`、`--head-rule-top`、`--head-rule-thin`、`--head-rule-offset`、`--head-rule-gap`。`--line` 改為 `var(--border-width) solid var(--border)`。
- **Swiss Grid 是預設風格**，仍須完全符合 3.2 與 3.3。其他 5 套是使用者明確要求的預覽風格，以下項目屬於**有記錄的例外**，只限各自的 `[data-style]` 區塊：

| 風格 | 與 3.2／3.3 不同之處 |
| --- | --- |
| brutal | 2px 邊框、0 模糊的硬位移陰影（4px 4px 0）、亮黃色塊、直角 |
| terminal | 全站等寬字、直角、區塊標題前加 `> `、淺色背景為淡綠條紋 |
| editorial | 標題用襯線字、直角、區塊標題上粗下細雙線 |
| paper | 卡片 14px／按鈕 10px 圓角、淡紙紋背景 |
| blueprint | 強調色為藍色系、20px 方格背景、標題用等寬字 |
| glass | **解除 3.2 的毛玻璃與紫藍色系禁令**：卡片、頁首、按鈕、對話框使用 `backdrop-filter`（淺色 `blur(18px) saturate(165%)`）；背景為薰衣草紫／暖橘／天藍（深色為藍紫）靜態光暈；紫色強調色；16px／10px 圓角；1px 內嵌白色高光與一層輕量投影。系統開啟「降低透明度」時改回不透明表面 |

- 所有風格仍禁止：發光（模糊）陰影、毛玻璃、漸層文字、會動的背景、裝飾性 Emoji；文字對比仍須符合 WCAG AA。（glass 風格的毛玻璃為表格所列例外）

### 3.5 全站版面結構（`data-page-layout`）

- **視覺風格與版面結構是兩個獨立維度**：`data-style` 只換 Token（顏色、字體、邊框、陰影、紋理），`data-page-layout` 只換區塊排法，兩者可任意混搭。版面規則不得寫死任何顏色或字體，一律引用 Token。
- 「外觀與版面」抽屜裡的 PAGE LAYOUT 選項切換 `<html data-page-layout="classic|sidebar|bento-page">`，選擇存在 `localStorage`（`portfolio-page-layout`），選項放在 `resume-data.js` 的 `ui.layouts`。
- `index.html` 的 `<main class="page">` 分成 `.page__aside`（`#top` 個人名片、`#highlights` 指標）與 `.page__main`（作品與其餘區塊），三種版面都只靠 `style.css` 第 5b 節重新排列這兩格。

| 版面 | 寬度 Token | 排法 |
| --- | --- | --- |
| classic 經典單頁流（預設） | `--page-max-classic` 920px | 由上而下單欄，作品卡兩欄 |
| sidebar 左固定名片＋右作品集 | `--page-max-sidebar` 1320px | 左欄 `--aside-w` 345px sticky：名片、技能標籤、垂直指標卡；右欄作品與經歷 |
| bento-page 多欄 Bento 矩陣 | `--page-max-bento` 1380px | 頂部簡介與指標並排；作品三欄並排，卡片改顯示 Problem／Action／Result 摘要 |

- 960px 以下三種版面一律回到單欄；列印時一律以單欄輸出。

### 3.6 外觀與版面抽屜（Studio Inspector）

- 頁面頂部不放切換列，首屏留給 Hero 與指標。畫面右下角固定一顆懸浮鈕（單色線條 SVG 圖示＋`ui.studioOpen`），點擊後以原生 `<dialog>` 從右側開啟寬 `--drawer-w`（390px）的抽屜。
- 抽屜以雙欄網格收納 `ui.styles` 與 `ui.layouts`；選項數為奇數時最後一顆跨兩欄。按鈕保留 `data-option-id` 與 `aria-pressed`。
- 關閉方式：右上角 SVG × 按鈕、點淡色遮罩（`--drawer-backdrop`）、按 Esc。× 在 hover 時以圓心旋轉 90° 並放大 1.12 倍，邊框加深。
- **3.3 動態例外**：抽屜開啟時從畫面右側整段滑入（`translateX(100%)` → 0），超過「位移 8px 以內」的限制；只限這個抽屜，仍使用 `var(--ease)`／`var(--duration)`，並受 `prefers-reduced-motion` 降級。
- 列印時懸浮鈕與抽屜一律隱藏。

---

## 第三層｜底層組裝成「便當盒」＆ 輕量守門防線（Architectural Quality & Gatekeepers）

### 4.1 便當盒架構：改 A 不壞 B

```
┌───────────────────────── index.html（盒子：只有格子，沒有菜） ─────────────────────────┐
│  <link style.css>          <script resume-data.js>          <script app.js>            │
└────────────────────────────────────────────────────────────────────────────────────────┘
        ▲ 視覺基因                    ▲ 內容資料                       ▲ 組裝渲染
   style.css（醬料）            resume-data.js（菜色）           app.js（裝盒手）
   只認 class / data-*          只輸出 RESUME_DATA              只讀資料、產生 DOM
```

**依賴方向是單向的**：`app.js` → 讀取 `RESUME_DATA` → 產生帶 class 的 DOM → `style.css` 套樣式。反向依賴一律禁止。

| 情境 | 只需要改 | 不得動到 |
| --- | --- | --- |
| 改文案、加作品 | `resume-data.js` | `app.js`、`style.css`、`index.html` |
| 換配色、字型、整套視覺皮膚 | `style.css` | `resume-data.js`、`app.js` |
| 調整區塊順序、換版面骨架 | `index.html` 容器順序 + `style.css` Grid | `resume-data.js` |
| 新增互動功能 | `app.js`（必要時加 class 樣式） | 既有資料欄位語意 |

**`app.js` 撰寫規則（防止義大利麵程式碼）**

- 每個區塊一個獨立的渲染函式，例如 `renderProfile()`、`renderHighlights()`、`renderProjects()`、`renderSkills()`、`renderFaq()`，單一函式不超過約 60 行。
- 渲染函式只接收資料、回傳或掛載 DOM，不得互相呼叫彼此內部細節。
- 某個區塊資料缺漏或渲染出錯時，只隱藏該區塊並在 console 提示，**不得**讓整個頁面掛掉（每個 render 以 `try/catch` 包起來）。
- 不使用全域可變狀態；主題設定等狀態集中在一個小物件中管理。
- class 命名採 BEM 風格（`project-card__title`），讓 `style.css` 能穩定選取，不依賴 DOM 層級。

### 4.2 輕量資安守門員

#### 個資守門（Pre-flight 關卡 A 的程式化延伸）

- 代理每次修改 `resume-data.js` 後，自行掃描以下樣式，命中即退回修正：
  - 臺灣手機號碼：`09\d{2}[-\s]?\d{3}[-\s]?\d{3}`、`\+886[-\s]?9\d{2}`
  - 身分證字號：`[A-Z][12]\d{8}`
  - 詳細地址關鍵字：`路`、`街`、`巷`、`弄`、`號`、`樓` 連續出現
- `profile.links` 只允許 `mailto:` 與 `https:` 開頭的網址。

#### 外部連結

- 所有 `target="_blank"` 的連結**強制**加上 `rel="noopener noreferrer"`。
- 由 `app.js` 統一透過一個建立連結的函式產生，不得各處手寫。
- 網址必須先檢查協定，只接受 `https:`、`mailto:` 與站內相對路徑；`javascript:`、`data:` 等一律丟棄。

#### 動態渲染防範 XSS

- **禁止**將資料直接塞進 `innerHTML`、`outerHTML`、`insertAdjacentHTML`、`document.write`。
- 文字一律用 `textContent` 或 `document.createTextNode()`；屬性一律用 `setAttribute()` 並先驗證。
- 若真的需要組 HTML 字串（例如效能考量），必須先經過統一的 `escapeHTML()`：

```js
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
```

- 禁止 `eval()`、`new Function()`、以字串傳入的 `setTimeout`／`setInterval`。
- `index.html` 加上基本 Content Security Policy：

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; img-src 'self' data:; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; frame-src 'self' https:; object-src 'none'; base-uri 'self'">
```

- Demo iframe 一律加上 `sandbox="allow-scripts allow-forms allow-popups allow-downloads allow-modals"`、`referrerpolicy="no-referrer"` 與 `loading="lazy"`，網址同樣經過 `safeUrl()` 檢查。
- **站內 Demo（`demos/`）不得加 `allow-same-origin`**：它與作品集同源，加了就等於拿掉 sandbox。只有外部 `https:` Demo 才加 `allow-same-origin`。

### 4.3 輕量無障礙守門員

- **動態降級**：`style.css` 必須包含以下區塊，`app.js` 中任何以 JS 觸發的動畫也要先檢查 `matchMedia("(prefers-reduced-motion: reduce)")`。

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- 使用語意化標籤：`<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<footer>`；每個 `section` 以 `aria-labelledby` 對應標題。
- 標題層級不跳級（`h1` → `h2` → `h3`），全頁只有一個 `h1`。
- 頁首提供「跳到主要內容」連結。
- 所有可互動元件能以鍵盤操作，並有清楚的 `:focus-visible` 樣式（使用 `var(--focus)`，2px 外框）。
- 所有圖片必須有 `alt`；純裝飾圖片使用 `alt=""`。
- 主題切換按鈕要有 `aria-label` 與 `aria-pressed` 狀態。
- FAQ 展開收合使用原生 `<details>`／`<summary>`，或正確設定 `aria-expanded`。

---

## 交付前檢核清單（Definition of Done）

每次提交前，代理必須逐項確認並在提交說明中回報：

- [ ] **Zero-Build**：沒有新增 `package.json`、框架或編譯步驟；直接開 `index.html` 可正常顯示
- [ ] **Pre-flight**：個資已遮蔽、禁用詞已替換（`PII ✅ / 用語 ✅`）
- [ ] **Content SSOT**：`index.html` 與 `app.js` 中沒有履歷文案
- [ ] **PAR 完整**：每個代表作都有 Problem、Action、Result，且 Result 至少一個附基準的數字
- [ ] **無效指標**：沒有技能百分比、星等或進度條
- [ ] **Design SSOT**：沒有寫死色碼、行內樣式；只引用 `var(--token)`
- [ ] **視覺禁令**：沒有紫藍霓虹漸層、毛玻璃、厚重陰影、裝飾性 Emoji
- [ ] **改 A 不壞 B**：切換 `data-theme` 或替換 `style.css` 後，內容與功能仍正常
- [ ] **資安**：外部連結皆有 `rel="noopener noreferrer"`；沒有不安全的 `innerHTML`；網址協定已驗證
- [ ] **無障礙**：鍵盤可操作、焦點可見、`prefers-reduced-motion` 生效、圖片有 `alt`

---

## 原始素材說明

本資料夾中的 `CV.pdf`、`KH SHIH_Portfolio.pdf`、`Cases.docx` 為**原始素材**，可能含有未遮蔽個資。

- 只能作為撰寫 `resume-data.js` 的參考來源，必須先通過 1.2 Pre-flight Check。
- 不得直接放進網站對外公開，也不得原文複製貼上未經檢核的段落。
- 若要提供可下載的履歷 PDF，需另外產生一份已遮蔽個資的版本並放在 `assets/`。

---

## 變更紀錄

| 日期 | 變更內容 | 原因 |
| --- | --- | --- |
| 2026-12-13 | 建立初版治理規範 | 專案啟動 |
| 2026-12-13 | Schema 新增 `sections`、`education`、`activities`、`languages`，projects 新增 `code`、`featured`、`tools`、`summary`、`limits`、`reflection` 與 `result[].evidence`；`cover` 改為選填。Token 新增 `--surface-muted`、`--on-accent`、`--backdrop`、字級、`--max-width`、`--header-height`、`--focus-ring`、`--line-dashed` | 首版網站實作需要；證據標示用來避免把估算數字當正式成果 |
| 2026-12-13 | 新增 `profile.altName`、`projects[].demo`、`projects[].userFlow`；允許 `demos/` 資料夾；CSP 加入 `frame-src 'self' https:` | 案例要能嵌入互動 Demo 並呈現 User Flow |
| 2026-12-13 | 新增 `demos/pn-dashboard/`（去識別化示範版，含 SheetJS 本機檔）；站內 Demo 的 sandbox 拿掉 `allow-same-origin`、加入 `allow-modals`；`safeUrl()` 允許相對路徑帶查詢字串 | PN Dashboard Demo 上線；站內 Demo 與作品集同源，需維持隔離 |
| 2026-12-13 | 允許「事先打包的 Demo」放進 `demos/`（`demos/group-drink/`、`demos/boomalbum/`），並規定 sandbox 儲存後備與相對路徑 | 團訂飲料助手（React + Vite）與 BoomAlbum（Expo）需要打包才能在瀏覽器執行；打包在作品集外完成，網站本身維持 Zero-Build |
| 2026-12-13 | 新增 `projects[].demo.device`（desktop 16:9／mobile 19.5:9）與 Token `--demo-desktop-w/h`、`--demo-mobile-w/h`、`--demo-mobile-max`。**3.1 例外**：`app.js` 可用 `style.setProperty` 寫入 `--demo-scale` 這一個比例值，不得寫入其他樣式 | Demo 要以真實裝置尺寸渲染再等比縮小，才能在任何螢幕寬度下都像在真的電腦或手機上瀏覽；縮放比例取決於容器實際寬度，只能在執行時計算 |
| 2026-12-13 | 新增 3.4「全站視覺風格」：6 套風格 × 深淺色、VISUAL STYLE 切換器（`<html data-style>`、`ui.styles`）、18 個結構 Token；非預設風格對 3.2／3.3 的例外列於 3.4 表格 | 使用者要求以 Design Tokens 即時預覽並比較 6 種全站視覺風格；預設的 Swiss Grid 外觀不變 |
| 2026-12-13 | 新增第 7 種風格 `glass`（Frosted Glass 透光玻璃）與 Token `--glass-filter`、`--glass-edge`、`--header-bg`、`--dialog-bg`；例外列於 3.4 表格 | 使用者明確要求以精準的玻璃參數預覽透光質感；只限 `[data-style="glass"]`，其他 6 種風格不受影響 |
| 2026-12-13 | 新增 3.5「全站版面結構」：PAGE LAYOUT 切換器（`data-page-layout`、`ui.layouts`）、`index.html` 的 `.page__aside`／`.page__main` 骨架、版面 Token `--page-max-*`、`--aside-w`、`--par-clamp`；預設版面改為 classic（920px） | 把視覺風格與版面結構拆成兩個獨立維度，讓任一風格都能搭配任一版面 |
| 2026-12-13 | 新增 3.6「外觀與版面抽屜」：移除頁面頂部兩排切換列，改為右下角懸浮鈕＋右側 390px 抽屜；Token 新增 `--icon-size`、`--control-size`、`--drawer-w`、`--drawer-backdrop`；抽屜滑入列為 3.3 動態例外 | 頂部切換列佔用首屏，訪客一進來看不到 Hero 與指標 |
| 2026-12-13 | 新增本機預覽工具 `預覽網站.cmd`、`tools/preview-server.mjs`（列於 1.1）；`file://` 開啟時站內 Demo 改顯示說明 | `file://` 下 sandbox iframe 無法讀取本機檔案，Boom 也無法改寫網址，Demo 會空白或出現 Unmatched Route |
| 2026-12-13 | 新增 `.gitignore`（白名單模式，只放行網站檔案、`demos/`、`assets/` 與專案文件）、`.nojekyll`、`favicon.svg`、`上線步驟.md` | 準備以 GitHub Pages 公開；免費方案的儲存庫必須公開，原始素材與 App 原始碼不得進入儲存庫；`.nojekyll` 讓 `_expo/` 資料夾能被發布 |
| 2026-12-13 | 新增 2.3b「精簡列點」：每個文字區塊少於 50 字、多句內容改為陣列列點；Schema 的 `profile.summary`、`projects[].problem`、`reflection`、`faq[].a` 可為陣列；`experience[].summary` 併入 `achievements` | 使用者回饋整體文字太多，招募者需要快速掃讀 |
| 2026-12-13 | 案例順序改為代表作（PN、團訂飲料、妹妹作品集）→ 次要（互動小說、BoomAlbum）→ 旅遊記帳、招募系統；新增 `demos/travel-planner/`（Android 原型線框圖與使用流程的 SVG 瀏覽頁，純 CSS 切換、無腳本） | 旅遊記帳 App 無法在瀏覽器執行，改以線框圖呈現；SVG 已確認無腳本與外部連結 |
| 2026-12-14 | 新增 `profile.lookingFor` 與 `sections.lookingFor`：自我介紹下方顯示「目前尋求職位」線框小卡 | 讓招募者一眼看到應徵方向 |
| 2026-12-14 | Hero 改為使用者提供的文案：`h1` 顯示「中文名＋英文名」、新增 `profile.languagesShort`、CONTACT 小卡（寄送 Email／複製位址，`ui.contactCardTitle` 等）、OPEN TO WORK 小卡；Hero 的 Email／LinkedIn 按鈕移除（LinkedIn 仍在頁尾）。**2.3b 例外**：`profile.summary` 依使用者原文保留為一段約 190 字的段落 | 使用者明確提供自我介紹全文與三個區塊的內容 |
