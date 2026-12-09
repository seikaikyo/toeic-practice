# toeic-practice 設計規範

2026-12-09 從 web/ 現有程式碼擷取，記錄目前實際在用的樣式，沒有新增設計決定。色票與字型的來源是 `web/app/globals.css`，元件是 `web/components/ui/`（shadcn）。

## 方向

紙本練習冊的質感：米色紙底、深褐文字、磚紅重點色，襯線字。沒有圓角、沒有陰影層次，區塊靠細框線分開。

## 色彩（淺色）

| 角色 | 變數 | 色值 |
|------|------|------|
| 頁面底色 | `--background` | #f7f2e7 |
| 文字 | `--foreground` | #2f2a22 |
| 卡片底色 | `--card` | #fffdf7 |
| 重點色（按鈕、目前分頁、焦點框） | `--primary` / `--ring` | #9c3b2e |
| 次要底色 | `--secondary` / `--accent` | #efe6d2 |
| 弱化底色 | `--muted` | #efe9dc |
| 弱化文字 | `--muted-foreground` | #6e6557 |
| 錯誤 | `--destructive` | #a5342a |
| 框線 | `--border` | #ddd3c0 |
| 輸入框框線 | `--input` | #d3c8b2 |

對錯與分數另用語意色，不跟重點色共用：

| 語意 | 變數 | 色值 |
|------|------|------|
| 好 | `--tone-good` | #4a6b4f |
| 普通 | `--tone-fair` | #8f6b1f |
| 差 | `--tone-poor` | #9c3b2e |

各有 `-soft` 版本（同色加 10% 透明度）當底色。圖表用 `--chart-1` 到 `--chart-5`。

深色版在 `.dark`，走暖色深褐，不是灰黑。

元件裡不寫死色碼，一律用上面的變數或對應的 Tailwind 類別（`bg-primary`、`text-muted-foreground`、`border-border`）。

## 字型

`--font-sans`：Georgia, "Songti TC", "Noto Serif TC", "Times New Roman", serif。標題與內文同一組。等寬字用 Geist Mono。

## 間距

Tailwind 4px 基準。實際用量最多的：

- 元素之間：`gap-2`（48 處）、`gap-3`、`gap-1.5`、`gap-1`
- 垂直堆疊：`space-y-4`（28 處）、`space-y-2`、`space-y-1`、`space-y-3`，大區塊用 `space-y-6`
- 內距：`px-3`、`px-4`、`py-2`、`p-3`
- 版面：`main` 最大寬 `max-w-5xl`，左右 `px-4`，上下 `py-6`

## 圓角

`--radius` 設為 0，所有 `rounded-*` 都算成直角。只有 `rounded-full`（圓點、頭像類）保留圓形。

## 層次

只用框線：`border`、`border-border`、分隔用 `border-b`；選中狀態用 `border-primary`。陰影只出現在 shadcn 對話框這類浮層，一般區塊不加陰影。

## 元件

- 按鈕（`components/ui/button.tsx`）：預設實心重點色；尺寸 xs 高 24px、sm 高 28px、lg 高 36px、icon 32px 見方。
- 卡片：卡片底色加一圈 `border-border` 框線，無陰影、無圓角。
- 導覽（`components/site-nav.tsx`）：上方橫列分頁，目前頁面以重點色底線標示。
