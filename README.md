# 翔宇笔记 · 技术博客

一个使用原生 **HTML + CSS + JavaScript** 编写的前端技术博客，无框架、无构建步骤、无外部依赖。包含首页、文章列表、文章详情、关于我四个页面，桌面端两栏布局、手机端单栏布局。

## 快速开始

- **直接打开**：双击 `index.html` 即可浏览（使用 hash 路由，无需后端服务）。
- **或启动本地服务器**：

```bash
# 任选其一
npx serve .
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 部署到 GitHub Pages

项目已内置 GitHub Pages 部署配置（GitHub Actions 工作流、`.nojekyll`、`404.html` 等），所有资源使用相对路径，可直接部署到 `https://<用户名>.github.io/<仓库名>/` 子路径下，无需改代码。

完整步骤、自定义域名与故障排查见 **[DEPLOY.md](DEPLOY.md)**。最简流程：

1. 在 GitHub 创建一个 Public 空仓库（例如 `my-blog`）。
2. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。
3. 在本地执行 `git init -b main && git add . && git commit -m "init" && git remote add origin <仓库地址> && git push -u origin main`。
4. 等待 **Actions → Deploy to GitHub Pages** 变绿，访问 `https://<用户名>.github.io/my-blog/`。

## 页面与路由

| 页面 | 地址 | 说明 |
| --- | --- | --- |
| 首页 | `#/` | 欢迎区 + 最新文章 + 侧边栏（个人信息、分类、最新文章） |
| 文章列表 | `#/articles` | 按分类筛选、关键词搜索、空状态与清空筛选 |
| 文章详情 | `#/article/<id>` | 标题/作者/日期/分类标签、正文、目录、代码复制、上一篇/下一篇 |
| 关于我 | `#/about` | 头像、自我介绍、技能标签、联系方式、近况 |
| 404 | 任意无效地址 | 友好的错误提示与返回入口 |

## 项目结构

```
my-blog/
├── index.html                         # 页面骨架：导航、主体容器、页脚
├── 404.html                           # GitHub Pages 404 兜底页（自动定位站点根目录）
├── .nojekyll                          # 告诉 GitHub Pages 跳过 Jekyll，原样发布
├── .gitignore                         # 忽略系统文件、编辑器配置与临时目录
├── .github/
│   └── workflows/
│       └── deploy-pages.yml           # GitHub Actions 自动部署工作流
├── css/
│   └── style.css                      # 全部样式：设计变量、组件、响应式
├── js/
│   └── main.js                        # 站点数据、文章数据、渲染、路由与交互
├── assets/
│   └── images/
│       ├── avatar.svg                 # 作者头像
│       ├── favicon.svg                # 站点图标
│       ├── covers/                    # 6 张文章封面（SVG）
│       └── posts/                     # 6 张正文插图（SVG）
├── README.md
└── DEPLOY.md                          # GitHub Pages 部署步骤说明
```

## 已实现功能

**整体**

- 顶部吸附导航：左侧 Logo / 网站名称，右侧「首页 | 文章 | 关于」，当前页面高亮并带 `aria-current`
- 桌面端约 70% / 30% 两栏布局；≤ 960px 时侧边栏移到主内容下方；≤ 680px 单栏布局
- 页脚版权信息、回到顶部按钮、轻提示（Toast）
- 配色与字体：白底 `#ffffff`、正文 `#333333`、强调蓝 `#3b82f6`、卡片 `#f9fafb`、系统默认字体、正文行高 1.8

**文章列表**

- 卡片包含：封面图、标题、摘要（自动截取正文前 150 字）、发布日期、分类标签、阅读时长
- 分类筛选（支持 URL 参数 `?category=前端`，可分享、可刷新）
- 实时关键词搜索（匹配标题、分类、标签与正文），带结果计数、清空按钮、`Esc` 快捷清空
- 搜索词同步到地址栏（`replaceState`），不产生多余的历史记录；无结果时展示空状态
- 侧边栏：个人信息卡片、文章分类列表（含数量与选中态）、最新文章列表

**文章详情**

