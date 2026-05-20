# 🚀 Flower Language - Vercel 部署指南

## 📦 部署前準備

### 需要的文件清單
確保你有以下文件：
- ✅ `index.html` - 主頁面（超漂亮版）
- ✅ `demo_beautiful.css` - 樣式文件
- ✅ `demo_advanced.js` - 功能邏輯
- ✅ `vercel.json` - Vercel 配置
- ✅ `.gitignore` - Git 忽略文件

---

## 🌐 方法一：通過 Vercel 網頁介面部署（最簡單）

### 步驟 1：準備 GitHub 倉庫

1. **前往 GitHub**
   - 登入你的 GitHub 帳號
   - 點擊右上角 `+` → `New repository`

2. **創建新倉庫**
   - Repository name: `flower-language`
   - Description: `花語心情網站 - 超漂亮療癒版`
   - 選擇 `Public` 或 `Private`
   - ✅ 勾選 `Add a README file`
   - 點擊 `Create repository`

3. **上傳文件到 GitHub**
   - 在倉庫頁面點擊 `Add file` → `Upload files`
   - 拖曳以下文件到上傳區：
     - `index.html`
     - `demo_beautiful.css`
     - `demo_advanced.js`
     - `vercel.json`
     - `.gitignore`
   - 點擊 `Commit changes`

### 步驟 2：連接 Vercel

1. **前往 Vercel**
   - 訪問 https://vercel.com
   - 點擊 `Sign Up` 或 `Login`
   - 選擇 `Continue with GitHub` 登入

2. **導入專案**
   - 登入後點擊 `Add New...` → `Project`
   - 選擇你的 GitHub 倉庫 `flower-language`
   - 點擊 `Import`

3. **配置專案**
   - **Project Name**: `flower-language`（或自訂）
   - **Framework Preset**: 選擇 `Other`
   - **Root Directory**: `./`（保持預設）
   - **Build Settings**: 保持預設
   - 點擊 `Deploy`

4. **等待部署完成** ⏳
   - Vercel 會自動開始部署
   - 大約 30-60 秒完成
   - 完成後會顯示 🎉 Congratulations!

5. **獲取網址** 🌐
   - 部署完成後會自動生成網址
   - 格式：`https://flower-language-xxx.vercel.app`
   - 點擊網址即可訪問你的網站！

---

## 🖥️ 方法二：使用 Vercel CLI（進階）

### 前置條件
- 已安裝 Node.js（https://nodejs.org）
- 已安裝 Git

### 步驟 1：安裝 Vercel CLI

```bash
npm install -g vercel
```

### 步驟 2：登入 Vercel

```bash
vercel login
```

選擇登入方式（GitHub / GitLab / Email）

### 步驟 3：部署

在專案資料夾執行：

```bash
vercel
```

按照提示操作：
1. `Set up and deploy "~/your-path"?` → 輸入 `Y`
2. `Which scope do you want to deploy to?` → 選擇你的帳號
3. `Link to existing project?` → 輸入 `N`
4. `What's your project's name?` → 輸入 `flower-language`
5. `In which directory is your code located?` → 按 Enter（使用預設）
6. `Want to override the settings?` → 輸入 `N`

完成後會顯示部署網址！

### 步驟 4：訪問網站

```bash
vercel open
```

或直接複製終端顯示的網址到瀏覽器

---

## 🎯 方法三：拖放部署（最快速）

### 適合：快速測試部署

1. **訪問 Vercel**
   - 前往 https://vercel.com/new

2. **拖放部署**
   - 將整個專案資料夾直接拖到頁面上
   - Vercel 會自動上傳並部署
   - 大約 30 秒完成

---

## ✅ 部署後檢查清單

部署成功後，測試以下功能：

- [ ] 網站可以正常開啟
- [ ] 背景動畫正常顯示
- [ ] 花瓣飄落效果正常
- [ ] 所有頁面可以切換
- [ ] 玻璃擬態效果正確
- [ ] 所有按鈕可以點擊
- [ ] 日記功能正常
- [ ] localStorage 正常儲存

---

## 🔧 常見問題解決

### 問題 1：CSS 樣式沒有載入
**原因**：文件路徑錯誤  
**解決**：確保 HTML 中的引用是 `demo_beautiful.css` 而非絕對路徑

### 問題 2：JavaScript 功能無效
**原因**：JS 文件未載入  
**解決**：檢查 HTML 中 `<script src="demo_advanced.js">` 是否正確

### 問題 3：字體無法載入
**原因**：Google Fonts 連線問題  
**解決**：檢查網路連線，或更換字體 CDN

### 問題 4：部署後數據消失
**原因**：使用 localStorage，換設備會消失  
**解決**：這是正常的，localStorage 是本地儲存

### 問題 5：404 錯誤
**原因**：入口文件名稱錯誤  
**解決**：確保主文件是 `index.html`

---

## 🎨 自訂域名（選配）

### 如果你有自己的網域：

1. **在 Vercel 專案設定中**
   - 前往專案 → Settings → Domains
   - 點擊 `Add`
   - 輸入你的域名：`yourname.com`

2. **配置 DNS**
   - 在你的域名提供商設定 DNS：
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **等待生效**
   - 通常需要 5-10 分鐘
   - Vercel 會自動配置 SSL 證書

---

## 📊 部署後優化

### 1. 開啟 Analytics（分析）
- 在 Vercel 專案中啟用 Analytics
- 查看訪問量、頁面性能

### 2. 設定環境變數（如需要）
- Settings → Environment Variables
- 添加需要的變數

### 3. 配置預覽部署
- 每次 push 到 GitHub 會自動創建預覽
- 可以在合併前測試

---

## 🌟 部署完成後的網址格式

Vercel 會自動生成以下格式的網址：

### 生產環境
```
https://flower-language.vercel.app
```

### 預覽環境（每次 push）
```
https://flower-language-git-main-yourname.vercel.app
```

### 自訂域名（如已設定）
```
https://yourname.com
```

---

## 📱 分享你的網站

部署完成後，你可以：

✅ 複製網址分享給朋友  
✅ 生成 QR Code 讓手機掃描  
✅ 在社交媒體分享  
✅ 加入履歷作品集  
✅ 提交給老師/評審  

---

## 🎉 恭喜！

你的 Flower Language 花語心情網站已經上線了！

現在全世界都可以訪問你的超漂亮療癒網站 🌸✨

---

## 📞 需要幫助？

- Vercel 文檔：https://vercel.com/docs
- Vercel 社群：https://github.com/vercel/vercel/discussions
- Vercel Discord：https://vercel.com/discord

---

**祝你部署順利！** 🚀🌸
