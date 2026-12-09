## 一、复刻指令与设计规范

> 请严格按下方 `tokens.css` 与 `index.html` 落地 `440×956`（iPhone 比例）可交互移动应用界面，保留全部设计 Token、统一灵动岛状态栏与交互状态机。

- **应用主题**：Harbor Post · Coastal Airship & Sea-Mail Arcade
- **产品简介**：复古海岸灯塔飞艇与渡轮海邮派送街机，含船员选择、载具装备、航线调度与迷你游戏。
- **视觉风格**：高彩复古纸感街机面板、船员与装备切换、航线派单图与互动小游戏

### 素材清单
- `slot-00.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-00.webp
- `slot-01.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-01.webp
- `slot-02.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-02.webp
- `slot-03.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-03.webp
- `slot-04.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-04.webp
- `slot-05.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-05.webp
- `slot-06.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-06.webp
- `slot-07.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-07.webp
- `slot-08.webp`: https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-08.webp

## 二、实际样式（tokens.css）

```css
:root,.pb-ui{--pb-brand:var(--accent,#285746);--pb-paper:var(--paper,#f6f5f0);--pb-surface:var(--surface,#fff);--pb-ink:var(--ink,#202923);--pb-muted:color-mix(in srgb,var(--pb-ink) 65%,var(--pb-surface));--pb-line:color-mix(in srgb,var(--pb-ink) 12%,var(--pb-surface));--pb-focus:color-mix(in srgb,var(--pb-brand) 60%,var(--pb-surface));--pb-error:#a33330;--pb-radius:16px;--pb-sheet-radius:24px;--pb-border-w:1px;--pb-shadow:none;--pb-control-h:46px;--pb-overlay:rgb(17 26 22 / 36%);--pb-font:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,"Segoe UI",Arial,Roboto,"PingFang SC","Hiragino Sans GB","Microsoft Yahei",sans-serif;--pb-font-display:var(--pb-font);--pb-press:140ms;--pb-change:260ms;--pb-enter:400ms;--pb-press-scale:.968;--ease-spring:cubic-bezier(.22,1,.36,1);--ease-bounce:cubic-bezier(.34,1.56,.64,1);--pb-spring:var(--ease-spring);--pb-bounce:var(--ease-bounce);--van-primary-color:var(--pb-brand);--van-success-color:var(--pb-brand);--van-danger-color:var(--pb-error);--van-text-color:var(--pb-ink);--van-text-color-2:var(--pb-muted);--van-text-color-3:var(--pb-muted);--van-background:var(--pb-paper);--van-background-2:var(--pb-surface);--van-border-color:var(--pb-line);--van-border-width:var(--pb-border-w);--van-active-color:color-mix(in srgb,var(--pb-brand) 7%,var(--pb-surface));--van-radius-lg:var(--pb-radius);--van-radius-md:calc(var(--pb-radius) * .65);--van-base-font:var(--pb-font);--van-padding-md:16px;--van-font-size-md:15px;--van-button-default-height:var(--pb-control-h);--van-button-radius:var(--pb-radius);--van-button-primary-background:var(--pb-brand);--van-field-error-message-color:var(--pb-error);--van-field-input-text-color:var(--pb-ink);--van-popup-round-radius:var(--pb-sheet-radius);--van-overlay-background:var(--pb-overlay);--van-tabs-bottom-bar-color:var(--pb-brand);--van-tabs-bottom-bar-height:3px;--van-tabbar-item-active-color:var(--pb-brand);--van-calendar-selected-day-background:var(--pb-brand);--van-picker-confirm-action-color:var(--pb-brand);--van-animation-duration-fast:var(--pb-press);--van-animation-duration-base:var(--pb-change);--van-ease-out:var(--pb-spring);--van-ease-in:cubic-bezier(.4,0,1,1)}
.pb-ui{font-family:var(--pb-font)}
.pb-ui :is(button,[role=button]):focus-visible{outline:2px solid var(--pb-focus);outline-offset:2px}
.pb-ui .van-button{transition:transform var(--pb-press) var(--pb-bounce),background var(--pb-change)}
.pb-ui .van-button:not(:disabled):active{transform:scale(var(--pb-press-scale))}
.pb-ui .van-field:focus-within{box-shadow:inset 3px 0 var(--pb-focus)}
.pb-ui .van-field__error-message{line-height:1.45;margin-top:4px}
.pb-ui .van-popup--bottom.van-popup-slide-bottom-enter-active{transition:transform var(--pb-enter) var(--pb-spring)}
.pb-ui .van-popup--bottom.van-popup-slide-bottom-leave-active{transition:transform var(--pb-change) ease-in}
.pb-sheet{box-shadow:var(--pb-shadow);max-height:88%;display:flex;flex-direction:column;overflow:hidden}
.pb-grip{width:34px;height:4px;flex:none;background:var(--pb-line);border-radius:999px;margin:10px auto 0}
.pb-sheet-head,.pb-sheet-foot{flex:none;padding:12px 20px;background:var(--pb-surface)}
.pb-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:16px}
.pb-sheet-head h2{margin:0;font-family:var(--pb-font-display);font-size:22px;line-height:1.3;letter-spacing:-.035em}
.pb-close{width:44px;height:44px;border:none;display:grid;place-items:center;background:transparent;color:var(--pb-muted);font-size:20px}
.pb-sheet-body{min-height:0;overflow-y:auto;padding:0 20px 16px;overscroll-behavior:contain}
.pb-sheet-foot{border-top:var(--pb-border-w) solid var(--pb-line);padding-bottom:max(16px,env(safe-area-inset-bottom))}
.pb-choice-row{width:100%;display:flex;align-items:center;gap:10px;min-height:50px;font:inherit;font-size:15px;padding:10px 16px;text-align:left;background:var(--pb-surface);color:var(--pb-ink);border:none;border-bottom:var(--pb-border-w) solid var(--pb-line);cursor:pointer}
.pb-choice-row strong{margin-left:auto;font-size:15px;font-weight:550;font-variant-numeric:tabular-nums}
.pb-choice-row i{color:var(--pb-muted)}
.pb-ui .van-picker-column__item--selected{font-weight:650;color:var(--pb-brand)}
.pb-ui .van-picker__frame{background:color-mix(in srgb,var(--pb-brand) 6%,transparent);border-radius:calc(var(--pb-radius) * .65)}
.pb-picker{padding-bottom:max(12px,env(safe-area-inset-bottom))}
@media(prefers-reduced-motion:reduce){.pb-ui,.pb-ui *,.pb-ui *::before,.pb-ui *::after{animation-duration:.01ms!important;animation-delay:0ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
.pb-form [hidden]{display:none !important}
.pb-form .pb-bridged-choice{border:var(--pb-border-w) solid var(--pb-line);border-radius:var(--pb-radius);overflow:hidden}
.pb-form .pb-choice-row{border-bottom:0}
.pb-field-error{display:block;color:var(--pb-error);font-size:13px;line-height:1.4}
:root{--cobalt:#1745fc;--royal:#1435bb;--signal:#dd302a;--lime:#aff437;--ink:#171925;--canvas:#f0f0f1;--white:#fff;--muted:#54596a;--sky:#e4eafd;--greenwash:#ebfad6;--pinkwash:#fee5df;--yellowwash:#fff3d9;--font:"Open Sans","Helvetica Neue",Arial,sans-serif;--inset:20px;--ease:cubic-bezier(.2,.85,.3,1);--spring:cubic-bezier(.2,.88,.28,1.25);}
*,*::before,*::after{box-sizing:border-box}
html,body{width:100%;margin:0}
body{min-height:100vh;display:grid;place-items:center;background:#e3e7ef}
body.is-embed{display:block;height:100dvh;min-height:0;background:var(--canvas)}
[v-cloak]{visibility:hidden}
h1,h2,p{margin:0}
h1{font-size:31px;font-weight:575;letter-spacing:-.026em}
h2{font-weight:570;letter-spacing:-.025em}
strong{font-weight:620}
button{border:0;background:none;padding:0;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:scale 160ms var(--spring),background 190ms var(--ease)}
button:focus-visible{outline:2px solid var(--cobalt);outline-offset:3px}
button:disabled{cursor:default}
button:not(:disabled):active{scale:.965}
img{display:block;width:100%;height:100%;object-fit:contain}
svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
.sprite{position:absolute;width:0;height:0;overflow:hidden}
.device.pb-ui{--pb-brand:var(--cobalt);--pb-paper:var(--canvas);--pb-surface:#fff;--pb-ink:var(--ink);--pb-font:var(--font);--pb-font-display:var(--font);--pb-radius:25px;--pb-sheet-radius:30px;--pb-control-h:50px;--pb-press:160ms;--pb-enter:270ms;--pb-change:210ms;--van-primary-color:var(--cobalt);display:grid;grid-template-rows:64px minmax(0,1fr) auto 32px;width:440px;height:956px;overflow:hidden;position:relative;isolation:isolate;transform:translateZ(0);color:var(--ink);background:var(--canvas);font:15px/1.4 var(--font);}
.status{grid-row:1;display:flex;justify-content:space-between;align-items:flex-start;padding:18px 33px 0 41px;pointer-events:none;z-index:2}
.system-time{width:46px;height:22px}
.system-time text{font:700 18px var(--font);fill:currentColor;stroke:none}
.system-icons{width:86px;height:19px}
.home-indicator{position:absolute;z-index:5;pointer-events:none;bottom:11px;left:50%;width:147px;height:6px;border-radius:10px;background:var(--ink);transform:translateX(-50%)}
.view{grid-row:2;min-width:0;overflow:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:none}
.view::-webkit-scrollbar{display:none}
.page{min-height:100%;display:flex;flex-direction:column;padding:7px var(--inset) 17px;animation:page-in var(--pb-enter) var(--ease) backwards}
@keyframes page-in{from{opacity:0;translate:0 6px}
to{opacity:1;translate:0 0}
}
.page-head{display:flex;align-items:center;gap:13px;min-height:52px;margin-bottom:17px}
.page-head .circle+h1{font-size:26px}
.intro{font-size:15px;color:var(--muted)}
.coins{margin-left:auto;padding:12px 14px;border-radius:999px;background:var(--white);display:flex;align-items:center;gap:4px;font-size:14px;font-weight:560;min-width:91px}
.coins i{width:16px;height:16px;border-radius:50%;background:#ffce43;box-shadow:inset 0 0 0 3px #ffd762;animation:badge-in 350ms var(--spring)}
@keyframes badge-in{from{scale:.64}
to{scale:1}
}
.hero{display:flex;align-items:center;min-height:206px;border-radius:26px;padding:23px 0 23px 21px;gap:2px;overflow:hidden;background:var(--royal);color:#fff}
.hero>div{flex:1;min-width:0;position:relative;z-index:1}
.hero h2{font-size:37px;line-height:1.14;margin-top:17px}
.hero small,.gear-hero small,.power-hero small{font-size:11px;font-weight:640;text-transform:uppercase}
.hero p{font-size:13px;margin-top:18px}
.hero img{width:48%;height:171px}
.crew-hero{padding-block:17px;min-height:206px;background:linear-gradient(113deg,var(--royal) 59%,var(--cobalt) 59% 94%,var(--royal) 94%);}
.filters{display:flex;gap:8px;margin:20px 0 21px;align-items:center}
.filters button{min-height:44px;padding:6px 27px;border-radius:999px;background:var(--white);font-size:13px;font-weight:550;color:var(--muted)}
.filters button[aria-pressed=true]{background:var(--cobalt);color:#fff}
.stack{display:grid;gap:11px}
.row{width:100%;min-height:105px;display:grid;grid-template-columns:85px minmax(0,1fr) auto;gap:14px;padding:11px 15px 11px 11px;align-items:center;text-align:left;border-radius:24px;background:var(--white)}
.crew-row{min-height:116px;grid-template-columns:98px minmax(0,1fr) auto}
.crew-row .tile{height:94px}
.row strong{display:block;font-size:24px;line-height:1.2;letter-spacing:-.02em}
.row small{display:block;font-size:12px;color:var(--muted);margin-top:6px}
.tile{display:grid;place-items:center;border-radius:17px;height:83px;overflow:hidden;position:relative}
.tile img{width:94%;height:94%;padding:4px}
.tile.red{background:var(--pinkwash)}
.tile.blue{background:var(--sky)}
.tile.green{background:var(--greenwash)}
.tile.yellow{background:var(--yellowwash)}
.gear-grid .tile.yellow{background:var(--greenwash)}
.row-state,.check{background:var(--canvas);min-width:103px;padding:11px 12px;text-align:center;border-radius:999px;font-size:12px;font-weight:560}
.row-state.active,.check{background:var(--sky);color:#163aaf}
.empty{padding:25px 6px;color:var(--muted)}
.circle,.pause.van-button{display:grid;place-items:center;width:49px;height:49px;border-radius:50%;background:white;color:var(--ink);flex:none;border:none;padding:0}
.circle svg{width:20px;height:20px}
.power-hero{position:relative;isolation:isolate;min-height:416px;border-radius:27px;overflow:hidden;padding:35px 22px;color:#fff;background:var(--signal)}
.power-hero.red>small{color:var(--ink);font-weight:600}
.power-hero.blue{background:#2648db}
.power-hero.green{background:#39750c}
.power-hero .beam{position:absolute;z-index:-1;top:9%;left:22%;width:56%;aspect-ratio:1;border-radius:50%;background:rgba(255,221,196,.35)}
.power-hero img{position:absolute;z-index:-1;top:11%;left:14%;width:72%;height:75%;object-fit:contain}
.power-grid{position:absolute;inset:auto 20px 29px;height:90px;z-index:-2;background-image:linear-gradient(#fff4 1px,transparent 1px),linear-gradient(90deg,#fff4 1px,transparent 1px);background-size:54px 18px;opacity:.7}
.power-hero h2,.power-hero>span{position:absolute;bottom:28px}
.power-hero h2{left:24px;font-size:44px;line-height:1.05;font-weight:550}
.power-hero>span{right:25px;font-size:10px;color:white;text-transform:uppercase}
.stat-bars{display:grid;gap:32px;margin:25px 4px}
.stat-bars>div{display:grid;grid-template-columns:1fr auto;row-gap:8px;font-size:14px;font-weight:570}
.stat-bars>div>span:nth-child(2){color:var(--muted)}
.segments{grid-column:1/-1;display:grid;grid-template-columns:repeat(10,1fr);gap:5px}
.segments i{height:7px;border-radius:7px;background:#d7dbe5}
.stat-0 .lit{background:var(--cobalt)}
.stat-1 .lit{background:var(--signal)}
.stat-2 .lit{background:#39750c}
.pill,.equipped{display:flex;align-items:center;justify-content:center;min-height:53px;position:relative;text-align:center;padding:8px 42px;border-radius:999px;font-size:16px;font-weight:560}
.pill svg{position:absolute;right:17px;width:19px;height:19px}
.pill.primary{background:var(--cobalt);color:white}
.pill.lime{background:var(--lime);color:var(--ink)}
.pill:disabled{opacity:.56}
.pinned{margin-top:auto;align-self:stretch}
.power .pinned{min-height:59px;margin-bottom:22px}
.gear .page-head{margin-bottom:8px}
.gear-hero{display:flex;align-items:center;min-height:316px;margin:20px 0 23px;padding:23px 12px 23px 21px;gap:0;border-radius:25px;background:var(--lime);overflow:hidden}
.gear-hero{background-image:radial-gradient(circle 79px at 70% 34%,#d3fa80 99%,transparent 100%)}
.gear-hero.blue{background-color:#ced9ff;background-image:radial-gradient(circle 79px at 70% 34%,#e4eaff 99%,transparent 100%)}
.gear-hero.yellow{background-color:#e7f5c6;background-image:radial-gradient(circle 79px at 70% 34%,#f5fcdf 99%,transparent 100%)}
.gear-hero>div{flex:1}
.gear-hero h2{font-size:35px;line-height:1.17;font-weight:560;margin:24px 0 22px}
.gear-hero img{width:52%;height:202px;padding:2px;transform:translateY(-14px)}
.gear-hero .equipped{display:inline-flex;min-height:52px;min-width:170px;color:#fff;background:var(--ink);padding:7px 23px;font-size:15px;margin-top:22px}
.list-head{font-size:22px;line-height:1.1;margin:7px 0 17px;font-weight:590}
.gear-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gear-item{display:grid;gap:9px;position:relative;text-align:left;background:white;padding:11px;border-radius:22px;align-content:start}
.gear-item .tile{height:144px}
.gear-item strong{font-size:17px;font-weight:570;margin:14px 0 0 4px}
.gear-item small{color:var(--muted);font-size:12px;margin:0 0 10px 4px}
.mini-arrow,.check{border-radius:50%;display:grid;place-items:center;padding:0}
.mini-arrow{position:absolute;bottom:14px;right:13px;background:var(--cobalt);color:white;width:33px;height:33px}
.mini-arrow svg,.check svg{width:16px;height:16px}
.routes .page-head{margin-bottom:7px}
.routes .filters{margin:0 0 17px}
.route-art,.game-board{position:relative;isolation:isolate;background:#2446cb;border-radius:27px;overflow:hidden;aspect-ratio:1.095}
.route-art img,.game-board img{position:absolute;inset:0;object-fit:cover;z-index:-1}
.route-art.market img,.game-board.market img{transform:rotate(180deg);filter:hue-rotate(12deg)}
.route-label{position:absolute;top:17px;left:17px;border-radius:999px;background:white;padding:9px 16px;font-size:11px;font-weight:700;z-index:1}
.route-switch{position:absolute;z-index:1;top:15px;right:15px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:white;color:#1435bb}
.route-switch:focus-visible{outline-color:white;outline-offset:3px}
.route-switch svg{width:18px;height:18px}
.route-overlay{position:absolute;width:100%;height:100%;stroke:none}
.route-under{stroke:var(--ink);stroke-width:3.25;fill:none}
.route-line{stroke:#fff;stroke-width:1.9;fill:none}
.route-overlay circle{fill:white;stroke:var(--ink);stroke-width:.55}
.route-overlay circle.last{fill:var(--lime)}
.route-overlay text{fill:var(--ink);font:700 3.5px var(--font)}
.route-name{font-size:39px;line-height:1.16;margin:20px 0 5px;font-weight:575}
.route-stats,.pilot-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:24px 0 18px}
.route-stats strong,.pilot-stats strong{display:block;font-size:25px;font-weight:655;letter-spacing:-.02em}
.route-stats small,.pilot-stats small{display:block;margin-top:5px;color:var(--muted);font-size:12px}
.routes .pinned{min-height:59px;margin-top:auto}
.next-route{align-self:center;display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:16px;gap:8px;padding:3px 12px;font-size:13px;color:#1940b7;font-weight:650}
.next-route svg{width:16px;height:16px}
.dispatch-hero{min-height:281px;margin-bottom:27px}
.dispatch-hero img{height:213px;width:52%}
.dispatch-hero h2{font-size:42px;font-weight:560}
.loadout .row{grid-template-columns:73px minmax(0,1fr) 34px;min-height:86px;padding:9px 21px 9px 10px;border-radius:20px}
.loadout .tile{height:69px;border-radius:15px}
.loadout .row strong{font-size:18px}
.check{min-width:0;width:34px;height:34px}
.dispatch .pinned{min-height:59px;margin-bottom:21px}
.pilot-hero{display:grid;grid-template-columns:100px minmax(0,1fr);gap:16px;align-items:center;min-height:192px;padding:24px 34px 20px 16px;background:var(--signal);color:white;border-radius:27px;margin-bottom:27px}
.pilot-hero img{height:116px;object-fit:contain;background:radial-gradient(circle at center,#fc7569 0 45px,transparent 46px);align-self:start}
.pilot-hero h2{font-size:34px;margin-bottom:5px;font-weight:575}
.pilot-hero p{font-size:14px}
.pilot-hero small{font-size:11px}
.xp{height:8px;margin:19px 0 9px;background:#ff8d86;border-radius:10px;overflow:hidden}
.xp i{display:block;background:white;height:100%;border-radius:10px}
.pilot-stats{margin:0 0 23px}
.pilot-stats article{background:white;border-radius:20px;min-height:109px;padding:25px 14px 14px}
.history-head{margin-top:15px}
.history-row{display:flex;justify-content:space-between;min-height:77px;border-radius:18px;padding:13px 15px}
.history-row strong{font-size:17px}
.history-row time{font-weight:600;color:#1738b2;font-size:16px}
.history-row:not(.on-time) time{color:var(--muted)}
.dock{margin:14px 24px 0;border:1px solid #d0d9f0;border-radius:999px;background:#f8faff;display:grid;grid-template-columns:repeat(4,1fr);gap:2px;padding:5px;min-height:71px}
.dock button{display:grid;place-items:center;align-content:center;gap:5px;margin-inline:7px;min-height:53px;border-radius:999px;font-size:11.5px;font-weight:520;text-transform:capitalize}
.dock svg{width:21px;height:21px}
.dock button[aria-current=page]{background:var(--sky);color:#163aae}
.pilot:has(.history-row) .history-row:nth-child(1){animation:item-in 295ms 85ms var(--ease) backwards}
.crew-row:nth-child(2){animation:item-in 310ms 55ms var(--ease) backwards}
.crew-row:nth-child(3){animation:item-in 310ms 90ms var(--ease) backwards}
@keyframes item-in{from{opacity:0;translate:0 7px}
to{opacity:1;translate:0 0}
}
.arcade .page-head{column-gap:10px}
.arcade .page-head h1{white-space:nowrap}
.clock{margin-left:auto;padding:8px 12px;background:var(--ink);color:white;border-radius:16px;font-size:19px;font-variant-numeric:tabular-nums;font-weight:700}
.clock.low{background:#c9221d}
.game-progress{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:4px 0 20px}
.game-progress>div{display:flex;align-items:center;gap:5px;border-radius:11px;padding:7px 5px;min-height:60px;color:var(--muted);background:white;font-size:11px}
.game-progress i{display:grid;place-items:center;flex:none;width:22px;height:22px;background:var(--canvas);border-radius:50%;font-style:normal;font-size:11px;font-weight:740}
.game-progress>.current{background:#e8f9cf;color:var(--ink)}
.game-progress>.current i{background:var(--lime)}
.game-progress>.done i{background:var(--sky);color:#173da8}
.game-board{aspect-ratio:1;min-height:0;touch-action:manipulation}
.game-board::after{position:absolute;z-index:-1;inset:0;background:#13204b46;content:""}
.game-paths{width:100%;height:100%;overflow:visible}
.game-paths line{stroke:#0a1236a8;stroke-width:2.8;stroke-dasharray:2 1.5}
.game-paths line.open{stroke:#fff;stroke-width:2.1;stroke-dasharray:none}
.board-node{position:absolute;z-index:2;display:grid;place-items:center;width:44px;height:44px;border:2px solid #101427;border-radius:50%;transform:translate(-50%,-50%);background:#d5d9e9;color:#101427;font-size:15px;font-weight:750;line-height:1}
.board-node.can{background:white;border-color:#163bf2}
.board-node.next{box-shadow:0 0 0 4px #aff43778}
.board-node.next.can{background:var(--lime);border-color:var(--ink)}
.board-node.here{background:#fff;border-width:3px}
.board-node.complete{background:#d8edd1}
.courier-token{width:52px;height:52px;position:absolute;z-index:3;transform:translate(-50%,-62%);transition:left 190ms var(--ease),top 190ms var(--ease);pointer-events:none;filter:drop-shadow(0 2px 2px #0f19346a)}
.run-current{display:flex;flex-direction:column;gap:4px;padding:18px 0 11px}
.run-current strong{font-size:23px}
.run-current span{color:var(--muted);font-size:14px}
.options{display:flex;flex-wrap:wrap;gap:8px}
.options button{min-height:46px;display:flex;align-items:center;gap:8px;border-radius:999px;background:white;padding:8px 15px;font-size:13px;font-weight:650}
.options svg{width:15px;height:15px;color:#173aaf}
.delivery{margin-top:5px}
.result-hero{margin:7px 0 22px;min-height:276px}
.result-hero.passed{background:var(--signal)}
.result-hero img{width:43%;padding:10px}
.scrim{position:absolute;z-index:7;inset:0;display:flex;align-items:flex-end;background:#1719256f}
.pause-sheet{width:100%;padding:9px 24px 34px;color:var(--ink);background:var(--canvas);border-radius:30px 30px 0 0;animation:sheet-in 270ms var(--spring) backwards}
@keyframes sheet-in{from{transform:translateY(100%)}
to{transform:translateY(0)}
}
.sheet-grip{height:5px;width:39px;border-radius:12px;background:#ced0d6;margin:0 auto 13px}
.pause-sheet header{display:flex;justify-content:space-between;align-items:center;gap:20px}
.pause-sheet h2{font-size:31px}
.pause-sheet p{padding:5px 0 18px;color:var(--muted)}
.pause-sheet .pill{width:100%}
.pause-sheet .next-route{width:100%;margin-top:4px}
.toast{position:absolute;z-index:9;bottom:103px;left:50%;max-width:90%;width:max-content;background:var(--ink);color:white;text-align:center;border-radius:20px;padding:9px 13px;font-size:13px;transform:translateX(-50%);animation:badge-in 230ms var(--spring);pointer-events:none}
@media(max-width:423px){.page{padding-inline:16px}
.gear-hero h2{font-size:29px}
.hero h2{font-size:34px}
.row{grid-template-columns:69px minmax(0,1fr) auto;gap:8px}
.row-state{min-width:72px}
.game-progress>div{font-size:10px}
.arcade .page-head .circle+h1{font-size:23px}
.dock{margin-inline:16px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
.tile img{position:absolute;inset:5%;width:90%;height:90%;object-fit:contain}
.results .pill.van-button{border:0;height:auto}
.results .pill .van-button__content{width:100%}
.results .pill .van-icon{position:absolute;right:17px}
.pb-phone-frame{--pb-phone-width: 466px;position: relative;box-sizing: border-box;width: var(--pb-phone-width);aspect-ratio: 466 / 982;border-radius: 16.52% / 7.84%;background: linear-gradient(122deg, #737674, #282929 9%, #080909 22%, #0a0b0b 70%, #4b4e4c);box-shadow: 0 1px 2px #1118, 0 16px 38px #272a2630, inset 0 0 0 1px #a4a7a3, inset 0 0 0 3px #181b1a;overflow: hidden;}
.pb-phone-display{position: absolute;inset: 1.324% 2.79%;border-radius: 14.318% / 6.59%;box-shadow: 0 0 0 1px #060707;overflow: hidden;background: #101311;}
.pb-phone-standalone > .pb-phone-display > .device{width: 100%;height: 100%;border: 0;outline: 0;border-radius: 0;box-shadow: none;}
body.is-embed .pb-phone-standalone{width: 100%;height: 100%;aspect-ratio: auto;border-radius: 0;background: none;box-shadow: none;}
body.is-embed .pb-phone-standalone > .pb-phone-display{inset: 0;border-radius: 0;box-shadow: none;}
.device{position:relative}
.device::before{content:"";position:absolute;top:11px;left:50%;transform:translateX(-50%);width:126px;height:35px;border-radius:999px;background:#070709;z-index:99;pointer-events:none}
```

