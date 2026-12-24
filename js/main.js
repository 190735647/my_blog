'use strict';

/* ==========================================================================
 * 翔宇笔记 · 纯前端技术博客
 * 结构：站点数据 → 文章模拟数据 → 工具函数 → 视图渲染 → 路由与交互
 * 后续接入后端时，只需把 SITE / articles 替换为接口返回的数据即可。
 * ========================================================================== */

/* --------------------------------------------------------------------------
 * 1. 站点与作者信息
 * -------------------------------------------------------------------------- */
const SITE = {
  name: '翔宇笔记',
  tagline: '把踩过的坑，写成照亮前路的灯。',
  description: '记录前端开发、AI 编程与独立产品路上的实践与思考。',
  author: {
    name: '朱翔宇',
    role: '全栈工程师 · 独立开发者',
    tagline: '相信好代码和好文字，都能让复杂的世界清晰一点。',
    avatar: 'assets/images/avatar.svg',
    location: '杭州',
    email: 'zhuxiangyu@example.com',
    github: 'https://github.com/190735647',
    juejin: 'https://juejin.cn/',
    about: [
      '我是朱翔宇，一名常驻杭州的全栈工程师，也是喜欢把想法做成小产品的独立开发者。白天我在团队里负责 Web 应用的架构与前端体验，晚上和周末则折腾自己的小项目，或者把最近的思考写成文章。工作之外，我喜欢城市漫步、手冲咖啡，以及读一些与技术无关的书。',
      '我的技术旅程从大学时用 jQuery 写课程作业开始，后来经历了从 Vue 到 React、从前端到 Node.js 全栈、再到这两年在工作流里深度使用 AI 编程工具的转变。每一次转变都让我更确定一件事：**技术是解决问题的手段，而不是目的本身。**',
      '这个博客叫「翔宇笔记」，是我从 2024 年开始维护的自留地。这里主要写三类内容：前端与全栈开发的实战经验、AI 编程工具的深度使用心得，以及独立开发路上的复盘与思考。我希望每一篇都尽量做到：有观点、有代码、有可以带走的经验。如果你对文章内容有疑问，或者想聊聊某个产品想法，欢迎随时联系我。'
    ],
    skills: [
      {
        group: '前端开发',
        items: ['HTML / CSS', 'JavaScript', 'TypeScript', 'React', 'Vue', '响应式布局', '动效与可访问性']
      },
      {
        group: '后端与数据',
        items: ['Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'RESTful API', '消息队列']
      },
      {
        group: '工程化',
        items: ['Git', 'Vite', 'Docker', 'CI / CD', '自动化测试', '性能监控']
      },
      {
        group: 'AI 与效率',
        items: ['Claude Code', 'Prompt 设计', 'LLM 应用开发', '工作流自动化']
      }
    ],
    contacts: [
      {
        label: '邮箱',
        value: 'zhuxiangyu@example.com',
        href: 'mailto:zhuxiangyu@example.com',
        icon: 'mail',
        hint: '技术交流 / 合作洽谈'
      },
      {
        label: 'GitHub',
        value: 'github.com/190735647',
        href: 'https://github.com/190735647',
        icon: 'github',
        hint: '开源项目与代码'
      },
      {
        label: '掘金',
        value: 'juejin.cn/user/zhuxiangyu',
        href: 'https://juejin.cn/',
        icon: 'pen',
        hint: '技术文章同步更新'
      },
      {
        label: 'X / Twitter',
        value: '@zhuxiangyu',
        href: 'https://x.com/',
        icon: 'at',
        hint: '日常碎片与产品动态'
      }
    ],
    now: [
      { label: '在开发', text: '一款面向独立开发者的内容管理与发布工具' },
      { label: '在学习', text: 'Rust，以及本地优先（local-first）应用架构' },
      { label: '在阅读', text: '《设计数据密集型应用》与《写作是门手艺》' }
    ]
  }
};

/* --------------------------------------------------------------------------
 * 2. 文章模拟数据
 *    content 为结构化内容块：p 段落 / h2、h3 标题 / code 代码块 /
 *    image 图片 / quote 引用 / list 列表（ordered 控制有序或无序）
 * -------------------------------------------------------------------------- */
let articles = [
  {
    id: 'claude-code-workflow',
    title: '用 Claude Code 打造高效前端工作流：从需求到上线',
    category: 'AI 编程',
    tags: ['Claude Code', '工作流', '效率'],
    date: '2026-12-18',
    cover: 'assets/images/covers/cover-claude-code.svg',
    coverAlt: '蓝色渐变封面，写着 Claude Code 高效前端工作流，右侧是一扇终端窗口',
    content: [
      {
        type: 'p',
        text: '过去一年，我的日常开发几乎离不开终端里的 AI 结对伙伴。很多人把 Claude Code 当作「更聪明的代码补全」，但真正让它产生复利的，是把它嵌进需求拆解、编码、测试和代码审查的完整工作流里。这篇文章分享我目前稳定使用的一套实践，以及那些让我少走弯路的细节。'
      },
      {
        type: 'p',
        text: '先说结论：**AI 写代码的速度不是瓶颈，上下文的质量才是。** 如果项目结构混乱、需求描述含糊、没有测试兜底，再强的模型也只能帮你更快地制造混乱。'
      },
      { type: 'h2', text: '为什么是「工作流」，而不是「提示词」' },
      {
        type: 'p',
        text: '刚开始用 AI 编程时，我也热衷于收集各种「神级提示词」。但很快发现，提示词的效果极不稳定：同一个模板，在 A 项目里行云流水，在 B 项目里却频频跑偏。原因很简单——模型不知道你的项目长什么样。'
      },
      {
        type: 'p',
        text: '一个稳定的工作流通常包含四个环节：**给上下文、先计划、小步执行、可验证**。提示词只是其中很小的一部分，真正决定产出质量的，是你喂给它的项目信息和反馈闭环。'
      },
      {
        type: 'quote',
        text: '把 AI 当成一位刚入职、能力很强但完全不熟悉项目的同事：你会先给他文档、讲清目标、约定规范，而不是直接甩一句「帮我写个功能」。'
      },
      { type: 'h2', text: '第一步：让项目先拥有清晰的上下文' },
      {
        type: 'p',
        text: '我习惯在项目根目录维护一份 `CLAUDE.md`，把那些「每次都要重复解释」的事情写进去。它不需要很长，但一定要具体、可执行：'
      },
      {
        type: 'code',
        lang: 'markdown',
        code: `# 项目约定

## 技术栈
- React 19 + TypeScript + Vite
- 状态管理：Zustand；样式：CSS Modules
- 测试：Vitest + Testing Library

## 常用命令
- \`npm run dev\`       启动本地开发
- \`npm run test\`      运行单元测试
- \`npm run lint\`      代码检查

## 编码规范
- 组件使用函数式写法，文件名统一 PascalCase
- 禁止在组件内直接发起 fetch，统一走 \`src/api/\` 下的封装
- 新增工具函数必须附带测试

## 边界
- 不要修改 \`src/legacy/\` 下的历史代码
- 依赖升级需要单独提交，并在 PR 中说明原因`
      },
      {
        type: 'p',
        text: '这份文件就像项目的「入职手册」。每次让 Claude Code 处理任务前，它都会先读取这些约定，避免出现「装了一个新状态库」「把请求散落在组件里」之类的惊喜。'
      },
      {
        type: 'list',
        items: [
          '**命令要能直接复制运行**：写清楚开发、测试、构建的准确命令，省去反复试探。',
          '**规范要写成「禁止 / 必须」**：模糊的形容词没有约束力，明确的规则才可执行。',
          '**持续迭代**：每当发现 AI 犯了同样的错误，就把对应的约定补进去。'
        ]
      },
      { type: 'h2', text: '第二步：先计划，再动手' },
      {
        type: 'p',
        text: '面对一个中等规模的需求，我现在几乎不会直接说「帮我实现」，而是先让它阅读相关代码、梳理影响范围，输出一份分步骤的计划。这个过程通常只花一两分钟，却能避开后面大量的返工。'
      },
      {
        type: 'p',
        text: '例如要做一个「文章列表筛选」功能，我会这样描述任务：'
      },
      {
        type: 'code',
        lang: 'text',
        code: `请先阅读 src/pages/ArticleList.tsx、src/api/articles.ts 和对应的测试文件，
不要修改任何代码，先给我一份实现计划，包含：
1. 需要改动的文件以及每个文件的职责
2. 数据结构与状态如何设计
3. 边界情况（空结果、请求失败、快速切换分类）
4. 验证方式与测试点`
      },
      {
        type: 'p',
        text: '拿到计划后，我会像做代码评审一样逐条确认：方案是否过度设计？是否复用了已有工具？边界情况有没有遗漏？确认之后再让它按计划一步步实现，每一步都运行测试。'
      },
      {
        type: 'image',
        src: 'assets/images/posts/claude-code-workflow.svg',
        alt: 'Claude Code 前端工作流示意图：需求拆解、项目上下文、制定计划、小步编码、测试验证、代码审查六个步骤',
        caption: '图 1：我目前使用的六步工作流，核心是「每一步都可验证」'
      },
      { type: 'h2', text: '第三步：小步提交，让 AI 自己写测试' },
      {
        type: 'p',
        text: '「一次改完」是 AI 编程里最容易翻车的方式。改动越大，出问题时越难定位，模型自己也越容易在长上下文里迷失。我通常要求每个提交只做一件事，并且每完成一步就运行一次测试。'
      },
      {
        type: 'p',
        text: '写测试这件事，交给 AI 反而特别合适：它不会嫌麻烦，也能很快覆盖各种边界条件。关键是提示词里要说清楚「测试应该验证行为，而不是复述实现」。例如：'
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `// src/utils/filterArticles.test.js
import { describe, it, expect } from 'vitest';
import { filterArticles } from './filterArticles';

const list = [
  { id: 1, title: 'CSS 容器查询', category: '前端', tags: ['CSS'] },
  { id: 2, title: 'Node.js 性能优化', category: '后端', tags: ['Node.js', '性能'] },
  { id: 3, title: 'Git 工作流', category: '工程化', tags: ['Git'] },
];

describe('filterArticles', () => {
  it('按分类过滤文章', () => {
    const result = filterArticles(list, { category: '前端', keyword: '' });
    expect(result.map((item) => item.id)).toEqual([1]);
  });

  it('关键词忽略大小写，并可匹配标签', () => {
    const result = filterArticles(list, { category: '', keyword: 'node' });
    expect(result.map((item) => item.id)).toEqual([2]);
  });

  it('没有匹配结果时返回空数组', () => {
    expect(filterArticles(list, { category: '', keyword: 'Rust' })).toEqual([]);
  });
});`
      },
      {
        type: 'p',
        text: '当测试先失败、实现后通过时，你会对这次改动有非常踏实的信心。更重要的是，这些测试会成为后续迭代的安全网，让 AI 在修改旧代码时不至于悄悄弄坏别的东西。'
      },
      { type: 'h2', text: '第四步：换一个视角做代码审查' },
      {
        type: 'p',
        text: '代码写完之后，我会新开一个对话，只把变更内容（`git diff`）交给它，并明确要求它「挑毛病」：'
      },
      {
        type: 'list',
        items: [
          '有没有遗漏的边界情况或错误处理？',
          '是否存在不必要的抽象、重复代码或性能隐患？',
          '命名与注释是否清晰，后来的人能否快速读懂？',
          '这次改动是否引入了与项目约定不一致的写法？'
        ]
      },
      {
        type: 'p',
        text: '新对话没有「我刚才是怎么想的」这层包袱，往往能更客观地发现问题。当然，最终拍板的还是你自己——AI 的建议不一定都对，但把它当作一位随时有空的评审伙伴，性价比极高。'
      },
      { type: 'h2', text: '写在最后' },
      {
        type: 'p',
        text: '工具一直在进化，今天好用的技巧明天可能就过时了。但有些原则是稳定的：把问题描述清楚，把任务拆小，让每一步的结果可以被验证。这三件事无论有没有 AI，都是优秀工程师的基本功。'
      },
      {
        type: 'p',
        text: 'Claude Code 不会替你思考，但它可以把重复劳动压缩到几乎为零，让你把精力留给真正重要的判断：做什么、为什么做、以及怎样才算做好。'
      }
    ]
  },
  {
    id: 'css-container-queries',
    title: 'CSS 容器查询实战：让组件真正实现响应式',
    category: '前端',
    tags: ['CSS', '响应式', '容器查询'],
    date: '2026-12-09',
    cover: 'assets/images/covers/cover-css-container.svg',
    coverAlt: '蓝紫渐变封面，写着容器查询，右侧是宽窄不同的容器与卡片示意',
    content: [
      {
        type: 'p',
        text: '媒体查询陪伴了我们十几年，但它有一个天然的局限：它只关心视口的宽度，而不关心组件实际被放进了多宽的容器。同一个文章卡片，放在主栏里宽宽敞敞，放进侧边栏却被迫挤成一条——过去我们只能靠额外的类名或 JavaScript 来救场。容器查询（Container Queries）改变了这件事。'
      },
      {
        type: 'p',
        text: '如今主流浏览器已经全面支持容器查询。这篇文章不讲抽象概念，直接从真实场景出发，带你把组件变成真正「自适应」的模块。'
      },
      { type: 'h2', text: '媒体查询的局限' },
      {
        type: 'p',
        text: '假设你有一个 `.post-card` 组件，在文章列表里横向排列，在侧边栏里需要变成纵向。用媒体查询，你只能这样写：视口小于 768px 时改为纵向。可问题是，在宽屏桌面端，侧边栏同样很窄，卡片却依然保持横向布局。'
      },
      {
        type: 'p',
        text: '组件并不知道自己身在何处。CSS 容器查询的核心思想，就是把「响应式」的判断依据从视口换成**祖先容器**：只要容器够宽，组件就展开；容器变窄，组件就收起。'
      },
      {
        type: 'quote',
        text: '媒体查询问的是「屏幕多大」，容器查询问的是「我有多大地方」。'
      },
      { type: 'h2', text: '容器查询的三个步骤' },
      {
        type: 'p',
        text: '使用容器查询只需要记住三步：声明容器、给容器命名（可选）、在 `@container` 里写样式。'
      },
      {
        type: 'code',
        lang: 'css',
        code: `/* 1. 声明这是一个查询容器 */
.card-wrapper {
  container-type: inline-size;
  container-name: card;
}

/* 2. 组件默认使用窄布局（移动优先） */
.card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* 3. 当容器自身宽度 ≥ 560px 时切换为横向布局 */
@container card (min-width: 560px) {
  .card {
    grid-template-columns: 200px 1fr;
    align-items: center;
  }
}`
      },
      {
        type: 'list',
        items: [
          '`inline-size` 只关心行内方向（通常是宽度）的尺寸变化，开销更小，是最常用的取值。',
          '容器不能查询自身，只能查询它的后代元素，所以 `container-type` 要加在父级包装元素上。',
          '查询依据的是容器的内容盒（content-box）尺寸，内边距和边框不计入其中。'
        ]
      },
      { type: 'h2', text: '实战：一张卡片，三种形态' },
      {
        type: 'p',
        text: '回到文章卡片的例子。下面这段样式让它在不同宽度的容器里呈现三种形态：默认（窄容器）只显示标题和日期，中等容器展示摘要，宽容器改为左右结构。'
      },
      {
        type: 'code',
        lang: 'css',
        code: `/* 窄容器：默认，只显示标题和日期 */
.post-card__excerpt {
  display: none;
}

/* 中等容器：显示摘要，封面在上 */
@container card (min-width: 360px) {
  .post-card__excerpt {
    display: block;
  }
}

/* 宽容器：改为左图右文的横向结构 */
@container card (min-width: 560px) {
  .post-card {
    grid-template-columns: 200px 1fr;
    align-items: center;
  }

  .post-card__cover {
    aspect-ratio: 4 / 3;
  }
}`
      },
      {
        type: 'image',
        src: 'assets/images/posts/css-container-queries.svg',
        alt: '容器查询示意图：同一个卡片在宽度大于等于 560px 的容器中横向排列，在小于 560px 的容器中变为上下堆叠',
        caption: '图 1：同一个 .card 组件，在宽容器中横向排列，在窄容器中自动堆叠'
      },
      {
        type: 'p',
        text: '注意这里没有任何 JavaScript，也没有额外的 `is-narrow` 类名。组件放在哪里，就根据哪里的空间自己决定长相。'
      },
      { type: 'h2', text: '容器查询单位：cqi 与 cqw' },
      {
        type: 'p',
        text: '除了 `@container` 规则，容器查询还带来了一组新的长度单位：`cqw`、`cqh`、`cqi`、`cqb`，分别表示容器宽度、高度、行内尺寸和块级尺寸的百分比。配合 `clamp()`，标题字号可以随容器宽度平滑变化：'
      },
      {
        type: 'code',
        lang: 'css',
        code: `.card-title {
  /* 容器行内尺寸的 4%，并限制在 18px 到 28px 之间 */
  font-size: clamp(18px, 4cqi, 28px);
}`
      },
      {
        type: 'p',
        text: '使用容器单位时，容器同样需要声明 `container-type`。这比用视口单位 `vw` 写响应式字号要准确得多——侧边栏里的卡片，不会因为屏幕很宽就得到一个比例失调的大标题。'
      },
      { type: 'h2', text: '渐进增强与兼容性' },
      {
        type: 'p',
        text: '容器查询已经得到 Chrome、Edge、Safari 和 Firefox 的全面支持，新项目可以放心使用。如果仍需照顾较老的浏览器，可以按照「移动优先 + 渐进增强」的思路来写：'
      },
      {
        type: 'list',
        items: [
          '默认样式就写成窄容器下的样子，老浏览器也能正常阅读。',
          '把 `@container` 当作锦上添花的布局增强，而不是唯一可用的样式。',
          '必须区分支持情况时，用 `@supports (container-type: inline-size)` 做特性检测。'
        ]
      },
      {
        type: 'p',
        text: '另外要留意，不要试图用 `@media` 去模拟容器查询——两者解决的是不同维度的问题，硬凑在一起只会让样式表越来越难维护。'
      },
      { type: 'h2', text: '小结' },
      {
        type: 'p',
        text: '容器查询让组件第一次真正拥有了「自我意识」：无论被放进主栏、侧边栏还是弹窗，它都能根据所处的空间调整自己。下次写响应式布局时，不妨先问一句：这个断点，真的应该由视口决定吗？'
      }
    ]
  },
  {
    id: 'javascript-event-loop',
    title: '从零理解 JavaScript 事件循环：宏任务、微任务与渲染时机',
    category: '前端',
    tags: ['JavaScript', '事件循环', '浏览器'],
    date: '2026-11-27',
    cover: 'assets/images/covers/cover-event-loop.svg',
    coverAlt: '靛紫渐变封面，写着事件循环，右侧是调用栈、微任务、渲染、宏任务组成的环形示意',
    content: [
      {
        type: 'p',
        text: '「`setTimeout(fn, 0)` 和 `Promise.resolve().then(fn)` 谁先执行？」这道题几乎是前端面试的常客。但背下答案并不难，难的是真正理解浏览器为什么这样安排。一旦理解了事件循环，你对异步代码、页面卡顿和渲染时机的判断都会清晰很多。'
      },
      {
        type: 'p',
        text: '这篇文章从调用栈讲起，一步步拆解宏任务、微任务与渲染之间的关系，最后用一道经典例题检验理解。'
      },
      { type: 'h2', text: '单线程与调用栈' },
      {
        type: 'p',
        text: 'JavaScript 是单线程语言：同一时刻只能执行一段 JS 代码。所有同步代码都在一个后进先出（LIFO）的**调用栈**里运行，函数调用时入栈，执行完毕后出栈。当栈清空时，一次「任务」就结束了。'
      },
      {
        type: 'p',
        text: '如果栈空了浏览器就闲着，那异步回调什么时候执行？这就轮到事件循环登场了。它像一个永不停歇的调度员，不断检查：栈空了吗？队列里有任务吗？该渲染了吗？'
      },
      { type: 'h2', text: '两种任务队列：宏任务与微任务' },
      {
        type: 'p',
        text: '异步任务的回调并不会混在一起排队，而是被分到两类队列中：'
      },
      {
        type: 'list',
        items: [
          '**宏任务（Macrotask）**：`setTimeout`、`setInterval`、I/O 回调、用户交互事件等。每轮事件循环只取出**一个**宏任务执行。',
          '**微任务（Microtask）**：`Promise.then / catch / finally`、`queueMicrotask`、`MutationObserver` 等。每执行完一个宏任务，就会**清空整个微任务队列**，包括执行过程中新产生的微任务。'
        ]
      },
      {
        type: 'p',
        text: '可以记成一句话：**微任务永远插队在同轮的宏任务之前。**'
      },
      { type: 'h2', text: '一道经典题：先别急着看答案' },
      {
        type: 'p',
        text: '试着在心里写下这段代码的输出顺序，再往下读：'
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `console.log('1');

setTimeout(() => {
  console.log('2');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('3');
  })
  .then(() => {
    console.log('4');
  });

console.log('5');`
      },
      {
        type: 'p',
        text: '输出结果是 `1 → 5 → 3 → 4 → 2`。执行过程可以拆成四步：'
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '同步代码先执行：打印 `1`；遇到 `setTimeout`，把回调放进宏任务队列；遇到 `Promise.then`，把回调放进微任务队列；继续打印 `5`。',
          '同步代码执行完毕，调用栈清空，开始清空微任务队列：打印 `3`；它返回的 Promise 已兑现，于是又排队一个微任务打印 `4`，直到本轮微任务全部清空。',
          '浏览器检查是否需要渲染（此时页面没有需要更新的内容，可能直接跳过）。',
          '取出一个宏任务执行：打印 `2`。所有任务结束。'
        ]
      },
      {
        type: 'image',
        src: 'assets/images/posts/javascript-event-loop.svg',
        alt: '事件循环示意图：左侧为调用栈，中间为事件循环及清空微任务、渲染、取宏任务三个步骤，右侧为微任务队列和宏任务队列',
        caption: '图 1：调用栈、微任务队列、渲染与宏任务队列之间的关系'
      },
      { type: 'h2', text: '渲染发生在什么时候？' },
      {
        type: 'p',
        text: '很多人以为每轮循环都会渲染一次页面，其实不是。渲染是一个「机会」，而不是强制的步骤。浏览器大致会在以下时机考虑渲染：'
      },
      {
        type: 'list',
        items: [
          '当前宏任务和所有微任务都执行完毕；',
          '没有更紧急的用户输入需要处理；',
          '距离上一次渲染差不多过去了一帧的时间（60Hz 屏幕约 16.7ms）。'
        ]
      },
      {
        type: 'p',
        text: '这也解释了一个常见现象：如果你在微任务里连续修改 DOM，页面并不会每次都重绘，而是等微任务清空后合并成一次渲染——这通常正是我们想要的。但如果在微任务里写了死循环，页面会彻底卡死，连渲染的机会都没有。'
      },
      { type: 'h2', text: '让动画更顺滑：requestAnimationFrame' },
      {
        type: 'p',
        text: '`requestAnimationFrame`（简称 rAF）的回调会在浏览器**下一次渲染之前**执行。它与微任务不同：rAF 回调不会阻塞渲染，而是被安排在渲染步骤里，特别适合做动画和视觉更新。'
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `function moveBall() {
  const ball = document.querySelector('.ball');
  let x = 0;

  const step = () => {
    x += 4;
    ball.style.transform = \`translateX(\${x}px)\`;

    if (x < 600) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}`
      },
      {
        type: 'p',
        text: '相比 `setTimeout(step, 16)`，rAF 的执行时机与浏览器刷新率对齐，页面切到后台时还会自动暂停，不会白白消耗电量。'
      },
      { type: 'h2', text: '几个容易踩的坑与建议' },
      {
        type: 'list',
        items: [
          '不要把耗时计算放进微任务：它会在渲染前执行，直接拖慢下一次绘制。',
          '需要「尽快但不阻塞渲染」的调度，优先考虑 `requestAnimationFrame` 或 `scheduler.postTask`。',
          '连续多次状态变更后，如果只想在渲染前统一处理，可以用 `queueMicrotask` 合并更新。',
          '遇到页面卡顿，先打开 Performance 面板，看看是长宏任务还是微任务堆积导致的。'
        ]
      },
      {
        type: 'p',
        text: '事件循环不是用来应付面试的知识点，而是理解浏览器行为的底层模型。下次写出异步代码时，不妨在脑子里过一遍：它会被放进哪个队列？什么时候执行？会不会挡住渲染？想清楚这三个问题，很多「玄学」问题都会迎刃而解。'
      }
    ]
  },
  {
    id: 'nodejs-api-optimization',
    title: 'Node.js 接口性能优化清单：我踩过的 8 个坑',
    category: '后端',
    tags: ['Node.js', '性能优化', '实战'],
    date: '2026-11-15',
    cover: 'assets/images/covers/cover-nodejs-perf.svg',
    coverAlt: '青蓝渐变封面，写着接口性能，右侧是 P95 延迟逐步下降的柱状图',
    content: [
      {
        type: 'p',
        text: '去年我负责维护一个内容平台的列表接口。功能不复杂，但随着数据量增长，接口的 P95 响应时间一路涨到了 820ms，高峰期数据库 CPU 直接打满。经过一轮排查和优化，我们把 P95 压到了 140ms 左右，数据库压力下降了近八成。这篇文章把那段时间踩过的坑和有效的动作整理成一份清单，希望能帮你少走弯路。'
      },
      {
        type: 'p',
        text: '先说一个前提：**优化之前一定要先测量。** 下面每一条都来自真实的火焰图、慢查询日志和监控面板，而不是拍脑袋。'
      },
      { type: 'h2', text: '先定位瓶颈，再动手' },
      {
        type: 'p',
        text: '动手改代码之前，我做了三件事，它们基本决定了后面的优化方向：'
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '从监控和访问日志里统计 P50 / P95 / P99，确认慢的是列表接口本身，而不是网关或下游服务。',
          '打开慢查询日志，找出执行时间最长、扫描行数最多的几条 SQL。',
          '逐条用 `EXPLAIN ANALYZE` 查看执行计划，重点关注全表扫描（type = ALL）和文件排序（Using filesort）。'
        ]
      },
      { type: 'h2', text: '清单 1–4：数据库层' },
      {
        type: 'p',
        text: '**1. 为查询条件建立联合索引。** 我们的列表查询固定按「状态 + 发布时间」过滤和排序，但表上只有一个主键索引。加上联合索引后，扫描行数从几十万降到了几百：'
      },
      {
        type: 'code',
        lang: 'sql',
        code: `-- 优化前：全表扫描 + 文件排序
SELECT id, title, summary, published_at
FROM articles
WHERE status = 'published'
ORDER BY published_at DESC
LIMIT 20 OFFSET 0;

-- 联合索引：等值条件在前，排序字段在后
CREATE INDEX idx_articles_status_published
ON articles (status, published_at DESC);`
      },
      {
        type: 'p',
        text: '**2. 只查需要的字段。** 列表页根本用不到几千字的正文，但之前的 ORM 查询把整行数据都取了出来，还要把正文一起序列化进 JSON。响应体从平均 180KB 降到了 12KB。'
      },
      {
        type: 'p',
        text: '**3. 强制分页，并限制最大页大小。** 永远不要相信客户端传来的 `pageSize`。我们统一做了截断，超过 50 条一律按 50 处理，同时用游标分页替代了深分页的 `OFFSET`。'
      },
      {
        type: 'p',
        text: '**4. 消除 N+1 查询。** 最初查出 20 篇文章后，又在循环里逐个查询作者和分类，一次请求打了 41 次数据库。改用联表查询或 ORM 的 `include` 之后，只需要一次查询：'
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `// 优化前：1 次文章查询 + 20 次作者查询 + 20 次分类查询
const articles = await prisma.article.findMany({ take: 20 });

// 优化后：一次查询搞定，并且只取列表需要的字段
const articles = await prisma.article.findMany({
  take,
  skip,
  where: { status: 'published' },
  orderBy: { publishedAt: 'desc' },
  select: {
    id: true,
    title: true,
    summary: true,
    publishedAt: true,
    author: { select: { id: true, name: true, avatar: true } },
    category: { select: { id: true, name: true } },
  },
});`
      },
      { type: 'h2', text: '清单 5–6：缓存与响应' },
      {
        type: 'p',
        text: '**5. 热点数据放缓存，但要想清楚失效策略。** 首页和热门分类的第一页承受了大部分流量，我们把这部分结果放进 Redis，TTL 设为 60 秒并加上随机抖动，避免大量缓存同时失效造成雪崩。'
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `async function getArticleList({ categoryId, page, pageSize }) {
  // 用一个版本号统一失效：发布或修改文章后执行 INCR articles:version
  const version = (await redis.get('articles:version')) || '1';
  const key = \`articles:v\${version}:\${categoryId ?? 'all'}:\${page}:\${pageSize}\`;

  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const data = await queryArticlesFromDb({ categoryId, page, pageSize });
  const ttl = 60 + Math.floor(Math.random() * 20); // 60~79 秒，避免同时过期
  await redis.set(key, JSON.stringify(data), 'EX', ttl);
  return data;
}`
      },
      {
        type: 'p',
        text: '**6. 开启压缩，精简响应体。** 在 Nginx 或应用层开启 Brotli / Gzip，并给静态资源和列表接口加上合适的 `ETag`。仅这一步，就让移动端用户的加载时间少了将近三分之一。'
      },
      { type: 'h2', text: '清单 7–8：运行时与架构' },
      {
        type: 'p',
        text: '**7. 不要在请求处理函数里做同步重活。** 我曾经在接口里用同步方式生成一个大 JSON 文件并写盘，结果整个 Node.js 进程被阻塞，所有并发请求一起变慢。CPU 密集型任务应该交给 Worker Threads 或独立服务，文件操作一律使用异步 API。'
      },
      {
        type: 'p',
        text: '**8. 给接口加上超时、限流与降级。** 数据库和 Redis 的调用都设置了超时时间，避免一个慢查询拖垮整个事件循环；对列表接口按 IP 和用户做了限流；当缓存服务不可用时，自动降级为直接查询数据库，并在 3 秒内快速失败，而不是无限等待。'
      },
      {
        type: 'quote',
        text: '缓存解决的是「重复计算」，索引解决的是「查找太多」，字段裁剪解决的是「搬运太多」。先分清瓶颈属于哪一类，再选工具。'
      },
      { type: 'h2', text: '优化前后对比' },
      {
        type: 'p',
        text: '把四项改动依次上线后，每一步都带来了肉眼可见的收益：'
      },
      {
        type: 'image',
        src: 'assets/images/posts/nodejs-api-optimization.svg',
        alt: '柱状图：列表接口 P95 响应时间从 820 毫秒依次降到 520、210 和 140 毫秒',
        caption: '图 1：每一步优化后的 P95 响应时间变化'
      },
      {
        type: 'list',
        items: [
          'P95 响应时间：**820ms → 140ms**，降低约 83%；',
          '数据库 CPU 峰值：**92% → 35%**，高峰期的超时告警基本消失；',
          '接口错误率：**0.8% → 0.1%**，主要来自超时和连接池耗尽。'
        ]
      },
      { type: 'h2', text: '写在最后' },
      {
        type: 'p',
        text: '性能优化不是一次性运动。把 P95、慢查询数量、缓存命中率加进监控面板，设置合理的告警阈值，每次大促或发版前复查一遍，才能把这次的成果守住。'
      }
    ]
  },
  {
    id: 'git-rebase-cherry-pick',
    title: 'Git 工作流进阶：用 rebase 和 cherry-pick 保持提交历史整洁',
    category: '工程化',
    tags: ['Git', '版本控制', '协作'],
    date: '2026-11-02',
    cover: 'assets/images/covers/cover-git-workflow.svg',
    coverAlt: '深蓝渐变封面，写着优雅的提交历史，右侧是带特性分支与合并节点的提交图',
    content: [
      {
        type: 'p',
        text: '你有没有在 `git log --graph` 里见过这样的画面：主线分叉、合并提交交错，中间还夹着「wip」「fix again」这样的临时提交？功能确实上线了，但三个月后再回来看，几乎没人能说清当时到底改了什么。提交历史是写给未来的人看的，而 rebase 和 cherry-pick 就是两把整理它的好工具。'
      },
      {
        type: 'p',
        text: '先说明立场：**没有一种工作流适合所有团队。** 这篇文章分享的是我在中小团队和开源项目中反复验证过的做法，以及几条不能踩的红线。'
      },
      { type: 'h2', text: '为什么要保持历史整洁' },
      {
        type: 'list',
        items: [
          '排查问题时，`git bisect` 依赖每个提交都是可构建、可测试的，杂乱的合并会让定位变得痛苦。',
          '代码评审时，干净的提交粒度让评审者更容易理解你的意图，而不是在一堆改动里找重点。',
          '回滚某个功能时，一个完整的提交比零散的修改更容易用 `git revert` 处理。'
        ]
      },
      { type: 'h2', text: 'rebase 与 merge 的区别' },
      {
        type: 'p',
        text: '`merge` 会保留真实的分支历史，并创建一个新的合并提交；`rebase` 则把当前分支的提交「摘下来」，重新应用到目标分支的最新提交之后，形成一条直线。'
      },
      {
        type: 'p',
        text: '两者没有绝对优劣：公共分支上保留合并记录有助于追溯；而个人特性分支在合入前用 rebase 整理，可以让主干历史更清爽。我们团队的做法是：**特性分支允许随意提交，合入前用交互式 rebase 整理再合并。**'
      },
      {
        type: 'code',
        lang: 'bash',
        code: `# 把特性分支变基到最新的 main 上
git switch feature/article-filter
git fetch origin
git rebase origin/main

# 如果遇到冲突：解决后继续
git add .
git rebase --continue

# 想放弃这次变基，回到开始之前
git rebase --abort`
      },
      { type: 'h2', text: '用交互式 rebase 整理提交' },
      {
        type: 'p',
        text: '`git rebase -i` 能让你像编辑清单一样重新安排提交。比如把三个零碎的提交合并成一个，或者改写某个提交的信息：'
      },
      {
        type: 'code',
        lang: 'bash',
        code: `# 整理最近 4 个提交
git rebase -i HEAD~4

# 编辑器中会看到类似下面的清单：
pick   1a2b3c4 feat: 添加文章筛选栏
squash 5d6e7f8 fix: 修复筛选栏样式
squash 9a0b1c2 fix: 再修一次
reword 3d4e5f6 feat: 支持按标签筛选

# 保存后依次填写合并后的提交信息即可`
      },
      {
        type: 'p',
        text: '常用指令只需记住四个：`pick` 保留、`reword` 修改提交信息、`squash` 合并到上一个提交、`drop` 丢弃。整理完再用 `git log --oneline` 检查一遍，理想状态下每个提交都只讲清楚一件事。'
      },
      {
        type: 'image',
        src: 'assets/images/posts/git-rebase-cherry-pick.svg',
        alt: 'Git 提交历史对比图：整理前主线分叉并通过 merge 提交合并，rebase 后所有提交排成一条直线',
        caption: '图 1：rebase 前后的提交历史对比'
      },
      { type: 'h2', text: 'cherry-pick：精准移植某一次提交' },
      {
        type: 'p',
        text: '有时你并不想合并整个分支，只需要其中某一个修复。比如在 `hotfix` 分支上修了一个线上 Bug，现在想把这次提交同步到 `develop`：'
      },
      {
        type: 'code',
        lang: 'bash',
        code: `# 先切换到目标分支
git switch develop

# 把指定的提交「复制」过来（会生成一个新的提交哈希）
git cherry-pick 4f2a9c1

# 一次挑多个提交，或挑选一个区间（左开右闭）
git cherry-pick 4f2a9c1 8b7c6d5
git cherry-pick 4f2a9c1..8b7c6d5`
      },
      {
        type: 'p',
        text: 'cherry-pick 适合「小而独立」的提交，比如 Bug 修复、配置调整或文案修改。如果一个功能依赖了前面十几个提交，硬挑过来往往会牵扯出一堆冲突，这时候更应该考虑完整合并后再 rebase。'
      },
      { type: 'h2', text: '黄金法则：不要改写公共历史' },
      {
        type: 'p',
        text: 'rebase 会生成新的提交哈希。如果一条分支已经推送到远程，并且有其他人在上面工作，强制推送（`git push --force`）会把别人的提交冲掉。请牢记：'
      },
      {
        type: 'quote',
        text: '只对自己的分支执行 rebase。如果确实需要更新已经推送的特性分支，使用 git push --force-with-lease，它会在远程出现你没见过的新提交时拒绝推送。'
      },
      {
        type: 'list',
        items: [
          '永远不要在 `main`、`develop` 这类共享分支上 rebase；',
          '推送特性分支时优先使用 `--force-with-lease`，而不是 `--force`；',
          '已经合并进主干的公共提交，不要再用 cherry-pick 复制一遍。'
        ]
      },
      { type: 'h2', text: '常用命令速查' },
      {
        type: 'code',
        lang: 'bash',
        code: `git rebase -i HEAD~3          # 整理最近 3 个提交
git rebase origin/main        # 变基到最新主干
git rebase --continue         # 解决冲突后继续
git rebase --abort            # 放弃变基，恢复原状
git cherry-pick <commit>      # 移植单个提交
git cherry-pick --abort       # 放弃本次 cherry-pick
git push --force-with-lease   # 安全地强制推送自己的分支`
      },
      {
        type: 'p',
        text: '工具本身不难，难的是克制：克制把半成品提交留在历史里的冲动，也克制在公共分支上「整理一下」的冲动。把这两件事做好，你的提交历史就会成为团队里一份清晰可靠的文档。'
      }
    ]
  },
  {
    id: 'indie-maker-launch-checklist',
    title: '独立开发者的上线清单：从想法到第一个用户',
    category: '随笔',
    tags: ['独立开发', '产品', '复盘'],
    date: '2026-10-21',
    cover: 'assets/images/covers/cover-indie-launch.svg',
    coverAlt: '蓝色渐变封面，写着从想法到第一个用户，右侧是清单卡片和一枚小火箭',
    content: [
      {
        type: 'p',
        text: '两年前我开始做第一个独立产品，从写下第一行代码到迎来第一个付费用户，整整花了四个月。回头看，其中至少有三个月浪费在了「打磨一个没人要的功能」上。后来我又陆续上线了几个小产品，慢慢总结出一份上线清单，帮助自己在两周内把想法推到真实用户面前。'
      },
      {
        type: 'p',
        text: '这篇文章不聊增长黑客，只聊一件事：**怎样用最小的成本，尽快验证你的想法是否值得继续做下去。**'
      },
      { type: 'h2', text: '从一个具体的问题开始' },
      {
        type: 'p',
        text: '独立开发者最容易掉进的陷阱，是爱上自己的解决方案，而不是用户的问题。「我想用最新的技术栈做一个很酷的工具」——这个出发点很危险，因为它回答不了「谁会为此付费」。'
      },
      {
        type: 'p',
        text: '我现在习惯用一句话模板来约束自己：**「我帮助 ___（具体的人）解决 ___（具体的麻烦），他们现在只能用 ___（糟糕的替代方案）。」** 如果填不满这三空，说明还没有找到值得做的切入点。'
      },
      { type: 'h2', text: '用周末做出最小可用版本' },
      {
        type: 'p',
        text: '确定问题之后，下一步不是搭一套完美的架构，而是尽快做出一个只能完成核心动作的版本。我会先列出所有想做的功能，然后狠心砍到只剩一个闭环：'
      },
      {
        type: 'list',
        items: [
          '用户能完成一次核心操作（例如：创建并分享一张清单）；',
          '你能看到用户是否完成了这次操作；',
          '其他一切——多种登录方式、主题切换、管理后台——都先不做。'
        ]
      },
      {
        type: 'p',
        text: '技术选型上，优先选择自己最熟悉、部署最快的那一套。对于大多数小产品，一个前端框架加上托管数据库和 Serverless 函数就足够了。上线速度本身就是一种竞争力。'
      },
      { type: 'h2', text: '上线前检查清单' },
      {
        type: 'image',
        src: 'assets/images/posts/indie-launch-checklist.svg',
        alt: '上线检查清单：问题验证、最小版本、落地页、发布准备、冷启动，右侧是两周上线节奏时间线',
        caption: '图 1：我常用的五项上线检查和两周节奏'
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**问题验证**：至少和 10 位目标用户认真聊过，而不是问朋友「你觉得怎么样」。',
          '**最小版本**：只保留一个核心闭环，其他想法统统记进「以后再说」清单。',
          '**落地页**：用一句话说清为谁、解决什么问题、凭什么选你，并放一个明确的行动按钮。',
          '**发布准备**：域名、访问统计、错误监控和反馈入口，一个都不能少。',
          '**冷启动**：去用户已经在的地方，真诚地分享一次，而不是群发广告。'
        ]
      },
      { type: 'h2', text: '发布之后：找到前 10 位用户' },
      {
        type: 'p',
        text: '上线不是终点，而是真正学习的开始。我会把发布后的前两周当作「手动运营期」：每一个注册用户都尽量亲自跟进，问三个问题——你为什么会点进来？哪一步让你犹豫了？如果没有这个工具你会怎么做？'
      },
      {
        type: 'p',
        text: '这个过程非常「不规模化」，但前 10 位用户带来的洞察，远比任何数据分析都来得直接。根据他们的反馈，我通常会重写一遍落地页文案，砍掉至少一个自以为重要的功能，并修掉三到五个意料之外的小问题。'
      },
      {
        type: 'quote',
        text: '早期产品的每一次手动服务，都是在为以后的产品设计收集素材。'
      },
      { type: 'h2', text: '我踩过的三个坑' },
      {
        type: 'list',
        items: [
          '**闭门造车三个月**：功能做得差不多了才去找用户，结果发现方向从一开始就偏了。现在我会在第一周就把粗糙的原型或落地页发出去。',
          '**过早追求自动化**：用户还不到 20 个就开始折腾 CI/CD、多区域部署。其实这个阶段，手动部署一次五分钟完全不是瓶颈。',
          '**害怕收钱**：总觉得产品还不够好，不好意思定价。但付费意愿恰恰是最诚实的验证信号——愿意付钱的人，才会认真给你提需求。'
        ]
      },
      { type: 'h2', text: '写给自己，也写给同样在路上的你' },
      {
        type: 'p',
        text: '独立开发最迷人的地方，在于你能完整地经历「发现问题—做出东西—获得反馈」的闭环。它不是为了让你辞职创业，而是让你始终保持对真实世界的敏感。'
      },
      {
        type: 'p',
        text: '如果你也有一个搁置已久的想法，不妨从这个周末开始：写下那句问题模板，做一个只有核心功能的页面，然后把它发给第一个潜在用户。剩下的，会在路上慢慢清晰。'
      }
    ]
  }
];

