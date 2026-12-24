# GitHub Pages 部署指南

本文档说明如何把「林墨笔记」部署到 GitHub Pages。站点是纯静态 HTML / CSS / JS，路由使用 `location.hash`，所有资源均为相对路径，因此**不需要构建步骤、不需要服务器重写规则**，放在用户站或项目子路径下都能直接运行。

> 以下命令中的 `<你的用户名>` 请替换为你的 GitHub 用户名。教程默认仓库名为 `my-blog`；如果你把仓库命名为 `<你的用户名>.github.io`，访问地址会变成根路径（见下文「访问地址」）。

---

## 一、部署前检查结果

已对项目内全部文件做过路径审计：

| 检查项 | 结果 |
| --- | --- |
| `index.html` 引用 `css/style.css`、`js/main.js`、`assets/images/favicon.svg` | 相对路径 ✅ |
| `js/main.js` 中头像、封面、正文插图（`assets/images/...`） | 相对路径 ✅ |
| CSS 中的 `url()` / `@import` | 无外部引用 ✅ |
| SVG 中的图片、字体或外链 | 无，全部为内联图形与内部 `url(#id)` 渐变 ✅ |
| 以 `/` 开头的根绝对路径 | 无（`grep` 命中的 `/articles`、`/about`、`src/...` 均为路由判断或文章代码示例，不参与资源加载） ✅ |
| 页面跳转方式 | 全部为 `#/...` 哈希路由，不依赖服务器重写 ✅ |
| 第三方依赖 / 外部字体 / CDN | 无，离线也能完整显示 ✅ |

结论：**可以直接部署到 `https://<你的用户名>.github.io/<仓库名>/` 这样的子路径，无需修改任何代码。**

---

## 二、本次新增的部署文件

| 文件 | 作用 |
| --- | --- |
| `.github/workflows/deploy-pages.yml` | GitHub Actions 工作流：推送到 `main` 后自动检查语法并发布到 GitHub Pages（方式 A，推荐） |
| `.nojekyll` | 空文件，告诉 GitHub Pages 不要用 Jekyll 处理站点，原样发布静态文件（方式 A、方式 B 都需要） |
| `404.html` | 访问不存在的路径时展示的友好 404 页面，并自动定位站点根目录跳回首页（兼容项目子路径与用户站根路径） |
| `.gitignore` | 忽略系统文件、编辑器配置与本地临时目录，避免误提交 |
| `DEPLOY.md` | 本文档 |

> 没有创建 `CNAME` 文件，因为目前未绑定自定义域名；如需绑定，见「六、自定义域名（可选）」。

---

## 三、方式 A：GitHub Actions 自动部署（推荐）

### 第 1 步：在 GitHub 创建空仓库

