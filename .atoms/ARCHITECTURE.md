---
last_updated: 2026-11-29T08:43:33Z
---

# Architecture Design

## System Overview
复刻并修复 Atoms 中文首页的纯前端站点（app/frontend），包含首页和站内注册中转页 /register，没有后端。

## Tech Stack
React 18 + Vite 5 + JSX、Tailwind 3、lucide-react、react-router-dom、posthog-js。

## Module Design
| Module | Responsibility | Key Files |
|--------|---------------|-----------|
| 内容 | 全部中文文案、套餐、FAQ、智能体数据（统一术语） | src/content/site.js, images.js |
| 链接 | 注册/登录/外链，?prompt= 带参 | src/lib/links.js |
| 埋点 | 广告脚本页面加载即加载；PostHog 用户同意后才初始化 | src/lib/analytics.js, components/CookieBanner.jsx |
| 页面 | 首页区块组件、注册中转页 | src/components/*, src/pages/* |

## Tech Decisions
| Decision | Choice | Rationale |
|----------|--------|-----------|
| 广告脚本 | 与原站一致，启动时 async 加载，ID 读 VITE_* 环境变量 | 用户要求广告与原站保持一致 |
| 注册 | 站内 /register 展示需求，再跳 Atoms 官方注册 | 不自建账号系统 |

## File Tree Plan
src/{App.jsx, main.jsx, content/, lib/, components/, pages/Home.jsx, pages/Register.jsx}

## Implementation Guide
新增文案只改 site.js；新用户按钮统一使用 registerPath(prompt)。