/* --------------------------------------------------------------------------
 * 3. 图标（内联 SVG，避免额外依赖）
 * -------------------------------------------------------------------------- */
const ICONS = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12,7 12,12 15.5,14"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="13,6 19,12 13,18"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="11,6 5,12 11,18"/>',
  arrowUpRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="8,7 17,7 17,16"/>',
  tag: '<path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42z"/><circle cx="7" cy="7" r="1.5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/>',
  close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><polyline points="4,7 12,13 20,7"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  check: '<polyline points="5,12.5 10,17.5 19,7"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
};

function icon(name, size = 18) {
  return `<svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* --------------------------------------------------------------------------
 * 4. 工具函数
 * -------------------------------------------------------------------------- */
const CODE_LANG_LABELS = {
  bash: 'Bash',
  shell: 'Shell',
  css: 'CSS',
  html: 'HTML',
  javascript: 'JavaScript',
  js: 'JavaScript',
  typescript: 'TypeScript',
  json: 'JSON',
  markdown: 'Markdown',
  md: 'Markdown',
  sql: 'SQL',
  yaml: 'YAML',
  git: 'Git',
  text: 'Prompt'
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: return ch;
    }
  });
}

/** 解析 YYYY-MM-DD 为本地时间，避免时区导致日期偏移 */
function parseDate(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function formatDate(dateStr) {
  const date = parseDate(dateStr);
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

/** 把 Markdown 风格的行内标记转成 HTML（先转义，防止 XSS） */
function renderInline(text) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  return html;
}

/** 去掉行内标记，得到纯文本 */
function plainText(text) {
  return String(text)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 文章摘要：正文前 150 字（不计代码块） */
function getExcerpt(article, limit = 150) {
  let text = '';
  for (const block of article.content) {
    if (block.type === 'p') {
      text += (text ? ' ' : '') + plainText(block.text);
    } else if (block.type === 'quote') {
      text += (text ? ' ' : '') + plainText(block.text);
    }
    if (Array.from(text).length >= limit) break;
  }
  const chars = Array.from(text.trim());
  return chars.length > limit ? chars.slice(0, limit).join('').trimEnd() + '…' : chars.join('');
}

/** 预计阅读时长（分钟） */
function getReadingMinutes(article) {
  let count = 0;
  for (const block of article.content) {
    if (block.type === 'list') {
      count += block.items.reduce((sum, item) => sum + plainText(item).length, 0);
    } else if (block.type === 'code') {
      count += Math.floor(block.code.length / 3);
    } else if (block.type === 'image') {
      continue;
    } else if (block.text) {
      count += plainText(block.text).length;
    }
  }
  return Math.max(1, Math.round(count / 350));
}

/** 供搜索使用的完整文本 */
function getSearchText(article) {
  const parts = [article.title, article.category, article.tags.join(' '), article.date];
  for (const block of article.content) {
    if (block.type === 'list') {
      parts.push(block.items.map(plainText).join(' '));
    } else if (block.type === 'code') {
      parts.push(block.code);
    } else if (block.text) {
      parts.push(plainText(block.text));
    } else if (block.caption) {
      parts.push(plainText(block.caption));
    }
  }
  return parts.join(' ').toLowerCase();
}

function filterArticles(list, { query = '', category = '' } = {}) {
  const keyword = query.trim().toLowerCase();
  return list.filter((article) => {
    if (category && article.category !== category) return false;
    if (!keyword) return true;
    return getSearchText(article).includes(keyword);
  });
}

/* --------------------------------------------------------------------------
 * 5. 数据派生：排序、分类统计、文章导航
 * -------------------------------------------------------------------------- */
let sortedArticles = [];
let categories = [];

/** 重新计算派生数据：按日期倒序的文章列表，以及各分类的文章数量 */
function rebuildDerivedData() {
  sortedArticles = [...articles].sort((a, b) => parseDate(b.date) - parseDate(a.date));

  const map = new Map();
  sortedArticles.forEach((article) => {
    const item = map.get(article.category) || { name: article.category, count: 0 };
    item.count += 1;
    map.set(article.category, item);
  });
  // 按文章数量倒序；数量相同时保持首次出现的顺序
  categories = [...map.values()].sort((a, b) => b.count - a.count);
}

rebuildDerivedData();

function getArticleById(id) {
  return sortedArticles.find((article) => article.id === id) || null;
}

/** 按时间倒序排列时：索引更大 = 发布更早 = 上一篇；索引更小 = 发布更新 = 下一篇 */
function getAdjacentArticles(articleId) {
  const index = sortedArticles.findIndex((article) => article.id === articleId);
  if (index === -1) return { older: null, newer: null };
  return {
    older: sortedArticles[index + 1] || null,
    newer: sortedArticles[index - 1] || null
  };
}

/* --------------------------------------------------------------------------
 * 6. 视图：通用组件
 * -------------------------------------------------------------------------- */
function buildArticlesHash({ category = '', query = '' } = {}) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (query) params.set('q', query);
  const qs = params.toString();
  return '#/articles' + (qs ? `?${qs}` : '');
}

function articleCardTemplate(article, { featured = false } = {}) {
  const url = `#/article/${encodeURIComponent(article.id)}`;
  const excerpt = getExcerpt(article);
  const minutes = getReadingMinutes(article);
  const categoryUrl = `#/articles?category=${encodeURIComponent(article.category)}`;

  return `
  <article class="post-card${featured ? ' post-card--featured' : ''}">
    <a class="post-card__cover" href="${url}" tabindex="-1" aria-hidden="true">
      <img src="${escapeHtml(article.cover)}" alt="${escapeHtml(article.coverAlt || article.title)}" loading="lazy" width="1200" height="630">
      ${featured ? '<span class="post-card__badge">最新</span>' : ''}
    </a>
    <div class="post-card__body">
      <div class="post-card__meta">
        <a class="category-badge" href="${categoryUrl}">${escapeHtml(article.category)}</a>
        <span class="meta-item">${icon('calendar', 14)}<time datetime="${escapeHtml(article.date)}">${formatDate(article.date)}</time></span>
        <span class="meta-item">${icon('clock', 14)}${minutes} 分钟阅读</span>
      </div>
      <h3 class="post-card__title"><a href="${url}">${escapeHtml(article.title)}</a></h3>
      <p class="post-card__excerpt">${escapeHtml(excerpt)}</p>
      <div class="post-card__footer">
        <ul class="tag-list" aria-label="文章标签">
          ${article.tags.map((tag) => `<li><span class="tag">#${escapeHtml(tag)}</span></li>`).join('')}
        </ul>
        <a class="read-more" href="${url}" aria-label="阅读《${escapeHtml(article.title)}》全文">阅读全文 ${icon('arrowRight', 15)}</a>
      </div>
    </div>
  </article>`;
}

function emptyListTemplate() {
  return `
  <div class="empty-state">
    <div class="empty-state__icon">${icon('search', 30)}</div>
    <h3>没有找到相关的文章</h3>
    <p>换个关键词，或者试试其他分类吧。</p>
    <button type="button" class="btn btn-outline" data-clear-filters>清空筛选条件</button>
  </div>`;
}

function articleListTemplate(list) {
  if (!list.length) return emptyListTemplate();
  return list.map((article) => articleCardTemplate(article)).join('');
}

/* ------------------------------ 侧边栏组件 ------------------------------ */
function profileWidgetTemplate() {
  const author = SITE.author;
  return `
  <section class="widget widget--profile" aria-labelledby="profileName">
    <div class="profile-avatar-wrap">
      <img class="profile-avatar" src="${author.avatar}" alt="${escapeHtml(author.name)}的头像" width="96" height="96">
      <span class="profile-status" title="保持在线" aria-hidden="true"></span>
    </div>
    <h3 class="profile-name" id="profileName">${escapeHtml(author.name)}</h3>
    <p class="profile-role">${escapeHtml(author.role)}</p>
    <p class="profile-bio">${escapeHtml(author.tagline)}</p>
    <div class="profile-socials">
      <a href="${author.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">${icon('github', 18)}</a>
      <a href="${author.juejin}" target="_blank" rel="noopener noreferrer" aria-label="掘金" title="掘金">${icon('pen', 18)}</a>
      <a href="mailto:${author.email}" aria-label="发送邮件" title="邮箱">${icon('mail', 18)}</a>
    </div>
    <a class="btn btn-soft profile-btn" href="#/about">了解更多关于我 ${icon('arrowRight', 15)}</a>
  </section>`;
}

function categoriesWidgetTemplate(activeCategory = '') {
  return `
  <section class="widget" aria-labelledby="widgetCategories">
    <div class="widget-head">
      <h3 class="widget-title" id="widgetCategories">文章分类</h3>
      <span class="widget-sub">${categories.length} 个分类</span>
    </div>
    <ul class="category-list">
      ${categories.map((cat) => {
        const isActive = activeCategory === cat.name;
        return `
        <li>
          <a class="category-item${isActive ? ' is-active' : ''}" href="${buildArticlesHash({ category: cat.name })}" data-category-link="${escapeHtml(cat.name)}"${isActive ? ' aria-current="true"' : ''}>
            <span class="category-item__name">${icon('folder', 16)}${escapeHtml(cat.name)}</span>
            <span class="category-item__count">${cat.count}</span>
          </a>
        </li>`;
      }).join('')}
    </ul>
  </section>`;
}

function latestWidgetTemplate(currentId = '') {
  return `
  <section class="widget" aria-labelledby="widgetLatest">
    <div class="widget-head">
      <h3 class="widget-title" id="widgetLatest">最新文章</h3>
      <span class="widget-sub">最近更新</span>
    </div>
    <ol class="latest-list">
      ${sortedArticles.slice(0, 5).map((article, index) => {
        const isCurrent = article.id === currentId;
        return `
        <li class="latest-item${isCurrent ? ' is-current' : ''}">
          <a class="latest-link" href="#/article/${encodeURIComponent(article.id)}"${isCurrent ? ' aria-current="page"' : ''}>
            <span class="latest-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <span class="latest-body">
              <span class="latest-title">${escapeHtml(article.title)}</span>
              <span class="latest-date">${formatDate(article.date)}${isCurrent ? ' · 当前阅读' : ''}</span>
            </span>
          </a>
        </li>`;
      }).join('')}
    </ol>
  </section>`;
}

function tocWidgetTemplate(toc) {
  return `
  <section class="widget widget--toc" aria-labelledby="widgetToc">
    <div class="widget-head">
      <h3 class="widget-title" id="widgetToc">本文目录</h3>
    </div>
    <nav aria-label="文章目录">
      <ul class="toc-list">
        ${toc.map((item) => `
        <li class="toc-item toc-item--level-${item.level}">
          <a class="toc-link" href="#${item.id}" data-toc-target="${item.id}">${escapeHtml(item.text)}</a>
        </li>`).join('')}
      </ul>
    </nav>
  </section>`;
}

function sidebarTemplate(variant = 'default', options = {}) {
  if (variant === 'article') {
    // 文章页只保留吸顶目录，让右侧成为安静的阅读辅助
    if (!options.toc || !options.toc.length) return '';
    return `<aside class="sidebar sidebar--article" aria-label="文章目录">${tocWidgetTemplate(options.toc)}</aside>`;
  }
  return `
  <aside class="sidebar" aria-label="侧边栏">
    ${profileWidgetTemplate()}
    ${categoriesWidgetTemplate(options.activeCategory || '')}
    ${latestWidgetTemplate(options.currentId || '')}
  </aside>`;
}

/* --------------------------------------------------------------------------
 * 7. 视图：各个页面
 * -------------------------------------------------------------------------- */
function renderHomePage() {
  const [featured, ...rest] = sortedArticles;
  return `
  <div class="page-enter">
    <section class="home-hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>记录 · 思考 · 分享</p>
          <h1 class="hero-title">把踩过的坑，<br>写成<span class="text-accent">照亮前路的灯</span>。</h1>
          <p class="hero-desc">欢迎来到翔宇笔记。这里记录我在前端开发、AI 编程与独立产品路上的实践与思考——不追逐热点，只写经过验证的经验。</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/articles">浏览全部文章 ${icon('arrowRight', 16)}</a>
            <a class="btn btn-ghost" href="#/about">关于我</a>
          </div>
          <p class="hero-meta">
            <span><strong>${sortedArticles.length}</strong> 篇原创文章</span>
            <span><strong>${categories.length}</strong> 个分类</span>
            <span>持续更新中</span>
          </p>
        </div>
        <div class="hero-code" aria-hidden="true">
          <div class="hero-code__bar">
            <span class="hero-code__dots"><i></i><i></i><i></i></span>
            <em>profile.js</em>
          </div>
          <pre><code><span class="tok-key">const</span> <span class="tok-var">xiangyu</span> = {
  <span class="tok-prop">role</span>: <span class="tok-str">'全栈工程师'</span>,
  <span class="tok-prop">focus</span>: [<span class="tok-str">'前端'</span>, <span class="tok-str">'AI 编程'</span>, <span class="tok-str">'独立产品'</span>],
  <span class="tok-prop">belief</span>: <span class="tok-str">'把复杂讲简单'</span>,
  <span class="tok-prop">writing</span>: <span class="tok-str">'下一篇：AI 工作流'</span>,
  <span class="tok-prop">openTo</span>: [<span class="tok-str">'交流'</span>, <span class="tok-str">'合作'</span>],
};</code></pre>
        </div>
      </div>
    </section>

    <div class="container page-section">
      <div class="layout-with-sidebar">
        <div class="main-column">
          <div class="section-head">
            <div>
              <p class="section-eyebrow">LATEST POSTS</p>
              <h2 class="section-title">最新文章</h2>
            </div>
            <a class="link-more" href="#/articles">全部文章 ${icon('arrowRight', 15)}</a>
          </div>

          <div class="article-list article-list--home">
            ${articleCardTemplate(featured, { featured: true })}
            ${rest.map((article) => articleCardTemplate(article)).join('')}
            <a class="post-card post-card--more" href="#/articles">
              <span class="post-card--more__icon">${icon('pen', 24)}</span>
              <strong>更多文章，持续更新中</strong>
              <span class="post-card--more__desc">前端、AI 编程、后端与独立开发的实践笔记，都在这里。</span>
              <span class="btn btn-primary">查看全部 ${sortedArticles.length} 篇文章 ${icon('arrowRight', 15)}</span>
            </a>
          </div>
        </div>
        ${sidebarTemplate('default')}
      </div>
    </div>
  </div>`;
}

/** 列表页的搜索与分类筛选状态（仅文章列表页使用） */
const listState = {
  query: '',
  category: ''
};

function renderArticlesPage(route) {
  const activeCategory = route.category || '';
  listState.query = route.query || '';
  listState.category = activeCategory;

  const filtered = filterArticles(sortedArticles, listState);
  const hasFilter = Boolean(listState.category || listState.query.trim());
  const pageTitle = activeCategory ? `${activeCategory} · 全部文章` : '全部文章';

  return `
  <div class="page-enter">
    <section class="page-head">
      <div class="container">
        <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>ALL ARTICLES</p>
        <h1 class="page-title" id="pageTitle">${escapeHtml(pageTitle)}</h1>
        <p class="page-desc">共 ${sortedArticles.length} 篇原创文章，持续更新中。按分类筛选，或直接搜索你感兴趣的关键词。</p>
      </div>
    </section>

    <div class="container page-section page-section--tight-top">
      <div class="layout-with-sidebar">
        <div class="main-column">
          <div class="list-toolbar">
            <div class="filter-pills" role="group" aria-label="按分类筛选">
              <a class="filter-pill${!activeCategory ? ' is-active' : ''}" href="${buildArticlesHash({ query: listState.query })}" data-category-link=""${!activeCategory ? ' aria-current="true"' : ''}>全部<em>${sortedArticles.length}</em></a>
              ${categories.map((cat) => {
                const isActive = activeCategory === cat.name;
                return `<a class="filter-pill${isActive ? ' is-active' : ''}" href="${buildArticlesHash({ category: cat.name, query: listState.query })}" data-category-link="${escapeHtml(cat.name)}"${isActive ? ' aria-current="true"' : ''}>${escapeHtml(cat.name)}<em>${cat.count}</em></a>`;
              }).join('')}
            </div>
            <div class="search-box">
              <span class="search-box__icon" aria-hidden="true">${icon('search', 18)}</span>
              <input type="search" id="searchInput" class="search-input" placeholder="搜索标题、标签或内容…" aria-label="搜索文章" autocomplete="off" spellcheck="false" value="${escapeHtml(listState.query)}">
              <button type="button" class="search-clear${listState.query ? '' : ' is-hidden'}" id="searchClear" aria-label="清空搜索" title="清空搜索">${icon('close', 16)}</button>
            </div>
          </div>

          <div class="list-result-bar">
            <p class="result-count" id="resultCount" aria-live="polite">${escapeHtml(getResultText(filtered.length, listState))}</p>
            <button type="button" class="link-btn${hasFilter ? '' : ' is-hidden'}" id="clearFilters" data-clear-filters>清空筛选</button>
          </div>

          <div class="article-list" id="articleList">
            ${articleListTemplate(filtered)}
          </div>
        </div>
        ${sidebarTemplate('default', { activeCategory })}
      </div>
    </div>
  </div>`;
}

function getResultText(count, state) {
  const keyword = state.query.trim();
  if (state.category && keyword) return `分类「${state.category}」中搜索「${keyword}」：找到 ${count} 篇文章`;
  if (state.category) return `分类「${state.category}」：共 ${count} 篇文章`;
  if (keyword) return `搜索「${keyword}」：找到 ${count} 篇文章`;
  return `共 ${count} 篇文章`;
}

/** 渲染文章正文，同时收集目录（h2 / h3） */
function renderArticleBody(content) {
  const toc = [];
  let headingIndex = 0;

  const html = content.map((block) => {
    switch (block.type) {
      case 'h2':
      case 'h3': {
        headingIndex += 1;
        const id = `section-${headingIndex}`;
        toc.push({ id, text: plainText(block.text), level: block.type === 'h2' ? 2 : 3 });
        return `<${block.type} id="${id}">${renderInline(block.text)}</${block.type}>`;
      }
      case 'p':
        return `<p>${renderInline(block.text)}</p>`;
      case 'quote':
        return `<blockquote><p>${renderInline(block.text)}</p></blockquote>`;
      case 'list': {
        const tag = block.ordered ? 'ol' : 'ul';
        const items = block.items.map((item) => `<li>${renderInline(item)}</li>`).join('');
        return `<${tag}>${items}</${tag}>`;
      }
      case 'code': {
        const langLabel = CODE_LANG_LABELS[block.lang] || block.lang || 'Code';
        return `
        <div class="code-block">
          <div class="code-block__header">
            <span class="code-block__lang">${escapeHtml(langLabel)}</span>
            <button type="button" class="code-copy" data-copy-code aria-label="复制代码">
              ${icon('copy', 15)}<span class="code-copy__text">复制</span>
            </button>
          </div>
          <pre tabindex="0"><code class="language-${escapeHtml(block.lang || 'text')}">${escapeHtml(block.code)}</code></pre>
        </div>`;
      }
      case 'image':
        return `
        <figure class="article-figure">
          <img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || '')}" loading="lazy" width="1200" height="600">
          ${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ''}
        </figure>`;
      default:
        return '';
    }
  }).join('\n');

  return { html, toc };
}

function postNavTemplate(articleId) {
  const { older, newer } = getAdjacentArticles(articleId);

  const olderBlock = older
    ? `<a class="post-nav__item post-nav__item--prev" href="#/article/${encodeURIComponent(older.id)}" rel="prev">
        <span class="post-nav__label">${icon('arrowLeft', 15)} 上一篇</span>
        <span class="post-nav__title">${escapeHtml(older.title)}</span>
      </a>`
    : `<div class="post-nav__item post-nav__item--prev is-disabled">
        <span class="post-nav__label">${icon('arrowLeft', 15)} 上一篇</span>
        <span class="post-nav__title">已经是第一篇了</span>
      </div>`;

  const newerBlock = newer
    ? `<a class="post-nav__item post-nav__item--next" href="#/article/${encodeURIComponent(newer.id)}" rel="next">
        <span class="post-nav__label">下一篇 ${icon('arrowRight', 15)}</span>
        <span class="post-nav__title">${escapeHtml(newer.title)}</span>
      </a>`
    : `<div class="post-nav__item post-nav__item--next is-disabled">
        <span class="post-nav__label">下一篇 ${icon('arrowRight', 15)}</span>
        <span class="post-nav__title">已经是最后一篇了</span>
      </div>`;

  return `<nav class="post-nav" aria-label="上一篇与下一篇文章">${olderBlock}${newerBlock}</nav>`;
}

function renderArticlePage(article) {
  const author = SITE.author;
  const minutes = getReadingMinutes(article);
  const { html: bodyHtml, toc } = renderArticleBody(article.content);
  const categoryUrl = `#/articles?category=${encodeURIComponent(article.category)}`;
  const tagLinks = article.tags
    .map((tag) => `<a class="tag tag--link" href="${buildArticlesHash({ query: tag })}">#${escapeHtml(tag)}</a>`)
    .join('');

  const template = `
  <div class="page-enter">
    <div class="container article-page">
      <div class="layout-with-sidebar">
        <div class="main-column">
          <article class="article">
            <a class="back-link" href="#/articles">${icon('arrowLeft', 16)} 返回文章列表</a>

            <header class="article-header">
              <div class="article-header__tags">
                <a class="category-badge" href="${categoryUrl}">${escapeHtml(article.category)}</a>
                ${tagLinks}
              </div>
              <h1 class="article-title">${escapeHtml(article.title)}</h1>
              <div class="article-meta">
                <a class="article-author" href="#/about">
                  <img src="${author.avatar}" alt="" width="34" height="34">
                  <span>${escapeHtml(author.name)}</span>
                </a>
                <span class="meta-item">${icon('calendar', 15)}<time datetime="${escapeHtml(article.date)}">${formatDate(article.date)}</time></span>
                <span class="meta-item">${icon('clock', 15)}阅读约 ${minutes} 分钟</span>
              </div>
            </header>

            <figure class="article-cover">
              <img src="${escapeHtml(article.cover)}" alt="${escapeHtml(article.coverAlt || article.title)}" width="1200" height="630">
            </figure>

            <div class="article-body" id="articleBody">
              ${bodyHtml}
            </div>

            <footer class="article-footer">
              <div class="article-footer__tags">
                <span class="article-footer__label">${icon('tag', 15)} 标签</span>
                <div class="tag-row">${tagLinks}</div>
              </div>
              <div class="article-share-note">
                <span>${icon('pen', 15)} 本文由 ${escapeHtml(author.name)} 原创，转载请注明出处。</span>
              </div>
              ${postNavTemplate(article.id)}
            </footer>
          </article>
        </div>
        ${sidebarTemplate('article', { toc })}
      </div>
    </div>
  </div>`;

  return { template, toc };
}

