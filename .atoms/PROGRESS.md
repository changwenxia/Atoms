---
last_updated: 2026-11-29T08:43:33Z
---

# Requirements & Progress

## Requirements Overview

## User Stories

## Task Breakdown
| ID | Task | Assignee | Status | Deps |
|----|------|----------|--------|------|
| 1 | 内容数据、链接、埋点模块 | Alex | done | - |
| 2 | 首页全部区块 + 注册页 + 响应式 | Alex | done | 1 |
| 3 | 校验：lint + build | Alex | done | 2 |
| 4 | 校验：界面检查 | Alex | done | 3 |

## Progress Log
- 模板初始化在 /workspace/app/frontend；用户要求移到本地桌面——无法访问本地，已告知通过 Share > Export 导出。
- 首页 + /register 完成，lint/build/UI 检查通过；PostHog 改为同意后动态加载（首屏 JS gzip 212KB→79KB）。
- 15 张图转 WebP 存 public/assets（约 20MB→786KB，脚本 scripts/optimize_images.py），lint/build 通过。
- 接入 Atoms 云（backend-only，READY）：/auth/callback 登录回调、Header 登录/退出、登录前需求暂存并在回站后带回 /register；全站改深色主题 + 柔和焦点光晕；预览改为 /workspace/app 全栈启动，lint/build/UI 检查通过。桌面迁移无法执行（无本地访问）。
- GitHub 推送待用户配置 GITHUB_TOKEN（目标 changwenxia/Atoms master，仓库为空）。
- 多语言（中/英）：文案拆到 content/zh.js、en.js，lib/i18n.jsx 负责切换（优先 ?lang=，其次本地保存的选择，默认中文），导航和页脚可切换，外链按语言跳转；lint/build/UI 检查通过。


- 倒计时横幅重做（渐变背景/方框数字/秒数动画/立即享优惠按钮），横幅与导航一起吸顶；lint/build 与页面检查通过
- 路由改为 /:lang/homepage、/:lang/register，/ 与旧地址自动跳转，语言切换同步网址；lint/build 与页面检查通过
