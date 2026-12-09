<div align="center">
  <a href="https://pickbits.mayplay.app/">
    <img src="./assets/logo.svg" alt="PICKBITS 拾点 Logo" width="72" />
  </a>
  <h1>PICKBITS 拾点</h1>
  <p>
    <strong>精选视觉与界面风格库 + 开源 AI 反模板脸设计 Skill</strong><br />
    拒绝千篇一律的 AI 模板 UI 与空洞生图词——在线体验 400+ 套成体系风格与交互 Live Demo，在你的 AI Coding Agent 里一键套用量化设计规范、Design Tokens 与 Prompt。
  </p>

  <p>
    <a href="https://pickbits.mayplay.app/"><img src="https://img.shields.io/badge/在线网站-pickbits.mayplay.app-1E82FF?style=flat-square" alt="在线网站" /></a>
    <a href="./showcase/README.md"><img src="https://img.shields.io/badge/线上精选-45_套-FE5E8C?style=flat-square" alt="线上精选 45 套" /></a>
    <a href="./catalog/index.json"><img src="https://img.shields.io/badge/公开收录-400%2B-141417?style=flat-square" alt="400+ 风格" /></a>
    <a href="./skills/pickbits/SKILL.md"><img src="https://img.shields.io/badge/Agent_Skill-Claude_%7C_Cursor_%7C_Codex_%7C_AGY-DFFC45?style=flat-square&labelColor=141417" alt="Agent Skill" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/开源协议-MIT_%2B_CC0-2ea44f?style=flat-square" alt="MIT + CC0" /></a>
  </p>

  <p>
    <a href="./README.md">English</a> · <strong>简体中文</strong> · <a href="https://pickbits.mayplay.app/">访问 PICKBITS 官网 ↗</a> · <a href="./showcase/README.md">全部 45 套线上精选</a>
  </p>
</div>

<p align="center">
  <a href="https://pickbits.mayplay.app/">
    <img src="./assets/hero-collage.png" alt="PICKBITS 线上精选风格拼图墙" width="100%" />
  </a>
</p>

---

## 为什么做 PICKBITS？

让 AI 写一个「现代简约界面」或画一张「高级感海报」，它几乎总会回落到同一套均值模板：16px 圆角白卡、系统默认字体、千篇一律的吸顶导航 + 底部 Tabbar、完全相同的弹性悬停，以及堆砌「精致、高级、极简」的无效提示词。

**PICKBITS 拾点**从两层解决这个问题：