function renderAboutPage() {
  const author = SITE.author;

  return `
  <div class="page-enter">
    <div class="container about-page">
      <section class="about-hero">
        <div class="about-avatar-wrap">
          <img class="about-avatar" src="${author.avatar}" alt="${escapeHtml(author.name)}的头像" width="176" height="176">
          <span class="about-avatar-badge">${icon('check', 14)} 开放交流</span>
        </div>
        <div class="about-intro">
          <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>ABOUT ME</p>
          <h1 class="about-title">你好，我是${escapeHtml(author.name)}</h1>
          <p class="about-role">${escapeHtml(author.role)} <span class="about-location">${icon('mapPin', 15)} ${escapeHtml(author.location)}</span></p>
          <p class="about-tagline">${escapeHtml(author.tagline)}</p>
          <div class="about-actions">
            <a class="btn btn-primary" href="mailto:${author.email}">${icon('mail', 17)} 给我写信</a>
            <a class="btn btn-ghost" href="#/articles">看看我的文章 ${icon('arrowRight', 16)}</a>
          </div>
        </div>
      </section>

      <div class="about-grid">
        <div class="about-main">
          <section class="about-card">
            <h2 class="about-card__title">关于我</h2>
            <div class="about-prose">
              ${author.about.map((paragraph) => `<p>${renderInline(paragraph)}</p>`).join('')}
            </div>
          </section>

          <section class="about-card">
            <h2 class="about-card__title">技能标签</h2>
            <p class="about-card__desc">这些年工作中常用、也乐于继续钻研的技术与工具。</p>
            <div class="skill-groups">
              ${author.skills.map((group) => `
              <div class="skill-group">
                <h3 class="skill-group__name">${escapeHtml(group.group)}</h3>
                <ul class="skill-tags">
                  ${group.items.map((skill) => `<li class="skill-tag">${escapeHtml(skill)}</li>`).join('')}
                </ul>
              </div>`).join('')}
            </div>
          </section>
        </div>

        <aside class="about-side" aria-label="联系方式与近况">
          <section class="about-card">
            <h2 class="about-card__title">联系方式</h2>
            <p class="about-card__desc">欢迎交流技术、产品与合作机会，通常会在 24 小时内回复。</p>
            <ul class="contact-list">
              ${author.contacts.map((contact) => {
                const external = contact.href.startsWith('http');
                return `
                <li>
                  <a class="contact-item" href="${escapeHtml(contact.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
                    <span class="contact-icon contact-icon--${escapeHtml(contact.icon)}">${icon(contact.icon, 18)}</span>
                    <span class="contact-info">
                      <span class="contact-label">${escapeHtml(contact.label)}</span>
                      <span class="contact-value">${escapeHtml(contact.value)}</span>
                    </span>
                    ${icon('arrowUpRight', 16)}
                  </a>
                </li>`;
              }).join('')}
            </ul>
          </section>

          <section class="about-card">
            <h2 class="about-card__title">最近在忙</h2>
            <ul class="now-list">
              ${author.now.map((item) => `
              <li>
                <span class="now-label">${escapeHtml(item.label)}</span>
                <span class="now-text">${escapeHtml(item.text)}</span>
              </li>`).join('')}
            </ul>
          </section>

          <section class="about-card about-card--stats">
            <h2 class="about-card__title">关于本站</h2>
            <p class="about-card__desc">纯 HTML / CSS / JavaScript 手写，无框架、无追踪脚本，专注阅读体验。</p>
            <ul class="site-stats">
              <li><strong>${sortedArticles.length}</strong><span>篇文章</span></li>
              <li><strong>${categories.length}</strong><span>个分类</span></li>
              <li><strong>0</strong><span>框架依赖</span></li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  </div>`;
}