## 三、页面源码（index.html）

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Harbor Post — Coastal airship &amp; sea-mail arcade</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/index.css" integrity="sha384-o1juEqBuQXlbcVwUHfemiIGDnwnzHQg7NJ/IbFnCMvFtgAKNAHkqZTr9kVKgy1bX" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.46/dist/vue.global.prod.js" integrity="sha384-yecw277Z8jRxFMq9QvJlrTKbJ6Mcsm0nsMCf2mi3CfQq3a/i6NGzlaiHHcp7RDir" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/vant.min.js" integrity="sha384-WCCMRj8ECJnXEarleZ/wDwoAdeklerb96T6FaOulLcrllvdj1JdZ571KRj2EvO5V" crossorigin="anonymous"></script>
<link rel="stylesheet" href="tokens.css">
<script>
/* PICKBITS UI · Vue 3 + Vant 4. The template owns the business state. */
(() => {
const { ref, watch, computed, nextTick } = Vue;
const Choice = {
inheritAttrs: false,
props: {
modelValue: { type: String, default: '' },
label: { type: String, required: true },
kind: { type: String, default: 'option' },
options: { type: Array, default: () => [] },
minDate: Date, maxDate: Date
},
emits: ['update:modelValue'],
setup(props, { emit }) {
const open = ref(false);
const draft = ref([]);
const trigger = ref(null);
const portal = Vue.shallowRef(null);
const options = computed(() => props.options.map(item =>
typeof item === 'string' ? { text: item, value: item } : item));
const delimiter = () => props.kind === 'time' ? ':' : '-';
const display = computed(() => {
if (props.kind === 'option') return options.value.find(o => o.value === props.modelValue)?.text || '';
if (props.kind === 'date') return props.modelValue.replace(/-/g, '/');
return props.modelValue;
});
function choose() {
portal.value = trigger.value.closest(".pb-host, .device") || trigger.value.closest(".pb-ui") || document.body;
const now = new Date();
const initial = props.kind === 'date'
? [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(v => String(v).padStart(2,'0'))
: ['09', '00'];
draft.value = props.kind === 'option'
? [props.modelValue || options.value.find(o => !o.disabled)?.value]
: props.modelValue ? props.modelValue.split(delimiter()) : initial;
open.value = true;
}
function confirm({ selectedValues }) {
const value = props.kind === 'option' ? selectedValues[0] : selectedValues.join(delimiter());
if (value !== undefined) emit('update:modelValue', value);
open.value = false;
}
function restoreFocus() { trigger.value?.focus({ preventScroll: true }); }
return { open, draft, trigger, portal, display, options, choose, confirm, restoreFocus };
},
template: `<div class="pb-choice">
<button type="button" ref="trigger" class="pb-choice-row" aria-haspopup="dialog" :aria-expanded="open" @click="choose">
<span>{{label}}</span><strong>{{display || 'Select ' + label}}</strong><van-icon name="arrow" />
</button>
<van-popup v-model:show="open" :teleport="portal" position="bottom" round class="pb-picker" :aria-label="label" @closed="restoreFocus" @keydown.esc.stop="open=false">
<van-date-picker v-if="kind==='date'" v-model="draft" :title="label" :min-date="minDate" :max-date="maxDate" @cancel="open=false" @confirm="confirm"/>
<van-time-picker v-else-if="kind==='time'" v-model="draft" :title="label" @cancel="open=false" @confirm="confirm"/>
<van-picker v-else v-model="draft" :title="label" :columns="options" @cancel="open=false" @confirm="confirm"/>
</van-popup>
</div>`
};
const Sheet = {
props: { show: Boolean, title: String },
emits: ['update:show', 'closed'],
setup(props) {
let opener;
const closeButton = ref(null);
watch(() => props.show, show => { if (show) opener = document.activeElement; });
function opened() { nextTick(() => closeButton.value?.focus({ preventScroll: true })); }
function closed() { if (opener?.isConnected) opener.focus({ preventScroll: true }); }
return { closeButton, opened, closed };
},
template: `<van-popup :show="show" @update:show="$emit('update:show',$event)" position="bottom" round class="pb-sheet"
:aria-label="title" @opened="opened" @closed="closed();$emit('closed')" @keydown.esc="$emit('update:show',false)">
<div class="pb-grip" aria-hidden="true"></div>
<header class="pb-sheet-head"><h2>{{title}}</h2><button ref="closeButton" type="button" class="pb-close" aria-label="Close" @click="$emit('update:show',false)"><van-icon name="cross"/></button></header>
<div class="pb-sheet-body"><slot/></div><footer v-if="$slots.footer" class="pb-sheet-foot"><slot name="footer"/></footer>
</van-popup>`
};
window.PickbitsUI = {
install(app) {
app.use(vant);
app.component('pb-choice', Choice);
app.component('pb-sheet', Sheet);
}
};
})();
</script>
</head>
<body>
<script>if(new URLSearchParams(location.search).get('embed')==='1'||self!==top||innerWidth<=480)document.body.classList.add('is-embed');</script>
<div class="pb-phone-frame pb-phone-standalone"><div class="pb-phone-display"><div id="app" class="device pb-ui" v-cloak>
<svg class="sprite" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<symbol id="i-crew" viewBox="0 0 24 24"><path d="M4 4h5v5H4zm11 0h5v5h-5zM4 15h5v5H4zm11 0h5v5h-5z" fill="currentColor" stroke="none"/></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="13" rx="3"/><path d="M8 8V4h8v4"/></symbol>
<symbol id="i-routes" viewBox="0 0 24 24"><path d="m4 19 6-8 5 3 5-9"/><g fill="currentColor"><circle cx="4" cy="19" r="1.5"/><circle cx="10" cy="11" r="1.5"/><circle cx="15" cy="14" r="1.5"/><circle cx="20" cy="5" r="1.5"/></g></symbol>
<symbol id="i-pilot" viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3.6"/><path d="M4 21c.2-8.5 15.7-8.5 16 0"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></symbol>
<symbol id="i-back" viewBox="0 0 24 24"><path d="M21 12H5m6-6-6 6 6 6"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 4 4 10-10"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 3"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 9c0 5-8 12-8 12S4 14 4 9a8 8 0 1 1 16 0Z"/><circle cx="12" cy="9" r="2"/></symbol>
</svg>
<div class="status" aria-label="9:41"><svg class="system-time" viewBox="0 0 46 22" aria-hidden="true"><text x="0" y="17">9:41</text></svg><svg viewBox="0 0 71 19" class="system-icons" aria-hidden="true"><g fill="currentColor" stroke="none"><rect x="2" y="12" width="3" height="6" rx="1"/><rect x="7" y="9" width="3" height="9" rx="1"/><rect x="12" y="5" width="3" height="13" rx="1"/><rect x="17" y="2" width="3" height="16" rx="1"/></g><path d="M25 8q7-7 14 0m-11 3q4-4 8 0m-5 3q1-.8 2 0"/><rect x="45" y="5" width="22" height="11" rx="2"/><path d="M70 8v5"/><rect x="47" y="7" width="17" height="7" rx="1" fill="currentColor" stroke="none"/></svg></div>
<main ref="view" class="view" :data-screen="screen">
<section v-if="screen==='crew'" class="page crew">
<header class="page-head"><h1>Fleet</h1><span class="coins"><i></i>{{data.coins}}</span></header>
<article class="hero crew-hero"><div><small>HARBOR POST</small><h2>Build your<br>sea-mail fleet.</h2></div><img :src="crew[0].image" alt="Puffin-1 coastal seaplane mail bot"></article>
<div class="filters" aria-label="Fleet filters"><button v-for="f in crewFilters" :key="f" :aria-pressed="crewFilter===f" @click="crewFilter=f">{{f}}</button></div>
<div class="stack">
<button v-for="item in filteredCrew" :key="item.id" class="row crew-row" @click="preview(item.id)"><span class="tile" :class="item.tint"><img :src="item.image" alt=""></span><span><strong>{{item.name}}</strong><small>{{item.role}}</small></span><span class="row-state" :class="{active:data.courier===item.id}">{{data.courier===item.id?'Selected':isOwned(item.id)?'Inspect':item.price+' stamps'}}</span></button>
<p v-if="!filteredCrew.length" class="empty">All vessels unlocked.</p>
</div>
</section>
<section v-else-if="screen==='power'" class="page power">
<header class="page-head"><button class="circle" aria-label="Back to Fleet" @click="go('crew')"><svg><use href="#i-back"></use></svg></button><h1>Craft specs</h1></header>
<article class="power-hero" :class="chosen.tint"><small>{{String(chosen.id).padStart(2,'0')}} / VESSEL</small><div class="beam"></div><div class="power-grid"></div><img :src="chosen.image" :alt="chosen.name+' mail vessel'"><h2>{{chosen.name}}</h2><span>{{chosen.role}}</span></article>
<div class="stat-bars"><div v-for="(label,i) in statLabels" :key="label"><span>{{label}}</span><span>{{chosen.stats[i]}}/10</span><div class="segments" :class="'stat-'+i"><i v-for="n in 10" :key="n" :class="{lit:n<=chosen.stats[i]}"></i></div></div></div>
<button class="pill primary pinned" :disabled="!isOwned(chosen.id)&&data.coins<chosen.price" @click="chooseCourier">{{isOwned(chosen.id)?'Select '+chosen.name:data.coins>=chosen.price?'Unlock · '+chosen.price+' stamps':'Need '+(chosen.price-data.coins)+' more stamps'}}<svg><use href="#i-arrow"></use></svg></button>
</section>
<section v-else-if="screen==='gear'" class="page gear">
<header class="page-head"><h1>Cargo locker</h1><span class="coins"><i></i>{{data.coins}}</span></header>
<p class="intro">Rig one marine module before your next crossing.</p>
<article class="gear-hero" :class="equipped.tint"><div><small>{{equipped.id}} / RIGGED</small><h2>{{equipped.name}}</h2><p>{{equipped.bonus}}</p><span class="equipped">Equipped</span></div><img :src="equipped.image" :alt="equipped.name"></article>
<h2 class="list-head">Also unlocked</h2>
<div class="gear-grid"><button v-for="item in otherGear" :key="item.id" class="gear-item" @click="equip(item.id)"><span class="tile" :class="item.tint"><img :src="item.image" alt=""></span><strong>{{item.name}}</strong><small>{{item.bonus}}</small><span class="mini-arrow"><svg><use href="#i-arrow"></use></svg></span></button></div>
</section>
<section v-else-if="screen==='routes'" class="page routes">
<header class="page-head"><h1>Sea routes</h1></header>
<div class="filters" aria-label="Route filters"><button v-for="f in routeFilters" :key="f" :aria-pressed="routeFilter===f" @click="setRouteFilter(f)">{{f}}</button></div>
<div class="route-art" :class="{market:route.id===2}">
<img :src="art.track" alt="Cobalt toy archipelago sea-mail chart">
<span class="route-label">{{route.label}}</span>
<svg class="route-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
<path :d="route.preview" class="route-under"/><path :d="route.preview" class="route-line"/>
<g v-for="(stop,index) in route.stops" :key="stop" :transform="'translate('+route.nodes[stop].x+' '+route.nodes[stop].y+')'"><circle r="3.6" :class="{last:index===route.stops.length-1}"/><text y="1.3" text-anchor="middle">{{index+1}}</text></g>
</svg>
<button v-if="visibleRoutes.length>1" type="button" class="route-switch" aria-label="Next sea route" @click="advanceRoute"><svg aria-hidden="true"><use href="#i-arrow"></use></svg></button>
</div>
<h2 class="route-name" aria-live="polite">{{route.name}}</h2><p class="intro">{{route.blurb}}</p>
<div class="route-stats"><div><strong>{{route.stops.length}}</strong><small>Isles</small></div><div><strong>{{route.distance}}</strong><small>Channel</small></div><div><strong>{{practice?'Open':route.limit+' sec'}}</strong><small>{{practice?'Calm sea':'Tide timer'}}</small></div></div>
<button class="pill primary review pinned" @click="go('dispatch')">Review dispatch<svg><use href="#i-arrow"></use></svg></button>
</section>
<section v-else-if="screen==='dispatch'" class="page dispatch">
<header class="page-head"><button class="circle" aria-label="Back to Sea routes" @click="go('routes')"><svg><use href="#i-back"></use></svg></button><h1>Dispatch</h1></header>
<article class="hero dispatch-hero"><div><small>CLEAR FOR LAUNCH</small><h2>{{route.name}}.</h2><p>{{practice?'Untimed calm sea':'Beat the '+route.limit+'s tide'}}</p></div><img :src="courier.id===1?art.action:courier.image" :alt="courier.name+' ready for sea dispatch'"></article>
<h2 class="list-head">Flight manifest</h2>
<div class="stack loadout"><button v-for="row in loadout" :key="row.label" class="row" @click="go(row.screen)"><span class="tile" :class="row.tint"><img :src="row.image" alt=""></span><span><strong>{{row.label}}</strong><small>{{row.desc}}</small></span><span class="check"><svg><use href="#i-check"></use></svg></span></button></div>
<button class="pill lime start-run pinned" @click="startRun()">Launch mail run<svg><use href="#i-arrow"></use></svg></button>
</section>
<section v-else-if="screen==='pilot'" class="page pilot">
<header class="page-head"><h1>Skipper</h1><span class="coins"><i></i>{{data.coins}}</span></header>
<article class="pilot-hero"><img :src="art.medal" alt="Harbor Post skipper dispatch medal"><div><h2>Skipper 09</h2><p>Rank {{String(level).padStart(2,'0')}} · North Sound</p><div class="xp"><i :style="{width:(data.xp%900/9)+'%'}"></i></div><small>{{data.xp%900}} / 900 XP</small></div></article>
<h2 class="list-head">Logbook</h2>
<div class="pilot-stats"><article><strong>{{24+data.history.length}}</strong><small>Crossings</small></article><article><strong>{{9+perfectRuns}}</strong><small>Clean runs</small></article><article><strong>{{onTimeRate}}%</strong><small>On tide</small></article></div>
<h2 class="list-head history-head">Recent crossings</h2>
<div class="stack run-history"><button v-for="result in allRuns" :key="result.uid" class="row history-row" :class="{'on-time':!result.practice&&result.delivered===result.total}" @click="openResult(result)"><span><strong>{{result.name}}</strong><small>{{result.date}} · {{result.delivered}} / {{result.total}} sacks</small></span><time>{{formatTime(result.time)}}</time></button></div>
</section>
<section v-else-if="screen==='run'" class="page arcade">
<header class="page-head"><van-button class="circle pause" aria-label="Pause crossing" @click="pauseRun"><van-icon name="pause"></van-icon></van-button><h1>{{activeRoute.name}}</h1><span class="clock" :class="{low:!run.practice&&remaining<=15}" aria-live="off">{{formatTime(run.practice?elapsed:remaining)}}</span></header>
<div class="game-progress" aria-label="Island post stops"><div v-for="(stop,i) in activeRoute.stops" :key="stop" :class="{done:i<run.delivered,current:i===run.delivered}"><i>{{run.delivered>i?'✓':i+1}}</i><span>{{activeRoute.nodes[stop].name}}</span></div></div>
<div class="game-board" :class="{market:activeRoute.id===2}" aria-label="Archipelago sea-mail board">
<img :src="art.track" alt="">
<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="game-paths" aria-hidden="true"><line v-for="edge in activeRoute.edges" :key="edge[0]+'-'+edge[1]" :x1="activeRoute.nodes[edge[0]].x" :y1="activeRoute.nodes[edge[0]].y" :x2="activeRoute.nodes[edge[1]].x" :y2="activeRoute.nodes[edge[1]].y" :class="{open:edge.includes(run.position)}"/></svg>
<button v-for="(node,id) in activeRoute.nodes" :key="id" class="board-node" :class="{here:id===run.position,can:neighbors.includes(id),next:id===nextStop,complete:activeRoute.stops.slice(0,run.delivered).includes(id)}" :aria-label="node.name" :aria-current="id===run.position?'location':undefined" :disabled="!neighbors.includes(id)||paused" :style="{left:node.x+'%',top:node.y+'%'}" @click="move(id)"><span v-if="id!==run.position">{{activeRoute.stops.includes(id)?activeRoute.stops.indexOf(id)+1:node.mark}}</span></button>
<div class="courier-token" :style="{left:currentNode.x+'%',top:currentNode.y+'%'}"><img :src="courier.image" alt=""></div>
</div>
<div class="run-current"><strong>{{currentNode.name}}</strong><span>{{atDrop?'Mail sack ready to drop':nextStop?'Next post: '+activeRoute.nodes[nextStop].name:'Crossing complete'}}</span></div>
<div v-if="!atDrop" class="options" aria-label="Open channels"><button v-for="id in neighbors" :key="id" :disabled="paused||moving" @click="move(id)">{{activeRoute.nodes[id].name}}<svg><use href="#i-arrow"></use></svg></button></div>
<button v-else class="pill lime delivery" :disabled="paused||moving" @click="deliver">Drop mail sack<svg><use href="#i-check"></use></svg></button>
</section>
<section v-else class="page results">
<header class="page-head"><button class="circle" aria-label="View logbook" @click="go('pilot')"><svg><use href="#i-back"></use></svg></button><h1>Crossing log</h1></header>
<article class="hero result-hero" :class="{passed:report.delivered===report.total}"><div><small>{{report.practice?'CALM SEA RUN':'TIMED CROSSING'}}</small><h2>{{report.delivered===report.total?'All sea-mail landed.':'Tide window closed.'}}</h2><p>{{report.name}}</p></div><img :src="art.medal" alt=""></article>
<div class="pilot-stats"><article><strong>{{report.delivered}} / {{report.total}}</strong><small>Sacks</small></article><article><strong>{{formatTime(report.time)}}</strong><small>Time</small></article><article><strong>+{{report.reward}}</strong><small>Stamps</small></article></div>
<van-button class="pill primary" @click="go('pilot')">View logbook<van-icon name="arrow"></van-icon></van-button>
<button class="next-route" @click="retry">Chart another route<svg><use href="#i-arrow"></use></svg></button>
</section>
</main>
<nav v-if="showDock" class="dock" aria-label="Main tabs"><button v-for="tab in tabs" :key="tab" :aria-current="screen===tab?'page':undefined" @click="go(tab)"><svg><use :href="'#i-'+tab"></use></svg><span>{{tabLabels[tab]}}</span></button></nav>
<div class="home-indicator" aria-hidden="true"></div>
<div v-if="paused&&screen==='run'" class="scrim" @click.self="resumeRun">
<section class="pb-sheet pause-sheet" role="dialog" aria-modal="true" aria-labelledby="pause-title"><div class="sheet-grip"></div><header><h2 id="pause-title">Crossing paused</h2><button class="circle" aria-label="Resume crossing" @click="resumeRun"><van-icon name="cross"></van-icon></button></header><p>{{run.delivered}} of {{activeRoute.stops.length}} mail sacks delivered</p><button class="pill primary" @click="resumeRun">Resume<svg><use href="#i-arrow"></use></svg></button><button class="next-route" @click="endRun">End crossing and log result</button></section>
</div>
<p v-if="toast" class="toast" role="status">{{toast}}</p>
<div hidden aria-hidden="true"><button v-for="target in captureRoutes" :key="target" :data-jump="target" @click="jump(target)">{{target}}</button></div>
</div></div></div>
<script>
const {createApp,ref,reactive,computed,nextTick}=Vue;
createApp({setup(){
const art={rivet:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-00.webp',zip:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-01.webp',clover:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-02.webp',satchel:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-03.webp',beacon:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-04.webp',guard:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-05.webp',medal:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-06.webp',track:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-07.webp',action:'https://pickbits.mayplay.app/template-assets/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2/slot-08.webp'};
const crew=[{id:1,name:'Puffin-1',role:'All-weather seaplane',stats:[7,8,6],price:0,image:art.rivet,tint:'red'},{id:2,name:'Zephyr',role:'Express airship',stats:[9,5,7],price:0,image:art.zip,tint:'blue'},{id:3,name:'Barnacle',role:'Heavy mail ferry',stats:[5,9,8],price:180,image:art.clover,tint:'green'}];
const gear=[{id:1,name:'Gale Mailbag',bonus:'+2 Cargo',image:art.satchel,tint:'green'},{id:2,name:'Beacon Buoy',bonus:'+2 Rudder',image:art.beacon,tint:'blue'},{id:3,name:'Storm Trunk',bonus:'+1 Cargo',image:art.guard,tint:'yellow'}];
const courses=[
{id:1,name:'Beacon Sound',label:'SOUND / 01',blurb:'Three island drops along the outer fog channels.',distance:'1.4 nm',limit:90,preview:'M17 76 L32 76 L40 56 L56 55 L68 31 L85 25',stops:['d','f','g'],nodes:{a:{x:17,y:76,name:'South jetty',mark:'S'},b:{x:32,y:76,name:'Bell buoy',mark:'×'},c:{x:24,y:46,name:'Shoal cut',mark:'×'},d:{x:40,y:56,name:'Cedar cay'},e:{x:56,y:55,name:'Wind vane',mark:'×'},f:{x:68,y:31,name:'Beacon rock'},g:{x:85,y:25,name:'North lighthouse'}},edges:[['a','b'],['a','c'],['b','d'],['c','d'],['c','e'],['d','e'],['e','f'],['f','g']]},
{id:2,name:'Atoll Express',label:'ATOLL / 02',blurb:'A brisk tailwind weave across the inner salt flats.',distance:'1.8 nm',limit:100,preview:'M15 27 L34 30 L48 51 L67 47 L80 73 L49 82',stops:['c','f','g'],nodes:{a:{x:15,y:27,name:'Seaplane slip',mark:'S'},b:{x:34,y:30,name:'Kelp pass',mark:'×'},c:{x:48,y:51,name:'Salt pier'},d:{x:25,y:69,name:'Tide bend',mark:'×'},e:{x:67,y:47,name:'Gull shoal',mark:'×'},f:{x:80,y:73,name:'Weather post'},g:{x:49,y:82,name:'Harbor hall'}},edges:[['a','b'],['a','d'],['b','c'],['c','d'],['c','e'],['d','g'],['e','f'],['f','g']]}
];
const storeKey='pickbits.harbor-post.demo2';
const initial={coins:240,owned:[1,2],courier:1,gear:1,xp:6940,history:[{uid:'sample1',course:1,name:'Beacon Sound',date:'Today',delivered:3,total:3,time:82,reward:18,practice:false},{uid:'sample2',course:2,name:'Atoll Express',date:'Nov 22',delivered:2,total:3,time:108,reward:7,practice:false}]};
let saved;
try{saved=JSON.parse(localStorage.getItem(storeKey));}catch{}
const data=reactive({...initial,...saved});
function save(){try{localStorage.setItem(storeKey,JSON.stringify(data));}catch{}}
const tabs=['crew','gear','routes','pilot'],captureRoutes=['crew','power','gear','routes','dispatch','pilot','run','result'];
const tabLabels={crew:'Fleet',gear:'Cargo',routes:'Routes',pilot:'Skipper'};
const screen=ref('crew'),view=ref(null),crewFilter=ref('All craft'),routeFilter=ref('All routes'),crewPreview=ref(1),routeChoice=ref(1),toast=ref('');
const crewFilters=['All craft','Unlocked','Locked'],routeFilters=['All routes','Calm sea','Timed'];
const statLabels=['Airspeed','Cargo','Rudder'];
const isOwned=id=>data.owned.includes(id);
const chosen=computed(()=>crew.find(c=>c.id===crewPreview.value)||crew[0]);
const courier=computed(()=>crew.find(c=>c.id===data.courier)||crew[0]);
const equipped=computed(()=>gear.find(i=>i.id===data.gear)||gear[0]);
const otherGear=computed(()=>gear.filter(i=>i.id!==equipped.value.id));
const filteredCrew=computed(()=>crew.filter(c=>crewFilter.value==='All craft'||isOwned(c.id)===(crewFilter.value==='Unlocked')));
const practice=computed(()=>routeFilter.value==='Calm sea');
const visibleRoutes=computed(()=>practice.value?[courses[0]]:courses);
const route=computed(()=>visibleRoutes.value.find(r=>r.id===routeChoice.value)||courses[0]);
const showDock=computed(()=>tabs.includes(screen.value));
const loadout=computed(()=>[{label:courier.value.name,desc:'Mail vessel',image:courier.value.image,tint:courier.value.tint,screen:'crew'},{label:equipped.value.name,desc:'Rigged cargo',image:equipped.value.image,tint:equipped.value.tint,screen:'gear'},{label:route.value.name,desc:route.value.stops.length+' island posts',image:art.beacon,tint:'blue',screen:'routes'}]);
const seeded=[{uid:'sample1',course:1,name:'Beacon Sound',date:'Today',delivered:3,total:3,time:82,reward:18,practice:false},{uid:'sample2',course:2,name:'Atoll Express',date:'Nov 22',delivered:2,total:3,time:108,reward:7,practice:false}];
const report=ref(seeded[0]);
const allRuns=computed(()=>[...data.history,...seeded]);
const perfectRuns=computed(()=>data.history.filter(item=>item.delivered===item.total&&!item.practice).length);
const onTimeRate=computed(()=>Math.round(100*(23+perfectRuns.value)/(24+data.history.filter(item=>!item.practice).length)));
const level=computed(()=>Math.floor(data.xp/900)+1);
const run=reactive({course:1,practice:false,showcase:false,position:'a',delivered:0});
const elapsed=ref(0),paused=ref(false),moving=ref(false);
let interval,moveTimer,toastTimer,clockStarted=null,clockBudget=0;
const activeRoute=computed(()=>courses.find(r=>r.id===run.course)||courses[0]);
const currentNode=computed(()=>activeRoute.value.nodes[run.position]);
const neighbors=computed(()=>activeRoute.value.edges.filter(edge=>edge.includes(run.position)).map(edge=>edge.find(id=>id!==run.position)));
const nextStop=computed(()=>activeRoute.value.stops[run.delivered]);
const atDrop=computed(()=>nextStop.value===run.position);
const remaining=computed(()=>Math.max(0,activeRoute.value.limit-elapsed.value));
function go(target){
screen.value=target;
nextTick(()=>{view.value?.scrollTo(0,0);});
}
function announce(value){
toast.value=value;clearTimeout(toastTimer);
toastTimer=setTimeout(()=>{toast.value='';},1800);
}
function preview(id){crewPreview.value=id;go('power');}
function chooseCourier(){
if(!isOwned(chosen.value.id)){
if(data.coins<chosen.value.price)return;
data.coins-=chosen.value.price;
data.owned.push(chosen.value.id);
}
data.courier=chosen.value.id;save();go('crew');
announce(chosen.value.name+' selected');
}
function equip(id){data.gear=id;save();announce(equipped.value.name+' rigged');}
function setRouteFilter(value){routeFilter.value=value;routeChoice.value=visibleRoutes.value[0].id;}
function advanceRoute(){
const index=visibleRoutes.value.findIndex(r=>r.id===route.value.id);
routeChoice.value=visibleRoutes.value[(index+1)%visibleRoutes.value.length].id;
}
function formatTime(seconds){return [Math.floor(seconds/60),Math.floor(seconds%60)].map(n=>String(n).padStart(2,'0')).join(':');}
function stopClock(){clearInterval(interval);}
function tick(){
elapsed.value=Math.floor((clockBudget+Date.now()-clockStarted)/1000);
if(!run.practice&&remaining.value===0)endRun();
}
function freezeClock(){
if(clockStarted!==null)clockBudget+=Date.now()-clockStarted;
clockStarted=null;
stopClock();
elapsed.value=Math.floor(clockBudget/1000);
}
function playClock(){clockStarted=Date.now();stopClock();interval=setInterval(tick,170);}
function startRun(forCapture=false){
run.course=route.value.id;run.practice=practice.value;run.showcase=forCapture;run.position='a';run.delivered=0;
clearTimeout(moveTimer);moving.value=false;elapsed.value=0;paused.value=false;clockBudget=0;
go('run');
if(!forCapture)playClock();
}
function move(id){
if(!neighbors.value.includes(id)||moving.value||paused.value||screen.value!=='run')return;
run.position=id;moving.value=true;
const bump=equipped.value.id===2?55:0;
moveTimer=setTimeout(()=>{moving.value=false;},390-courier.value.stats[0]*23-bump);
}
function deliver(){
if(!atDrop.value||moving.value||paused.value||screen.value!=='run')return;
run.delivered++;
if(run.delivered===activeRoute.value.stops.length){endRun();return;}
announce('Mail sack '+run.delivered+' landed');
}
function pauseRun(){
if(paused.value)return;
freezeClock();paused.value=true;
nextTick(()=>document.querySelector('.pause-sheet .pill')?.focus());
}
function resumeRun(){if(!paused.value)return;paused.value=false;if(!run.showcase)playClock();}
function endRun(){
if(screen.value!=='run')return;
freezeClock();paused.value=false;
const total=activeRoute.value.stops.length;
const completed=run.delivered===total;
const time=Math.min(elapsed.value,run.practice?Infinity:activeRoute.value.limit);
const uplift=equipped.value.id===1?2:equipped.value.id===3?1:0;
const reward=run.practice||run.showcase?0:run.delivered*5+(completed?10+uplift:0);
const result={uid:crypto.randomUUID?.()||Date.now().toString(),course:run.course,name:activeRoute.value.name,date:new Intl.DateTimeFormat('en',{month:'short',day:'numeric'}).format(new Date()),delivered:run.delivered,total,time,reward,practice:run.practice};
if(!run.showcase){data.history.unshift(result);data.coins+=reward;data.xp+=reward*6;save();}
openResult(result);
}
function openResult(result){report.value=result;go('result');}
function retry(){
routeFilter.value=report.value.practice?'Calm sea':'Timed';
routeChoice.value=report.value.course;
go('routes');
}
function jump(target){
stopClock();clearTimeout(moveTimer);clockStarted=null;
if(target==='power'){preview(1);return;}
if(target==='run'){startRun(true);return;}
if(target==='result'){openResult(seeded[0]);return;}
go(target);
}
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&screen.value==='run'){if(paused.value)resumeRun();else pauseRun();}});
return {art,crew,data,isOwned,captureRoutes,tabs,tabLabels,screen,view,crewFilters,crewFilter,filteredCrew,chosen,preview,statLabels,chooseCourier,otherGear,equipped,equip,routeFilters,routeFilter,setRouteFilter,visibleRoutes,route,advanceRoute,practice,courier,loadout,startRun,level,perfectRuns,onTimeRate,allRuns,report,openResult,formatTime,showDock,go,jump,toast,run,activeRoute,elapsed,remaining,paused,pauseRun,resumeRun,endRun,currentNode,neighbors,nextStop,atDrop,moving,move,deliver,retry};
}}).use(vant).mount('#app');
</script>
<script>
(() => {
const route = new URLSearchParams(location.search).get('reviewScreen');
if (!["crew", "dispatch", "gear", "pilot", "power", "routes"].includes(route)) return;
const select = () => {
const button = Array.from(document.querySelectorAll('button[data-jump]'))
.find(item => item.dataset.jump === route);
if (!button) return false;
button.click();
return true;
};
if (select()) return;
const observer = new MutationObserver(() => {
if (select()) observer.disconnect();
});
observer.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['data-jump']});
setTimeout(() => observer.disconnect(), 4000);
})();
</script>
</body>
</html>
```
