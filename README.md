# 資安證照路線圖

純靜態網站，沒有建置步驟。瀏覽器打開 `index.html` 後，`js/app.js` 會讀取 `data/` 裡的 JSON，畫出三個分頁。

網址：https://amon-shalem.github.io/cert-roadmap/

## 檔案結構

```
index.html          外框：標題、分頁按鈕、各分頁的空容器
css/site.css        全部樣式
js/util.js          共用小工具（跳脫文字、免費／付費／官方標籤、資源項目）
js/roadmap.js       「路線圖」分頁的顯示邏輯
js/resources.js     「學習資源」分頁的顯示邏輯
js/terms.js         「英文名詞」分頁的顯示邏輯
js/changelog.js     頁尾的更新紀錄
js/art.js           手繪風插圖（SVG），以及把插圖放進頁面的程式
js/app.js           載入 JSON、畫出內容、處理分頁切換（網址的 #錨點）
data/roadmap.json   路線圖、證照總覽（certifications）與各章節
data/resources.json 學習資源
data/terms.json     英文名詞
data/changelog.json 更新紀錄（最新的放最前面）
```

## 在本機預覽

因為要用 `fetch` 讀 JSON，直接雙擊 `index.html` 會載不到內容，要開一個本機伺服器：

```
python3 -m http.server 8000
```

再到瀏覽器打開 http://localhost:8000/ 。

## 新增一個英文名詞

打開 `data/terms.json`，找到對應證照的區塊（例如 `"id": "t-ccna"`），在某個主題的 `terms` 陣列裡加一筆：

```json
{
  "term": "VLAN",
  "full": "Virtual Local Area Network",
  "zh": "虛擬區域網路",
  "desc": "把一台交換器切成多個互相隔離的區域網路。"
}
```

- `full` 是縮寫全名，不是縮寫就省略這個欄位。
- 這個檔案的文字都當純文字顯示，不能放 HTML。
- 想加新主題，就在 `topics` 裡加 `{"title": "主題名稱", "terms": [ ... ]}`。

## 新增一個學習資源

打開 `data/resources.json`，找到對應證照的卡片（例如 `"id": "res-secplus"`），在某個清單的 `items` 裡加一筆：

```json
{
  "tags": ["free", "off"],
  "name": "資源名稱",
  "url": "https://example.com/",
  "text": "一句話說明它是什麼、適合什麼時候用。"
}
```

- `tags` 可用 `free`（免費）、`paid`（付費）、`off`（官方），可以多個或省略。
- 沒有網址就省略 `url`；連名稱都不需要時，只留 `text`。
- 樣題與模擬考放在卡片的 `practice` 陣列，格式相同。
- `text` 可以放簡單的 HTML，例如 `<b>粗體</b>` 或 `<a href="...">連結</a>`。

## 其他常見修改

- 證照總覽表：改 `data/roadmap.json` 的 `certifications`。`level` 是難度顏色（`d25`、`d3`、`d4`、`d5`），考試費是純數字時把 `feeIsNumber` 設成 `true`，會靠右對齊。
- 上方路線圖：改 `data/roadmap.json` 的 `map`。
- 更新紀錄：在 `data/changelog.json` 的 `entries` 最前面加一筆，也記得改 `index.html` 裡的「最後更新」日期。

`roadmap.json`、`resources.json`、`changelog.json` 裡的說明文字（`text`、`html`、`note`、`start` 等）會直接當 HTML 輸出，只放自己寫的內容。