- 顶部：分类、标签、标题、作者、发布日期、阅读时长
- 正文：支持段落、二级/三级标题、有序/无序列表、引用、代码块、插图
- 正文支持行内 `**加粗**`、`` `行内代码` `` 与 Markdown 链接，所有内容渲染前均做 HTML 转义
- 代码块带语言标识与「复制」按钮（Clipboard API + `execCommand` 兜底，含复制成功反馈）
- 右侧「本文目录」吸顶，点击平滑滚动并随滚动高亮当前小节（不会干扰 hash 路由）
- 顶部阅读进度条、上一篇 / 下一篇导航（首尾文章显示禁用占位）

**关于我**

- 头像、姓名、职位与一句话介绍
- 3 段自我介绍
- 4 组技能标签
- 邮箱、GitHub、掘金、X 等联系方式卡片与「最近在忙」

**其他**

- 每个路由独立更新 `document.title` 与 `meta description`
- 图片懒加载；`prefers-reduced-motion` 下降级动画
- 键盘可访问：跳到主要内容链接、清晰焦点样式、语义化标签与 ARIA 属性

## 如何写一篇新文章

在 `js/main.js` 的 `articles` 数组中追加一个对象即可。分类会自动统计，摘要和阅读时长会自动计算，列表按 `date` 倒序排列。

```js
{
  id: 'my-new-post',                 // 唯一标识，对应 #/article/my-new-post
  title: '文章标题',
  category: '前端',                   // 新分类会自动出现在分类列表中
  tags: ['标签一', '标签二'],
  date: '2026-12-24',                // YYYY-MM-DD
  cover: 'assets/images/covers/cover-xxx.svg',
  coverAlt: '封面图描述',
  content: [
    {
      type: 'p',
      text: '段落文字，支持 **加粗**、`行内代码` 与 [链接](https://example.com)。'
    },
    { type: 'h2', text: '二级标题（自动进入右侧目录）' },
    { type: 'h3', text: '三级标题（自动进入右侧目录）' },
    { type: 'quote', text: '引用内容' },
    { type: 'list', ordered: false, items: ['无序列表条目一', '条目二'] },
    { type: 'list', ordered: true, items: ['有序列表条目一', '条目二'] },
    {
      type: 'code',
      lang: 'javascript',             // 支持 bash / css / html / js / ts / json / markdown / sql / text 等标签
      code: `console.log('hello');`
    },
    {
      type: 'image',
      src: 'assets/images/posts/xxx.svg',
      alt: '图片替代文字',
      caption: '图 1：图片说明'
    }
  ]
}
```

## 自定义站点

- **站点名称、作者信息、自我介绍、技能、联系方式**：修改 `js/main.js` 顶部的 `SITE` 对象。
  - 当前作者为「朱翔宇」，GitHub 链接已指向真实账号 `github.com/190735647`；邮箱、掘金、X 仍为示例占位（`zhuxiangyu@example.com`、`juejin.cn/user/zhuxiangyu`、`@zhuxiangyu`），请替换为你的真实信息。
  - 站点名称还出现在 `index.html` 的 `<title>`、导航 Logo 与页脚中，修改时请一并替换。
- **配色、圆角、字体、阴影、行高**：修改 `css/style.css` 顶部 `:root` 中的设计变量。
- **封面与插图**：替换 `assets/images/covers/`、`assets/images/posts/` 下的 SVG，或换成 JPG / PNG / WebP（同步修改 `articles` 中的路径即可）。

## 后续接入后端

页面渲染只依赖 `SITE` 与 `articles` 两个数据源：

1. 保持文章对象字段结构不变，将接口返回的文章数组赋值给 `articles`。
2. 如果需要异步加载，可在 `init()` 中把首次渲染改为：

```js
// 把 init 改为 async function init()，用下面的代码替换原来的首次 renderApp() 调用
const res = await fetch('/api/articles');
articles = await res.json();
rebuildDerivedData();   // 重新计算排序与分类统计
renderApp();
```

3. 图片可继续放在本地，或替换为 CDN 地址。

## 说明

- 所有图片均为本地手绘 SVG，不依赖外部字体、CDN、第三方库或追踪脚本，离线也可完整显示。
- 路由基于 `location.hash`，无需配置服务器重写规则；部署到 GitHub Pages、Vercel、Netlify 或任意静态空间均可直接使用（GitHub Pages 部署见 [DEPLOY.md](DEPLOY.md)）。
