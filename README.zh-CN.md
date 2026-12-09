<div align="center">
  <a href="https://pickbits.mayplay.app/">
    <img src="./assets/logo.png" alt="PICKBITS 拾点 Logo" width="76" />
  </a>
  <h1>PICKBITS 拾点</h1>
  <p>
    <strong>精选视觉与界面风格库 + 开源 AI 反模板脸设计 Skill</strong><br />
    拒绝千篇一律的 AI 模板 UI 与空洞生图词——在线体验 400+ 套成体系风格与交互 Live Demo，在你的 AI Coding Agent 里一键套用量化设计规范、Design Tokens 与 Prompt。
  </p>

  <p>
    <a href="https://pickbits.mayplay.app/"><img src="https://img.shields.io/badge/在线网站-pickbits.mayplay.app-1E82FF?style=flat-square" alt="在线网站" /></a>
    <a href="./showcase/README.md"><img src="https://img.shields.io/badge/收录风格-400%2B-141417?style=flat-square" alt="400+ 风格" /></a>
    <a href="./skills/pickbits/SKILL.md"><img src="https://img.shields.io/badge/Agent_Skill-Claude_%7C_Cursor_%7C_Codex_%7C_AGY-DFFC45?style=flat-square&labelColor=141417" alt="Agent Skill" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/开源协议-MIT_%2B_CC0-2ea44f?style=flat-square" alt="MIT + CC0" /></a>
  </p>

  <p>
    <a href="./README.md">English</a> · <strong>简体中文</strong> · <a href="https://pickbits.mayplay.app/">访问 PICKBITS 官网 ↗</a> · <a href="./showcase/README.md">12 套精选样张包</a>
  </p>
</div>

<p align="center">
  <a href="https://pickbits.mayplay.app/">
    <img src="./assets/hero-collage.png" alt="PICKBITS 精选风格拼图墙" width="100%" />
  </a>
</p>

---

## 为什么做 PICKBITS？

让 AI 写一个「现代简约界面」或画一张「高级感海报」，它几乎总会回落到同一套均值模板：16px 圆角白卡、系统默认字体、千篇一律的吸顶导航 + 底部 Tabbar、完全相同的弹性悬停，以及堆砌「精致、高级、极简」的无效提示词。

**PICKBITS 拾点**从两层解决这个问题：