1. **精选视觉与界面风格库（[pickbits.mayplay.app](https://pickbits.mayplay.app/)）**：覆盖 **网页与小程序 UI（`web`）**、**生图视觉（`image`）** 与 **手机壁纸（`wallpaper`）** 三大载体、**400+ 套**成体系风格；每套界面均支持在线 **交互体验（Live Demo）** 与一键复制完整复刻指令。
2. **开源 AI 设计方法论 & Agent Skill（`skills/pickbits/`）**：开源我们在实战中沉淀的 **8 维度量化风格档案**、**反 AI 默认审美清单**、**三段式可执行 UI Prompt 规范** 以及 **零依赖只读 CLI**，让 Claude Code、Cursor、Codex、Antigravity 可以直接检索线上风格、提取 `tokens.css` 并高保真落地到你的项目技术栈。

---

## 30 秒上手

### 方式一：直接逛官网，挑风格、看交互、一键复制

- **网页 & 小程序 UI（47+ 套可交互 Live Demo）** → [pickbits.mayplay.app/#/?carrier=web](https://pickbits.mayplay.app/#/?carrier=web)
- **视觉 & 生图风格（205+ 套成组风格与 Prompt）** → [pickbits.mayplay.app/#/?carrier=image](https://pickbits.mayplay.app/#/?carrier=image)
- **手机锁屏壁纸（150+ 套锁屏留白构图与 Prompt）** → [pickbits.mayplay.app/#/?carrier=wallpaper](https://pickbits.mayplay.app/#/?carrier=wallpaper)

### 方式二：安装 PICKBITS Agent Skill 到你的 AI 工具

```bash
# 一键安装（兼容 Claude Code / Cursor / Codex / Antigravity 等）
npx skills add mayplay-hu/pickbits
```

也可以直接把本仓库的 [`skills/pickbits`](./skills/pickbits) 文件夹复制到你的 Agent 技能目录（例如 `.claude/skills/pickbits/`、`.cursor/skills/pickbits/` 或 `.agents/skills/pickbits/`）。

装好后直接用自然语言指挥 Agent：

> 「去 PICKBITS 里搜 2 套适合精品咖啡或日式餐饮的暗色界面风格，给我看色板和 Live Demo 链接，我选完后你把它的 Design Tokens 套用到我的 Next.js 页面里。」
>
> 「按照 PICKBITS 的 8 维度风格档案和反默认清单，帮我把当前后台首页重构成辨识度更高的编辑部风格，不要出现模板脸。」
>
> 「拉取 PICKBITS 条目 `st-052f21ec-9362-48db-95cd-e50be5c10dcc` 的 `tokens.css`，把它的黑曜石与暖米纸视觉体系迁移到我们的 React 预约页。」

### 方式三：直接用零依赖 CLI 拉取风格（Node 18+，无需 `npm install`）

```bash
# 查看精选网页 / 小程序风格
node skills/pickbits/scripts/pickbits.mjs featured --carrier web --limit 7

# 按关键词检索公开风格（web | image | wallpaper）
node skills/pickbits/scripts/pickbits.mjs search "nordic" --carrier web
node skills/pickbits/scripts/pickbits.mjs search "水豚" --carrier wallpaper

# 直接提取 tokens.css，或导出完整风格参考包到本地目录
node skills/pickbits/scripts/pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --section tokens
node skills/pickbits/scripts/pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --out ./koji-ref
```

---

## 全部线上精选风格（`showcase/` · 45 套 `✦ 精选`）

以下为 [pickbits.mayplay.app](https://pickbits.mayplay.app/) 线上全部 **45 套 `✦ 精选`** 风格实时同步结果，每套均包含本地预览图、色板、完整 Prompt（界面类另含提取好的 `tokens.css`）。

<!-- FEATURED_GALLERY_START -->
### 网页 & 小程序 UI 精选（`web` · 7 套）

|   |   |   |   |
| :---: | :---: | :---: | :---: |
| <a href="./showcase/web/st-5c03c3f6-8146-42a2-891b-684661da45a1/README.md"><img src="./showcase/web/st-5c03c3f6-8146-42a2-891b-684661da45a1/cover.webp" width="170" alt="Duskside · Evening Dream &amp; Gratitude Diary" /></a><br><strong><a href="./showcase/web/st-5c03c3f6-8146-42a2-891b-684661da45a1/README.md">Duskside · Evening Dream &amp; Gratitude Diary</a></strong><br><sub>`#db9cd6` `#f3eae3` `#dfb0d7`</sub><br>[tokens.css](./showcase/web/st-5c03c3f6-8146-42a2-891b-684661da45a1/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-5c03c3f6-8146-42a2-891b-684661da45a1?carrier=web) | <a href="./showcase/web/st-052f21ec-9362-48db-95cd-e50be5c10dcc/README.md"><img src="./showcase/web/st-052f21ec-9362-48db-95cd-e50be5c10dcc/cover.webp" width="170" alt="Kōji · Modern Japanese Hearth" /></a><br><strong><a href="./showcase/web/st-052f21ec-9362-48db-95cd-e50be5c10dcc/README.md">Kōji · Modern Japanese Hearth</a></strong><br><sub>`#120b06` `#f2eee4` `#472a1b`</sub><br>[tokens.css](./showcase/web/st-052f21ec-9362-48db-95cd-e50be5c10dcc/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-052f21ec-9362-48db-95cd-e50be5c10dcc?carrier=web) | <a href="./showcase/web/st-defc87d9-d05c-44f4-981d-66a19617e464/README.md"><img src="./showcase/web/st-defc87d9-d05c-44f4-981d-66a19617e464/cover.webp" width="170" alt="Soda Craft · Botanical Craft Sodas" /></a><br><strong><a href="./showcase/web/st-defc87d9-d05c-44f4-981d-66a19617e464/README.md">Soda Craft · Botanical Craft Sodas</a></strong><br><sub>`#f9f9f9` `#f0cd4e` `#926b3d`</sub><br>[tokens.css](./showcase/web/st-defc87d9-d05c-44f4-981d-66a19617e464/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-defc87d9-d05c-44f4-981d-66a19617e464?carrier=web) | <a href="./showcase/web/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/README.md"><img src="./showcase/web/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/cover.webp" width="170" alt="Sorbia · Sorbetto &amp; Botanical Spritz" /></a><br><strong><a href="./showcase/web/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/README.md">Sorbia · Sorbetto &amp; Botanical Spritz</a></strong><br><sub>`#f2f2f0` `#792a2e` `#abac9e`</sub><br>[tokens.css](./showcase/web/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3?carrier=web) |
| <a href="./showcase/web/st-10a51e89-5b25-4ef8-aba9-644d979a2867/README.md"><img src="./showcase/web/st-10a51e89-5b25-4ef8-aba9-644d979a2867/cover.webp" width="170" alt="Fjordline · Nordic Cabin Booking" /></a><br><strong><a href="./showcase/web/st-10a51e89-5b25-4ef8-aba9-644d979a2867/README.md">Fjordline · Nordic Cabin Booking</a></strong><br><sub>`#edeee9` `#b3b9b4` `#5d594e`</sub><br>[tokens.css](./showcase/web/st-10a51e89-5b25-4ef8-aba9-644d979a2867/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-10a51e89-5b25-4ef8-aba9-644d979a2867?carrier=web) | <a href="./showcase/web/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/README.md"><img src="./showcase/web/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/cover.webp" width="170" alt="Harbor Post · Coastal Airship &amp; Sea-Mail Arcade" /></a><br><strong><a href="./showcase/web/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/README.md">Harbor Post · Coastal Airship &amp; Sea-Mail Arcade</a></strong><br><sub>`#f1f1f2` `#fbfcfb` `#4450b4`</sub><br>[tokens.css](./showcase/web/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2?carrier=web) | <a href="./showcase/web/st-a7b5676c-d602-4b85-b598-ab722d7b777c/README.md"><img src="./showcase/web/st-a7b5676c-d602-4b85-b598-ab722d7b777c/cover.webp" width="170" alt="DoodleFox · Daily Sketch Club" /></a><br><strong><a href="./showcase/web/st-a7b5676c-d602-4b85-b598-ab722d7b777c/README.md">DoodleFox · Daily Sketch Club</a></strong><br><sub>`#fffefa` `#aad8e9` `#f5f6f3`</sub><br>[tokens.css](./showcase/web/st-a7b5676c-d602-4b85-b598-ab722d7b777c/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-a7b5676c-d602-4b85-b598-ab722d7b777c?carrier=web) |  |

### 视觉 & 生图风格精选（`image` · 23 套）

|   |   |   |   |
| :---: | :---: | :---: | :---: |
| <a href="./showcase/image/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2/README.md"><img src="./showcase/image/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2/cover.webp" width="170" alt="真人实拍手势握持3D潮玩合成展板" /></a><br><strong><a href="./showcase/image/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2/README.md">真人实拍手势握持3D潮玩合成展板</a></strong><br><sub>`#ffffff` `#2563eb` `#ef4444`</sub><br>[prompt.md](./showcase/image/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2?carrier=image) | <a href="./showcase/image/st-07b5b540-2215-455c-b3e8-03c6577f25c0/README.md"><img src="./showcase/image/st-07b5b540-2215-455c-b3e8-03c6577f25c0/cover.webp" width="170" alt="纯白底立体拼图与木格微缩收纳展板" /></a><br><strong><a href="./showcase/image/st-07b5b540-2215-455c-b3e8-03c6577f25c0/README.md">纯白底立体拼图与木格微缩收纳展板</a></strong><br><sub>`#ffffff` `#ff6b1a` `#3b82f6`</sub><br>[prompt.md](./showcase/image/st-07b5b540-2215-455c-b3e8-03c6577f25c0/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-07b5b540-2215-455c-b3e8-03c6577f25c0?carrier=image) | <a href="./showcase/image/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b/README.md"><img src="./showcase/image/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b/cover.webp" width="170" alt="酸绿白格复古小票打印机夏日桌面板" /></a><br><strong><a href="./showcase/image/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b/README.md">酸绿白格复古小票打印机夏日桌面板</a></strong><br><sub>`#8bff5c` `#ffffff` `#ff7a00`</sub><br>[prompt.md](./showcase/image/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b?carrier=image) | <a href="./showcase/image/st-59cc0426-22c2-4b1c-a3ea-8d7195e39937/README.md"><img src="./showcase/image/st-59cc0426-22c2-4b1c-a3ea-8d7195e39937/cover.webp" width="170" alt="电紫底涂鸦彩带连笔萌猫窥探标" /></a><br><strong><a href="./showcase/image/st-59cc0426-22c2-4b1c-a3ea-8d7195e39937/README.md">电紫底涂鸦彩带连笔萌猫窥探标</a></strong><br><sub>`#7e1bff` `#ffffff` `#121212`</sub><br>[prompt.md](./showcase/image/st-59cc0426-22c2-4b1c-a3ea-8d7195e39937/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-59cc0426-22c2-4b1c-a3ea-8d7195e39937?carrier=image) |
| <a href="./showcase/image/st-0a97b035-f075-4155-a8d0-3bad1e658cec/README.md"><img src="./showcase/image/st-0a97b035-f075-4155-a8d0-3bad1e658cec/cover.webp" width="170" alt="芭比热粉彩虹同心环弹跳漫画字标" /></a><br><strong><a href="./showcase/image/st-0a97b035-f075-4155-a8d0-3bad1e658cec/README.md">芭比热粉彩虹同心环弹跳漫画字标</a></strong><br><sub>`#f73b82` `#fff6dc` `#141414`</sub><br>[prompt.md](./showcase/image/st-0a97b035-f075-4155-a8d0-3bad1e658cec/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-0a97b035-f075-4155-a8d0-3bad1e658cec?carrier=image) | <a href="./showcase/image/st-1bd674bc-4d1b-4deb-a205-7fcc311694d7/README.md"><img src="./showcase/image/st-1bd674bc-4d1b-4deb-a205-7fcc311694d7/cover.webp" width="170" alt="明黄底圆润波普手写中文圆章标" /></a><br><strong><a href="./showcase/image/st-1bd674bc-4d1b-4deb-a205-7fcc311694d7/README.md">明黄底圆润波普手写中文圆章标</a></strong><br><sub>`#ffe619` `#ffffff` `#ff9900`</sub><br>[prompt.md](./showcase/image/st-1bd674bc-4d1b-4deb-a205-7fcc311694d7/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-1bd674bc-4d1b-4deb-a205-7fcc311694d7?carrier=image) | <a href="./showcase/image/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b/README.md"><img src="./showcase/image/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b/cover.webp" width="170" alt="紫黄街头涂鸦3D萌童IP世界观" /></a><br><strong><a href="./showcase/image/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b/README.md">紫黄街头涂鸦3D萌童IP世界观</a></strong><br><sub>`#7c3aed` `#facc15` `#ffffff`</sub><br>[prompt.md](./showcase/image/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b?carrier=image) | <a href="./showcase/image/st-ea7bd50a-6708-4c8d-b0c6-99c7bdbd8523/README.md"><img src="./showcase/image/st-ea7bd50a-6708-4c8d-b0c6-99c7bdbd8523/cover.webp" width="170" alt="潮流BJD人偶通缉令街头画报" /></a><br><strong><a href="./showcase/image/st-ea7bd50a-6708-4c8d-b0c6-99c7bdbd8523/README.md">潮流BJD人偶通缉令街头画报</a></strong><br><sub>`#eae7e1` `#1b1918` `#b93b2b`</sub><br>[prompt.md](./showcase/image/st-ea7bd50a-6708-4c8d-b0c6-99c7bdbd8523/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-ea7bd50a-6708-4c8d-b0c6-99c7bdbd8523?carrier=image) |
| <a href="./showcase/image/st-0efffb5b-7e93-42ea-bd30-7f37b0b8de1a/README.md"><img src="./showcase/image/st-0efffb5b-7e93-42ea-bd30-7f37b0b8de1a/cover.webp" width="170" alt="薄荷珊瑚分栏孪生丧萌盲盒人偶" /></a><br><strong><a href="./showcase/image/st-0efffb5b-7e93-42ea-bd30-7f37b0b8de1a/README.md">薄荷珊瑚分栏孪生丧萌盲盒人偶</a></strong><br><sub>`#2a9d8f` `#e76f51` `#1f2937`</sub><br>[prompt.md](./showcase/image/st-0efffb5b-7e93-42ea-bd30-7f37b0b8de1a/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-0efffb5b-7e93-42ea-bd30-7f37b0b8de1a?carrier=image) | <a href="./showcase/image/ig-graph-colorful-bento/README.md"><img src="./showcase/image/ig-graph-colorful-bento/cover.webp" width="170" alt="亮蓝明黄积木产品 Bento 网页" /></a><br><strong><a href="./showcase/image/ig-graph-colorful-bento/README.md">亮蓝明黄积木产品 Bento 网页</a></strong><br><sub>`#123cdb` `#f8dd0c` `#ee3c29`</sub><br>[prompt.md](./showcase/image/ig-graph-colorful-bento/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/ig-graph-colorful-bento?carrier=image) | <a href="./showcase/image/ig-graph-blue-resume/README.md"><img src="./showcase/image/ig-graph-blue-resume/cover.webp" width="170" alt="亮蓝斜纹黑卡履历网页" /></a><br><strong><a href="./showcase/image/ig-graph-blue-resume/README.md">亮蓝斜纹黑卡履历网页</a></strong><br><sub>`#0647f8` `#141518` `#fff1e3`</sub><br>[prompt.md](./showcase/image/ig-graph-blue-resume/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/ig-graph-blue-resume?carrier=image) | <a href="./showcase/image/ig-graph-neon-wireframe/README.md"><img src="./showcase/image/ig-graph-neon-wireframe/cover.webp" width="170" alt="荧光青柠网格人物作品集" /></a><br><strong><a href="./showcase/image/ig-graph-neon-wireframe/README.md">荧光青柠网格人物作品集</a></strong><br><sub>`#c5fa25` `#142012` `#2359ed`</sub><br>[prompt.md](./showcase/image/ig-graph-neon-wireframe/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/ig-graph-neon-wireframe?carrier=image) |
| <a href="./showcase/image/ig-graph-spark/README.md"><img src="./showcase/image/ig-graph-spark/cover.webp" width="170" alt="奶油纸多彩贴纸粗野网页" /></a><br><strong><a href="./showcase/image/ig-graph-spark/README.md">奶油纸多彩贴纸粗野网页</a></strong><br><sub>`#f8f6ee` `#141417` `#1847eb`</sub><br>[prompt.md](./showcase/image/ig-graph-spark/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/ig-graph-spark?carrier=image) | <a href="./showcase/image/st-54a45af9-732f-4bb3-b4dd-179a17d375c2/README.md"><img src="./showcase/image/st-54a45af9-732f-4bb3-b4dd-179a17d375c2/cover.webp" width="170" alt="钴蓝网格项目陈列网页" /></a><br><strong><a href="./showcase/image/st-54a45af9-732f-4bb3-b4dd-179a17d375c2/README.md">钴蓝网格项目陈列网页</a></strong><br><sub>`#1849fa` `#fff7e5` `#151121`</sub><br>[prompt.md](./showcase/image/st-54a45af9-732f-4bb3-b4dd-179a17d375c2/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-54a45af9-732f-4bb3-b4dd-179a17d375c2?carrier=image) | <a href="./showcase/image/st-31872a36-828e-4f9a-b5c0-7232e66dbc3c/README.md"><img src="./showcase/image/st-31872a36-828e-4f9a-b5c0-7232e66dbc3c/cover.webp" width="170" alt="亮紫网格粉卡联系网页" /></a><br><strong><a href="./showcase/image/st-31872a36-828e-4f9a-b5c0-7232e66dbc3c/README.md">亮紫网格粉卡联系网页</a></strong><br><sub>`#8b2bef` `#f1acd8` `#151117`</sub><br>[prompt.md](./showcase/image/st-31872a36-828e-4f9a-b5c0-7232e66dbc3c/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-31872a36-828e-4f9a-b5c0-7232e66dbc3c?carrier=image) | <a href="./showcase/image/st-b2d512a6-cec4-4dfa-836f-864b227cf772/README.md"><img src="./showcase/image/st-b2d512a6-cec4-4dfa-836f-864b227cf772/cover.webp" width="170" alt="淡紫酸柠糖果品牌 Bento 网页" /></a><br><strong><a href="./showcase/image/st-b2d512a6-cec4-4dfa-836f-864b227cf772/README.md">淡紫酸柠糖果品牌 Bento 网页</a></strong><br><sub>`#cdb6f1` `#e1f64b` `#ffa778`</sub><br>[prompt.md](./showcase/image/st-b2d512a6-cec4-4dfa-836f-864b227cf772/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-b2d512a6-cec4-4dfa-836f-864b227cf772?carrier=image) |
| <a href="./showcase/image/ig-graph-scrapbook-portfolio/README.md"><img src="./showcase/image/ig-graph-scrapbook-portfolio/cover.webp" width="170" alt="粉蓝旧纸拼贴作品集" /></a><br><strong><a href="./showcase/image/ig-graph-scrapbook-portfolio/README.md">粉蓝旧纸拼贴作品集</a></strong><br><sub>`#b9c1df` `#d7c9df` `#f8e7d9`</sub><br>[prompt.md](./showcase/image/ig-graph-scrapbook-portfolio/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/ig-graph-scrapbook-portfolio?carrier=image) | <a href="./showcase/image/st-2d3b6cfb-e830-4bbd-bd58-efbf522757f0/README.md"><img src="./showcase/image/st-2d3b6cfb-e830-4bbd-bd58-efbf522757f0/cover.webp" width="170" alt="蜜桃粉彩铅角色手账" /></a><br><strong><a href="./showcase/image/st-2d3b6cfb-e830-4bbd-bd58-efbf522757f0/README.md">蜜桃粉彩铅角色手账</a></strong><br><sub>`#f8d6cc` `#f8e9bc` `#d6a472`</sub><br>[prompt.md](./showcase/image/st-2d3b6cfb-e830-4bbd-bd58-efbf522757f0/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-2d3b6cfb-e830-4bbd-bd58-efbf522757f0?carrier=image) | <a href="./showcase/image/st-ab49a169-4823-4adc-9657-23cba107f0e1/README.md"><img src="./showcase/image/st-ab49a169-4823-4adc-9657-23cba107f0e1/cover.webp" width="170" alt="暖白朱红斜字照片拼贴" /></a><br><strong><a href="./showcase/image/st-ab49a169-4823-4adc-9657-23cba107f0e1/README.md">暖白朱红斜字照片拼贴</a></strong><br><sub>`#f7eee2` `#c11229` `#191713`</sub><br>[prompt.md](./showcase/image/st-ab49a169-4823-4adc-9657-23cba107f0e1/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-ab49a169-4823-4adc-9657-23cba107f0e1?carrier=image) | <a href="./showcase/image/st-86b30273-ae69-4f1f-92f3-b9e04f572854/README.md"><img src="./showcase/image/st-86b30273-ae69-4f1f-92f3-b9e04f572854/cover.webp" width="170" alt="暖白靛蓝邮票照片拼贴" /></a><br><strong><a href="./showcase/image/st-86b30273-ae69-4f1f-92f3-b9e04f572854/README.md">暖白靛蓝邮票照片拼贴</a></strong><br><sub>`#faf6ed` `#104467` `#4e8bb8`</sub><br>[prompt.md](./showcase/image/st-86b30273-ae69-4f1f-92f3-b9e04f572854/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-86b30273-ae69-4f1f-92f3-b9e04f572854?carrier=image) |
| <a href="./showcase/image/st-c1bd3bb5-9a08-43e5-a4d2-7c9583d178c1/README.md"><img src="./showcase/image/st-c1bd3bb5-9a08-43e5-a4d2-7c9583d178c1/cover.webp" width="170" alt="可可棕烘焙菜单" /></a><br><strong><a href="./showcase/image/st-c1bd3bb5-9a08-43e5-a4d2-7c9583d178c1/README.md">可可棕烘焙菜单</a></strong><br><sub>`#352017` `#f8e4c0` `#bd5623`</sub><br>[prompt.md](./showcase/image/st-c1bd3bb5-9a08-43e5-a4d2-7c9583d178c1/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-c1bd3bb5-9a08-43e5-a4d2-7c9583d178c1?carrier=image) | <a href="./showcase/image/st-a79804a9-a0a9-4598-a73b-0741fa15bafc/README.md"><img src="./showcase/image/st-a79804a9-a0a9-4598-a73b-0741fa15bafc/cover.webp" width="170" alt="淡麻黄与橄榄绿照片手帐" /></a><br><strong><a href="./showcase/image/st-a79804a9-a0a9-4598-a73b-0741fa15bafc/README.md">淡麻黄与橄榄绿照片手帐</a></strong><br><sub>`#eee5cb` `#9a9862` `#423929`</sub><br>[prompt.md](./showcase/image/st-a79804a9-a0a9-4598-a73b-0741fa15bafc/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-a79804a9-a0a9-4598-a73b-0741fa15bafc?carrier=image) | <a href="./showcase/image/st-bd4ceb5f-39f2-45ef-856e-eada218ee195/README.md"><img src="./showcase/image/st-bd4ceb5f-39f2-45ef-856e-eada218ee195/cover.webp" width="170" alt="莓粉写真工作室拼贴" /></a><br><strong><a href="./showcase/image/st-bd4ceb5f-39f2-45ef-856e-eada218ee195/README.md">莓粉写真工作室拼贴</a></strong><br><sub>`#f3a7bb` `#e84578` `#fff3ed`</sub><br>[prompt.md](./showcase/image/st-bd4ceb5f-39f2-45ef-856e-eada218ee195/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-bd4ceb5f-39f2-45ef-856e-eada218ee195?carrier=image) |  |

### 手机壁纸精选（`wallpaper` · 15 套）

|   |   |   |   |
| :---: | :---: | :---: | :---: |
| <a href="./showcase/wallpaper/st-5d64ece0-0092-454b-8b63-419b537c3a7b/README.md"><img src="./showcase/wallpaper/st-5d64ece0-0092-454b-8b63-419b537c3a7b/cover.webp" width="170" alt="樱桃妹妹 夏日治愈大留白漫画" /></a><br><strong><a href="./showcase/wallpaper/st-5d64ece0-0092-454b-8b63-419b537c3a7b/README.md">樱桃妹妹 夏日治愈大留白漫画</a></strong><br><sub>`#fdfbf7` `#8ecae6` `#e76f51`</sub><br>[prompt.md](./showcase/wallpaper/st-5d64ece0-0092-454b-8b63-419b537c3a7b/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-5d64ece0-0092-454b-8b63-419b537c3a7b?carrier=wallpaper) | <a href="./showcase/wallpaper/st-2c60324d-ec97-436a-81ec-178b0e1d27bb/README.md"><img src="./showcase/wallpaper/st-2c60324d-ec97-436a-81ec-178b0e1d27bb/cover.webp" width="170" alt="红裙海浪小鱼妹 日系治愈大留白" /></a><br><strong><a href="./showcase/wallpaper/st-2c60324d-ec97-436a-81ec-178b0e1d27bb/README.md">红裙海浪小鱼妹 日系治愈大留白</a></strong><br><sub>`#fdfbf6` `#56b4d3` `#e84a5f`</sub><br>[prompt.md](./showcase/wallpaper/st-2c60324d-ec97-436a-81ec-178b0e1d27bb/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-2c60324d-ec97-436a-81ec-178b0e1d27bb?carrier=wallpaper) | <a href="./showcase/wallpaper/st-d3533700-b485-429e-8cc4-c1dfff25a634/README.md"><img src="./showcase/wallpaper/st-d3533700-b485-429e-8cc4-c1dfff25a634/cover.webp" width="170" alt="魔卡樱花少女 · 春日治愈大留白" /></a><br><strong><a href="./showcase/wallpaper/st-d3533700-b485-429e-8cc4-c1dfff25a634/README.md">魔卡樱花少女 · 春日治愈大留白</a></strong><br><sub>`#fff9fb` `#f9b4c8` `#93c5fd`</sub><br>[prompt.md](./showcase/wallpaper/st-d3533700-b485-429e-8cc4-c1dfff25a634/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-d3533700-b485-429e-8cc4-c1dfff25a634?carrier=wallpaper) | <a href="./showcase/wallpaper/st-ef0c4551-7a38-4f0b-b79a-3d52713e6d2e/README.md"><img src="./showcase/wallpaper/st-ef0c4551-7a38-4f0b-b79a-3d52713e6d2e/cover.webp" width="170" alt="卡皮巴拉 马卡龙情绪分区色块" /></a><br><strong><a href="./showcase/wallpaper/st-ef0c4551-7a38-4f0b-b79a-3d52713e6d2e/README.md">卡皮巴拉 马卡龙情绪分区色块</a></strong><br><sub>`#fbf6ec` `#5ba4a4` `#f3a35c`</sub><br>[prompt.md](./showcase/wallpaper/st-ef0c4551-7a38-4f0b-b79a-3d52713e6d2e/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-ef0c4551-7a38-4f0b-b79a-3d52713e6d2e?carrier=wallpaper) |
| <a href="./showcase/wallpaper/st-c5b01498-eaf1-43d2-92bd-bf3f1efce480/README.md"><img src="./showcase/wallpaper/st-c5b01498-eaf1-43d2-92bd-bf3f1efce480/cover.webp" width="170" alt="海贼王 · 蓝鼻萌鹿乔巴羊毛毡微缩" /></a><br><strong><a href="./showcase/wallpaper/st-c5b01498-eaf1-43d2-92bd-bf3f1efce480/README.md">海贼王 · 蓝鼻萌鹿乔巴羊毛毡微缩</a></strong><br><sub>`#f7d6e2` `#f08ca8` `#8d5b4c`</sub><br>[prompt.md](./showcase/wallpaper/st-c5b01498-eaf1-43d2-92bd-bf3f1efce480/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-c5b01498-eaf1-43d2-92bd-bf3f1efce480?carrier=wallpaper) | <a href="./showcase/wallpaper/st-f38770e0-df10-4283-8ce7-6fa0159e9895/README.md"><img src="./showcase/wallpaper/st-f38770e0-df10-4283-8ce7-6fa0159e9895/cover.webp" width="170" alt="海贼王 · 萌鹿船医 3D 盲盒手办" /></a><br><strong><a href="./showcase/wallpaper/st-f38770e0-df10-4283-8ce7-6fa0159e9895/README.md">海贼王 · 萌鹿船医 3D 盲盒手办</a></strong><br><sub>`#faf2ee` `#f08ca8` `#8d5b4c`</sub><br>[prompt.md](./showcase/wallpaper/st-f38770e0-df10-4283-8ce7-6fa0159e9895/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-f38770e0-df10-4283-8ce7-6fa0159e9895?carrier=wallpaper) | <a href="./showcase/wallpaper/st-a8b5618e-3750-4ac9-a050-17d3b168c013/README.md"><img src="./showcase/wallpaper/st-a8b5618e-3750-4ac9-a050-17d3b168c013/cover.webp" width="170" alt="狐兔最佳拍档 · 3D 软萌盲盒手办" /></a><br><strong><a href="./showcase/wallpaper/st-a8b5618e-3750-4ac9-a050-17d3b168c013/README.md">狐兔最佳拍档 · 3D 软萌盲盒手办</a></strong><br><sub>`#f5f2ea` `#e07a38` `#7fa6c4`</sub><br>[prompt.md](./showcase/wallpaper/st-a8b5618e-3750-4ac9-a050-17d3b168c013/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-a8b5618e-3750-4ac9-a050-17d3b168c013?carrier=wallpaper) | <a href="./showcase/wallpaper/st-567246a6-5f2b-4ec9-8ea4-8bd7b9dc5f15/README.md"><img src="./showcase/wallpaper/st-567246a6-5f2b-4ec9-8ea4-8bd7b9dc5f15/cover.webp" width="170" alt="海贼王 · 萌鹿乔巴软陶甜品捏捏" /></a><br><strong><a href="./showcase/wallpaper/st-567246a6-5f2b-4ec9-8ea4-8bd7b9dc5f15/README.md">海贼王 · 萌鹿乔巴软陶甜品捏捏</a></strong><br><sub>`#fdf2f5` `#f08ca8` `#8d5b4c`</sub><br>[prompt.md](./showcase/wallpaper/st-567246a6-5f2b-4ec9-8ea4-8bd7b9dc5f15/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-567246a6-5f2b-4ec9-8ea4-8bd7b9dc5f15?carrier=wallpaper) |
| <a href="./showcase/wallpaper/st-46c00d20-c878-4a70-b05e-eec87c7902a1/README.md"><img src="./showcase/wallpaper/st-46c00d20-c878-4a70-b05e-eec87c7902a1/cover.webp" width="170" alt="月下白衣怪盗 · OLED 暗黑潮酷 3D" /></a><br><strong><a href="./showcase/wallpaper/st-46c00d20-c878-4a70-b05e-eec87c7902a1/README.md">月下白衣怪盗 · OLED 暗黑潮酷 3D</a></strong><br><sub>`#0f131f` `#1e293b` `#38bdf8`</sub><br>[prompt.md](./showcase/wallpaper/st-46c00d20-c878-4a70-b05e-eec87c7902a1/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-46c00d20-c878-4a70-b05e-eec87c7902a1?carrier=wallpaper) | <a href="./showcase/wallpaper/st-21ae029b-da1b-42d6-86e0-2a5c9edf4b57/README.md"><img src="./showcase/wallpaper/st-21ae029b-da1b-42d6-86e0-2a5c9edf4b57/cover.webp" width="170" alt="间谍过家家 · 阿尼亚表情多巴胺色块" /></a><br><strong><a href="./showcase/wallpaper/st-21ae029b-da1b-42d6-86e0-2a5c9edf4b57/README.md">间谍过家家 · 阿尼亚表情多巴胺色块</a></strong><br><sub>`#fbf6ec` `#f28ba8` `#f7ce5b`</sub><br>[prompt.md](./showcase/wallpaper/st-21ae029b-da1b-42d6-86e0-2a5c9edf4b57/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-21ae029b-da1b-42d6-86e0-2a5c9edf4b57?carrier=wallpaper) | <a href="./showcase/wallpaper/st-7f286c0c-b2c3-48e6-a4df-91fac61f791e/README.md"><img src="./showcase/wallpaper/st-7f286c0c-b2c3-48e6-a4df-91fac61f791e/cover.webp" width="170" alt="链锯萌犬 · 橘色波奇塔羊毛毡微缩" /></a><br><strong><a href="./showcase/wallpaper/st-7f286c0c-b2c3-48e6-a4df-91fac61f791e/README.md">链锯萌犬 · 橘色波奇塔羊毛毡微缩</a></strong><br><sub>`#b2d8ee` `#f97316` `#fde68a`</sub><br>[prompt.md](./showcase/wallpaper/st-7f286c0c-b2c3-48e6-a4df-91fac61f791e/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-7f286c0c-b2c3-48e6-a4df-91fac61f791e?carrier=wallpaper) | <a href="./showcase/wallpaper/st-c62408ba-31fe-481a-9240-30aeb407c659/README.md"><img src="./showcase/wallpaper/st-c62408ba-31fe-481a-9240-30aeb407c659/cover.webp" width="170" alt="银魂 · 银发武士&amp;定春草莓牛奶大留白" /></a><br><strong><a href="./showcase/wallpaper/st-c62408ba-31fe-481a-9240-30aeb407c659/README.md">银魂 · 银发武士&amp;定春草莓牛奶大留白</a></strong><br><sub>`#fcfbf8` `#8ecae6` `#f4a6b8`</sub><br>[prompt.md](./showcase/wallpaper/st-c62408ba-31fe-481a-9240-30aeb407c659/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-c62408ba-31fe-481a-9240-30aeb407c659?carrier=wallpaper) |
| <a href="./showcase/wallpaper/st-d3a51d73-11c7-4fb5-8160-1b78bedc015d/README.md"><img src="./showcase/wallpaper/st-d3a51d73-11c7-4fb5-8160-1b78bedc015d/cover.webp" width="170" alt="链锯萌犬 · 橘色波奇塔 3D 盲盒手办" /></a><br><strong><a href="./showcase/wallpaper/st-d3a51d73-11c7-4fb5-8160-1b78bedc015d/README.md">链锯萌犬 · 橘色波奇塔 3D 盲盒手办</a></strong><br><sub>`#fbf2ea` `#f97316` `#cbd5e1`</sub><br>[prompt.md](./showcase/wallpaper/st-d3a51d73-11c7-4fb5-8160-1b78bedc015d/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-d3a51d73-11c7-4fb5-8160-1b78bedc015d?carrier=wallpaper) | <a href="./showcase/wallpaper/st-c6cb70f0-40dd-451f-a11c-ed4f1f3e3d7e/README.md"><img src="./showcase/wallpaper/st-c6cb70f0-40dd-451f-a11c-ed4f1f3e3d7e/cover.webp" width="170" alt="蜡笔小新&amp;小白 · 暖阳童话油画棒" /></a><br><strong><a href="./showcase/wallpaper/st-c6cb70f0-40dd-451f-a11c-ed4f1f3e3d7e/README.md">蜡笔小新&amp;小白 · 暖阳童话油画棒</a></strong><br><sub>`#7895b2` `#f4a261` `#e63946`</sub><br>[prompt.md](./showcase/wallpaper/st-c6cb70f0-40dd-451f-a11c-ed4f1f3e3d7e/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-c6cb70f0-40dd-451f-a11c-ed4f1f3e3d7e?carrier=wallpaper) | <a href="./showcase/wallpaper/st-a6ffcc67-a1a1-4c42-9bee-953bca5ac5a8/README.md"><img src="./showcase/wallpaper/st-a6ffcc67-a1a1-4c42-9bee-953bca5ac5a8/cover.webp" width="170" alt="咒术回战 · Q 版高专全员百变排排站" /></a><br><strong><a href="./showcase/wallpaper/st-a6ffcc67-a1a1-4c42-9bee-953bca5ac5a8/README.md">咒术回战 · Q 版高专全员百变排排站</a></strong><br><sub>`#ffffff` `#1e293b` `#f472b6`</sub><br>[prompt.md](./showcase/wallpaper/st-a6ffcc67-a1a1-4c42-9bee-953bca5ac5a8/prompt.md) · [官网查看 ↗](https://pickbits.mayplay.app/#/item/st-a6ffcc67-a1a1-4c42-9bee-953bca5ac5a8?carrier=wallpaper) |  |
<!-- FEATURED_GALLERY_END -->

> 完整 **400+ 套公开风格** 请前往官网 **[pickbits.mayplay.app](https://pickbits.mayplay.app/)** 交互浏览，或查阅轻量公开索引 [`catalog/index.json`](./catalog/index.json)。

---

## 开源 AI 设计方法论（4 篇核心规范）

支撑 PICKBITS 保持风格稳定不跑偏的完整规范，已全部脱敏开源在 [`skills/pickbits/references/`](./skills/pickbits/references/)：

| 规范文档 | 解决什么问题 |
| --- | --- |
| [**1. 量化风格档案（Style Profile）**](./skills/pickbits/references/style-profile.md) | 禁止「高级、简约、精致」等空泛形容词，用 **8 个可量化维度**（签名元素、字型字号比、圆角/描边/阴影、密度网格、色彩面积比例、材质图像、动效性格、文案语气）锁定视觉 DNA。 |
| [**2. 反 AI 默认审美清单（Anti-Default）**](./skills/pickbits/references/anti-default.md) | 专门清除组件库默认列表行、固定吸顶+抽屉骨架、废话操作说明文案，以及多套同批生成撞脸的问题。 |
| [**3. 三段式可执行 UI Prompt 规范**](./skills/pickbits/references/prompt-format.md) | 把 **复刻规范 + `tokens.css` + 可运行单页 `index.html`** 合成同一份 Markdown，让「Prompt 即 Live Demo」，彻底避免文档和演示脱节。 |
| [**4. 动效性格与运行时工程约束**](./skills/pickbits/references/motion-tokens.md) | 通过语义 CSS 变量定义 **利落 / 弹性 / 慢速柔和 / 几乎静止** 四种动效性格，并附 `prefers-reduced-motion`、中文 IME 防重绘与沙箱 iframe 容错约定。 |

---

## 仓库结构

```text
pickbits/
├── README.md / README.zh-CN.md        # 中英双语门面与全部 45 套精选画廊
├── LICENSE / NOTICE.md                # MIT + CC0 双开源协议与侵权联系声明
├── assets/                            # 线上同款 logo.svg 与首页精选拼图墙
├── skills/pickbits/                   # 可安装的开源 Agent Skill + 零依赖 CLI + 4 篇设计规范
├── showcase/                          # 全部 45 套线上精选风格（封面 + tokens.css + Prompt）
├── catalog/                           # 轻量公开索引（index.json + featured.json）
├── scripts/                           # 线上精选一键同步与隐私红线扫描脚本
└── tests/                             # CLI 与三段式 Prompt 解析单元测试
```

本地验证测试与安全红线检查（Node 18+）：

```bash
node --test tests/*.test.mjs
node scripts/check-public.mjs
```

---

## 开源协议与版权声明

- **代码、CLI、Agent Skill、设计规范与 Prompt**：采用 [MIT License](./LICENSE)
- **原创重绘示例图与风格词**：采用 [CC0 1.0 Universal](./LICENSE)
- 本仓库与官网所有风格均基于公开设计灵感独立二次创作整理，仅作美学研究与开发参考。如有版权或下架需求，请见 [NOTICE.md](./NOTICE.md) 或发邮件至 `mayplayhu@gmail.com`（24–48 小时内核实处理）。
