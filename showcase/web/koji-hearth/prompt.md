## 一、复刻指令与设计规范

> 请严格按下方 `tokens.css` 与 `index.html` 落地 `440×956`（iPhone 比例）可交互移动应用界面，保留全部设计 Token、统一灵动岛状态栏与交互状态机。

- **应用主题**：Kōji · Modern Japanese Hearth
- **产品简介**：东京现代炭火发酵料理餐厅点餐与订座体验，含菜品配料拆解与到店预约。
- **视觉风格**：暖奶油纸底、暗调烛光主图、陶土橙与橄榄绿配色、编辑部衬线标题

### 素材清单
- `slot-01.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-01.webp
- `slot-02.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-02.webp
- `slot-03.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-03.webp
- `slot-04.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-04.webp
- `slot-05.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-05.webp
- `slot-06.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-06.webp
- `slot-07.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-07.webp
- `slot-08.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-08.webp
- `slot-09.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-09.webp
- `slot-10.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-10.webp
- `slot-11.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-11.webp
- `slot-12.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-12.webp
- `slot-13.webp`: https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-13.webp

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
:root{--ink:#1a1b16;--cream:#f8f4e9;--soft:#efebe0;--olive:#353e21;--orange:#dd673e;--muted:#5f6058;--serif:Georgia,"Times New Roman",serif;--sans:"Avenir Next",Avenir,system-ui,sans-serif;--ease-spring:cubic-bezier(.19,.8,.23,1.1)}
*{box-sizing:border-box}
[v-cloak]{display:none}
body{margin:0;background:#d8cabe;color:var(--ink);font:470 16px/1.45 var(--sans);-webkit-font-smoothing:antialiased}
button,input{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;transition:transform .18s var(--ease-spring)}
button:not(:disabled):active{transform:scale(.974)}
button:focus-visible,input:focus-visible{outline:2px solid #9b613c;outline-offset:3px}
h1,h2,p{margin:0}
h1{font:400 49px/1.07 var(--serif);letter-spacing:-.05em}
h2{font-weight:680;line-height:1.2}
img{display:block;max-width:100%}
#app{display:grid;justify-items:center;gap:13px;padding:12px 0 25px;--pb-brand:var(--olive);--pb-paper:var(--cream);--pb-surface:var(--soft);--pb-ink:var(--ink);--pb-font:var(--sans);--pb-font-display:var(--serif);--pb-radius:28px;--pb-control-h:62px;--pb-sheet-radius:34px;--pb-overlay:#452d1d7d}
.preview-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;max-width:calc(100% - 18px)}
.preview-nav button{border:1px solid #bfae9e;background:var(--cream);padding:6px 12px;border-radius:13px;font-size:13px}
.preview-nav button[aria-pressed=true]{background:var(--olive);color:#fff}
.device{width:440px;height:956px;max-width:100%;min-width:0;display:flex;flex-direction:column;position:relative;isolation:isolate;overflow:hidden;background:var(--cream)}
html.is-embed,body.is-embed{height:100%;overflow:hidden}
body.is-embed #app{display:block;width:100%;height:100%;padding:0}
body.is-embed .preview-nav{display:none}
.statusbar{height:67px;position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;align-items:flex-start;padding:23px 31px 0;z-index:5;pointer-events:none;color:#141510}
.theme-home .statusbar,.theme-menu .statusbar{color:#fff}
.statusbar b{font:700 16px/17px system-ui,sans-serif}
.statusbar svg{display:block}
.homebar{position:absolute;inset:auto 0 0;height:22px;display:grid;place-items:center;z-index:4;pointer-events:none}
.homebar::after{content:"";width:138px;height:4px;border-radius:6px;background:#171812}
.view{flex:1;min-height:0;min-width:0;overflow:auto;scrollbar-width:none;display:flex;outline:none!important}
.screen{width:100%;min-width:0;flex:none;display:flex;flex-direction:column;min-height:100%;animation:enter .28s var(--ease-spring) backwards}
@keyframes enter{from{opacity:.23;transform:translateY(5px)}
to{opacity:1;transform:translateY(0)}
}
.photo-hero{position:relative;isolation:isolate;flex:none;color:#fff;background:#21140b}
.photo-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.photo-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#110b07c5,#130b0654 54%,transparent);z-index:-1}
.home-hero{height:628px;overflow:clip}
.home-hero>img{object-position:center;translate:17px 42px;mask-image:linear-gradient(to right,transparent,#000 10%),linear-gradient(transparent,#000 10%);mask-composite:intersect}
.home-hero::after{background:linear-gradient(90deg,#110b07ae,#130b0645 58%,transparent)}
.hero-inner{display:flex;flex-direction:column;padding:65px 33px 30px;height:100%}
.home-hero header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.home-hero header h1{font-size:51px}
.home-hero header p,.menu-hero p{font-size:12px;font-weight:650;letter-spacing:.225em;line-height:1.5;margin-top:7px}
.home-hero header span,.toolbar{display:flex;align-items:center;justify-content:space-between;gap:11px}
.circle{display:grid;place-items:center;width:62px;height:62px;padding:0;color:var(--ink);background:#fff;border-radius:50%;position:relative;flex:none}
.circle .van-icon{font-size:23px}
.circle.portrait{overflow:hidden;border:3px solid #f8f2e9}
.circle.portrait img{width:100%;height:100%;object-fit:cover}
.circle>i:not(.van-icon){position:absolute;right:-1px;top:-1px;min-width:15px;height:15px;display:grid;place-items:center;background:#da673c;color:#fff;font-size:10px;border-radius:100%}
.hero-copy{margin-top:38px}
.hero-copy h2{font:400 49px/.99 var(--serif);letter-spacing:-.042em;text-shadow:0 2px 10px #140b075d}
.hero-copy>p{font-size:16px;line-height:1.36;margin:17px 0 17px;max-width:230px;text-shadow:0 1px 7px #140b0754}
.orange,.olive,.plain{display:flex;align-items:center;justify-content:center;gap:11px;min-height:57px;border-radius:999px;padding:6px 17px;color:white;background:var(--olive);font-weight:660;font-size:15px;text-align:center}
.orange{background:var(--orange);justify-content:space-between;min-width:219px;min-height:57px;padding:4px 4px 4px 23px}
.orange span{width:47px;height:47px;border-radius:50%;background:#11120d;display:grid;place-items:center;font-size:22px}
.home-panel,.menu-panel{background:var(--cream);border-radius:36px 36px 0 0;margin-top:-24px;padding:23px 21px 20px;position:relative;z-index:2;flex:none}
.home-panel::before,.menu-panel::before{content:"";position:absolute;top:-15px;left:50%;translate:-50%;width:57px;height:4px;border-radius:8px;background:#f6f1e4}
.home-actions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-bottom:24px}
.home-actions button{display:grid;justify-items:center;gap:8px;padding:0;min-width:0;font-size:14px;font-weight:560;white-space:nowrap}
.home-actions button>i{display:grid;place-items:center;border-radius:50%;width:69px;height:69px;background:#fffaf1;font-size:26px;box-shadow:0 3px 11px #2d2b1d0e}
.home-actions button>i svg{width:29px;height:29px}
.home-actions button:first-child>i{color:#fff;background:#485238}
.home-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.home-tiles button{position:relative;display:grid;gap:8px;text-align:left;padding:0 0 10px;background:#fbf7ee;border-radius:20px;overflow:hidden}
.home-tiles img{width:100%;height:87px;object-fit:cover}
.home-tiles span{display:block;padding:0 37px 0 12px}
.home-tiles b,.home-tiles small{display:block}
.home-tiles b{font-size:17px}
.home-tiles small{font-size:13px;color:#60615a}
.home-tiles button>i{position:absolute;right:9px;bottom:13px;border:1px solid #ddd8c8;border-radius:50%;width:31px;height:31px;display:grid;place-items:center}
.menu-hero{height:378px}
.menu-hero>img{object-position:58% 51%}
.menu-hero::after{background:linear-gradient(90deg,#110b07c5,#170b0840 59%,transparent),linear-gradient(0deg,#170e085c,transparent 50%)}
.menu-hero .hero-inner{justify-content:space-between;padding:65px 28px 62px}
.menu-hero h1{color:#fff;font-size:57px;margin-top:17px}
.menu-hero p{line-height:1.55}
.menu-panel{padding:18px 17px 31px;margin-top:-38px}
.menu-filters{display:flex;flex-wrap:nowrap;overflow:auto;scrollbar-width:none;gap:9px;margin-bottom:24px}
.menu-filters button{border-radius:999px;background:#efebe0;padding:7px 13px;min-height:45px;white-space:nowrap;flex:1 0 auto;font-size:13px;font-weight:600}
.menu-filters button[aria-pressed=true]{background:var(--olive);color:#fff}
.menu-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}
.menu-card{position:relative;overflow:hidden;border-radius:21px;background:#10100c;color:#fff}
.menu-card>button:first-child{display:block;width:100%;padding:0;color:inherit;text-align:left}
.menu-card img{width:100%;height:164px;object-fit:cover;object-position:center 53%}
.menu-card>button:first-child span{display:grid;gap:3px;padding:8px 11px}
.menu-card b{font-size:14px;line-height:1.18;font-weight:650;min-height:2.36em;display:block}
.menu-card small{font-size:14px;font-weight:620;padding-right:46px}
.menu-card .add{position:absolute;right:8px;bottom:9px;width:39px;height:39px}
.menu-card .add .van-icon{font-size:20px}
.list-cta{width:100%;margin-top:20px}
.detail{padding:0 0 13px}
.dish-head{flex:none;position:relative}
.dish-head .toolbar{position:relative;z-index:1;padding:64px 26px 0}
.dish-frame{touch-action:pan-y pinch-zoom;height:331px;overflow:hidden;border-radius:50% 50% 50% 50% / 15% 15% 15% 15%;margin-top:-12px}
.dish-frame img{user-select:none;width:100%;height:100%;object-fit:cover;object-position:50% 47%;transform:scale(1);transform-origin:50% 43%;transition:transform .27s}
.dish-frame img.scene-1{transform:scale(1.23);transform-origin:58% 53%}
.dish-frame img.scene-2{transform:scale(1.43);transform-origin:43% 30%}
.dish-frame img.scene-3{transform:scale(1.27);transform-origin:77% 64%}
.dots{position:absolute;left:50%;bottom:3px;translate:-50%;display:flex}
.dots button{position:relative;display:grid;place-items:center;width:18px;height:29px;border-radius:12px;padding:0}
.dots button::before{content:"";display:block;width:8px;height:8px;border-radius:50%;background:#ede2d27a}
.dots button[aria-pressed=true]::before{background:white}
.detail-copy{padding:16px 27px 8px}
.dish-title{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.dish-title h1{font-size:43px;letter-spacing:-.043em}
.dish-title p{color:var(--muted);font-size:12px;letter-spacing:.19em;font-weight:670;margin-top:5px}
.dish-title .circle{background:#efebe0;width:53px;height:53px}
.price{display:block;margin-top:11px;font-size:30px;font-weight:650;line-height:1.09;letter-spacing:-.035em}
.facts{display:flex;gap:0;align-items:center;flex-wrap:wrap;margin-top:18px}
.facts span{display:flex;align-items:center;gap:7px;min-height:22px;font-size:13px;font-weight:600;padding:0 11px;border-left:1px solid #ddd7c6}
.facts span:first-child{border-left:0;padding-left:0}
.facts span:last-child{padding-right:0}
.facts .van-icon{font-size:20px}
.facts span:is(:first-child,:last-child) .van-icon{color:#df7550}
.description{color:#56574f;font-size:16px;margin-top:17px}
.ingredients{border-top:1px solid #e3ddd0;margin-top:18px;padding-top:17px}
.ingredients h2{font-size:16px;font-weight:640;margin-bottom:9px}
.ingredients>div{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.ingredients button{display:grid;justify-items:center;gap:4px;padding:0;font-size:12px}
.ingredients span{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:#eee8d9}
.ingredients img{width:45px;height:45px;object-fit:contain}
.dish-footer{z-index:3;display:grid;grid-template-columns:auto minmax(0,1fr);gap:9px;align-items:center;padding:7px 21px 25px;background:var(--cream);min-height:87px}
.device .van-stepper{display:inline-flex;align-items:center;padding:4px;border:1px solid #dfd7c5;border-radius:999px;white-space:nowrap;background:#fbf7ee;--van-stepper-background:#f1ebdd;--van-stepper-button-disabled-color:transparent;--van-stepper-button-disabled-icon-color:#a29c90}
.device .van-stepper :is(.van-stepper__minus,.van-stepper__plus){border-radius:50%;flex-shrink:0}
.device .van-stepper :is(.van-stepper__minus,.van-stepper__plus)::before{height:1.5px}
.device .van-stepper .van-stepper__plus::after{width:1.5px}
.device .van-stepper__input{background:transparent}
.device .van-stepper__input:focus-visible{outline:2px solid var(--olive);outline-offset:-2px;border-radius:8px}
.dish-footer>.olive{min-height:60px;padding-inline:10px;gap:6px;white-space:nowrap;font-size:15px}
.dish-footer .olive small{opacity:.72}
.sub-screen{padding:68px 23px 33px;gap:20px}
.sub-screen h1{font-size:45px}
.sub-screen .toolbar .circle{width:55px;height:55px}
.bag-items,.reservation-form,.history-list,.sheet-actions{display:grid;gap:12px}
.bag-items article{display:grid;grid-template-columns:92px minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px;border-radius:19px;background:#fffaf1}
.bag-items article img{width:92px;height:66px;object-fit:cover;border-radius:14px}
.bag-items article small{display:block;color:var(--muted);margin-top:3px}
.order-actions{display:grid;gap:12px}
.order-actions p{display:flex;justify-content:space-between}
.reservation-cover{width:100%;height:195px;object-fit:cover;border-radius:28px}
.reservation-form p{color:var(--muted)}
.date,.party,.times button,.history-list article{border-radius:19px;background:#eee8da;text-align:left;padding:10px 15px;min-height:48px}
.date,.party{display:flex;justify-content:space-between;align-items:center;gap:8px}
.times{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.times button{text-align:center}
.times button[aria-pressed=true]{background:var(--olive);color:white}
.history-list article{display:grid;gap:6px}
.history-list article button{justify-self:start;background:#fbf7ec;border-radius:999px;padding:7px 13px;margin-top:5px}
.history-list small,.empty{color:var(--muted)}
.error{font-size:13px;color:#a23d30!important}
.discovery{display:grid;gap:13px}
.discovery img{width:100%;height:220px;object-fit:cover;border-radius:25px}
.local-sheet.van-popup,.device .van-popup.van-calendar{position:absolute;padding:16px 22px 25px;background:var(--cream)}
.device .van-overlay{position:absolute}
.sheet-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.sheet-head .circle{width:45px;height:45px}
.plain{background:#efe8d8;color:#372e25}
.local-sheet .olive,.local-sheet .plain{width:100%}
.local-sheet .olive{margin-top:9px}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
.visit-tabs{display:flex;gap:8px;flex-wrap:wrap}
.visit-tabs button{min-height:44px;border-radius:999px;background:#eee8da;padding:8px 16px}
.visit-tabs button[aria-pressed=true]{background:var(--olive);color:white}
.history-list time{font-size:13px;color:var(--muted)}
.saved-dishes{display:grid;gap:10px}
.saved-dishes button{display:grid;grid-template-columns:68px minmax(0,1fr) auto;gap:13px;align-items:center;text-align:left;background:#fbf7ee;border-radius:16px;padding:9px 13px 9px 9px}
.saved-dishes img{width:68px;height:61px;object-fit:cover;border-radius:11px}
.saved-dishes small{display:block;color:var(--muted)}
.receipt ul{list-style:none;margin:0;padding:0}
.receipt :is(li,p){display:flex;gap:12px;justify-content:space-between;padding:9px 0}
.receipt li{border-bottom:1px solid #ded6c4}
.empty>.plain{margin-top:12px}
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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Kōji · Hearth and dining</title>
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
<span>{{label}}</span><strong>{{display || '选择' + label}}</strong><van-icon name="arrow" />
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
<header class="pb-sheet-head"><h2>{{title}}</h2><button ref="closeButton" type="button" class="pb-close" aria-label="关闭" @click="$emit('update:show',false)"><van-icon name="cross"/></button></header>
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
<script>try{if(window!==window.parent||new URLSearchParams(location.search).get('embed')==='1'||innerWidth<=480)document.documentElement.classList.add('is-embed');}catch{}</script>
</head><body><div id="app" class="pb-ui" v-cloak>
<div class="preview-nav" aria-label="Screen previews"><button v-for="item in screens" :key="item.id" :data-jump="item.id" :aria-pressed="page===item.id" @click="preview(item.id)">{{item.label}}</button></div>
<div class="pb-phone-frame pb-phone-standalone"><div class="pb-phone-display"><div class="device" :class="'theme-'+page">
<div class="statusbar" aria-hidden="true"><b>9:41</b><svg viewBox="0 0 74 18" width="74" height="18" fill="none"><rect x="0" y="11" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="8" width="3" height="8" rx="1" fill="currentColor"/><rect x="10" y="5" width="3" height="11" rx="1" fill="currentColor"/><rect x="15" y="2" width="3" height="14" rx="1" fill="currentColor"/><path d="M24 6a12 12 0 0 1 16 0m-13 4a8 8 0 0 1 10 0m-7 3a3 3 0 0 0 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="16" r="1" fill="currentColor"/><rect x="47" y="3" width="23" height="12" rx="3" stroke="currentColor"/><rect x="49" y="5" width="19" height="8" rx="1.5" fill="currentColor"/><path d="M72 7v4" stroke="currentColor" stroke-linecap="round"/></svg></div>
<main class="view" ref="view" tabindex="-1" :data-screen="page">
<section v-if="page==='home'" class="screen home">
<div class="home-hero photo-hero">
<img :src="art.burger" alt="A seared Wagyu Katsu Sando by warm hearth light">
<div class="hero-inner">
<header><div><h1>Kōji</h1><p>WARM HEARTH<br>QUIETER<br>EVENINGS</p></div><span><button class="circle portrait" aria-label="Orders and reservations" @click="go('history')"><img :src="art.face" alt=""></button><button class="circle notice" aria-label="Notifications" @click="openNotice"><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9a6 6 0 0 0-12 0c0 6-2 6-2 8h16c0-2-2-2-2-8m-8 11c.6 1.4 3.4 1.4 4 0"/></svg><i v-if="!noticeSeen"></i></button></span></header>
<div class="hero-copy"><h2>Crafted<br>Fire Brings<br>Tables Closer</h2><p>Discover seasonal hearth cooking, shaped with patient fermentation and flame.</p><button class="orange" @click="go('menu')">Explore Menu <span><van-icon aria-hidden="true" name="arrow"></van-icon></span></button></div>
</div>
</div>
<div class="home-panel">
<div class="home-actions"><button v-for="item in shortcuts" :key="item.page" @click="go(item.page)"><i><svg v-if="item.page==='menu'" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4l5.5 6m-3.5-8 5 5.6c1.3 1.5 1 2.6-.1 3.7L4.2 19m-2-12.9 4 4.4c1.6 1.7 2.8 1.5 4.2.2m4.7 1.3 4.8 5.3M18.8 3.2C16.6 4.5 13 8 14 10.2l1.1 1.1 2.2-2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><svg v-else-if="item.page==='offers'" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 4h9l8.2 8.2a1.7 1.7 0 0 1 0 2.4l-5.5 5.5a1.7 1.7 0 0 1-2.4 0L3 11z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.6" cy="8.1" r="1.5" stroke="currentColor" stroke-width="1.5"/></svg><svg v-else-if="item.page==='book'" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 4v4m8-4v4m-8 6h3m3 0h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><van-icon v-else aria-hidden="true" :name="item.icon"></van-icon></i><span>{{item.label}}</span></button></div>
<div class="home-tiles"><button @click="go('menu')"><img :src="art.pasta" alt=""><span><b>Menu</b><small>Explore our hearth plates</small></span><i><van-icon aria-hidden="true" name="arrow"></van-icon></i></button><button @click="go('book')"><img :src="art.room" alt=""><span><b>Reservations</b><small>Reserve a counter or table seat</small></span><i><van-icon aria-hidden="true" name="arrow"></van-icon></i></button></div>
</div>
</section>
<section v-if="page==='detail'" class="screen detail">
<div class="dish-head"><div class="toolbar"><button class="circle" aria-label="Back" @click="returnTo(detailFrom)"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><button class="circle" aria-label="More options" @click="sheet='more'"><van-icon aria-hidden="true" name="ellipsis"></van-icon></button></div>
<div class="dish-frame" role="group" aria-label="Dish photo" tabindex="0" @pointerdown="startPhotoDrag" @pointerup="finishPhotoDrag" @pointercancel="photoDrag=null" @keydown.left.prevent="turnPhoto(-1)" @keydown.right.prevent="turnPhoto(1)"><img draggable="false" :class="'scene-'+scene" :src="art[dish.image]" :alt="dish.name"></div><div class="dots" aria-label="Dish views"><button v-for="(label,i) in ['Full plate','Close-up','Garnish','Side view']" :key="label" :aria-label="label" :aria-pressed="scene===i" @click="scene=i"></button></div></div>
<div class="detail-copy"><div class="dish-title"><div><h1>{{dish.name}}</h1><p>{{dish.subtitle}}</p></div><button class="circle" :aria-label="liked?'Remove favorite':'Save favorite'" :aria-pressed="liked" @click="toggleFavorite"><van-icon aria-hidden="true" :name="liked?'like':'like-o'"></van-icon></button></div>
<strong class="price">{{money(dish.price)}}</strong>
<div class="facts"><span><van-icon aria-hidden="true" name="star"></van-icon>{{dish.rating}} ({{dish.reviews}}+)</span><span><van-icon aria-hidden="true" name="clock-o"></van-icon>{{dish.time}} min</span><span><van-icon aria-hidden="true" name="fire"></van-icon>{{dish.cal}} cal</span></div>
<p class="description">{{dish.desc}}</p>
<div v-if="dish.id==='salmon'" class="ingredients"><h2>Ingredients</h2><div><button v-for="item in ingredients" :key="item.name" @click="ingredient=item;sheet='ingredient'"><span><img :src="art[item.asset]" alt=""></span>{{item.name}}</button></div></div>
</div>
</section>
<section v-if="page==='menu'" class="screen menu">
<div class="menu-hero photo-hero"><img :src="art.room" alt="A lantern-lit Japanese timber dining room"><div class="hero-inner"><div class="toolbar"><button class="circle" aria-label="Back to Kōji" @click="go('home')"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><button class="circle" :aria-label="'Order bag, '+cartCount+' items'" @click="openBag"><van-icon aria-hidden="true" name="ellipsis"></van-icon><i v-if="cartCount">{{cartCount}}</i></button></div><div><p>SEASONAL<br>CHARCOAL &amp; KOJI<br>HEARTH KITCHEN</p><h1>Our Menu</h1></div></div></div>
<div class="menu-panel"><div class="menu-filters" aria-label="Menu categories"><button v-for="item in ['All','Small Plates','Hearth','Sweets']" :key="item" :aria-pressed="category===item" @click="category=item">{{item}}</button></div>
<div class="menu-grid"><article v-for="item in filteredMenu" :key="item.id" class="menu-card"><button :aria-label="'View '+item.name" @click="openDish(item)"><img :src="art[item.image]" :alt="item.name"><span><b>{{item.name}}</b><small>{{money(item.price)}}</small></span></button><button class="circle add" :aria-label="'Add '+item.name" @click="change(item,1)"><van-icon aria-hidden="true" name="plus"></van-icon></button></article></div>
<button v-if="cartCount" class="olive list-cta" @click="openBag">View order · {{cartCount}} {{cartCount===1?'item':'items'}} · {{money(cartTotal)}}</button></div>
</section>
<section v-if="page==='bag'" class="screen sub-screen">
<div class="toolbar"><button class="circle" :aria-label="bagFrom==='detail'?'Back to dish':'Back to menu'" @click="returnTo(bagFrom)"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><button class="circle" aria-label="Order history" @click="go('history')"><van-icon aria-hidden="true" name="records-o"></van-icon></button></div>
<h1>Your order</h1>
<div v-if="bag.length" class="bag-items"><article v-for="item in bag" :key="item.id"><img :src="art[item.image]" alt=""><span><b>{{item.name}}</b><small>{{money(item.price*cart[item.id])}}</small></span><van-stepper :model-value="cart[item.id]" min="0" max="12" button-size="28px" input-width="28px" @update:model-value="set(item,$event)"></van-stepper></article></div>
<div v-else class="empty"><p>Your order is empty.</p><button class="plain" @click="go('menu')">Browse menu</button></div>
<div v-if="bag.length" class="order-actions"><p>Total <b>{{money(cartTotal)}}</b></p><button class="olive" @click="placeOrder">Place order</button></div>
</section>
<section v-if="page==='book'" class="screen sub-screen">
<div class="toolbar"><button class="circle" aria-label="Back to Kōji" @click="go('home')"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><button class="circle" aria-label="Your reservations" @click="go('history')"><van-icon aria-hidden="true" name="records-o"></van-icon></button></div>
<h1>Book a table</h1><img class="reservation-cover" :src="art.room" alt=""><div class="reservation-form"><p>Kōji hearth room</p><button class="date" @click="calendar=true">{{bookDate?fmtDate(bookDate):'Choose a date'}} <van-icon aria-hidden="true" name="calendar-o"></van-icon></button><div class="party"><b>Guests</b><van-stepper v-model="guests" min="1" max="8" button-size="35px" input-width="28px"></van-stepper></div><div class="times"><button v-for="slot in ['17:30','19:00','20:30']" :key="slot" :aria-pressed="bookTime===slot" @click="bookTime=slot">{{slot}}</button></div><p v-if="error" class="error" role="alert">{{error}}</p><button class="olive" @click="bookTable">Confirm table</button></div>
</section>
<section v-if="page==='history'" class="screen sub-screen">
<div class="toolbar"><button class="circle" aria-label="Back to Kōji" @click="go('home')"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><button class="circle" aria-label="Find a table" @click="go('book')"><van-icon aria-hidden="true" name="calendar-o"></van-icon></button></div>
<h1>Your visits</h1>
<nav class="visit-tabs" aria-label="Your activity">
<button v-for="tab in ['Visits','Saved dishes']" :key="tab" :aria-pressed="visitTab===tab" @click="visitTab=tab">{{tab}}</button>
</nav>
<div v-if="visitTab==='Visits'" class="history-list">
<article v-for="item in logs" :key="item.id">
<b>{{item.kind==='order'?'Order placed':'Table reservation'}}</b>
<p>{{item.detail}}</p>
<time v-if="item.placed" :datetime="item.placed">{{fmtDate(new Date(item.placed))}}</time>
<small v-if="item.cancelled">Cancelled</small>
<button v-else-if="item.kind==='table'" @click="requestCancel(item)">Cancel booking</button>
<button v-else-if="item.kind==='order'" @click="openReceipt(item)">View receipt</button>
</article>
<p v-if="!logs.length" class="empty">No orders or reservations yet.</p>
</div>
<div v-else class="saved-dishes">
<button v-for="item in savedDishes" :key="item.id" :aria-label="'View '+item.name" @click="openDish(item)">
<img :src="art[item.image]" alt=""><span><b>{{item.name}}</b><small>{{money(item.price)}}</small></span><van-icon aria-hidden="true" name="arrow"></van-icon>
</button>
<p v-if="!savedDishes.length" class="empty">No saved dishes yet.</p>
</div>
</section>
<section v-if="page==='offers'||page==='nearby'" class="screen sub-screen">
<div class="toolbar"><button class="circle" aria-label="Back to Kōji" @click="go('home')"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><span></span></div>
<h1>{{page==='offers'?'Offers':'Nearby'}}</h1>
<article class="discovery"><img :src="page==='offers'?art.salmon:art.room" alt=""><h2>{{page==='offers'?'The hearth signature':'Kōji hearth room'}}</h2><p>{{page==='offers'?'Miso black cod over herb dashi rice.':'Lantern-lit timber counter and seasonal sake.'}}</p><button class="olive" @click="page==='offers'?openDish(dishes.at(-1)):go('book')">{{page==='offers'?'View signature dish':'Book this table'}}</button></article>
</section>
</main>
<div v-if="page==='detail'" class="dish-footer"><van-stepper v-model="quantity" min="1" max="12" button-size="39px" input-width="32px"></van-stepper><button class="olive" @click="addAndView">Add to Order <small>|</small> {{money(dish.price*quantity)}}</button></div>
<van-popup v-model:show="popup" class="local-sheet" position="bottom" round :teleport="null">
<div class="sheet-head"><h2>{{sheetTitle}}</h2><button class="circle" aria-label="Close" @click="sheet=''"><van-icon aria-hidden="true" name="cross"></van-icon></button></div>
<div v-if="sheet==='more'" class="sheet-actions"><button class="olive" @click="openBag">View your order</button><button class="plain" @click="toggleFavorite();sheet=''">{{liked?'Remove favorite':'Save favorite'}}</button></div>
<p v-if="sheet==='notice'">{{logs.length?'Your recent orders and tables are available.':'Seasonal menu and tables are available.'}} <button class="plain" @click="go('history')">See your visits</button></p>
<p v-if="sheet==='ingredient'">{{ingredient.note}}</p>
<div v-if="sheet==='receipt'" class="receipt">
<ul v-if="selectedLog.items?.length"><li v-for="item in selectedLog.items" :key="item.id"><span>{{item.quantity}} × {{item.name}}</span><b>{{money(item.price*item.quantity)}}</b></li></ul>
<p v-if="selectedLog.items?.length">Total <b>{{money(selectedLog.total)}}</b></p>
<p v-else>{{selectedLog.detail}}</p>
</div>
<div v-if="sheet==='cancel'"><p>Cancel your table reservation?</p><button class="olive" @click="cancel">Cancel this table</button></div>
</van-popup>
<van-calendar v-model:show="calendar" :min-date="minDate" :max-date="maxDate" :teleport="null" title="Reserve a date" color="#46512b" confirm-text="Use this date" @confirm="saveDate"></van-calendar>
<div class="homebar" aria-hidden="true"></div>
</div></div></div>
</div>
<script>
document.body.classList.toggle('is-embed',document.documentElement.classList.contains('is-embed'));
const {createApp,nextTick}=Vue;
const key='pickbits-koji-demo2';
const dishes=[
{id:'pasta',name:'Uni Cream Udon',category:'Hearth',image:'pasta',price:23,subtitle:'SEA URCHIN · HAND-CUT UDON',rating:'4.8',reviews:194,time:'18–22',cal:440,desc:'Glossy hand-cut udon tossed in warm sea urchin butter, finished with toasted nori ribbons and fresh chives.'},
{id:'steak',name:'Wagyu Tataki',category:'Hearth',image:'steak',price:32,subtitle:'BINCHOTAN GRILL · TARE GLAZE',rating:'4.9',reviews:248,time:'20–28',cal:490,desc:'Charcoal-seared marbled wagyu slices paired with blistered broccolini, flaky sea salt and warm aged tare.'},
{id:'salad',name:'Yuzu Goma Salad',category:'Small Plates',image:'salad',price:15,subtitle:'MIZUNA · AVOCADO · LOTUS CRISPS',rating:'4.7',reviews:162,time:'10–14',cal:245,desc:'Crisp mizuna greens, ripe avocado and golden lotus root chips tossed in roasted sesame-yuzu dressing.'},
{id:'cake',name:'Hojicha Lava Cake',category:'Sweets',image:'cake',price:13,subtitle:'ROASTED GREEN TEA · FRESH FIGS',rating:'4.9',reviews:210,time:'12–16',cal:360,desc:'Warm roasted green tea cake with a molten caramel center, fresh purple figs and vanilla bean cream.'},
{id:'salmon',name:'Miso Black Cod',category:'Hearth',image:'salmon',price:26,subtitle:'DASHI RICE & CHARRED SHISHITO',rating:'4.9',reviews:340,time:'22–28',cal:410,desc:'Caramelized white-miso black cod glazed over binchotan coals, resting on fragrant herb dashi rice with blistered shishito peppers and fresh yuzu.'},
];
function restore(){
try{
const saved=JSON.parse(localStorage.getItem(key)||'null');
if(saved?.cart&&Array.isArray(saved.logs))return {...saved,favorites:Array.isArray(saved.favorites)?saved.favorites:[]};
}catch{}
return {cart:{salmon:1,pasta:1},favorites:['salmon','steak'],logs:[{id:'kj-101',kind:'order',items:[{id:'salmon',name:'Miso Black Cod',qty:1,price:26},{id:'pasta',name:'Uni Cream Udon',qty:1,price:23}],total:49,placed:new Date(Date.now()-86400000*2).toISOString(),detail:'Miso Black Cod, Uni Cream Udon · $49'},{id:'kj-102',kind:'booking',placed:new Date(Date.now()-86400000*5).toISOString(),detail:'Hearth counter · 2 guests · Sat 19:30'}]};
}
function recordId(){
return globalThis.crypto?.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2);
}
const data=restore();
const minDate=new Date(); minDate.setHours(0,0,0,0); const maxDate=new Date(minDate); maxDate.setDate(maxDate.getDate()+60);
const app=createApp({
data(){return {...data,page:'home',sheet:'',calendar:false,minDate,maxDate,bookDate:null,bookTime:'',guests:2,error:'',dish:dishes.at(-1),dishes,detailFrom:'menu',category:'All',quantity:1,scene:0,photoDrag:null,bagFrom:'menu',scrollPositions:{},visitTab:'Visits',noticeSeen:Boolean(data.noticeSeen),ingredient:{},selectedLog:{},
shortcuts:[{page:'menu',label:'Order Food',icon:'shop-o'},{page:'book',label:'Book a Table',icon:'calendar-o'},{page:'offers',label:'Offers',icon:'label-o'},{page:'nearby',label:'Nearby',icon:'location-o'}],
ingredients:[{name:'Black Cod',asset:'filet',note:'Marinated 48 hours in sweet white miso and glazed over glowing charcoal.'},{name:'Shiso',asset:'herbs',note:'Fragrant garden shiso and micro-herbs folded right before serving.'},{name:'Dashi Rice',asset:'rice',note:'Steamed short-grain rice infused with kelp dashi and toasted sesame.'},{name:'Shishito',asset:'tomato',note:'Sweet green peppers blistered briefly over open flame.'},{name:'Yuzu',asset:'lemon',note:'Freshly grated aromatic Japanese yuzu peel brightens the rich glaze.'}],
screens:[{id:'home',label:'Home'},{id:'detail',label:'Miso Black Cod'},{id:'menu',label:'Our Menu'},{id:'bag',label:'Order'},{id:'book',label:'Reserve'},{id:'history',label:'Visits'},{id:'offers',label:'Offers'},{id:'nearby',label:'Nearby'}],
art:{burger:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-01.webp',salmon:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-02.webp',room:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-03.webp',pasta:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-04.webp',steak:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-05.webp',salad:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-06.webp',cake:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-07.webp',filet:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-08.webp',herbs:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-09.webp',rice:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-10.webp',tomato:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-11.webp',lemon:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-12.webp',face:'https://pickbits.mayplay.app/template-assets/st-052f21ec-9362-48db-95cd-e50be5c10dcc/slot-13.webp'},
};},
computed:{
popup:{get(){return Boolean(this.sheet);},set(open){if(!open)this.sheet='';}},
sheetTitle(){return {notice:'Notifications',more:'Order options',ingredient:this.ingredient.name,cancel:'Cancel reservation',receipt:'Order receipt'}[this.sheet]||'';},
filteredMenu(){return this.category==='All'?this.dishes:this.dishes.filter(item=>item.category===this.category);},
bag(){return this.dishes.filter(item=>this.cart[item.id]>0);},
cartCount(){return this.bag.reduce((sum,item)=>sum+this.cart[item.id],0);},
cartTotal(){return this.bag.reduce((sum,item)=>sum+item.price*this.cart[item.id],0);},
liked(){return this.favorites.includes(this.dish.id);},
savedDishes(){return this.dishes.filter(item=>this.favorites.includes(item.id));},
},
methods:{
store(){try{localStorage.setItem(key,JSON.stringify({cart:this.cart,logs:this.logs,favorites:this.favorites,noticeSeen:this.noticeSeen}));}catch{}},
go(page, restoreScroll=false){
const view=this.$refs.view;
this.scrollPositions[this.page]=view.scrollTop;
this.page=page;this.sheet='';this.error='';
nextTick(()=>{if(this.page===page)view.scrollTop=restoreScroll?(this.scrollPositions[page]||0):0;});
},
returnTo(page){this.go(page,true);},
preview(page){this.category='All';this.visitTab='Visits';this.scene=0;this.quantity=1;if(page==='detail')this.dish=dishes.at(-1);this.go(page);},
money(value){return '$'+value.toFixed(2);},
openDish(item){this.dish=item;this.detailFrom=this.page;this.scene=0;this.quantity=1;this.go('detail');},
set(item,value){this.cart[item.id]=Math.min(12,Math.max(0,Number(value)||0));this.store();},
change(item,delta){this.set(item,(this.cart[item.id]||0)+delta);},
startPhotoDrag(event){this.photoDrag={x:event.clientX,y:event.clientY};},
finishPhotoDrag(event){
if(!this.photoDrag)return;
const dx=event.clientX-this.photoDrag.x,dy=event.clientY-this.photoDrag.y;
this.photoDrag=null;
if(Math.abs(dx)>=35&&Math.abs(dx)>Math.abs(dy))this.turnPhoto(dx<0?1:-1);
},
turnPhoto(step){this.scene=(this.scene+step+4)%4;},
openNotice(){this.noticeSeen=true;this.store();this.sheet='notice';},
openBag(){this.bagFrom=this.page==='detail'?'detail':'menu';this.go('bag');},
addAndView(){this.change(this.dish,this.quantity);this.openBag();},
toggleFavorite(){this.favorites=this.liked?this.favorites.filter(id=>id!==this.dish.id):[...this.favorites,this.dish.id];this.store();},
saveDate(date){this.bookDate=date;this.calendar=false;this.error='';},
fmtDate(date){return new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'short'}).format(date);},
placeOrder(){
if(!this.bag.length)return;
const items=this.bag.map(({id,name,price})=>({id,name,price,quantity:this.cart[id]}));
const total=this.cartTotal;
const name=items.map(item=>item.quantity+' × '+item.name).join(', ');
this.logs.unshift({id:recordId(),kind:'order',items,total,placed:new Date().toISOString(),detail:name+' · '+this.money(total)});
this.cart={};this.visitTab='Visits';this.noticeSeen=false;this.store();this.go('history');
},
bookTable(){
if(!this.bookDate||!this.bookTime){this.error='Choose a date and time.';return;}
const [hour,minute]=this.bookTime.split(':').map(Number);
const slot=new Date(this.bookDate);
slot.setHours(hour,minute,0,0);
if(slot<=new Date()){this.error='That time has passed. Choose a later time.';return;}
const starts=slot.toISOString();
if(this.logs.some(item=>item.kind==='table'&&!item.cancelled&&item.starts===starts)){
this.error='A table is already booked for that time.';
return;
}
const party=this.guests===1?'guest':'guests';
this.logs.unshift({id:recordId(),kind:'table',starts,detail:this.fmtDate(this.bookDate)+' · '+this.bookTime+' · '+this.guests+' '+party});
this.bookTime='';this.visitTab='Visits';this.noticeSeen=false;this.store();this.go('history');
},
openReceipt(item){this.selectedLog=item;this.sheet='receipt';},
requestCancel(item){this.selectedLog=item;this.sheet='cancel';},
cancel(){this.selectedLog.cancelled=true;this.store();this.sheet='';},
},
});
app.use(vant);
app.mount('#app');
</script><script>
(() => {
const route = new URLSearchParams(location.search).get('reviewScreen');
if (!["detail", "home", "menu"].includes(route)) return;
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
</body></html>
```