1. **精选视觉与界面风格库（[pickbits.mayplay.app](https://pickbits.mayplay.app/)）**：覆盖 **网页与小程序 UI（`web`）**、**生图视觉（`image`）** 与 **手机壁纸（`wallpaper`）** 三大载体、**400+ 套**成体系原创风格；每套界面均支持在线 **交互体验（Live Demo）** 与一键复制完整复刻指令。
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
node skills/pickbits/scripts/pickbits.mjs featured --carrier web --limit 6

# 按关键词检索公开风格（web | image | wallpaper）
node skills/pickbits/scripts/pickbits.mjs search "nordic" --carrier web
node skills/pickbits/scripts/pickbits.mjs search "水豚" --carrier wallpaper

# 直接提取 tokens.css，或导出完整风格参考包到本地目录
node skills/pickbits/scripts/pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --section tokens
node skills/pickbits/scripts/pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --out ./koji-ref
```

---

## 精选 12 套开源试吃包（`showcase/`）

我们在仓库内直接附带了 **12 套涵盖三大载体的代表风格**（含预览图、色板、完整 Prompt，界面类额外提取了 `tokens.css`）。完整清单见 [`showcase/README.md`](./showcase/README.md)。

### 网页 & 小程序 UI（`web`）

| 预览 | 风格名称 | 色板 | 资源与体验 |
| :---: | --- | --- | --- |
| [<img src="./showcase/web/koji-hearth/cover.webp" width="96" alt="Koji 炉端烧" />](./showcase/web/koji-hearth/README.md) | [**Kōji · 现代日式炉端烧点单**](./showcase/web/koji-hearth/README.md)<br><sub>黑曜石与暖米纸质感编辑部风点单界面</sub> | `#120b06` `#f2eee4` `#472a1b` `#987051` | [tokens.css](./showcase/web/koji-hearth/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-052f21ec-9362-48db-95cd-e50be5c10dcc?carrier=web) |
| [<img src="./showcase/web/duskside-diary/cover.webp" width="96" alt="Duskside 日记" />](./showcase/web/duskside-diary/README.md) | [**Duskside · 暮色梦境与感恩日记**](./showcase/web/duskside-diary/README.md)<br><sub>暮色薰衣草紫与奶油纸治愈日记界面</sub> | `#db9cd6` `#f3eae3` `#dfb0d7` `#503e5f` | [tokens.css](./showcase/web/duskside-diary/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-5c03c3f6-8146-42a2-891b-684661da45a1?carrier=web) |
| [<img src="./showcase/web/fjordline-cabin/cover.webp" width="96" alt="Fjordline 北欧木屋" />](./showcase/web/fjordline-cabin/README.md) | [**Fjordline · 北欧木屋度假预订**](./showcase/web/fjordline-cabin/README.md)<br><sub>北欧冷调石膏与原木度假预订流</sub> | `#edeee9` `#b3b9b4` `#5d594e` `#e5e6e4` | [tokens.css](./showcase/web/fjordline-cabin/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-10a51e89-5b25-4ef8-aba9-644d979a2867?carrier=web) |
| [<img src="./showcase/web/harbor-post-arcade/cover.webp" width="96" alt="Harbor Post 海岸邮局" />](./showcase/web/harbor-post-arcade/README.md) | [**Harbor Post · 海岸飞艇邮局游乐场**](./showcase/web/harbor-post-arcade/README.md)<br><sub>钴蓝海岸插画与轻快游乐场交互卡片</sub> | `#f1f1f2` `#fbfcfb` `#4450b4` `#d3d3da` | [tokens.css](./showcase/web/harbor-post-arcade/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2?carrier=web) |

### 视觉 & 生图风格（`image`）

| 预览 | 风格名称 | 色板 | 资源与体验 |
| :---: | --- | --- | --- |
| [<img src="./showcase/image/handheld-3d-collectible/cover.webp" width="96" alt="真人手势3D潮玩" />](./showcase/image/handheld-3d-collectible/README.md) | [**真人实拍手势握持 3D 潮玩展板**](./showcase/image/handheld-3d-collectible/README.md)<br><sub>真人手势实拍与高光 3D 潮玩混搭展板</sub> | `#ffffff` `#2563eb` `#ef4444` `#facc15` | [prompt.md](./showcase/image/handheld-3d-collectible/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2?carrier=image) |
| [<img src="./showcase/image/acid-receipt-desk/cover.webp" width="96" alt="酸绿小票机" />](./showcase/image/acid-receipt-desk/README.md) | [**酸绿白格复古小票打印机桌面**](./showcase/image/acid-receipt-desk/README.md)<br><sub>酸绿方格桌面与复古橘色热敏小票机海报</sub> | `#8bff5c` `#ffffff` `#ff7a00` `#18181b` | [prompt.md](./showcase/image/acid-receipt-desk/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b?carrier=image) |
| [<img src="./showcase/image/violet-graffiti-ip/cover.webp" width="96" alt="紫黄涂鸦3D IP" />](./showcase/image/violet-graffiti-ip/README.md) | [**紫黄街头涂鸦 3D 萌童 IP 世界观**](./showcase/image/violet-graffiti-ip/README.md)<br><sub>高饱和紫黄撞色 3D 街头涂鸦角色世界观</sub> | `#7c3aed` `#facc15` `#ffffff` `#d97706` | [prompt.md](./showcase/image/violet-graffiti-ip/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b?carrier=image) |
| [<img src="./showcase/image/cobalt-bento-brand/cover.webp" width="96" alt="宝蓝明黄 Bento" />](./showcase/image/cobalt-bento-brand/README.md) | [**亮蓝明黄积木产品 Bento 视觉**](./showcase/image/cobalt-bento-brand/README.md)<br><sub>高饱和宝蓝明黄与哑光 3D 积木网格</sub> | `#123cdb` `#f8dd0c` `#ee3c29` `#f8f1e7` | [prompt.md](./showcase/image/cobalt-bento-brand/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/ig-graph-colorful-bento?carrier=image) |

### 手机壁纸（`wallpaper`）

| 预览 | 风格名称 | 色板 | 资源与体验 |
| :---: | --- | --- | --- |
| [<img src="./showcase/wallpaper/capybara-clay-onsen/cover.webp" width="96" alt="水豚软陶温泉" />](./showcase/wallpaper/capybara-clay-onsen/README.md) | [**水豚卡皮巴拉 · 温泉甜品软陶捏捏**](./showcase/wallpaper/capybara-clay-onsen/README.md)<br><sub>手作哑光软陶水豚温泉，顶部锁屏大留白</sub> | `#fbf4e8` `#c68b59` `#f4a259` `#84a98c` | [prompt.md](./showcase/wallpaper/capybara-clay-onsen/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-2933aba4-7c20-493a-a3b5-79f9939f03bf?carrier=wallpaper) |
| [<img src="./showcase/wallpaper/capybara-paper-lightbox/cover.webp" width="96" alt="水豚纸雕灯箱" />](./showcase/wallpaper/capybara-paper-lightbox/README.md) | [**水豚卡皮巴拉 · 3D 立体纸雕灯箱**](./showcase/wallpaper/capybara-paper-lightbox/README.md)<br><sub>暖光多层棉纸立体纸雕灯箱微缩景观</sub> | `#fbf3e4` `#e6b87d` `#84a98c` `#f4a261` | [prompt.md](./showcase/wallpaper/capybara-paper-lightbox/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-7030915f-9035-4c19-855e-6fc8949a6ac7?carrier=wallpaper) |
| [<img src="./showcase/wallpaper/ginger-cat-oil-pastel/cover.webp" width="96" alt="橘猫油画棒" />](./showcase/wallpaper/ginger-cat-oil-pastel/README.md) | [**戴眼镜橘猫 · 油画棒治愈绘本集**](./showcase/wallpaper/ginger-cat-oil-pastel/README.md)<br><sub>冷压棉纸厚涂油画棒质感，治愈海风绘本</sub> | `#6c8ead` `#e89f65` `#f4c95d` `#a7c957` | [prompt.md](./showcase/wallpaper/ginger-cat-oil-pastel/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-c0f2ca91-d149-4267-ac6f-1af250c9e7af?carrier=wallpaper) |
| [<img src="./showcase/wallpaper/pink-hippo-dopamine-grid/cover.webp" width="96" alt="粉河马多巴胺" />](./showcase/wallpaper/pink-hippo-dopamine-grid/README.md) | [**呆呆粉河马 · 放空发呆多巴胺色块**](./showcase/wallpaper/pink-hippo-dopamine-grid/README.md)<br><sub>三段式马卡龙多巴胺色块分区锁屏构图</sub> | `#fbf6ec` `#70a9c4` `#f7b2c4` `#f4a261` | [prompt.md](./showcase/wallpaper/pink-hippo-dopamine-grid/prompt.md) · [查看全套 ↗](https://pickbits.mayplay.app/#/item/st-279bb4d5-3b0b-46c1-a406-526594987d28?carrier=wallpaper) |

> 完整 **402+ 套公开风格** 请前往官网 **[pickbits.mayplay.app](https://pickbits.mayplay.app/)** 交互浏览，或查阅轻量公开索引 [`catalog/index.json`](./catalog/index.json)。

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
├── README.md / README.zh-CN.md        # 中英双语门面与上手指引
├── LICENSE / NOTICE.md                # MIT + CC0 双开源协议与侵权联系声明
├── assets/                            # 品牌 Logo 与首页精选拼图墙
├── skills/pickbits/                   # 可安装的开源 Agent Skill + 零依赖 CLI + 4 篇设计规范
├── showcase/                          # 12 套精选风格试吃包（封面 + tokens.css + Prompt）
├── catalog/index.json                 # 400+ 套公开风格轻量索引
├── scripts/                           # 公开数据同步与隐私红线自动扫描脚本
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
