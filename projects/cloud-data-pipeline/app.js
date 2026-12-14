/* ==========================================================================
   Cloud Market Data Pipeline — Systems Architecture & Cloud Ops Showcase
   Focus: Pure Software Architecture, Reliability, Performance & Cloud Ops
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    zh: {
      pageTitle: "Cloud Market Data Pipeline · Calvin Tsai",
      "nav.arch": "系統架構",
      "nav.cases": "工程難題與解法",
      "nav.lifecycle": "24/7 維運流",
      "nav.stack": "技術棧",
      "nav.role": "PYTHON · DATA PIPELINES · GCP",
      "hero.eyebrow": "Side Project · Python 自動化與雲端資料管線",
      "hero.title1": "Cloud Market Data Pipeline",
      "hero.title2": "",
      "hero.desc": "為了在日常 BI 工具（Alteryx / Tableau）之外累積 Python 雲端實作經驗而開發的個人專案，部署於 GCP。主要解決三個實際工程問題：削減過度輪詢的 API 流量、處理上游資料延遲與缺漏重試，以及在無人值守下維持背景排程穩定運行。",
      "hero.ctaPrimary": "檢視系統元件",
      "hero.ctaSecondary": "閱讀 4 個踩坑筆記",
      "ctx.header": "專案背景與範圍",
      "ctx.k1": "開發動機",
      "ctx.v1": "在 BI 之外練習 Python / GCP 維運",
      "ctx.k2": "執行架構",
      "ctx.v2": "多進程 Python + Watchdog 保活",
      "ctx.k3": "資料防呆",
      "ctx.v3": "Fail-Closed + 每 30 分鐘延遲重試",
      "ctx.k4": "API 流量",
      "ctx.v4": "增量快取減少約 90% 呼叫次數",
      "ctx.k5": "狀態監控",
      "ctx.v5": "FastAPI 端點 + Telegram 告警",
      "ctx.k6": "部署環境",
      "ctx.v6": "GCP 容器（Docker）",
      "kpi.apiLabel": "外部 API 呼叫與流量削減",
      "kpi.apiSub": "增量拉取 + 批次查詢 + 離峰零呼叫",
      "kpi.payloadLabel": "單次時序資料傳輸瘦身",
      "kpi.payloadSub": "記憶體增量合併取代全量下載",
      "kpi.layersLabel": "高內聚解耦模組架構",
      "kpi.layersSub": "排程 / 執行 / ETL+MLOps / API",
      "kpi.uptimeLabel": "無人值守自動化維運",
      "kpi.uptimeSub": "進程保活 + 異常自動重試復原",
      "arch.tag": "SYSTEM DESIGN",
      "arch.title": "分層式 24/7 系統架構拓撲",
      "arch.desc": "點擊任一系統節點，檢視該模組在整個系統中的工程職責、設計模式、容錯機制與資料流向（已省略商業策略細節，聚焦軟體工程實作）。",
      "arch.layer1": "LAYER 1 • 進程守護與排程調度層",
      "arch.layer2": "LAYER 2 • 即時事件監控與指令執行層",
      "arch.layer3": "LAYER 3 • 資料容錯、每日 ETL 與 MLOps 層",
      "arch.layer4": "LAYER 4 • API 服務與雲端資安邊界",
      "arch.conn1": "子進程健康監控 / 定時 Session 刷新 / 平日排程觸發",
      "arch.conn2": "增量快取讀取 / Fail-Closed 閘門 / 參數熱載入",
      "arch.conn3": "RESTful API / 環境變數隔離 / 輕量化容器部署",
      "node.supervisor.name": "Process Supervisor & Scheduler",
      "node.execWorker.name": "市場資料擷取與雙頻率 Worker",
      "node.monitorWorker.name": "狀態同步與告警派送服務（Alert Dispatcher）",
      "node.dataLayer.name": "外部資料源容錯與快取層",
      "node.etl.name": "每日自動化 ETL 與外部同步",
      "node.mlops.name": "自動化模型重訓與回測框架",
      "node.cloudApi.name": "市場摘要服務（Market Summary Service）與 GCP 部署",
      "cases.tag": "ENGINEERING PROBLEM SOLVING",
      "cases.title": "4 大生產環境工程難題與架構解法",
      "cases.desc": "以 STAR 工程思維整理本系統在實際雲端運行期間遭遇的效能瓶頸、外部依賴不穩定與部署資安挑戰，以及對應的系統重構方案。",
      "life.tag": "SYSTEM LIFECYCLE",
      "life.title": "24/7 自動化維運生命週期",
      "life.desc": "系統依工作日曆自動切換運行模式：平日完整執行連線刷新、即時任務與每日批次 ETL；週六執行自動化模型重訓；週日進入零外部請求休眠。",
      "life.tabWeekday": "週一至週五（常態運行）",
      "life.tabSat": "週六（自動化 MLOps）",
      "life.tabSun": "週日（零 API 休眠）",
      "stack.tag": "TECHNICAL SKILLS",
      "stack.title": "技術棧與工程實踐",
      "contact.title": "歡迎交流系統架構與後端 / 雲端工程機會",
      "contact.desc": "本專案完整展示了我從需求拆解、系統架構設計、效能瓶頸排查、容錯保護到雲端自動化部署的端到端工程能力。歡迎點擊下方連結聯絡或索取更深入的架構討論。",
      "footer.copy": "軟體系統架構與雲端工程作品集（求職展示版）",
      "footer.note": "Sanitized Architecture Showcase • No Proprietary Strategy or Secrets Exposed"
    },
    en: {
      pageTitle: "Cloud Market Data Pipeline · Calvin Tsai",
      "nav.arch": "Architecture",
      "nav.cases": "Case Studies",
      "nav.lifecycle": "24/7 Lifecycle",
      "nav.stack": "Tech Stack",
      "nav.role": "PYTHON · DATA PIPELINES · GCP",
      "hero.eyebrow": "Side Project · Python Automation & Cloud Pipelines",
      "hero.title1": "Cloud Market Data Pipeline",
      "hero.title2": "",
      "hero.desc": "A personal Python automation and data pipeline running on GCP, built to practice cloud deployment, rate-limit handling, and fault-tolerant scheduling outside my day-to-day BI stack (Alteryx/Tableau). Focuses on three practical bottlenecks: cutting excessive API polling, retrying delayed upstream feeds safely, and keeping background workers alive unattended.",
      "hero.ctaPrimary": "Explore System Components",
      "hero.ctaSecondary": "Read 4 Engineering Notes",
      "ctx.header": "Project Context & Scope",
      "ctx.k1": "Why I built it",
      "ctx.v1": "Practice Python/GCP ops beyond BI",
      "ctx.k2": "Runtime",
      "ctx.v2": "Multi-process Python + Watchdog",
      "ctx.k3": "Data safety",
      "ctx.v3": "Fail-closed + 30-min pending retry",
      "ctx.k4": "API traffic",
      "ctx.v4": "~90% fewer calls (incremental cache)",
      "ctx.k5": "Telemetry",
      "ctx.v5": "FastAPI + Telegram alerts",
      "ctx.k6": "Hosting",
      "ctx.v6": "GCP Container (Docker)",
      "kpi.apiLabel": "External API Calls & Traffic Cut",
      "kpi.apiSub": "Incremental Cache + Batching + Idle Gate",
      "kpi.payloadLabel": "Time-Series Payload Reduction",
      "kpi.payloadSub": "In-Memory Incremental Merge vs Full Pull",
      "kpi.layersLabel": "Modular Decoupled Architecture",
      "kpi.layersSub": "Orchestrator / Workers / ETL+MLOps / API",
      "kpi.uptimeLabel": "Unattended Cloud Operations",
      "kpi.uptimeSub": "Process Watchdog + Automated Recovery",
      "arch.tag": "SYSTEM DESIGN",
      "arch.title": "Layered 24/7 System Architecture Topology",
      "arch.desc": "Click any module node to inspect its engineering responsibilities, design patterns, fault-tolerance mechanisms, and data flow (proprietary business rules intentionally omitted).",
      "arch.layer1": "LAYER 1 • Process Watchdog & Master Scheduler",
      "arch.layer2": "LAYER 2 • Real-Time Event & Execution Workers",
      "arch.layer3": "LAYER 3 • Fault-Tolerant Data, Daily ETL & MLOps",
      "arch.layer4": "LAYER 4 • REST API Service & Cloud Security Boundary",
      "arch.conn1": "Child Process Health / Scheduled Session Refresh / Cron Dispatch",
      "arch.conn2": "Incremental Cache / Fail-Closed Gate / Hot-Reload Config",
      "arch.conn3": "RESTful API / Env Secret Isolation / Slim Container Build",
      "node.supervisor.name": "Process Supervisor & Scheduler",
      "node.execWorker.name": "Market Data Ingestion & Dual-Freq Worker",
      "node.monitorWorker.name": "State Sync & Alert Dispatcher",
      "node.dataLayer.name": "Fail-Closed Data & Cache Layer",
      "node.etl.name": "Automated Daily ETL & Sync Pipelines",
      "node.mlops.name": "Automated MLOps & Simulation Engine",
      "node.cloudApi.name": "Market Summary Service & GCP Container",
      "cases.tag": "ENGINEERING PROBLEM SOLVING",
      "cases.title": "4 Production Engineering Challenges & Solutions",
      "cases.desc": "Structured in STAR format, highlighting real bottlenecks solved in cloud production: API rate limits, unstable upstream data, latency-vs-cost decoupling, and deployment security.",
      "life.tag": "SYSTEM LIFECYCLE",
      "life.title": "24/7 Automated Operational Lifecycle",
      "life.desc": "Calendar-aware runtime orchestration: full weekday session refresh, real-time monitoring, and post-market ETL; Saturday automated MLOps; Sunday zero-API idle sleep.",
      "life.tabWeekday": "Mon–Fri (Active Ops)",
      "life.tabSat": "Saturday (MLOps)",
      "life.tabSun": "Sunday (Zero-API Idle)",
      "stack.tag": "TECHNICAL SKILLS",
      "stack.title": "Technology Stack & Engineering Practices",
      "contact.title": "Open to Backend, Systems & Cloud Engineering Roles",
      "contact.desc": "This project demonstrates end-to-end ownership across architecture design, performance debugging, fault-tolerant data pipelines, and cloud deployment. Feel free to connect for deeper technical discussions.",
      "footer.copy": "Software Systems Architecture & Cloud Engineering Portfolio",
      "footer.note": "Sanitized Architecture Showcase • No Proprietary Strategy or Secrets Exposed"
    }
  };

  const NODES = {
    supervisor: {
      badge: "ORCHESTRATION • LAYER 1",
      path: "services/process-supervisor/",
      zh: {
        title: "Process Supervisor & Master Scheduler",
        summary: "自行設計的輕量級進程守護與排程調度中心，確保多個背景 Worker 在 24/7 長時間運行下維持高可用與零殭屍連線。",
        bullets: [
          "進程生命週期管理：自動拉起、監控與重啟異常終止之子進程，並隔離獨立日誌流（supervisor.log）。",
          "工作日曆感知排程：平日定時刷新外部 API Session 與憑證狀態；週末自動跳過平日任務節省資源。",
          "跨模組任務協調：依相依順序串聯每日離峰 ETL 管道與每週六自動化模型重訓工作。"
        ],
        tags: ["Process Watchdog", "Calendar-Aware Cron", "Auto-Recovery", "Log Isolation"]
      },
      en: {
        title: "Process Supervisor & Master Scheduler",
        summary: "Custom lightweight process supervisor and scheduler ensuring 24/7 high availability across worker processes with zero stale sessions.",
        bullets: [
          "Lifecycle management: spawns, monitors, and auto-restarts child workers with isolated log streams.",
          "Calendar-aware cron: refreshes external API sessions on weekday mornings and throttles weekend jobs.",
          "Sequential orchestration: coordinates dependent daily ETL pipelines and Saturday MLOps jobs."
        ],
        tags: ["Process Watchdog", "Calendar-Aware Cron", "Auto-Recovery", "Log Isolation"]
      }
    },
    execWorker: {
      badge: "INGESTION WORKER • LAYER 2",
      path: "services/market-data-ingestion/",
      zh: {
        title: "市場資料擷取與雙頻率解耦 Worker",
        summary: "核心常駐執行服務，將高頻即時狀態巡檢與低頻重運算週期徹底解耦，同時內建嚴格的外部 API 異常防呆與遠端狀態一致性確認機制。",
        bullets: [
          "雙頻率調度：有活動任務時以 1 分鐘批次輕量查詢確保低延遲；閒置時自動降頻至 5 分鐘，離峰時段 0 請求。",
          "API 錯誤隔離（return_none_on_error）：外部查詢失敗時明確回傳 None 並跳過當輪，杜絕誤判空狀態覆寫本機紀錄。",
          "非同步狀態回報確認：實作狀態輪詢函式確認遠端任務最終完成狀態，確保本機狀態機與外部系統強一致。",
          "長輪詢指令介面（Telegram Long Polling）：支援遠端查詢系統健康度、即時狀態與安全參數更新。"
        ],
        tags: ["Dual-Frequency Loop", "State Machine", "Fail-Safe API", "Adaptive Polling"]
      },
      en: {
        title: "Market Data Ingestion & Dual-Frequency Worker",
        summary: "Long-running event worker decoupling lightweight 1-minute monitoring from 5-minute compute cycles, backed by strict API error guards.",
        bullets: [
          "Adaptive polling: 1-min batched lightweight checks when active, auto-throttled to 5-min when idle, 0 calls off-hours.",
          "Error isolation (return_none_on_error): skips cycle on upstream lookup failure so local state is never corrupted.",
          "Async state-confirmation polling ensures strong consistency between local state and upstream records.",
          "Telegram Long Polling command interface for remote health checks and operational telemetry."
        ],
        tags: ["Dual-Frequency Loop", "State Machine", "Fail-Safe API", "Adaptive Polling"]
      }
    },
    monitorWorker: {
      badge: "ALERT DISPATCHER • LAYER 2",
      path: "services/alert-dispatcher/",
      zh: {
        title: "狀態同步與高韌性告警派送服務",
        summary: "負責同步遠端帳戶狀態、套用巢狀設定檔（nested JSON）進行動態門檻監控，並解決雲端長連線閒置斷線問題。",
        bullets: [
          "批次快照查詢：將原本逐一查詢改為單次批次請求（batch snapshots），大幅降低網路往返延遲。",
          "雲端網路韌性：改用無狀態直連 requests.post() 搭配雙次指數重試，根治 GCP 環境閒置連線 RemoteDisconnected 錯誤。",
          "設定熱載入架構：讀取階層式設定檔（best_params.json），支援不同標的獨立動態配置而無需重啟服務。"
        ],
        tags: ["Batch Requests", "Stateless HTTP Retry", "Config Hot-Reload", "Observability"]
      },
      en: {
        title: "State Sync & Alert Dispatcher",
        summary: "Synchronizes remote entity state, evaluates per-entity nested JSON configurations, and delivers resilient cloud-safe notifications.",
        bullets: [
          "Batched snapshot queries replace per-item loops, drastically cutting network RTT and API quota usage.",
          "Cloud network resilience: stateless requests.post() with 2x retry eliminates GCP RemoteDisconnected errors.",
          "Dynamic hot-reload of nested configuration files enables per-entity tuning without service restarts."
        ],
        tags: ["Batch Requests", "Stateless HTTP Retry", "Config Hot-Reload", "Observability"]
      }
    },
    dataLayer: {
      badge: "FAULT-TOLERANT DATA • LAYER 3",
      path: "services/data-cache-layer/",
      zh: {
        title: "外部資料源容錯、快取與原子讀寫層",
        summary: "封裝第三方資料 API 與本地檔案持久化，透過 Fail-Closed 設計原則確保上游延遲、格式異常或斷線時系統保持安全狀態。",
        bullets: [
          "延遲狀態機（_pending ➔ _post）：偵測上游資料尚未發布時自動標記 _pending 並每 30 分鐘重試，直到取得當日有效版本。",
          "過期資料自動降級（Fail-Closed）：若外部 API 異常且本地快取超過 4 個工作日，自動進入安全鎖定狀態，拒絕使用陳舊資料。",
          "原子化 JSON 讀寫（safe_json.py）：防止多進程同時讀寫或異常中斷造成設定檔與快取檔損毀。"
        ],
        tags: ["Fail-Closed", "Retry State Machine", "Stale Cache Guard", "Atomic File I/O"]
      },
      en: {
        title: "Fail-Closed Data, Cache & Atomic I/O Layer",
        summary: "Wraps third-party data APIs and local persistence under strict Fail-Closed guarantees so upstream outages never cause unsafe actions.",
        bullets: [
          "Pending retry state machine (_pending ➔ _post): retries every 30 minutes until fresh daily data is published.",
          "Stale cache expiration guard: rejects caches older than 4 business days and defaults to a Fail-Closed safe state.",
          "Atomic JSON I/O (safe_json.py) prevents state-file corruption during concurrent access or abrupt restarts."
        ],
        tags: ["Fail-Closed", "Retry State Machine", "Stale Cache Guard", "Atomic File I/O"]
      }
    },
    etl: {
      badge: "DAILY ETL • LAYER 3",
      path: "pipelines/daily-etl/",
      zh: {
        title: "模組化每日 ETL 與外部雲端同步管道",
        summary: "拆分為 5 支單一職責（Single Responsibility）腳本的標準化資料流水線，涵蓋資料抓取、清洗、快取產出、通知與雲端試算表同步。",
        bullets: [
          "職責解耦：00 晨報 ➔ 01 資料篩選 ➔ 02 外部資料補強與快取寫入 ➔ 03 Google Sheets 同步 ➔ 04 視覺化報表更新。",
          "邊界防禦（Zero-Pick Safe）：當篩選結果為 0 筆時強制寫入完整 CSV 表頭，避免下游 Pandas 發生 EmptyDataError 崩潰。",
          "快取介面契約：上游產出標準化 per-entity JSON 快取，供 Layer 2 即時 Worker 低延遲讀取。"
        ],
        tags: ["Single Responsibility", "Schema-Safe CSV", "Cache Contract", "Google Sheets API"]
      },
      en: {
        title: "Modular Daily ETL & Cloud Sync Pipelines",
        summary: "Five single-responsibility scripts forming a reliable daily ETL chain from ingestion and cache generation to external cloud syncing.",
        bullets: [
          "Decoupled stages: 00 briefing ➔ 01 screening ➔ 02 enrichment & caching ➔ 03 Google Sheets sync ➔ 04 reports.",
          "Empty-dataset defense: preserves explicit CSV headers on 0-row outputs to prevent Pandas EmptyDataError.",
          "Explicit cache contract: upstream ETL writes per-entity JSON caches consumed by real-time Layer 2 workers."
        ],
        tags: ["Single Responsibility", "Schema-Safe CSV", "Cache Contract", "Google Sheets API"]
      }
    },
    mlops: {
      badge: "AUTOMATED MLOPS • LAYER 3",
      path: "pipelines/ml-retraining/",
      zh: {
        title: "自動化 MLOps 重訓與向量化模擬框架",
        summary: "建置每週自動執行的離線模型訓練與參數更新管線，並以向量化運算引擎加速大規模歷史時序資料驗證。",
        bullets: [
          "防資料洩漏（Data Leakage Prevention）：特徵前處理嚴格實作 shift(1) 時間對齊，確保訓練與推論零未來視角偏差。",
          "每週自動化重訓：週六定時執行滾動視窗重訓，自動將模型產物與最佳化參數寫入設定庫供下週熱載入。",
          "高效能模擬管線：結合 Pandas/NumPy 向量化與 Parquet 壓縮儲存，快速驗證數十萬筆歷史時序紀錄。"
        ],
        tags: ["Automated Retraining", "Leakage Prevention", "Vectorized Engine", "Parquet"]
      },
      en: {
        title: "Automated MLOps & Vectorized Simulation Engine",
        summary: "Weekly automated offline model retraining and parameter update pipeline powered by a vectorized time-series simulation engine.",
        bullets: [
          "Strict data-leakage prevention via shift(1) temporal alignment across all training and inference features.",
          "Automated Saturday retraining updates model artifacts and nested config files for zero-downtime hot reload.",
          "High-throughput Pandas/NumPy vectorization + Parquet storage for rapid multi-year historical simulations."
        ],
        tags: ["Automated Retraining", "Leakage Prevention", "Vectorized Engine", "Parquet"]
      }
    },
    cloudApi: {
      badge: "API & CLOUD OPS • LAYER 4",
      path: "services/market-summary-service/ & Dockerfile",
      zh: {
        title: "Market Summary Service（FastAPI）與 GCP 部署",
        summary: "透過輕量 FastAPI 端點讀取本地快取呈現系統狀態，並將執行環境打包進 Docker 部署於 GCP，方便長期無人值守運行。",
        bullets: [
          "FastAPI 唯讀介面：透過 /api/* 端點讀取標準化快取檔，讓狀態監控與核心背景 Worker 解耦，不影響主流程。",
          "容器化打包（Docker）：以標準化專案目錄（services/ 與 pipelines/）打包進容器，透過環境變數管理 API 金鑰與設定，確保本機與雲端行為一致。"
        ],
        tags: ["FastAPI", "Docker", "GCP", "Config Isolation"]
      },
      en: {
        title: "Market Summary Service & GCP Container Deployment",
        summary: "Exposes read-only REST endpoints over local cache files and packages the runtime in Docker on GCP for unattended execution.",
        bullets: [
          "FastAPI read-only layer: serves /api/* telemetry from standardized cache files without interfering with core worker loops.",
          "Containerized runtime: isolates runnable services under services/ and pipelines/ with environment-based configuration for consistent local/cloud behavior."
        ],
        tags: ["FastAPI", "Docker", "GCP", "Config Isolation"]
      }
    }
  };

  const CASES = {
    zh: [
      {
        badge: "PERFORMANCE • -90% API",
        badgeClass: "badge-cyan",
        title: "Case 1：外部資料 API 訪問過量與 500MB 流量瓶頸排查",
        s: "線上運行收到外部資料源 API 呼叫次數與每日流量過高警示，且週末離峰期間日誌仍持續出現輪詢紀錄。",
        t: "在不犧牲尖峰時段 1 分鐘級狀態監控精度的前提下，大幅降低 API 請求次數與頻寬消耗。",
        a: "排查發現外部時間戳記（UTC+8 偽 Epoch）與系統 UTC 時間相差 8 小時導致離峰時段誤判；隨即實作本地時段零呼叫閘門、記憶體增量時序拉取（僅抓近 1–2 日合併去重）、單次批次 Snapshot 與動態分頻輪詢。",
        r: "全系統 API 呼叫次數與下載流量削減 85%–95%，單次時序拉取體積縮小 15–30 倍，離峰與週末達成 0 API 呼叫。"
      },
      {
        badge: "RELIABILITY • FAIL-CLOSED",
        badgeClass: "badge-amber",
        title: "Case 2：外部資料源延遲與斷線的 Fail-Closed 容錯設計",
        s: "上游第三方公開資料源每日發布時間不固定，偶發延遲更新或 API 異常，若直接沿用舊快取可能導致錯誤決策。",
        t: "設計高可靠資料同步狀態機，兼顧「即時取得新資料」與「上游故障時絕對安全」。",
        a: "建立 _pending / _post 狀態標籤與 30 分鐘自動重試機制；新增工作日過期檢查（超過 4 平日拒絕舊快取並觸發 Fail-Closed 安全鎖定）；並於遠端狀態查詢加入 return_none_on_error 避免網路異常覆寫狀態。",
        r: "徹底消除外部 API 瞬斷引發的狀態錯亂與髒資料問題，達成長期無人值守零異常誤動作。"
      },
      {
        badge: "ARCHITECTURE • DECOUPLING",
        badgeClass: "badge-emerald",
        title: "Case 3：低延遲監控與重運算的雙頻率解耦與網路韌性",
        s: "高頻迴圈若每次重拉完整時序資料會拖垮效能與額度；同時雲端環境長連線偶發 RemoteDisconnected 導致通知遺失。",
        t: "在單機輕量容器資源內，同時滿足 1 分鐘級即時響應與穩定不漏訊的遠端告警。",
        a: "將 1 分鐘輕量即時狀態檢查（僅批次抓最新報價並沿用記憶體快取特徵）與 5 分鐘完整運算週期解耦；Telegram 推播改用無狀態 requests.post() + 雙次重試機制取代長連線 Session。",
        r: "顯著降低 CPU 與網路 I/O 尖峰負載，並完全根治 GCP 閒置 Socket 斷線導致的告警遺漏問題。"
      },
      {
        badge: "AUTOMATION • SCHEDULED OPS",
        badgeClass: "badge-indigo",
        title: "Case 4：從研究腳本到可長期維運的排程與熱載入架構",
        s: "早期專案把實驗腳本、歷史資料與線上排程混在一起，每次調整參數或遇到空資料集時容易導致下游管線中斷。",
        t: "整理出清楚的執行目錄與自動化的每週參數更新流程，減少手動重啟與人為出錯。",
        a: "將線上排程收斂至 services/ 與 pipelines/ 目錄並打包為 Docker 容器；建立週六自動化重訓與巢狀 JSON 參數熱載入機制，並在 ETL 篩選 0 筆資料時強制保留 CSV 表頭避免 Pandas 報錯。",
        r: "實現穩定的無人值守雲端運行與每週自動更新循環，同時確保管線在空資料邊界下不會崩潰。"
      }
    ],
    en: [
      {
        badge: "PERFORMANCE • -90% API",
        badgeClass: "badge-cyan",
        title: "Case 1: Diagnosing Upstream API Quota & 500MB Bandwidth Bottleneck",
        s: "Production triggered upstream API rate-limit and bandwidth warnings, with logs revealing unexpected polling during off-hours and weekends.",
        t: "Cut API call volume and payload bandwidth dramatically without degrading 1-minute live monitoring responsiveness.",
        a: "Root-caused an 8-hour UTC vs. UTC+8 timestamp mismatch; built a local active-hours zero-API gate, in-memory incremental time-series merging (1–2 day deltas), batched snapshot queries, and adaptive active/idle polling.",
        r: "Reduced total API calls and bandwidth by 85%–95%, shrank time-series payloads 15–30x, and achieved strictly 0 calls during off-hours."
      },
      {
        badge: "RELIABILITY • FAIL-CLOSED",
        badgeClass: "badge-amber",
        title: "Case 2: Fail-Closed Fault Tolerance for Unstable Upstream Data",
        s: "Third-party market data providers had irregular daily publish times and occasional outages, risking stale-data decisions.",
        t: "Build a fault-tolerant ingestion layer that fetches fresh data promptly while failing safely during upstream outages.",
        a: "Implemented a _pending / _post state machine with 30-min retries, a 4-business-day cache expiration guard defaulting to Fail-Closed lock, and return_none_on_error protection on remote state lookups.",
        r: "Eliminated corrupted states and stale-data side effects, enabling reliable unattended 24/7 cloud execution."
      },
      {
        badge: "ARCHITECTURE • DECOUPLING",
        badgeClass: "badge-emerald",
        title: "Case 3: Dual-Frequency Decoupling & Cloud Network Resilience",
        s: "Running heavy recalculations inside 1-minute loops strained compute/network quotas, while idle persistent sockets caused GCP RemoteDisconnected errors.",
        t: "Deliver low-latency 1-minute state checks and 100% reliable alerts within a lightweight cloud container.",
        a: "Decoupled lightweight 1-minute batched price checks (reusing cached features) from 5-minute compute cycles; replaced persistent notification sessions with stateless requests.post() + 2x retry.",
        r: "Smoothed CPU/network spikes and completely eliminated dropped alerts caused by cloud idle-socket resets."
      },
      {
        badge: "AUTOMATION • SCHEDULED OPS",
        badgeClass: "badge-indigo",
        title: "Case 4: Packaging Research Scripts into an Unattended Scheduled Pipeline",
        s: "Early versions mixed ad-hoc research scripts, historical datasets, and scheduled jobs, making parameter updates error-prone and breaking downstream steps on empty outputs.",
        t: "Separate runnable services cleanly and automate weekly parameter updates without manual restarts.",
        a: "Isolated runnable services under services/ and pipelines/ in a Docker container on GCP, added Saturday automated retraining with nested JSON hot-reload, and enforced explicit CSV header preservation on 0-row outputs to prevent Pandas crashes.",
        r: "Enabled reliable unattended execution with weekly parameter updates and clean handling of empty-dataset edge cases."
      }
    ]
  };

  const SCHEDULES = {
    weekday: {
      zh: [
        { time: "08:00", name: "Session 刷新與健康檢查", desc: "bot_supervisor.py 自動刷新外部 API Session 與憑證狀態，預防長連線逾時。" },
        { time: "08:05", name: "自動化晨間摘要派送", desc: "00_morning_briefing.py 彙整外部市場資料並透過重試通道推播摘要。" },
        { time: "運行時段", name: "雙頻率事件監控循環", desc: "有活動狀態時每 1 分鐘批次輕量巡檢、無狀態降頻至 5 分鐘；記憶體增量維護時序快取。" },
        { time: "15:00+", name: "上游資料 Pending 重試狀態機", desc: "若外部資料源尚未發布當日數據，自動每 30 分鐘重試直至狀態轉為 _post。" },
        { time: "20:00 – 20:45", name: "每日批次 ETL 與雲端同步", desc: "依序執行資料篩選、外部補強快取寫入、Google Sheets 同步與統計報表產出。" }
      ],
      en: [
        { time: "08:00", name: "Session Refresh & Health Check", desc: "bot_supervisor.py refreshes external API sessions and credentials before peak load." },
        { time: "08:05", name: "Automated Morning Summary", desc: "00_morning_briefing.py aggregates overnight feeds and dispatches via retry-hardened HTTP." },
        { time: "Active Hours", name: "Dual-Frequency Monitoring Loop", desc: "1-min batched lightweight checks when active, 5-min when idle, backed by incremental in-memory caches." },
        { time: "15:00+", name: "Upstream Pending Retry Machine", desc: "Polls every 30 minutes until daily upstream datasets are published and marked _post." },
        { time: "20:00 – 20:45", name: "Daily Batch ETL & Cloud Sync", desc: "Runs sequential screening, per-entity JSON caching, Google Sheets sync, and report generation." }
      ]
    },
    saturday: {
      zh: [
        { time: "08:05", name: "每週彙整摘要派送", desc: "產出本週最終摘要報表，平日維運排程自動停用。" },
        { time: "14:00", name: "自動化 MLOps 重訓管線", desc: "離線執行滾動視窗模型訓練與參數更新，原子寫入設定庫供下週服務熱載入。" },
        { time: "全天節流", name: "非必要外部連線停用", desc: "跳過 08:00 重啟與 20:00–20:45 平日 ETL，節省雲端運算與 API 額度。" }
      ],
      en: [
        { time: "08:05", name: "Weekly Wrap-Up Dispatch", desc: "Sends end-of-week summary while weekday operational jobs remain paused." },
        { time: "14:00", name: "Automated MLOps Retraining", desc: "Executes offline rolling-window retraining and atomically updates hot-reloaded configs." },
        { time: "All Day", name: "Resource Throttling", desc: "Skips weekday restarts and daily ETL jobs to conserve compute and API quotas." }
      ]
    },
    sunday: {
      zh: [
        { time: "00:00 – 23:59", name: "零外部 API 休眠模式", desc: "本地工作日曆閘門直接短路所有輪詢任務，維持 0 次外部 API 呼叫與最低資源佔用。" },
        { time: "週一 08:00", name: "自動喚醒進入下週循環", desc: "Supervisor 自動刷新 Session 並恢復平日完整架構運行。" }
      ],
      en: [
        { time: "00:00 – 23:59", name: "Zero-API Idle Sleep", desc: "Local calendar gate short-circuits all polling loops: 0 external API calls and minimal CPU." },
        { time: "Mon 08:00", name: "Automated Weekly Wake-Up", desc: "Supervisor refreshes sessions and resumes full weekday pipeline execution." }
      ]
    }
  };

  let currentLang = localStorage.getItem("ts_career_lang") || "en";
  let currentNode = "supervisor";
  let currentSched = "weekday";

  function applyI18n() {
    const dict = I18N[currentLang] || I18N.zh;
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    renderInspector();
    renderCases();
    renderSchedule();
  }

  function renderInspector() {
    const node = NODES[currentNode] || NODES.supervisor;
    const copy = node[currentLang] || node.zh;

    document.getElementById("inspectorBadge").textContent = node.badge;
    document.getElementById("inspectorTitle").textContent = copy.title;
    document.getElementById("inspectorPath").textContent = node.path;
    document.getElementById("inspectorSummary").textContent = copy.summary;

    document.getElementById("inspectorBullets").innerHTML = copy.bullets
      .map((item) => `<li>${item}</li>`)
      .join("");

    document.getElementById("inspectorTags").innerHTML = copy.tags
      .map((tag) => `<span class="pill">${tag}</span>`)
      .join("");

    document.querySelectorAll(".arch-node").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-node") === currentNode);
    });
  }

  function renderCases() {
    const list = CASES[currentLang] || CASES.zh;
    const labels = currentLang === "en"
      ? { s: "SITUATION", t: "TASK", a: "ACTION", r: "RESULT" }
      : { s: "背景", t: "目標", a: "架構解法", r: "工程成果" };

    document.getElementById("casesGrid").innerHTML = list
      .map(
        (c) => `
        <article class="case-card">
          <div class="case-head">
            <h3>${c.title}</h3>
            <span class="node-badge ${c.badgeClass}">${c.badge}</span>
          </div>
          <div class="star-block">
            <div class="star-row"><strong>${labels.s}</strong>${c.s}</div>
            <div class="star-row"><strong>${labels.t}</strong>${c.t}</div>
            <div class="star-row"><strong>${labels.a}</strong>${c.a}</div>
            <div class="star-row result"><strong>${labels.r}</strong>${c.r}</div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSchedule() {
    const items = (SCHEDULES[currentSched] && SCHEDULES[currentSched][currentLang]) || [];
    document.getElementById("scheduleGrid").innerHTML = items
      .map(
        (item) => `
        <div class="sched-item">
          <div class="sched-time">${item.time}</div>
          <div class="sched-name">${item.name}</div>
          <div class="sched-desc">${item.desc}</div>
        </div>
      `
      )
      .join("");

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-sched") === currentSched);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.getAttribute("data-lang");
      localStorage.setItem("ts_career_lang", currentLang);
      applyI18n();
    });
  });

  document.querySelectorAll(".arch-node").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentNode = btn.getAttribute("data-node");
      renderInspector();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSched = btn.getAttribute("data-sched");
      renderSchedule();
    });
  });

  applyI18n();
})();
