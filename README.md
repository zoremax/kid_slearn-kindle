# 纸芽小乐园 · Paper Sprout

3—6 岁儿童启蒙游戏合集：32 款游戏 × 30 关 = 960 关。纯前端、零依赖、无需后端。

## 本地运行

双击 `index.html` 即可玩；或起任意静态服务器：

```bash
npx serve .
# 或
python -m http.server 8080
```

## 部署到 Cloudflare Pages

### 方式一：连接 GitHub（推荐，push 即自动部署）

1. 在 GitHub 新建一个空仓库（如 `paper-sprout`，Public 或 Private 均可）
2. 推送本仓库：

```bash
git remote add origin https://github.com/<你的用户名>/paper-sprout.git
git push -u origin main
```

3. 打开 https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
4. 选择刚推送的 `paper-sprout` 仓库，构建设置：
   - **Framework preset**: `None`
   - **Build command**: 留空
   - **Build output directory**: `/`（根目录）
5. 点 **Save and Deploy**，约 1 分钟后得到 `https://paper-sprout-xxx.pages.dev` 在线地址
6. 之后每次 `git push` 都会自动重新部署

### 方式二：直接上传（不用 GitHub）

Cloudflare 控制台 → Workers & Pages → Create → Pages → **Upload assets**，把本项目整个文件夹拖进去即可。

### 方式三：wrangler 命令行

```bash
npx wrangler pages deploy . --project-name=paper-sprout
```

首次运行会弹浏览器登录 Cloudflare 账号。

## 目录结构

```
index.html          入口
js/                 全部逻辑（config.js 是站点配置区）
assets/style.css    样式
assets/art/         108 张黑白素描 PNG（缺失时自动回退到内置 SVG）
tools/              开发用脚本（图片批量生成 / 重复率模拟），不参与网页运行
```
