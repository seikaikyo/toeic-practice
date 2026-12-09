# 恢復上線前修補 web 的 next 與間接相依漏洞

- **type**: fix
- **建立日期**: 2026-12-09
- **status**: completed

## 背景

Vercel 專案 toeic-practice 從 2026-12-05 起暫停，正式網域回 503 DEPLOYMENT_PAUSED。恢復上線前先修完套件漏洞。

2026-12-09 osv-scanner 掃 web/package-lock.json 有 25 筆：

1. next 16.4.3：7 筆（GHSA-7qx7-33qx-rqx2、GHSA-f3mh-rxg3-f5g2、GHSA-mfr8-8qww-v76h、GHSA-pc58-hwjq-p385、GHSA-rhh4-g77r-r9qj、GHSA-vc7v-qv4w-wrv8、GHSA-vvgp-ww4w-46vf），16.4.5 起修好。
2. hono 4.13.13：5 筆，4.13.16 起修好；@hono/node-server 2.1.5：2 筆，2.1.6 起修好。兩者經 shadcn → @modelcontextprotocol/sdk 進來。
3. cross-spawn 7.0.6：3 筆，7.1.1 起修好（eslint、shadcn 底下）。
4. glob 13.0.6：3 筆，其中 GHSA-c6wh-w8c3-cv3g、GHSA-qxr8-q827-836c 只在 14.0.6 起修好；minimatch 10.2.6：2 筆，11.x 修好。兩者經 @sentry/nextjs → @sentry/bundler-plugins 進來。
5. systeminformation 5.33.13：2 筆（shadcn → @dotenvx/dotenvx）；terser 5.51.2：1 筆（Sentry 的 webpack 外掛）。

backend/requirements.txt 沒有掃到漏洞。

## 變更內容

修補版一律選 2026-12-02 以前發布（滿 7 天）的版本，安裝時加 `--before 2026-12-02T23:59:59Z`。每個選定版本都先問過 OSV，沒有已知漏洞。

1. web/package.json：next 16.4.3 → 16.4.6（釘死寫法），eslint-config-next 16.3.5 → 16.4.6，讓兩者同版。
2. web/package.json 新增 overrides：
   - hono 4.13.23、@hono/node-server 2.1.11
   - cross-spawn 7.1.2
   - `glob@^13` → 14.0.7：@sentry/bundler-plugins 10.76.2 要 `^13.0.6`，但 13.x 最新的 13.0.7 仍有兩筆未修。Sentry 自己從 11.17.0 起就改用 glob 14。bundler-plugins 只呼叫 `glob(patterns, { absolute, nodir, ...options })`，glob 14 的不相容改動（Pattern 方法改名、移除 debug 選項、walk 回傳陣列）不影響這個用法。
   - `minimatch@^10`、`minimatch@^11` → 11.0.10（glob 14 需要 `^11.0.5`，固定在滿 7 天的版本）
   - systeminformation 5.33.31、terser 5.51.4
3. 唯一新增的套件是 @isaacs/nonrecursive-glob-match 1.1.0（minimatch 11 的相依）：2026-11-05 發布，維護者與 glob 同為 isaacs，OSV 無紀錄，未被棄用。

@sentry/nextjs 不升到 11.x（跨主版號），維持 10.76.2，靠 overrides 修間接相依。

## 影響範圍

只有 web/ 的相依版本。程式碼不變。glob、minimatch、terser 只在建置時上傳原始碼對照表用；next 是執行期。

## UI 規格

無 UI 變更。

## 測試計畫

- osv-scanner 重掃整個 repo：No issues found。
- `npm run build` 通過，23 個頁面全部產生。
- `npm run lint`：0 個錯誤，1 個警告（app/listening/page.tsx 未使用的 Button），改動前就有。
- 本機以正式建置起站，/mock-test 畫面正常。題目要連後端，本機沒起後端所以代理照設計回 503。
- 推送後確認 Vercel 正式部署對應這個 commit，解除暫停，再打開線上 /mock-test 開始一次模擬考，確認題目載入。
