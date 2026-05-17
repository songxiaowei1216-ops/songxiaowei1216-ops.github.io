# 宋晓伟 · 作品集网站

技术栈：Astro + GitHub Pages

## 快速开始

```bash
# 安装依赖
npm install

# 本地预览（http://localhost:4321）
npm run dev

# 打包构建
npm run build
```

## 上线步骤（GitHub Pages）

1. 去 https://github.com 注册账号
2. 新建仓库，名称设为 `YOUR_USERNAME.github.io`
3. 修改 `astro.config.mjs` 里的 `site` 字段为你的 GitHub 用户名
4. 把整个文件夹 push 到仓库 main 分支
5. 在仓库 Settings → Pages → Source 选择 `GitHub Actions`
6. 等待自动部署（约 2-3 分钟），访问 `https://YOUR_USERNAME.github.io`

## 目录结构

```
src/
  pages/
    index.astro          ← 首页
    work/                ← 各项目详情页（后续添加）
  components/
    Nav.astro            ← 导航栏
    ProjectCard.astro    ← 项目卡片
  data/
    projects.ts          ← 所有项目数据（在这里更新内容）
  layouts/
    Base.astro           ← HTML基础模板
  styles/
    global.css           ← 全局设计系统
public/
  favicon.svg
  resume.pdf             ← 把你的简历PDF放这里
```

## 添加新项目

只需在 `src/data/projects.ts` 里添加一个对象即可，字段说明：

- `tier`: `'core'` 核心案例 / `'secondary'` 辅助案例 / `'lab'` 实验室 / `'light'` 轻量展示
- `status`: `'live'` 已上线 / `'wip'` 进行中 / `'research'` 研究项目
- `hasDemo`: 是否有交互 Demo
