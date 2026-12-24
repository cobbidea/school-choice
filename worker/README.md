# 進階版收費後端（Cloudflare Worker 骨架）

狀態：**骨架，未部署，未開收費。**

模式仿帶組百寶袋：家長喺 Buy Me a Coffee 買進階版後，
用購買電郵＋6 位 OTP 向 Worker 驗證，驗證成功先攞到進階內容。
進階內容（詳細報告生成、對比表、日子清單）只放 Worker 後端，唔入前端 repo。

## 部署前要 Ivan 提供／決定

1. BMC 進階產品連結同定價（產品未建立）
2. Cloudflare 帳戶授權（Worker 部署去邊個帳戶）
3. 購買名單來源：BMC webhook 定人手匯出電郵名單入 KV
4. OTP 寄送方式：邊個電郵服務寄 6 位碼（要 API key，經 `wrangler secret` 設定，唔入 repo）

## 部署步驟（開賣時先做）

```sh
cd worker
# 1. 改 wrangler.toml 入面嘅 KV namespace id（wrangler kv namespace create BUYERS）
# 2. 設定密鑰（唔好寫入檔案）
wrangler secret put OTP_SECRET
wrangler secret put MAIL_API_KEY
# 3. 部署
wrangler deploy
```

## API（骨架）

- `POST /request-otp` `{email}` — 電郵喺購買名單先寄 6 位 OTP（10 分鐘有效）
- `POST /verify` `{email, code}` — 驗證成功回傳短期 token
- `GET /premium/*` — 帶 token 先派進階內容（未實作，開賣時補）

唔好用固定共用解鎖碼；每位買家用自己購買電郵驗證。
