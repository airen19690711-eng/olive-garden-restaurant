# 橄欖樹下 L'Olivier Brunch & Garden

位於台南安平的地中海早午餐與花園餐廳形象網站（虛構範例）。  
整體採用純靜態網頁技術（`HTML` + `CSS` + 原生 `JavaScript`），無任何外部框架、無需 build 工具、無外部 CDN 依賴，離線亦可完整瀏覽，並已內建 GitHub Actions 自動部署至 GitHub Pages 的設定。

---

## 檔案結構

```text
.
├── .github/
│   └── workflows/
│       └── pages.yml        # GitHub Pages 自動部署 workflow
├── .gitignore               # 忽略系統與編輯器雜檔
├── README.md                # 專案說明與部署教學
├── index.html               # 網站主頁（語意化 HTML 與 SEO 設定）
└── assets/
    ├── css/
    │   └── style.css        # 地中海日光風格樣式表
    ├── js/
    │   └── main.js          # 原生 JS 互動（選單、頁籤、FAQ、訂位驗證）
    └── images/              # 請自行放入以下 8 張 WebP 照片
        ├── hero.webp
        ├── about.webp
        ├── dish-1.webp
        ├── dish-2.webp
        ├── dish-3.webp
        ├── dish-4.webp
        ├── dish-5.webp
        └── dish-6.webp
```

---

## 照片檔案清單說明

本專案不包含圖片檔案，請將實際攝影照片以 `.webp` 格式放入 `assets/images/` 目錄中，檔名需與下方完全一致：

| 檔案路徑 | 用途 | 建議比例 |
| :--- | :--- | :--- |
| `assets/images/hero.webp` | Hero 區塊右側拱門主視覺（亦用於 Open Graph 分享縮圖） | 4 : 5 直式 |
| `assets/images/about.webp` | 關於我們區塊拱門照片 | 4 : 5 直式 |
| `assets/images/dish-1.webp` | 北非番茄燉蛋佐酸種麵包 | 4 : 3 橫式 |
| `assets/images/dish-2.webp` | 鷹嘴豆泥與烤皮塔餅拼盤 | 4 : 3 橫式 |
| `assets/images/dish-3.webp` | 檸檬香草烤半雞 | 4 : 3 橫式 |
| `assets/images/dish-4.webp` | 番茄海鮮燉飯 | 4 : 3 橫式 |
| `assets/images/dish-5.webp` | 希臘鄉村沙拉佐菲達起司 | 4 : 3 橫式 |
| `assets/images/dish-6.webp` | 開心果蜂蜜希臘優格杯 | 4 : 3 橫式 |

---

## 本機預覽方式

1. **直接開啟**：在檔案總管中雙擊 `index.html`，即可使用瀏覽器直接預覽。
2. **使用本機靜態伺服器（推薦）**：於專案根目錄執行以下任一指令：
   ```bash
   # Python 3
   python3 -m http.server 8080
   ```
   開啟瀏覽器造訪 `http://localhost:8080`。

---

## 推送到 GitHub 並部署 GitHub Pages 教學

### 步驟一：在 GitHub 建立空 Repository
1. 登入 GitHub，點擊右上角 **+** → **New repository**。
2. 輸入 Repository 名稱（例如 `olive-garden-restaurant`）。
3. 選擇 **Public**（公開），**不要**勾選新增 README、.gitignore 或 License（保持完全空白）。
4. 點擊 **Create repository**，複製頁面顯示的遠端倉庫網址（例如 `https://github.com/你的帳號/olive-garden-restaurant.git`）。

### 步驟二：初始化 Git 並推送至 `main` 分支
在專案根目錄開啟終端機，依序執行以下指令：

```bash
# 1. 初始化 Git 倉庫並設定預設分支為 main
git init -b main

# 2. 加入所有專案檔案
git add .

# 3. 建立第一次提交
git commit -m "feat: 初始化橄欖樹下餐廳靜態網站與 GitHub Pages 部署設定"

# 4. 連結 GitHub 遠端倉庫（請替換為你的實際網址）
git remote add origin https://github.com/你的帳號/olive-garden-restaurant.git

# 5. 推送到 GitHub 的 main 分支
git push -u origin main
```

### 步驟三：啟用 GitHub Pages
1. 前往剛建立的 GitHub Repository 頁面，點擊上方的 **Settings**。
2. 在左側選單點擊 **Pages**。
3. 在 **Build and deployment** 下方的 **Source** 下拉選單中，選擇 **GitHub Actions**。
4. 由於專案已包含 `.github/workflows/pages.yml`，推送至 `main` 分支後會自動觸發部署；你也可以到 **Actions** 分頁查看部署進度。
5. 部署完成後，**Pages** 設定頁上方會顯示你的網站公開網址（通常為 `https://你的帳號.github.io/olive-garden-restaurant/`）。
