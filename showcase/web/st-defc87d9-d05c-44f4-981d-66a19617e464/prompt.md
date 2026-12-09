## 一、复刻指令与设计规范

> 请严格按下方 `tokens.css` 与 `index.html` 落地 `440×956`（iPhone 比例）可交互移动应用界面，保留全部设计 Token、统一灵动岛状态栏与交互状态机。

- **应用主题**：Soda Craft · Botanical Craft Sodas
- **产品简介**：小批量冷萃植物气泡水与无酒精草本汤力水商店，含冰爽单品逛选与货箱配送。
- **视觉风格**：明亮高活力色彩卡片、冰爽罐装棚拍、清晰分类胶囊与货箱购物车

### 素材清单
- `slot-01.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-01.webp
- `slot-02.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-02.webp
- `slot-03.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-03.webp
- `slot-04.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-04.webp
- `slot-05.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-05.webp
- `slot-06.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-06.webp
- `slot-07.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-07.webp
- `slot-08.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-08.webp
- `slot-09.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-09.webp
- `slot-10.webp`: https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-10.webp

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
:root{--paper:#f8f8f8;--ink:#101112;--sun:#ffcc05;--pale:#fff0a4;--gold:#f4aa37;--font:"Avenir Next",system-ui,-apple-system,Arial,sans-serif;--ease-spring:cubic-bezier(.2,.8,.21,1.13)}
*{box-sizing:border-box}
[v-cloak]{display:none}
html,body{margin:0;min-height:100%;background:#e4e6e6;color:var(--ink);font:400 16px/1.4 var(--font)}
h1,h2,p{margin:0}
img{display:block;max-width:100%}
button,input{color:inherit;font:inherit}
button{border:0;background:none;padding:0;cursor:pointer;transition:transform .18s var(--ease-spring)}
button:disabled{opacity:.42;cursor:default}
button:focus-visible,input:focus-visible{outline:2px solid #a86b15;outline-offset:3px}
button:not(:disabled):active{transform:scale(.97)}
#app{display:grid;justify-items:center;gap:12px;padding:12px 0 24px;--pb-font:var(--font);--pb-font-display:var(--font);--pb-brand:#a86b15;--pb-paper:var(--paper);--pb-ink:var(--ink);--pb-surface:#fff;--pb-radius:27px;--pb-control-h:50px;--pb-sheet-radius:32px;--pb-overlay:#20181073}
.screen-switch{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;max-width:calc(100% - 12px)}
.screen-switch button{min-height:34px;border-radius:999px;background:white;padding:4px 12px}
.screen-switch [aria-pressed=true]{background:#111;color:white}
html.is-embed,body.is-embed{height:100%;overflow:hidden}
body.is-embed #app{display:block;padding:0;height:100%}
body.is-embed .screen-switch{display:none}
.device{position:relative;display:flex;flex-direction:column;isolation:isolate;width:440px;height:956px;overflow:hidden;background:var(--paper)}
.status{position:absolute;inset:0 0 auto;z-index:6;height:54px;padding:21px 44px 0 42px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none}
.home-bar{position:absolute;inset:auto 0 0;z-index:6;height:20px;display:grid;place-items:center;pointer-events:none}
.home-bar::after{content:"";width:143px;height:5px;border-radius:8px;background:#161514}
.view{display:flex;flex:1;min-width:0;min-height:0;overflow:auto;scrollbar-width:none}
.device:has(.dock) .view{scroll-padding-bottom:113px}
.device:has(.dock) .screen{align-self:flex-start}
.screen{display:flex;flex:none;flex-direction:column;width:100%;min-width:0;min-height:100%;gap:13px;padding:70px 21px 118px;animation:enter .31s var(--ease-spring) backwards}
.screen>*{flex-shrink:0}
@keyframes enter{from{opacity:.4;transform:translateY(5px)}
to{opacity:1;transform:translateY(0)}
}
.welcome{padding:60px 24px 48px;gap:9px;background:linear-gradient(180deg,#ffcd08 0%,#ffdc54 11%,#fff0bd 24%,var(--paper) 34%)}
.onboard{position:relative;width:100%;height:615px;isolation:isolate}
.backplate{position:absolute;inset:61px 74px auto 56px;height:290px;border-radius:37px;background:linear-gradient(#fadb52,#ffe989 69%,#fff2b679)}
.snack-card{position:relative;background:#fff0a3;padding:12px;border-radius:34px;min-width:0;color:#131312}
.snack-card.small-card{position:absolute;z-index:2;width:232px;padding:9px;border-radius:24px;box-shadow:0 7px 0 #ffedab59}
.small-card.fly-0{left:39px;top:92px;transform:rotate(-15deg)}
.small-card.fly-1{z-index:1;right:32px;top:285px;transform:rotate(13deg);background:#ffd7a7;box-shadow:-21px 31px 0 #ffdfb399}
.pack-shell{isolation:isolate;position:relative;overflow:hidden;border-radius:22px;height:226px}
.yellow{background:var(--sun)}
.orange{background:#ff9f31}
.peach{background:#ffd0a3}
.lemon{background:#fff398}
.plum{background:#e6cced}
.pack-shell h2{position:relative;z-index:1;pointer-events:none;font-size:30px;letter-spacing:-.05em;line-height:1.06;margin:12px 12px 0;max-width:150px}
.pack-shell img{position:absolute;inset:0 2px auto auto;width:79%;height:109%;object-fit:contain;object-position:center 31%;pointer-events:none}
.small-card .pack-shell{height:201px;border-radius:17px}
.small-card .pack-shell h2{font-size:27px;font-weight:670;max-width:110px}
.small-card .pack-shell img{width:90%;inset:auto -5px -16px auto;height:100%;object-position:center bottom}
.small-card.fly-1 .pack-shell h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.small-card.fly-0 .pack-shell img{width:99%;right:1px;bottom:-19px;transform:rotate(39deg);transform-origin:56% 73%}
.small-card.fly-1 .pack-shell img{object-position:right bottom;inset:auto -10px -22px auto;width:100%;height:107%;transform:rotate(34deg)}
.heart,.float-bubble,.icon{display:grid;place-items:center;flex:none;width:45px;height:45px;border-radius:50%;background:#fff;color:#131312;font-size:22px}
.heart{position:absolute;top:11px;right:11px;z-index:3;background:#fff5d4bd}
.heart[aria-pressed=true]{color:#ac3a1d;animation:pop .25s var(--ease-spring)}
@keyframes pop{50%{transform:scale(1.13)}
}
.small-card .heart{width:39px;height:39px;top:3px;right:3px;font-size:16px;background:#ffffff32}
.arrows{position:absolute;inset:79px 0 auto;width:100%;height:468px;z-index:0;pointer-events:none}
.float-bubble{position:absolute;right:20px;top:187px;z-index:3;border:2px solid #fff6bd;width:55px;height:55px}
.float-bubble.yellow{background:#ffd331}
.float-bubble.orange{background:#ffad51;top:416px;left:0;right:auto}
.welcome h1{font-size:43px;line-height:1.11;font-weight:700;letter-spacing:-.027em;margin:3px 0 0}
.welcome h1 span{font-weight:420}
.welcome>p,.top p{font-size:15px;color:#585957}
.primary{display:flex;align-items:center;justify-content:center;min-height:50px;padding:6px 18px;border-radius:999px;background:#080808;color:white;font-weight:650;font-size:15px;text-align:center;white-space:nowrap}
.start{min-height:61px;width:100%;margin-top:auto}
.top,.split,.price-row,.detail-actions{display:flex;align-items:center;justify-content:space-between;gap:9px}
.price-row{padding:9px 0 1px}
.price-row small,.price-row b{display:block}
.price-row small{color:#776640;margin-bottom:1px}
.price-row b{font-size:19px;white-space:nowrap}
.price-row .primary{min-height:49px}
.small-card .price-row{padding-top:6px}
.small-card .price-row .primary{min-height:36px;font-size:11px;padding:4px 12px}
.small-card .price-row b{font-size:13px}
.small-card .price-row small{font-size:10px}
.home{gap:22px;padding-inline:23px}
.home>.split{margin-bottom:-11px}
.home .filters{display:grid;grid-template-columns:minmax(0,.76fr) minmax(0,1.01fr) minmax(0,1.28fr) minmax(0,1fr);gap:10px;overflow:visible}
.home .filters button{min-width:0;min-height:55px;padding-inline:8px;white-space:nowrap}
.top h1{line-height:1.17;letter-spacing:-.042em}
.home .top h1{font-size:23px;font-weight:600;letter-spacing:-.011em}
.avatar{width:54px;height:54px;object-fit:cover;border-radius:50%;background:white}
.search{display:flex;align-items:center;gap:9px;border-radius:999px;background:white;min-height:57px;padding:7px 15px;color:#666866}
.search .van-icon{font-size:20px}
.search input{border:0;outline:0;min-width:0;width:100%;background:none;font-size:16px}
.search:focus-within{outline:2px solid #a86b15}
.filters{display:flex;align-items:center;gap:9px;overflow:auto;scrollbar-width:none;min-height:53px}
.filters button{flex:none;min-height:49px;padding:6px 24px;border-radius:999px;background:white;font-size:15px;font-weight:580}
.filters [aria-pressed=true]{background:#090909;color:white}
.split h2{font-size:21px;font-weight:630;letter-spacing:-.015em}
.text-link{min-height:39px;display:inline-flex;align-items:center;gap:6px;color:#575750;font-size:14px;font-weight:610;white-space:nowrap}
.home .snack-card:not(.featured) .pack-shell{height:211px}
.featured{padding:17px 17px 17px;border-radius:39px;box-shadow:0 14px 0 #ffef9c86,0 29px 0 #fff4c669;margin:1px 0 22px}
.featured .pack-shell{height:312px;border-radius:31px}
.featured .pack-shell img{width:94%;height:108%;object-position:center 53%;inset:auto -37px -22% auto;transform:rotate(37deg);transform-origin:55% 61%}
.featured .pack-shell h2,.small-card.fly-0 .pack-shell h2{text-transform:capitalize}
.featured .pack-shell h2{font-size:42px;font-weight:660;letter-spacing:-.017em;max-width:160px;margin:17px 16px}
.featured .price-row{padding-top:20px}
.featured .price-row .primary{width:58%;min-height:57px;font-size:15px;font-weight:560}
.cover{position:absolute;inset:0;width:100%}
.explore{gap:17px;padding-inline:23px;padding-top:73px}
.explore .top h1{font-size:35px;line-height:1.29;font-weight:550;letter-spacing:-.015em}
.explore .top .icon{width:53px;height:79px;border-radius:29px}
.cart .top h1,.orders .top h1,.checkout .top h1,.saved h1{font-size:39px;line-height:1.08;letter-spacing:-.05em}
.explore-filter{gap:10px}
.explore-filter button{display:flex;align-items:center;gap:8px;padding:3px 10px 3px 13px;min-height:49px;font-size:14px}
.explore-filter button span{width:30px;height:30px;border-radius:50%;background:#101010;color:white;display:grid;place-items:center;font-size:19px}
.explore-filter [aria-pressed=true]{color:var(--ink);background:white;font-weight:700}
.collection{position:relative;min-height:183px;overflow:hidden;border-radius:27px}
.collection.orange{background:#feda8b}
.collection.peach{background:#fed5aa}
.collection.lemon{background:#fdfaae}
.collection-open{display:flex;flex-direction:column;position:relative;width:100%;min-height:183px;isolation:isolate;align-items:start;text-align:left;padding:14px 14px}
.collection-open b{z-index:1;font-size:20px;font-weight:560;letter-spacing:-.013em;max-width:225px}
.collection-open small{z-index:1;font-size:14px;color:#51432c;margin:5px 0}
.collection-open img{position:absolute;inset:auto 16px -4px auto;height:96%;width:82%;object-fit:contain;object-position:right bottom;pointer-events:none}
.explore .collection,.explore .collection-open{min-height:184px}
.explore .collection-open{padding:17px 17px 14px}
.explore [data-snack] .collection-pack{width:211px;height:auto;right:15px;bottom:-48px;filter:brightness(1.06) saturate(.83);clip-path:polygon(12% 0,100% 0,100% 100%,32% 100%,33% 76%,16% 72%)}
.explore [data-snack] .collection-bites{width:208px;height:117px;left:5px;right:auto;bottom:-5px;object-position:left bottom}
.explore [data-snack=cheese] .collection-pack,.explore [data-snack=cheese] .collection-back{width:133px;height:190px;bottom:-52px;right:16px;clip-path:none;filter:none}
.explore [data-snack=cheese] .collection-back{bottom:-4px;right:58px;width:129px;height:168px;filter:brightness(.96)}
.explore [data-snack=tangy] .collection-pack{width:221px;right:13px;bottom:-50px}
.explore [data-snack=tangy] .collection-bites{left:0;bottom:-6px}
.explore [data-snack=rings] .collection-pack{width:219px;right:15px;bottom:-53px;clip-path:polygon(29% 0,100% 0,100% 100%,65% 100%,60% 75%,32% 64%)}
.explore [data-snack=rings] .collection-bites{width:165px;height:112px;left:30px;bottom:-8px}
.collection .heart{width:38px;height:38px}
.dock{position:absolute;z-index:5;bottom:43px;left:50%;translate:-50%;width:calc(100% - 45px);min-height:69px;padding:5px;display:flex;align-items:center;justify-content:space-between;gap:6px;background:#fcfcfcf5;color:#0b0b0b;border-radius:999px;box-shadow:0 3px 10px #0000000e}
.dock button{position:relative;flex:1;display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;min-height:56px;border-radius:999px;background:#f0f1f1;font-size:15px;font-weight:680}
.dock [aria-current=page]{flex:1.55;background:#0b0b0b;color:#fff}
.dock .van-icon{font-size:22px}
.compass{width:21px;height:21px}
.compass path{fill:#f0f1f1}
.dock [aria-current=page] .compass path{fill:#090909}
.dock sup{position:absolute;right:9px;top:3px;min-width:17px;border-radius:20px;padding:1px 3px;line-height:15px;background:#fbcb24;color:#17140b;font-size:10px}
.detail{padding-bottom:44px}
.detail-pack{height:440px;display:grid;place-items:center;overflow:hidden;border-radius:30px}
.detail-pack img{width:86%;height:430px;object-fit:contain}
.detail h1{font-size:36px;line-height:1.1;letter-spacing:-.055em}
.detail .split>b{font-size:24px}
.spec{font-size:14px;color:#725622}
.detail>p{color:#555143}
.detail-actions,.sticky{margin-top:auto}
.detail-actions .primary{flex:1}
.qty{display:flex;align-items:center;gap:5px}
.qty button{width:40px;height:40px;border-radius:50%;background:#f1e9d8;font-size:23px}
.qty b{min-width:15px;text-align:center}
.empty,.cart-item,.checkout-panel,.order{padding:16px;background:#fff;border-radius:21px}
.empty .primary{margin-top:10px}
.cart-item{display:grid;grid-template-columns:76px 1fr 44px;gap:10px;padding:9px;align-items:center}
.cart-item h2,.order h2{font-size:18px;letter-spacing:-.03em}
.cart-item p{font-size:15px}
.cart-thumb{width:76px;height:85px;border-radius:15px;padding:3px}
.cart-thumb img{width:100%;height:100%;object-fit:contain}
.cart-item .qty{margin-top:6px}
.cart-item .qty button{width:33px;height:33px}
.cart-item .icon{background:#f5f2e9}
.sticky{display:grid;gap:8px;padding-top:10px}
.total{font-size:24px;letter-spacing:-.032em}
.checkout,.orders{padding-bottom:39px}
.checkout .top,.orders .top{justify-content:start;gap:15px}
.checkout-panel,.order{display:grid;gap:9px}
.checkout-panel h2{font-size:21px}
.checkout-panel label,.note{font-size:13px;color:#5f5d55}
.checkout-panel input{width:100%;height:48px;padding:8px;border-radius:10px;border:1px solid #e0dbcc;background:#f6f4ec}
.checkout-panel .error{font-size:13px;color:#9d331e}
.checkout-panel .split{border-top:1px solid #e9e1cd;margin-top:8px;padding-top:7px}
.order span{background:#ffefa5;border-radius:22px;padding:4px 8px;font-size:12px}
.order p{color:#5c564b;overflow-wrap:anywhere}
.order-costs{margin:0;border-top:1px solid #e9e1cd;color:#575750;font-size:14px;padding-top:8px}
.order-costs div{display:flex;justify-content:space-between;gap:7px}
.order-costs dd{margin:0;font-variant-numeric:tabular-nums}
.device .van-overlay{position:absolute}
.sheet.van-popup{position:absolute;padding:19px 21px 32px;background:var(--paper);color:var(--ink)}
.sheet .top{margin-bottom:13px}
.sheet .primary{width:100%}
.slots{display:grid;gap:6px}
.slots button{display:flex;justify-content:space-between;align-items:center;text-align:left;min-height:46px;border-radius:13px;padding:6px 11px;background:white}
.slots [aria-pressed=true]{background:#f9e4a1}
.notice{position:absolute;z-index:6;bottom:112px;left:50%;translate:-50%;padding:8px 12px;border-radius:24px;background:#151410;color:white;font-size:13px;white-space:nowrap}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
.featured .heart{background:#ffdf55}
.featured .heart[aria-pressed=true],.small-card .heart[aria-pressed=true]{background:#fff1b2}
.explore .collection:first-of-type{margin-top:4px}
@media(max-width:420px){.home,.explore{padding-inline:19px}
.welcome{padding-inline:22px}
.small-card.fly-0{left:27px}
.small-card.fly-1{right:16px}
}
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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Soda Craft · Botanical Craft Sodas</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/index.css" integrity="sha384-o1juEqBuQXlbcVwUHfemiIGDnwnzHQg7NJ/IbFnCMvFtgAKNAHkqZTr9kVKgy1bX" crossorigin="anonymous">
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
<script>if(window!==window.parent||location.search.includes('embed=1')||innerWidth<=480)document.documentElement.classList.add('is-embed')</script></head><body>
<div id="app" class="pb-ui" v-cloak><nav class="screen-switch" aria-label="Preview screens"><button v-for="item in previews" :key="item[0]" :data-jump="item[0]" :aria-pressed="screen===item[0]" @click="preview(item[0])">{{item[1]}}</button><button @click="reset">Reset</button></nav>
<div class="pb-phone-frame pb-phone-standalone"><div class="pb-phone-display"><div class="device">
<div class="status" aria-hidden="true"><svg viewBox="0 0 42 18" width="42" height="17"><text x="0" y="14" fill="currentColor" font-size="15" font-weight="650">9:41</text></svg><svg viewBox="0 0 90 20" width="73" height="17" fill="none"><path d="M2 16v-3m5 3v-5m5 5V8m5 8V5M25 9q9-9 18 0m-15 3q6-6 12 0m-9 3q3-3 6 0" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/><circle cx="34" cy="17" r="1.5" fill="currentColor"/><rect x="50" y="4" width="32" height="12" rx="3" stroke="currentColor"/><rect x="52" y="6" width="28" height="8" rx="1.5" fill="currentColor"/><path d="M85 8v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
<main class="view" ref="view" :data-screen="screen">
<section v-if="screen==='welcome'" class="screen welcome"><div class="onboard">
<div class="backplate"></div><article v-for="(p,n) in products.slice(0,2)" :key="p.id" class="snack-card small-card" :class="'fly-'+n"><div class="pack-shell" :class="p.color"><h2>{{p.title}}</h2><img :src="p.photo" alt=""><button class="heart" :aria-label="'Save '+p.title" :aria-pressed="saved.includes(p.id)" @click="toggleSaved(p.id)"><van-icon :name="saved.includes(p.id)?'like':'like-o'" aria-hidden="true"></van-icon></button></div><div class="price-row"><span><small>Price</small><b>{{money(p.cents)}} USD</b></span><button class="primary" @click="addAndOpen(p.id)">Add to Cart</button></div></article>
<svg class="arrows" viewBox="0 0 400 420" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M249 46c45-18 82-3 94 45M163 391c-59 23-114 13-135-53" stroke="#e7ab35" stroke-width="2.6" stroke-linecap="round"/><path d="m335 87 16-3-5 15zM20 344l8-17 9 15z" fill="#e7ab35"/></svg>
<button class="float-bubble yellow" aria-label="Open cart" @click="go('cart')"><van-icon name="shopping-cart-o" aria-hidden="true"></van-icon></button><button class="float-bubble orange" aria-label="Open saved drinks" @click="go('saved')"><van-icon name="like" aria-hidden="true"></van-icon></button></div>
<h1>Your Favorite<br>Sips, <span>Anytime</span></h1><p>Botanical craft sodas chilled and delivered fast.</p><button class="primary start" @click="go('home')">Start Sipping</button></section>
<section v-else-if="screen==='home'" class="screen home"><header class="top"><div><h1>Hi, Clara M.</h1><p>Small-batch craft drinks</p></div><img class="avatar" :src="avatar" alt="Clara M. profile portrait"></header>
<label class="search"><van-icon name="search" aria-hidden="true"></van-icon><input type="search" aria-label="Search craft sodas" placeholder="Search sodas &amp; tonics" :value="queryText" ref="query" @input="input($event)" @compositionstart="composing=true" @compositionend="finish($event)"></label>
<div class="filters" aria-label="Drink categories"><button v-for="name in groups" :key="name" :aria-pressed="category===name" @click="chooseCategory(name)">{{name}}</button></div>
<div class="split"><h2>{{query?'Search results':category==='All'?'Craft collections':category+' Lineup'}}</h2><button class="text-link" @click="go('explore')">See all</button></div>
<p v-if="!homeItems.length" class="empty">No drinks found.</p>
<article v-for="p in homeItems" :key="p.id" class="snack-card" :class="{featured:p.id==='potato'&&category==='Sodas'&&!query}"><div class="pack-shell" :class="p.color"><h2>{{p.title}}</h2><img :src="p.photo" alt=""><button class="cover" :aria-label="'View '+p.title" @click="open(p.id)"></button><button class="heart" :aria-label="'Save '+p.title" :aria-pressed="saved.includes(p.id)" @click="toggleSaved(p.id)"><van-icon :name="saved.includes(p.id)?'like':'like-o'" aria-hidden="true"></van-icon></button></div><div class="price-row"><span><small>Price</small><b>{{money(p.cents)}} USD</b></span><button class="primary" :aria-label="'Add '+p.title+' to cart'" @click="add(p.id)">Add to Cart</button></div></article></section>
<section v-else-if="screen==='explore'" class="screen explore"><header class="top"><h1>Explore<br>Batches</h1><button class="icon" aria-label="Find craft drinks"  :aria-expanded="browseSearch" :aria-controls="browseSearch?'explore-query':undefined" @click="toggleBrowseSearch"><van-icon name="search" aria-hidden="true"></van-icon></button></header>
<label v-if="browseSearch" class="search"><van-icon name="search" aria-hidden="true"></van-icon><input id="explore-query" ref="exploreSearch" type="search" aria-label="Search batches" placeholder="Search batches" :value="browseText" @input="inputBrowse" @compositionstart="composing=true" @compositionend="finishBrowse"></label>
<div class="filters explore-filter" aria-label="Batch filters"><button v-for="name in explores" :key="name" :aria-pressed="browse===name" @click="browse=name">{{name}} <span aria-hidden="true">{{browse===name&&name!=='All'?'✓':'+'}}</span></button></div>
<p v-if="!exploreItems.length" class="empty">{{browse==='Recent'&&!browseQuery?'No recently viewed drinks.':'No matching batches.'}}</p>
<article v-for="p in exploreItems" :key="p.id" class="collection" :class="p.color" :data-snack="p.loose?p.id:undefined"><button class="collection-open" :aria-label="'View '+p.title" @click="open(p.id)"><b>{{p.collectionTitle||p.title}}</b><small>{{p.tag}}</small><img v-if="p.id==='cheese'" class="collection-back" :src="p.photo" alt=""><img class="collection-pack" :src="p.photo" alt=""><img v-if="p.loose" class="collection-bites" :src="p.loose" alt=""></button></article></section>
<section v-else-if="screen==='detail'" class="screen detail"><header class="top"><button class="icon" aria-label="Go back" @click="go(returnTo,returnScroll)"><van-icon name="arrow-left" aria-hidden="true"></van-icon></button><button class="icon" :aria-label="'Save '+active.title" :aria-pressed="saved.includes(active.id)" @click="toggleSaved(active.id)"><van-icon :name="saved.includes(active.id)?'like':'like-o'" aria-hidden="true"></van-icon></button></header><div class="detail-pack" :class="active.color"><img :src="active.photo" :alt="active.title"></div><div class="split"><h1>{{active.title}}</h1><b>{{money(active.cents)}}</b></div><div class="spec">{{active.tag}} · {{active.weight}}</div><p>{{active.description}}</p><div class="detail-actions"><div class="qty"><button :disabled="count<=1" aria-label="Decrease quantity" @click="count--">−</button><b>{{count}}</b><button :disabled="count>=12" aria-label="Increase quantity" @click="count++">+</button></div><button class="primary" @click="addAndOpen(active.id,count)">Add to cart · {{money(count*active.cents)}}</button></div></section>
<section v-else-if="screen==='cart'" class="screen cart"><header class="top"><h1>My crate.</h1><button class="text-link" @click="go('orders')">My orders <van-icon name="arrow" aria-hidden="true"></van-icon></button></header><div v-if="!cartItems.length" class="empty"><p>Your crate is empty.</p><button class="primary" @click="go('explore')">Explore batches</button></div><article v-for="row in cartItems" :key="row.id" class="cart-item"><button class="cart-thumb" :class="row.product.color" :aria-label="'View '+row.product.title" @click="open(row.id)"><img :src="row.product.photo" alt=""></button><div><h2>{{row.product.title}}</h2><p>{{money(row.product.cents*row.qty)}}</p><div class="qty"><button :disabled="row.qty<=1" :aria-label="'Decrease '+row.product.title" @click="change(row.id,-1)">−</button><b>{{row.qty}}</b><button :disabled="row.qty>=12" :aria-label="'Increase '+row.product.title" @click="change(row.id,1)">+</button></div></div><button class="icon" :aria-label="'Remove '+row.product.title" @click="pending=row.id;sheet='remove'"><van-icon name="delete-o" aria-hidden="true"></van-icon></button></article><div v-if="cartItems.length" class="sticky"><div class="split"><span>Chilled delivery</span><b>{{money(delivery)}}</b></div><div class="split total"><span>Total</span><b>{{money(total)}}</b></div><button class="primary" @click="go('checkout')">Continue to checkout</button></div></section>
<section v-else-if="screen==='checkout'" class="screen checkout"><header class="top"><button class="icon" aria-label="Back to crate" @click="go('cart')"><van-icon name="arrow-left" aria-hidden="true"></van-icon></button><h1>Checkout.</h1></header><article class="checkout-panel"><h2>Delivery address</h2><label for="street">Street or taproom pickup</label><input id="street" autocomplete="street-address" v-model="address" @input="error=false" @compositionstart="composing=true" @compositionend="composing=false" @keydown.enter="submitDelivery"><p class="error" v-if="error" role="alert">Enter a delivery address.</p><div class="split"><b>Delivery window</b><button class="text-link" @click="sheet='slot'">{{slot}} <van-icon name="arrow" aria-hidden="true"></van-icon></button></div></article><div class="sticky"><div v-if="cartItems.length" class="split"><span>Cans</span><b>{{money(subtotal)}}</b></div><div v-if="cartItems.length" class="split"><span>Chilled delivery</span><b>{{money(delivery)}}</b></div><div class="split total"><span>Total</span><b>{{money(total)}}</b></div><button class="primary" :disabled="!cartItems.length" @click="place">Place order</button><small class="note">Saved to this device. No payment is collected.</small></div></section>
<section v-else-if="screen==='orders'" class="screen orders"><header class="top"><button class="icon" aria-label="Back to crate" @click="go('cart')"><van-icon name="arrow-left" aria-hidden="true"></van-icon></button><h1>My orders.</h1></header><p v-if="!orders.length" class="empty">No orders yet.</p><article v-for="order in orders" :key="order.id" class="order"><div class="split"><h2>Order #{{String(order.id).slice(-5)}}</h2><span>{{order.status}}</span></div><p>{{order.items}}</p><p>{{order.address}} · {{order.slot}}</p><dl v-if="Number.isFinite(order.delivery)" class="order-costs"><div><dt>Cans</dt><dd>{{money(order.subtotal)}}</dd></div><div><dt>Chilled delivery</dt><dd>{{money(order.delivery)}}</dd></div></dl><div class="split"><b>{{money(order.total)}}</b><button v-if="order.status==='Placed'" class="text-link" @click="pending=order.id;sheet='cancel'">Cancel order</button></div></article></section>
<section v-else class="screen saved"><h1>Saved sips.</h1><p v-if="!saved.length" class="empty">No drinks saved yet.</p><article v-for="id in saved" :key="id" class="collection" :class="byId(id).color"><button class="collection-open" @click="open(id)"><b>{{byId(id).title}}</b><small>{{money(byId(id).cents)}}</small><img :src="byId(id).photo" alt=""></button><button class="heart" :aria-label="'Remove saved '+byId(id).title" @click="toggleSaved(id)"><van-icon name="like" aria-hidden="true"></van-icon></button></article></section>
</main>
<nav v-if="['home','explore','cart','saved'].includes(screen)" class="dock" aria-label="Main navigation"><button v-for="item in roots" :key="item[0]" :aria-current="screen===item[0]?'page':undefined" :aria-label="item[1]" @click="go(item[0])"><svg v-if="item[0]==='explore'" class="compass" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><path d="m15 8-2 6-5 2 2-6z"/></svg><van-icon v-else :name="item[2]" aria-hidden="true"></van-icon><span v-if="screen===item[0]">{{item[1]}}</span><sup v-if="item[0]==='cart'&&cartCount">{{cartCount}}</sup></button></nav><div class="home-bar" aria-hidden="true"></div><p v-if="notice" class="notice" role="status">{{notice}}</p>
<van-popup v-model:show="isOpen" position="bottom" round :teleport="null" class="sheet"><div class="top"><h2>{{sheetTitle}}</h2><button class="icon" aria-label="Close panel" @click="sheet=''"><van-icon name="cross" aria-hidden="true"></van-icon></button></div><div v-if="sheet==='slot'" class="slots"><button v-for="option in slots" :key="option" :aria-pressed="slot===option" @click="slot=option;sheet=''">{{option}} <van-icon v-if="slot===option" name="success" aria-hidden="true"></van-icon></button></div><button v-else-if="sheet==='cancel'" class="primary" @click="cancel">Confirm cancellation</button><button v-else class="primary" @click="remove">Remove from crate</button></van-popup>
</div></div></div></div><script>
document.body.classList.toggle('is-embed',document.documentElement.classList.contains('is-embed'));
const {createApp,nextTick}=Vue;
const products=[
{id:'potato',title:'Yuzu Spark',group:'Sodas',cents:320,color:'yellow',tag:'Crisp · bright yuzu',weight:'330 ml',photo:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-01.webp',trend:true,description:'Cold-pressed Kochi yuzu juice infused with fine sparkling spring water and a hint of cane.'},
{id:'cheese',title:'Blood Orange Fizz',collectionTitle:'Citrus Sodas',group:'Sodas',cents:300,color:'orange',tag:'Zesty · tangy · crisp',weight:'330 ml',photo:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-02.webp',loose:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-08.webp',offer:true,trend:true,description:'Sun-ripened Sicilian blood orange and toasted peel oils with lively micro-bubbles.'},
{id:'tangy',title:'Peach Ginger Brew',collectionTitle:'Ginger Brews',group:'Sodas',cents:340,color:'peach',tag:'Juicy · spicy · bright',weight:'330 ml',photo:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-03.webp',loose:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-09.webp',offer:true,description:'Orchard white peach brewed slowly with cold-pressed Peruvian ginger root.'},
{id:'rings',title:'Meyer Lemon Tonic',collectionTitle:'Botanical Tonics',group:'Sodas',cents:350,color:'lemon',tag:'Tart · crisp · herbal',weight:'330 ml',photo:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-04.webp',loose:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-10.webp',trend:true,description:'Botanical cinchona tonic lifted with sweet Meyer lemon peel and fresh rosemary.'},
{id:'cocoa',title:'Hibiscus Kombucha',group:'Kombucha',cents:420,color:'plum',tag:'Floral · tart · raw',weight:'330 ml',photo:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-05.webp',trend:true,description:'Small-batch raw green tea kombucha steeped with crimson hibiscus petals and blackberry.'},
{id:'oat',title:'Wild Honey Spritz',group:'Tonics',cents:380,color:'peach',tag:'Botanical · light · dry',weight:'330 ml',photo:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-06.webp',description:'Dry sparkling botanical spritz with whole chamomile blossoms and meadow wildflower honey.'}
];
const key='pickbits-sodacraft-demo2';
const deliveryFee=199;
function restoreOrders(entries){
if(!Array.isArray(entries))return [];
return entries.map(order=>{
if(Number.isFinite(order.delivery)||!Number.isFinite(order.total)||order.total<deliveryFee)return order;
return {...order,subtotal:order.total-deliveryFee,delivery:deliveryFee};
});
}
function load(){try{const raw=localStorage.getItem(key);if(raw)return JSON.parse(raw)||{};}catch{}return {saved:['potato','cheese'],recent:['potato','cheese','tangy'],cart:[{id:'potato',qty:2},{id:'cheese',qty:1}],orders:[{id:3801,status:'Placed',items:'2 × Yuzu Ginger Fizz · 1 × Blood Orange Tonic',address:'24 Mercer St, Apt 4B',slot:'This afternoon',subtotal:1800,delivery:199,total:1999}]};}
const data=load();const ids=arr=>Array.isArray(arr)?arr.filter(id=>products.some(p=>p.id===id)):[];
const app=createApp({
data(){return {products,screen:'welcome',avatar:'https://pickbits.mayplay.app/template-assets/st-defc87d9-d05c-44f4-981d-66a19617e464/slot-07.webp',category:'Sodas',categoryChosen:false,browse:'All',browseSearch:false,browseText:'',browseQuery:'',queryText:'',query:'',composing:false,saved:ids(data.saved),recent:ids(data.recent),cart:Array.isArray(data.cart)?data.cart.filter(r=>products.some(p=>p.id===r.id)):[],orders:restoreOrders(data.orders),active:products[0],returnTo:'home',returnScroll:0,count:1,address:'',slot:'As soon as possible',slots:['As soon as possible','This afternoon','This evening'],sheet:'',pending:null,error:false,notice:'',timer:0,groups:['All','Sodas','Kombucha','Tonics'],explores:['All','Recent','Offers','Trending'],previews:[['welcome','Welcome'],['home','Shop'],['explore','Batches'],['detail','Drink'],['cart','Crate'],['saved','Saved'],['checkout','Checkout'],['orders','Orders']],roots:[['home','Home','wap-home-o'],['explore','Explore','location-o'],['cart','Crate','shopping-cart-o'],['saved','Saved','like']]};},
computed:{
homeItems(){const q=this.query.toLowerCase().trim();if(!q&&!this.categoryChosen&&this.category==='Sodas')return [this.products[0]];return this.products.filter(p=>(this.category==='All'||p.group===this.category)&&(!q||[p.title,p.group,p.tag].some(s=>s.toLowerCase().includes(q))));},
exploreItems(){
const q=this.browseQuery.trim().toLowerCase();
const rows=this.browse==='Recent'?this.recent.map(this.byId):this.products.slice(q?0:1).filter(p=>this.browse==='All'||(this.browse==='Offers'&&p.offer)||(this.browse==='Trending'&&p.trend));
return rows.filter(p=>!q||[p.title,p.collectionTitle,p.tag].some(label=>label?.toLowerCase().includes(q)));
},
cartItems(){return this.cart.map(row=>({...row,product:this.byId(row.id)}));},
cartCount(){return this.cart.reduce((sum,i)=>sum+i.qty,0);},
delivery(){return this.cartCount?deliveryFee:0;},
subtotal(){return this.cartItems.reduce((sum,i)=>sum+i.qty*i.product.cents,0);},
total(){return this.subtotal+this.delivery;},
isOpen:{get(){return !!this.sheet;},set(v){if(!v)this.sheet='';}},
sheetTitle(){return {remove:'Remove drink?',cancel:'Cancel delivery?',slot:'Choose delivery window'}[this.sheet]||'';}
},
methods:{
byId(id){return this.products.find(p=>p.id===id);},
money(cents){return '$'+(cents/100).toFixed(2);},
go(name,y=0){this.sheet='';this.error=false;this.composing=false;this.screen=name;nextTick(()=>this.$refs.view.scrollTop=y);},
toggleBrowseSearch(){
this.browseSearch=!this.browseSearch;
if(this.browseSearch)nextTick(()=>this.$refs.exploreSearch?.focus());
else {this.composing=false;this.browseText=this.browseQuery='';}
},
inputBrowse(e){this.browseText=e.target.value;if(!this.composing&&!e.isComposing)this.browseQuery=this.browseText;},
finishBrowse(e){this.composing=false;this.inputBrowse(e);},
input(e){this.queryText=e.target.value;if(!this.composing&&!e.isComposing){this.query=this.queryText;if(this.query)this.category='All';}},
finish(e){this.composing=false;this.input(e);},
chooseCategory(name){this.categoryChosen=true;this.category=name;this.query=this.queryText='';},
preview(s){if(s==='home'){this.categoryChosen=false;this.category='Sodas';this.query=this.queryText='';}if(s==='detail'){this.active=this.products[0];this.count=1;}this.go(s);},
save(){try{localStorage.setItem(key,JSON.stringify({cart:this.cart,orders:this.orders,saved:this.saved,recent:this.recent}));}catch{}},
reset(){this.cart=[];this.orders=[];this.saved=[];this.recent=[];this.query=this.queryText='';this.category='Sodas';this.categoryChosen=false;this.browse='All';this.browseSearch=false;this.browseText=this.browseQuery='';this.address='';this.slot=this.slots[0];this.save();this.go('welcome');},
open(id){this.active=this.byId(id);this.returnTo=this.screen;this.returnScroll=this.$refs.view.scrollTop;this.count=1;this.recent=[id,...this.recent.filter(x=>x!==id)].slice(0,6);this.save();this.go('detail');},
toggleSaved(id){this.saved=this.saved.includes(id)?this.saved.filter(x=>x!==id):[...this.saved,id];this.save();},
add(id,qty=1,toast=true){const row=this.cart.find(i=>i.id===id);if(row)row.qty=Math.min(12,row.qty+qty);else this.cart.push({id,qty});this.save();if(toast){clearTimeout(this.timer);this.notice='Added to crate';this.timer=setTimeout(()=>this.notice='',1500);}},
addAndOpen(id,qty=1){this.add(id,qty,false);this.go('cart');},
change(id,delta){this.cart.find(x=>x.id===id).qty+=delta;this.save();},
remove(){this.cart=this.cart.filter(x=>x.id!==this.pending);this.sheet='';this.save();},
submitDelivery(event){
if(this.composing||event.isComposing||event.keyCode===229)return;
event.preventDefault();
this.place();
},
place(){if(this.composing||!this.cartCount)return;const address=this.address.trim();if(!address){this.error=true;return;}this.orders.unshift({id:Date.now(),status:'Placed',items:this.cartItems.map(i=>i.qty+' × '+i.product.title).join(' · '),address,slot:this.slot,subtotal:this.subtotal,delivery:this.delivery,total:this.total});this.cart=[];this.save();this.go('orders');},
cancel(){const order=this.orders.find(i=>i.id===this.pending);if(order)order.status='Cancelled';this.sheet='';this.save();}
}});
app.use(vant);app.mount('#app');</script><script>
(() => {
const route = new URLSearchParams(location.search).get('reviewScreen');
if (!["welcome", "home", "explore", "detail", "cart", "saved", "checkout", "orders"].includes(route)) return;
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
