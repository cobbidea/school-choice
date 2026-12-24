# 升中選校工具｜Cobb Ideology

香港升中家長工具：填 Banding、收藏心水學校，進取／標準／穩陣三型組合一撳排好。
全港 483 間中學，排名參考 BigExam + Schooland 平均、同級 DSE 指數；Banding 屬非官方估計，只作參考。

網站：https://cobbidea.github.io/school-choice/

## 免費版（現行，index.html）

- 單檔靜態頁，GitHub Pages 託管，冇後端、唔收集個人資料
- 三型排位組合（自行 1／2、乙統首選／次選唔重複同一間）
- ♥ 收藏、多區／多 Banding 篩選
- 一頁 PDF 輸出（每次下載前要先分享一次；PDF 含 Cobb Ideology、IG／Threads @cobbidea、BMC 同工具 QR）
- 分享：系統分享優先，失敗用 WhatsApp／Telegram／Facebook／複製連結
- Buy Me a Coffee：https://buymeacoffee.com/cobbidea

## 進階版（預備中，未開收費）

計劃功能（定價未定）：

- 詳細報告 PDF
- 學校對比表
- 重要日子加入日曆

解鎖方式仿帶組百寶袋：BMC 付款後，用購買電郵＋6 位 OTP 經 Cloudflare Worker 驗證，
進階內容只經 Worker 派發，唔放喺前端。骨架見 `worker/`，未部署、未開收費。

## 部署步驟

1. GitHub Pages：repo Settings → Pages → Source 揀 `main` branch、`/ (root)`，儲存。
   幾分鐘後 https://cobbidea.github.io/school-choice/ 生效。
2. 改版：更新 `index.html` 後 push 到 `main`，Pages 自動更新，唔使手動同步。
3. Worker（進階版開賣先做）：見 `worker/README.md`。

## 注意

- 換新連結後，要同步更新 IG 自動派 link、IG／Threads bio、工具總站連結；
  網站驗證上線前唔好換，舊 Muse 連結保留做後備。
- 唔好將任何密鑰（BMC／Cloudflare token、OTP 密鑰）寫入 repo。