function renderNotFoundPage() {
  return `
  <div class="page-enter">
    <div class="container">
      <section class="not-found">
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 class="not-found__title">页面走丢了</h1>
        <p class="not-found__desc">你访问的页面不存在，或者已经被移动。不如回到首页，看看最近写的文章？</p>
        <div class="not-found__actions">
          <a class="btn btn-primary" href="#/">${icon('arrowLeft', 16)} 回到首页</a>
          <a class="btn btn-ghost" href="#/articles">浏览全部文章</a>
        </div>
      </section>
    </div>
  </div>`;
}

/* --------------------------------------------------------------------------
 * 8. 路由与页面控制
 * -------------------------------------------------------------------------- */
const NAV_KEYS = ['home', 'articles', 'about'];
const DEFAULT_TITLE = '翔宇笔记 —— 记录前端、AI 与独立开发';
const DEFAULT_DESC = SITE.description;

let currentRoute = { name: 'home', path: '/' };
let tocHeadings = [];

function parseRoute() {
  const raw = window.location.hash.slice(1); // 去掉开头的 #
  if (!raw || !raw.startsWith('/')) {
    return { name: 'home', path: '/', query: '', category: '' };
  }

  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart || '/';
  const params = new URLSearchParams(queryPart);

  if (path === '/') return { name: 'home', path, query: '', category: '' };
  if (path === '/articles') {
    return {
      name: 'articles',
      path,
      query: params.get('q') || '',
      category: params.get('category') || ''
    };
  }
  if (path === '/about') return { name: 'about', path, query: '', category: '' };

  const match = path.match(/^\/article\/([^/]+)$/);
  if (match) {
    let id = match[1];
    try {
      id = decodeURIComponent(id);
    } catch (err) {
      /* 保留原始 id，交给下方查找并展示 404 */
    }
    return { name: 'article', path, id, query: '', category: '' };
  }

  return { name: 'notFound', path, query: '', category: '' };
}