1. 打开 [github.com/new](https://github.com/new)。
2. **Repository name** 填 `my-blog`（建议使用英文小写与短横线；如果想获得 `https://<你的用户名>.github.io/` 根地址，则填 `<你的用户名>.github.io`）。
3. 可见性选择 **Public**（GitHub Free 账户的私有仓库不支持 Pages）。
4. **不要**勾选 "Add a README file"、"Add .gitignore"、"Choose a license"，保持空仓库，避免首次推送冲突。
5. 点击 **Create repository**。

### 第 2 步：先开启 Pages 的 Actions 模式（推荐顺序）

在仓库页面进入：

**Settings → Pages → Build and deployment → Source**，下拉选择 **GitHub Actions**。

这一步只需要选 Source，不需要在模板列表里选任何模板（仓库里已经有 `.github/workflows/deploy-pages.yml`）。

> 如果先推送了代码再设置也没关系：首次工作流可能因为 Pages 未开启而失败，把 Source 设为 **GitHub Actions** 后，到 **Actions → Deploy to GitHub Pages → Run workflow**（或点击失败记录右上角的 **Re-run all jobs**）重新运行即可。

### 第 3 步：在本地初始化 Git 并推送到 GitHub

打开终端，进入项目目录（示例为 Git Bash；PowerShell / CMD 同样可用）：

```bash
cd "E:/ai-study/msb/FDE/02-VibeCoding之ClaudeCode入门与实战/vibecoding/vibe coding/my-blog"
```

首次使用 Git 的话，先配置提交身份（只需一次）：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的 GitHub 邮箱"
```

初始化仓库并推送：

```bash
git init -b main
git add .
git commit -m "chore: 初始化技术博客与 GitHub Pages 部署配置"
git branch -M main
git remote add origin https://github.com/<你的用户名>/my-blog.git
git push -u origin main
```

说明：

- `git init -b main` 会直接创建 `main` 分支；如果你的 Git 版本较旧不支持 `-b`，改为 `git init` 后再执行 `git branch -M main`。
- 工作流只监听 `main` 分支的推送，请保持默认分支为 `main`。
- 如果项目已经是一个 Git 仓库，可跳过 `git init` / `git remote add`，只提交并推送即可；远程地址写错时用 `git remote set-url origin <地址>` 修正。
- 首次 `git push` 需要在弹出的浏览器窗口中登录 GitHub（或使用 Personal Access Token / SSH）。
- 可选：安装了 [GitHub CLI](https://cli.github.com/) 的话，可以在创建仓库时一步完成推送：
  ```bash
  gh auth login
  gh repo create my-blog --public --source=. --remote=origin --push
  ```
  推完后仍需到 **Settings → Pages → Source** 选择 **GitHub Actions**，再按第 4 步操作。

### 第 4 步：查看部署结果

1. 打开仓库的 **Actions** 标签页，点击工作流 **Deploy to GitHub Pages**。
2. 工作流包含 5 个步骤：`Checkout repository` → `Configure GitHub Pages` → `Check JavaScript syntax` → `Upload Pages artifact` → `Deploy to GitHub Pages`。
3. 等待 `deploy` 任务全部变为绿色对勾（通常 30–90 秒）。
4. 进入 **Settings → Pages**，页面顶部会显示 **Your site is live at `https://...`**。

也可以在 **Actions → Deploy to GitHub Pages → Run workflow** 手动触发一次部署（工作流已配置 `workflow_dispatch`）。

### 第 5 步：访问地址

| 仓库名 | 站点地址 |
| --- | --- |
| `my-blog`（普通项目仓库） | `https://<你的用户名>.github.io/my-blog/` |
| `<你的用户名>.github.io`（用户站仓库） | `https://<你的用户名>.github.io/` |

站内页面全部在 `#` 之后，例如（以项目仓库为例）：

- 首页：`https://<你的用户名>.github.io/my-blog/#/`
- 全部文章：`https://<你的用户名>.github.io/my-blog/#/articles`
- 按分类筛选：`https://<你的用户名>.github.io/my-blog/#/articles?category=前端`
- 文章详情：`https://<你的用户名>.github.io/my-blog/#/article/claude-code-workflow`
- 关于我：`https://<你的用户名>.github.io/my-blog/#/about`

> 首次发布可能需要 1–3 分钟生效；部署后请按文末「部署后自检清单」逐项确认。

### 第 6 步：后续更新文章

```bash
# 修改 js/main.js 或其它文件后
git add .
git commit -m "post: 新增文章《xxx》"
git push
```

推送到 `main` 后会自动触发工作流重新部署，无需任何额外操作。如需回滚，使用 `git revert <提交>` 再推送即可自动重新发布。

---

## 四、方式 B：从分支直接部署（不使用 Actions）

如果不想使用 GitHub Actions，可以让 GitHub Pages 直接从 `main` 分支根目录发布：

1. 进入 **Settings → Pages → Build and deployment**。
2. **Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待 1–3 分钟，**Actions** 页面会出现 GitHub 自动创建的 `pages build and deployment` 流程，完成后通过 **Settings → Pages** 显示的地址访问。

注意事项：

- 根目录的 `.nojekyll` 会让 Pages 跳过 Jekyll 构建、原样发布文件，请勿删除。
- **两种方式只能二选一。** 如果使用方式 B，建议删除或禁用 Actions 部署工作流，否则推送到 `main` 时 `Deploy to GitHub Pages` 工作流会因为 Pages 来源不是 GitHub Actions 而报错（站点本身不受影响，但会出现失败记录）：
  ```bash
  git rm .github/workflows/deploy-pages.yml
  git commit -m "chore: 改用分支方式部署 Pages"
  git push
  ```
  或者到 **Actions → Deploy to GitHub Pages** 右上角菜单选择 **Disable workflow**。
- 以后想切回方式 A：把 Source 改回 **GitHub Actions**，并恢复工作流文件即可。

---

## 五、本地预览（可选）

部署前可以在本地先检查一遍：

```bash
# 任选其一，在项目根目录执行
python -m http.server 8080
npx serve .
```

然后访问 `http://localhost:8080`（或 `npx serve` 输出的地址）。也可以直接双击 `index.html` 用 `file://` 打开，所有功能同样可用。

想模拟 GitHub Pages 的子路径效果，可在**上一级目录**启动服务器，然后访问 `http://localhost:8080/my-blog/`（要求项目文件夹名为 `my-blog`）。

---

## 六、自定义域名（可选）

1. 在域名服务商处添加 DNS 解析：
   - 子域名（如 `blog.example.com`）：添加 **CNAME** 记录，主机记录 `blog`，记录值 `<你的用户名>.github.io`。
   - 根域名（如 `example.com`）：添加 **A** 记录指向 GitHub Pages 的 IP（`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`，以 [GitHub 官方文档](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) 最新说明为准）；也可以使用服务商支持的 ALIAS / ANAME / CNAME Flattening。
2. 在仓库根目录新增 `CNAME` 文件（无扩展名），内容只有一行域名，例如：
   ```
   blog.example.com
   ```
   提交并推送（方式 A 会随站点一起发布；方式 B 中 GitHub 也可能自动创建该文件，保持内容一致即可）。
3. 进入 **Settings → Pages → Custom domain**，填入同一域名并点击 **Save**，等待 DNS 检查通过。
4. 证书签发完成后勾选 **Enforce HTTPS**。

绑定自定义域名后，站点位于域名根路径，本文的 hash 路由与相对路径无需改动。

---

## 七、常见问题排查

| 现象 | 可能原因与解决办法 |
| --- | --- |
| 推送后 Actions 没有运行 | ① 确认推送的是 `main` 分支；② 确认 `.github/workflows/deploy-pages.yml` 已提交：`git ls-files .github`；③ 到 **Actions** 页面手动点 **Run workflow**；④ 确认仓库没有禁用 Actions（Settings → Actions → General）。 |
| 工作流在 `Configure` / `Deploy` 步骤失败，提示 Pages 未启用或 `Get Pages site failed` | **Settings → Pages → Source** 没有设为 **GitHub Actions**。修改后重新运行工作流即可。 |
| 工作流提示权限不足（403 / `Resource not accessible by integration`） | 确认工作流顶部的 `permissions`（`pages: write`、`id-token: write`）没有被改动；确认 `deploy` job 的 `environment` 为 `github-pages`。 |
| 站点打开是 404 | ① 等待 1–3 分钟让首次部署生效；② 检查 **Settings → Pages** 是否显示 "Your site is live at ..."；③ 确认 URL 中包含仓库名并以 `/` 结尾（如 `https://用户名.github.io/my-blog/`），而不是直接访问 `https://用户名.github.io/`；④ 确认仓库是 Public 或账户计划支持私有仓库 Pages。 |
| 页面能打开但没有样式、图片裂开 | ① 确认 `css/`、`js/`、`assets/` 已一并提交推送（`git ls-files` 检查）；② 确认文件名大小写与引用一致（GitHub Pages 区分大小写，Windows 本地不区分）；③ 不要使用 `/assets/...` 这类根绝对路径，保持相对路径。 |
| 部署成功但页面还是旧内容 | GitHub Pages 有 CDN 缓存，通常等待几分钟并强制刷新（`Ctrl + F5` / `Cmd + Shift + R`）即可；同时确认 Actions 中部署的是最新一次提交。 |
| 文章页可以正常打开，但直接访问 `/article/xxx` 或 `/my-blog/foo` 得到 404 | 正常现象：本站是 hash 路由，文章地址为 `#/article/xxx`。路径写错时会显示 `404.html` 并自动跳回首页。 |
| 使用方式 B 时 `pages build and deployment` 失败 | 确认根目录存在 `index.html` 与 `.nojekyll`，且 Pages Source 选择的是 `Deploy from a branch` → `main` → `/ (root)`；不要与方式 A 同时启用。 |
| 方式 A 成功但方式 B 提示有冲突工作流 | `Deploy to GitHub Pages` 只适用于 Source = GitHub Actions；改用分支部署时请按第四节删除或禁用该工作流。 |
| 自定义域名一直提示 DNS 未配置 | 用 `nslookup blog.example.com` 确认解析已生效（DNS 生效可能需要几分钟到几小时）；CNAME 记录值不要带 `https://` 和路径；DNS 生效后回到 Settings → Pages 重新点击 **Check again**；HTTPS 证书签发也可能需要等待一段时间。 |
| 部分网络环境访问 `*.github.io` 较慢或不稳定 | 属于网络环境因素，与站点配置无关；可考虑绑定自定义域名，或把同一份文件部署到其他静态托管平台。 |

---

## 八、部署后自检清单

- [ ] 首页正常打开，Logo、个人头像、6 张封面图全部显示
- [ ] 顶部导航「首页 / 文章 / 关于」切换正常，当前项高亮正确
- [ ] 「文章」页分类筛选、搜索、清空筛选正常；刷新带 `?category=前端` 的地址后筛选状态保持
- [ ] 任意打开一篇文章，封面、正文插图、代码块、「复制」按钮正常
- [ ] 右侧「本文目录」吸顶并随滚动高亮，点击可跳转到对应小节
- [ ] 上一篇 / 下一篇链接可跳转，首尾文章显示禁用占位
- [ ] 「关于」页头像、3 段介绍、技能标签、联系方式全部显示
- [ ] 手机浏览器（或开发者工具手机模式）下为单栏布局，侧边栏位于正文下方，无横向滚动条
- [ ] 访问一个不存在的路径（如 `https://<你的用户名>.github.io/my-blog/not-exist`）能看到 404 页面并自动回到首页
- [ ] 在 GitHub 仓库首页右侧 **About → Website** 可以填上站点地址（可选，方便访客点击）