function setActiveNav(navKey) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const isActive = link.dataset.nav === navKey;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function setMetaDescription(content) {
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', content);
}

function renderApp() {
  const route = parseRoute();
  const pathChanged = route.path !== currentRoute.path;

  const app = document.getElementById('app');
  let html = '';
  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESC;
  let navKey = '';
  let articleToc = [];

  switch (route.name) {
    case 'home':
      html = renderHomePage();
      navKey = 'home';
      break;

    case 'articles': {
      // 忽略不存在的分类，避免脏参数导致空列表
      route.category = categories.some((cat) => cat.name === route.category) ? route.category : '';
      html = renderArticlesPage(route);
      navKey = 'articles';
      const keyword = route.query.trim();
      if (route.category && keyword) title = `${route.category} · 搜索「${keyword}」 | 翔宇笔记`;
      else if (route.category) title = `${route.category} · 全部文章 | 翔宇笔记`;
      else if (keyword) title = `搜索「${keyword}」 | 翔宇笔记`;
      else title = '全部文章 | 翔宇笔记';
      description = `翔宇笔记的全部文章，共 ${sortedArticles.length} 篇，涵盖前端开发、AI 编程、后端与工程化实践。`;
      break;
    }

    case 'article': {
      const article = getArticleById(route.id);
      if (article) {
        const page = renderArticlePage(article);
        html = page.template;
        articleToc = page.toc;
        navKey = 'articles';
        title = `${article.title} | 翔宇笔记`;
        description = getExcerpt(article, 120);
      } else {
        html = renderNotFoundPage();
        navKey = '';
        title = '文章未找到 | 翔宇笔记';
        description = '你访问的文章不存在或已被移动。';
      }
      break;
    }

    case 'about':
      html = renderAboutPage();
      navKey = 'about';
      title = '关于我 | 翔宇笔记';
      description = `关于朱翔宇：${SITE.author.role}。${SITE.author.tagline}`;
      break;

    default:
      html = renderNotFoundPage();
      navKey = '';
      title = '页面未找到 | 翔宇笔记';
      description = '你访问的页面不存在。';
      break;
  }

  app.innerHTML = html;
  setActiveNav(navKey);
  document.title = title;
  setMetaDescription(description);
  // 仅当文章真实存在时才显示阅读进度条
  document.body.classList.toggle('is-article-page', currentRouteIsReadableArticle(route));
  currentRoute = route;

  // 文章页：收集标题位置，用于目录高亮与阅读进度
  if (currentRouteIsReadableArticle(route)) {
    tocHeadings = articleToc
      .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
      .filter((item) => item.el);
  } else {
    tocHeadings = [];
  }

  // 只有路径发生变化时才回到顶部；列表页内切换分类 / 搜索不跳动
  if (pathChanged) {
    window.scrollTo(0, 0);
  }

  resetReadingProgress();
  updateScrollUI();
}

function currentRouteIsReadableArticle(route) {
  return route.name === 'article' && Boolean(getArticleById(route.id));
}

/* --------------------------------------------------------------------------
 * 9. 文章列表页：搜索、筛选与空状态
 * -------------------------------------------------------------------------- */
function syncCategoryUI() {
  const active = listState.category || '';
  const keyword = listState.query.trim();

  document.querySelectorAll('[data-category-link]').forEach((link) => {
    const value = link.dataset.categoryLink || '';
    link.setAttribute('href', buildArticlesHash({ category: value, query: keyword }));
    const isActive = value === active;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

/** 同步列表页大标题与浏览器标题（搜索 / 清空筛选时不重新渲染整页也能保持一致） */
function updateListHeading() {
  const category = listState.category;
  const keyword = listState.query.trim();
  const headingEl = document.getElementById('pageTitle');
  if (headingEl) headingEl.textContent = category ? `${category} · 全部文章` : '全部文章';

  if (category && keyword) document.title = `${category} · 搜索「${keyword}」 | 翔宇笔记`;
  else if (category) document.title = `${category} · 全部文章 | 翔宇笔记`;
  else if (keyword) document.title = `搜索「${keyword}」 | 翔宇笔记`;
  else document.title = '全部文章 | 翔宇笔记';
}

function updateArticleList() {
  const listEl = document.getElementById('articleList');
  if (!listEl) return;

  const filtered = filterArticles(sortedArticles, listState);
  listEl.innerHTML = articleListTemplate(filtered);

  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = getResultText(filtered.length, listState);

  const clearBtn = document.getElementById('clearFilters');
  if (clearBtn) {
    const hasFilter = Boolean(listState.category || listState.query.trim());
    clearBtn.classList.toggle('is-hidden', !hasFilter);
  }

  const clearSearch = document.getElementById('searchClear');
  if (clearSearch) clearSearch.classList.toggle('is-hidden', !listState.query);

  syncCategoryUI();
  updateListHeading();
}

function syncArticlesUrl() {
  const hash = buildArticlesHash({ category: listState.category, query: listState.query.trim() });
  if (window.location.hash === hash) return;
  try {
    window.history.replaceState(null, '', hash);
  } catch (err) {
    /* 某些受限环境下 replaceState 不可用，忽略即可，不影响筛选功能 */
  }
}

function clearSearchInput() {
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  listState.query = '';
  updateArticleList();
  syncArticlesUrl();
  if (input) input.focus();
}

function clearAllFilters() {
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  listState.query = '';
  listState.category = '';
  updateArticleList();
  syncArticlesUrl();
}

/* --------------------------------------------------------------------------
 * 10. 代码复制与轻提示
 * -------------------------------------------------------------------------- */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
}

function copyWithFallback(text) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (err) {
    return false;
  }
}

async function handleCopyCode(button) {
  const block = button.closest('.code-block');
  const codeEl = block ? block.querySelector('code') : null;
  if (!codeEl) return;

  const text = codeEl.textContent;
  let copied = false;

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch (err) {
    copied = false;
  }

  if (!copied) copied = copyWithFallback(text);

  if (copied) {
    button.classList.add('is-copied');
    button.innerHTML = `${icon('check', 15)}<span class="code-copy__text">已复制</span>`;
    showToast('代码已复制到剪贴板');
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(() => {
      button.classList.remove('is-copied');
      button.innerHTML = `${icon('copy', 15)}<span class="code-copy__text">复制</span>`;
    }, 1800);
  } else {
    showToast('复制失败，请手动选择代码后复制');
  }
}

/* --------------------------------------------------------------------------
 * 11. 滚动相关：导航阴影、回到顶部、阅读进度、目录高亮
 * -------------------------------------------------------------------------- */
let scrollTicking = false;

function resetReadingProgress() {
  const bar = document.getElementById('readingProgressBar');
  if (bar) bar.style.transform = 'scaleX(0)';
}

function updateScrollUI() {
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  if (header) header.classList.toggle('is-scrolled', y > 8);
  if (backToTop) backToTop.classList.toggle('is-visible', y > 520);

  if (currentRouteIsReadableArticle(currentRoute)) {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    const bar = document.getElementById('readingProgressBar');
    if (bar) bar.style.transform = `scaleX(${progress})`;

    if (tocHeadings.length) {
      const offset = 132;
      let activeId = '';
      for (const item of tocHeadings) {
        if (item.el.getBoundingClientRect().top <= offset) activeId = item.id;
      }
      // 滚动到底部时，最后一个小节也应高亮
      if (max > 0 && y >= max - 2) activeId = tocHeadings[tocHeadings.length - 1].id;

      document.querySelectorAll('.toc-link').forEach((link) => {
        const isActive = link.dataset.tocTarget === activeId;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }
}

function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    updateScrollUI();
    scrollTicking = false;
  });
}

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function scrollToHeading(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const header = document.getElementById('siteHeader');
  const headerHeight = header ? header.offsetHeight : 68;
  const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 24;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? 'auto' : 'smooth' });

  // 立即给出高亮反馈，随后由滚动监听接管
  document.querySelectorAll('.toc-link').forEach((link) => {
    const isActive = link.dataset.tocTarget === id;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

/* --------------------------------------------------------------------------
 * 12. 事件绑定与初始化
 * -------------------------------------------------------------------------- */
function handleDocumentClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // 复制代码
  const copyBtn = target.closest('[data-copy-code]');
  if (copyBtn) {
    handleCopyCode(copyBtn);
    return;
  }

  // 目录跳转（阻止修改 location.hash，避免干扰哈希路由）
  const tocLink = target.closest('[data-toc-target]');
  if (tocLink) {
    event.preventDefault();
    scrollToHeading(tocLink.dataset.tocTarget);
    return;
  }

  // 清空搜索
  if (target.closest('#searchClear')) {
    clearSearchInput();
    return;
  }

  // 清空全部筛选
  if (target.closest('[data-clear-filters]')) {
    clearAllFilters();
  }
}

function handleDocumentInput(event) {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.id === 'searchInput') {
    listState.query = target.value;
    updateArticleList();
    syncArticlesUrl();
  }
}

function handleDocumentKeydown(event) {
  const target = event.target;
  if (event.isComposing) return; // 中文输入法组词过程中不拦截按键
  if (target instanceof HTMLInputElement && target.id === 'searchInput' && event.key === 'Escape') {
    if (target.value) {
      event.preventDefault();
      clearSearchInput();
    }
  }
}

function init() {
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const backToTop = document.getElementById('backToTop');
  if (backToTop) backToTop.addEventListener('click', scrollToTop);

  // 跳到主要内容（拦截默认行为，避免 #main-content 被当作路由）
  const skipLink = document.getElementById('skipLink');
  if (skipLink) {
    skipLink.addEventListener('click', (event) => {
      event.preventDefault();
      const main = document.getElementById('main-content');
      if (!main) return;
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: 'start' });
    });
  }

  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('input', handleDocumentInput);
  document.addEventListener('keydown', handleDocumentKeydown);

  window.addEventListener('hashchange', renderApp);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // 首次渲染；若地址栏没有哈希，统一成 #/ 便于复制分享
  if (!window.location.hash) {
    try {
      window.history.replaceState(null, '', '#/');
    } catch (err) {
      /* 忽略 */
    }
  }
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
