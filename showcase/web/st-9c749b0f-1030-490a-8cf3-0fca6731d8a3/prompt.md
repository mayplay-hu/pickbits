## 一、复刻指令与设计规范

> 请严格按下方 `tokens.css` 与 `index.html` 落地 `440×956`（iPhone 比例）可交互移动应用界面，保留全部设计 Token、统一灵动岛状态栏与交互状态机。

- **应用主题**：Sorbia · Sorbetto & Botanical Spritz
- **产品简介**：西西里血橙与野莓意式手工雪芭特调吧，含全屏果感欢迎页、口味筛选与自提预约。
- **视觉风格**：明亮果汁高彩卡片、全屏冲击欢迎页、清爽规格选择与自提篮结算

### 素材清单
- `slot-01.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-01.webp
- `slot-02.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-02.webp
- `slot-03.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-03.webp
- `slot-04.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-04.webp
- `slot-05.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-05.webp
- `slot-06.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-06.webp
- `slot-07.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-07.webp
- `slot-08.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-08.webp
- `slot-09.webp`: https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-09.webp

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
:root{--paper:#f0f0ee;--ink:#101514;--leaf:#448e56;--orange:#d87c30;--red:#ba373c;--font:system-ui,-apple-system,Arial,sans-serif;--ease-spring:cubic-bezier(.2,.8,.22,1.14)}
*{box-sizing:border-box}
[v-cloak]{display:none}
html,body{margin:0;min-height:100%;background:#e7e7e4;color:var(--ink);font:400 16px/1.35 var(--font)}
button,input{font:inherit;color:inherit}
button{border:0;background:none;cursor:pointer;transition:transform .19s var(--ease-spring)}
button:not(:disabled):active{transform:scale(.98)}
button:disabled{cursor:default;opacity:.45}
button:focus-visible,input:focus-visible{outline:2px solid var(--leaf);outline-offset:3px}
h1,h2,p{margin:0}
img{display:block;max-width:100%}
#app{display:grid;justify-items:center;gap:12px;padding:12px 0 24px;--pb-brand:var(--leaf);--pb-paper:var(--paper);--pb-surface:#fff;--pb-ink:var(--ink);--pb-font:var(--font);--pb-font-display:var(--font);--pb-radius:34px;--pb-control-h:53px;--pb-sheet-radius:28px;--pb-overlay:#12161468}
.screen-switch{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;max-width:calc(100% - 16px)}
.screen-switch button{padding:7px 12px;border:1px solid #c2cbc1;background:#f8faf7;border-radius:999px;font-size:13px}
.screen-switch button[aria-pressed=true]{background:var(--ink);color:#fff}
body.is-embed,html.is-embed{height:100%;overflow:hidden}
body.is-embed #app{display:block;height:100%;padding:0}
body.is-embed .screen-switch{display:none}
.device{width:440px;height:956px;position:relative;isolation:isolate;display:flex;flex-direction:column;overflow:hidden;background:var(--paper)}
.status{position:absolute;inset:0 0 auto;height:55px;padding:23px 26px 0;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;z-index:5;font-size:16px}
.status-time{display:block}
.home-bar{position:absolute;inset:auto 0 0;z-index:5;height:21px;display:grid;place-items:center;pointer-events:none}
.home-bar::after{content:"";width:144px;height:5px;border-radius:4px;background:#151918}
.view{min-width:0;min-height:0;flex:1;display:flex;overflow:auto;scrollbar-width:none}
.screen{position:relative;display:flex;min-height:100%;width:100%;min-width:0;flex:none;flex-direction:column;padding:66px 21px 36px;animation:arrive .29s var(--ease-spring) backwards}
@keyframes arrive{from{opacity:.4;transform:translateY(5px)}
to{opacity:1;transform:translateY(0)}
}
.tool-row,.shop-title,.search-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.round{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--ink);padding:0;flex:none}
.round .van-icon{font-size:26px}
.ink{background:var(--ink);color:#fff}
.skip{width:auto;min-width:76px;border-radius:999px;padding:0 16px;font-size:16px}
.welcome{align-items:stretch;text-align:center;padding:66px 24px 38px;overflow:hidden}
.welcome-deck{position:relative;min-height:454px;margin:14px -1px 0}
.tilt{position:absolute;overflow:hidden;display:grid;place-items:center;width:219px;height:275px;top:31px;border:5px solid white;border-radius:36px;padding:0}
.tilt img{width:100%;height:100%;object-fit:cover}
.tilt.green{left:10px;background:radial-gradient(at 73% 22%,#b0b64c,#487739 45%,#15483a);transform:rotate(-13deg)}
.tilt.green img{object-fit:contain;height:92%;width:90%}
.tilt.melon{right:6px;top:21px;transform:rotate(12deg)}
.tilt.berry-promo{width:220px;height:278px;top:74px;left:50%;translate:-50%;text-align:left;z-index:1}
.berry-promo>span{position:absolute;bottom:0;left:0;right:0;display:grid;gap:3px;color:white;background:linear-gradient(transparent,#7d1e25b5);padding:23px 12px 12px;font-size:16px}
.berry-promo small{font-size:11px}
.berry-promo .promo-add{position:absolute;z-index:2;bottom:12px;right:10px;border-radius:999px;background:var(--ink);color:#fff;min-height:30px;padding:5px 9px;font-size:10px}
.berry-promo>span{padding-right:76px}
.loops{position:absolute;left:0;width:100%;height:182px;bottom:17px}
.heart-float,.bag-float{position:absolute;bottom:59px;left:0;z-index:2}
.bag-float{bottom:47px;left:auto;right:38px}
.welcome h1{font-size:64px;line-height:1.04;letter-spacing:-.032em;font-weight:670;margin:-17px 0 16px}
.welcome h1 em,.shop-title em{color:var(--leaf);font-style:normal}
.welcome h1 em{display:inline-block;transform:rotate(-4deg);margin-right:4px}
.welcome p{font-size:19px;line-height:1.45;color:#4d514c}
.continue,.primary,.small-ink{display:flex;align-items:center;justify-content:center;min-height:64px;padding:10px 21px;border-radius:999px;background:var(--ink);color:#fff;font-size:18px;font-weight:600;text-align:center}
.continue{justify-content:space-between;width:100%;margin:auto 0 0;padding:6px 25px 6px 7px;min-height:68px}
.continue b{font-weight:480}
.continue span{overflow:hidden;border-radius:999px;display:grid;place-items:center;background:white;width:126px;height:54px}
.continue img{width:87px;height:55px;object-fit:contain;transform:rotate(-90deg) scale(1.25)}
.shop{padding:62px 17px 116px}
.shop-title{margin-bottom:25px}
.shop-title h1{font-size:40px;line-height:1.07;letter-spacing:-.03em;font-weight:650}
.avatar{overflow:hidden;width:63px;height:63px}
.avatar img{width:100%;height:100%;object-fit:cover}
.search-row{gap:7px}
.search{display:flex;align-items:center;gap:11px;background:#fff;border-radius:999px;min-width:0;flex:1;padding:0 18px;min-height:58px;color:#555e58}
.search .van-icon{font-size:22px}
.search input{width:100%;min-width:0;border:0;background:none;outline:0;font-size:16px}
.chips{display:flex;align-items:center;gap:8px;overflow:auto;scrollbar-width:none;padding:0;margin:26px 0 24px;min-height:58px}
.chips button{flex:none;min-height:53px;border-radius:999px;background:#fff;padding:8px 26px;white-space:nowrap;font-size:16px;font-weight:550}
.chips button[aria-pressed=true]{background:var(--ink);color:white}
.flavor-chips button{display:inline-flex;align-items:center;gap:7px;padding-inline:16px;font-size:17px;font-weight:500}
.flavor-chips button:first-child{padding-inline:25px}
.flavor-chips img{width:36px;height:31px;object-fit:contain;flex:none}
.drink-stack{position:relative;isolation:isolate;display:grid;flex:none;min-height:620px;padding-bottom:25px}
.drink-card{border-radius:38px;color:#fff;position:relative;min-width:0;overflow:hidden}
.drink-stack .drink-card{grid-area:1/1}
.drink-card.orange,.cart-photo.orange{background:radial-gradient(at 55% 45%,#f5ae49,#d97933 70%)}
.drink-card.berry,.cart-photo.berry{background:radial-gradient(at 54% 55%,#ed9b9d,#b92c36 75%)}
.drink-card.mint,.cart-photo.mint{background:radial-gradient(at 53% 52%,#abd085,#4e955a 83%)}
.card-back{height:370px;z-index:0}
.card-back>.open-card{inset-block-end:auto;height:108px}
.card-front{z-index:1;height:399px;width:calc(100% - 2px);transform:rotate(5deg);transform-origin:50% 53%;margin:119px 0 0 4px}
.drink-card h2{position:relative;pointer-events:none;z-index:1;font-size:37px;line-height:1.09;font-weight:500;letter-spacing:-.018em;margin:16px 16px 0}
.drink-card>img{pointer-events:none;width:72%;height:64%;object-fit:contain;margin:-3px auto 0}
.card-front>img{height:68%;margin:-9px auto 0;transform:rotate(6deg)}
.open-card{position:absolute;inset:0;width:100%;z-index:1}
.save-on-card{position:absolute;z-index:2;top:17px;right:17px;background:#fff4;color:#fff}
.card-price{position:absolute;z-index:2;bottom:9px;left:9px;right:9px;min-height:62px;border-radius:999px;padding:4px 4px 4px 16px;background:#fff;color:var(--ink);display:flex;align-items:center;justify-content:space-between}
.card-price>b{font-size:29px;letter-spacing:-.05em}
.small-ink{gap:7px;min-height:54px;font-size:16px;font-weight:540;padding:5px 17px;white-space:nowrap}
.more-title{font-size:22px;font-weight:690;letter-spacing:-.025em;margin:2px 4px 12px}
.result-list{display:grid;gap:15px}
.drink-stack+.more-title+.result-list{grid-template-columns:repeat(2,minmax(0,1fr))}
.drink-stack+.more-title+.result-list .result{min-height:233px}
.drink-stack+.more-title+.result-list h2{font-size:23px;max-width:63%;margin-left:13px}
.drink-stack+.more-title+.result-list .result>img{height:130px;width:74%;margin:6px auto 46px}
.drink-stack+.more-title+.result-list .save-on-card{width:38px;height:38px;top:12px;right:10px}
.drink-stack+.more-title+.result-list .save-on-card .van-icon{font-size:18px}
.drink-stack+.more-title+.result-list .card-price{left:7px;right:7px;bottom:7px;min-height:44px;padding-left:11px}
.drink-stack+.more-title+.result-list .card-price>b{font-size:19px;letter-spacing:-.035em}
.drink-stack+.more-title+.result-list .small-ink{font-size:12px;min-height:36px;padding:4px 9px;gap:3px}
.result{min-height:280px}
.result>img{height:180px;width:64%;margin:-12px auto 41px}
.detail{padding:66px 0 0}
.detail .tool-row{padding:0 20px}
.pack-view{min-height:443px;flex:1;padding:7px 25px 5px;display:grid;place-items:center;background:radial-gradient(ellipse at center,#eac0c17c,transparent 61%)}
.pack-view.orange{background:radial-gradient(ellipse at center,#ffd59e80,transparent 66%)}
.pack-view.mint{background:radial-gradient(ellipse at center,#c0dbb982,transparent 64%)}
.pack-view>img{width:91%;height:450px;object-fit:contain}
.pack-view.berry>img{transform:translate(-13px,-4px) scale(.92)}
.pack-view.berry-can>img{width:260px;height:390px;object-fit:cover;border-radius:26px}
.drink-card.berry-can{background:#b73338}
.purchase-row del{color:#535952;font-size:14px}
.detail-panel{background:#fff;border-radius:36px 36px 0 0;min-height:352px;padding:25px 20px 38px}
.detail-panel h1{font-size:29px;font-weight:700;letter-spacing:-.035em}
.detail-panel p{margin:8px 0 18px;color:#525852;font-size:17px;max-width:360px;line-height:1.49}
.purchase-row{display:flex;align-items:center;gap:10px;margin-bottom:24px}
.purchase-row>b{font-size:29px;letter-spacing:-.045em}
.discount{font-size:14px;padding:6px 12px;background:var(--ink);color:white;border-radius:20px}
.quantity{display:flex;gap:7px;align-items:center;justify-content:flex-end;margin-left:auto}
.quantity strong{min-width:20px;text-align:center;font-size:23px}
.quantity button{width:44px;height:44px;background:#f8f8f6;font-size:27px}
.primary{width:100%;min-height:62px;font-weight:610}
.dock{position:absolute;left:50%;bottom:32px;translate:-50%;z-index:4;width:min(74%,333px);height:78px;background:#fff;border-radius:999px;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;justify-items:center;padding:4px 7px;box-shadow:0 9px 16px #14211410}
.dock button{position:relative;display:grid;place-items:center;width:66px;height:66px;border-radius:50%;color:#373b39}
.dock button[aria-current=page]{background:var(--ink);color:white}
.dock .van-icon{font-size:27px}
.badge{position:absolute;top:1px;right:1px;background:var(--leaf);color:white;min-width:21px;height:21px;display:grid;place-items:center;border-radius:50%;font-size:11px}
.list-screen{padding:76px 22px 120px;gap:17px}
.list-head,.total,.order>div{display:flex;justify-content:space-between;align-items:center;gap:10px}
.list-head h1,.profile h1{font-size:43px;letter-spacing:-.047em}
.list-head span{color:#5a605a}
.basket-row{display:grid;grid-template-columns:74px 1fr auto;align-items:center;gap:10px;background:#fff;border-radius:24px;padding:9px}
.cart-photo{height:79px;border-radius:17px;padding:6px}
.cart-photo img{width:100%;height:100%;object-fit:contain}
.basket-row small,.order small{display:block;margin-top:3px;color:#515951}
.basket-row .quantity{justify-content:start;margin:4px 0 0}
.basket-row .quantity button{width:38px;height:38px}
.basket-row .quantity strong{font-size:16px}
.checkout{margin-top:auto;padding:17px 0 0}
.checkout .chips{min-height:44px;margin:10px 0}
.checkout .chips button{font-size:13px;padding:5px 14px;min-height:43px}
.pickup-error{margin:0 0 9px;color:#923035;font-size:14px}
.total{margin:0 0 9px;font-size:23px}
.order,.empty{background:#fff;border-radius:27px;padding:19px}
.order>div span{font-size:13px;color:#306a41;background:#e7f2e8;border-radius:30px;padding:6px 10px}
.order p{margin-top:8px}
.empty{margin:9px 0}
.plain-action{background:#fff;color:var(--ink);font-weight:650;padding:8px 13px;text-align:left;border-radius:999px;min-height:41px}
.order .plain-action,.empty .plain-action{margin-top:12px;background:#ecf2e9}
.profile-photo{width:104px;height:104px;object-fit:cover;border-radius:50%;margin:6px auto 0}
.profile h1,.profile>p{text-align:center}
.saved{display:grid;grid-template-columns:60px 1fr auto;gap:12px;align-items:center;min-height:80px;border-radius:22px;text-align:left;padding:8px;background:#fff}
.saved img{width:60px;height:60px;object-fit:contain}
.filters.van-popup{position:absolute;background:#fff;padding:22px 25px 33px;color:var(--ink)}
.filters>div:first-child{display:flex;justify-content:space-between;align-items:center}
.filters .round{width:44px;height:44px;background:#f0f2ef}
.filters .plain-action{background:#e9f4e5;display:flex;width:100%;justify-content:space-between;margin:17px 0}
.device .van-overlay{position:absolute}
.snackbar{position:absolute;z-index:6;bottom:117px;left:50%;translate:-50%;background:var(--ink);color:white;padding:10px 17px;border-radius:30px;white-space:nowrap;font-size:14px}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
.card-front{width:calc(100% - 24px);margin-left:13px}
@media(max-width:390px){.welcome h1{font-size:clamp(42px,14.5vw,57px)}
.drink-stack+.more-title+.result-list{grid-template-columns:1fr}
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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Sorbia · Sorbetto &amp; Spritz Bar</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/index.css" integrity="sha384-o1juEqBuQXlbcVwUHfemiIGDnwnzHQg7NJ/IbFnCMvFtgAKNAHkqZTr9kVKgy1bX" crossorigin="anonymous">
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
<script>if(window!==window.parent||location.search.includes('embed=1')||innerWidth<=480)document.documentElement.classList.add('is-embed')</script>
</head><body><div id="app" class="pb-ui" v-cloak>
<nav class="screen-switch" aria-label="Preview screens"><button v-for="entry in previews" :key="entry[0]" :data-jump="entry[0]" :aria-pressed="screen===entry[0]" @click="preview(entry[0])">{{entry[1]}}</button><button @click="reset">Reset</button></nav>
<div class="pb-phone-frame pb-phone-standalone"><div class="pb-phone-display"><div class="device">
<div class="status" aria-hidden="true"><svg class="status-time" viewBox="0 0 44 18" width="44" height="18" aria-hidden="true"><text x="0" y="13" font-size="15" fill="currentColor">8:00</text></svg><svg viewBox="0 0 90 20" width="73" height="17" fill="none"><path d="M2 16v-3m5 3v-5m5 5V8m5 8V5M25 9q9-9 18 0m-15 3q6-6 12 0m-9 3q3-3 6 0" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/><circle cx="34" cy="17" r="1.5" fill="currentColor"/><rect x="50" y="4" width="32" height="12" rx="3" stroke="currentColor"/><rect x="52" y="6" width="28" height="8" rx="1.5" fill="currentColor"/><path d="M85 8v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
<main class="view" ref="view" :data-screen="screen">
<section v-if="screen==='welcome'" class="screen welcome">
<header class="tool-row"><button class="round" aria-label="Back to bar" @click="go('shop')"><van-icon name="arrow-left" aria-hidden="true"></van-icon></button><button class="round skip" @click="go('shop')">Skip</button></header>
<div class="welcome-deck"><div class="tilt green"><img :src="asset.mint" alt="Basil limone tonic"></div><div class="tilt melon"><img :src="asset.melon" alt="Ruby melone spritz"></div><div class="tilt berry-promo"><img :src="asset.can" alt=""><button type="button" class="open-card" aria-label="Discover Wild Berry Spritz" @click="open('berry-can','welcome')"></button><span><b>Berry Spritz</b><small>Wild Berry · 330 ml</small></span><button type="button" class="promo-add" :disabled="!roomFor('berry-can')" @click="add('berry-can')">Add to Bag</button></div>
<svg class="loops" viewBox="0 0 390 185" fill="none" aria-hidden="true"><path d="M314 30c66-37 96-38 49 29l-26 39m9-10-9 10m-2-16 2 16M124 129c21 64-4 72-75 15m15 3-15-3m2 16-2-16" stroke="#438852" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>
<button class="round ink heart-float" aria-label="Save Berry Spritz" :aria-pressed="liked('berry-can')" @click="favorite('berry-can')"><van-icon :name="liked('berry-can')?'like':'like-o'" aria-hidden="true"></van-icon></button><button class="round ink bag-float" aria-label="Open your bag" @click="go('cart')"><van-icon name="shopping-cart" aria-hidden="true"></van-icon></button></div>
<h1>Taste Your<br><em>Bright</em> Hour</h1><p>Small-batch Italian sorbetto &amp;<br>crisp botanical spritzes</p>
<button class="continue" @click="go('shop')"><span><img :src="asset.mint" alt=""></span><b>Explore Bar</b></button>
</section>
<section v-else-if="screen==='shop'" class="screen shop">
<header class="shop-title"><h1>Sorbia<br><em>Gelateria</em></h1><button class="round avatar" aria-label="Profile" @click="go('profile')"><img :src="asset.avatar" alt=""></button></header>
<div class="search-row"><label class="search"><van-icon name="search" aria-hidden="true"></van-icon><input v-model="query" type="search" aria-label="Search spritzes and sorbetto" placeholder="Search spritzes, sorbetto…" @compositionstart="composing=true" @compositionend="finishSearch" @input="searchChanged"></label><button class="round" aria-label="Bar filters" @click="filterOpen=true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6h5m4 0h9M3 12h12m4 0h2M3 18h6m4 0h8m-11-14v4m7 2v4m-6 2v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div>
<nav class="chips flavor-chips" ref="flavors" aria-label="Notes"><button v-for="choice in categories" :key="choice" :aria-pressed="category===choice" @click="category=choice;onlyFav=false"><img v-if="flavorArt[choice]" :src="flavorArt[choice]" alt="">{{choice}}</button></nav>
<div v-if="!filtered.length" class="empty"><h2>No pours found</h2><button class="plain-action" @click="clearFilters">Clear filters</button></div>
<div v-else-if="stacked" class="drink-stack">
<article class="drink-card orange card-back"><button aria-label="View Sicilian Citrus" class="open-card" @click="open('orange')"></button><h2>Sicilian<br>Citrus</h2><img :src="asset.orange" alt=""><button class="round save-on-card" aria-label="Save Sicilian Citrus" :aria-pressed="liked('orange')" @click="favorite('orange')"><van-icon :name="liked('orange')?'like':'like-o'" aria-hidden="true"></van-icon></button></article>
<article class="drink-card berry card-front"><button aria-label="View Amarena Crema" class="open-card" @click="open('berry')"></button><h2>Amarena<br>Crema</h2><img :src="asset.berry" alt=""><button class="round save-on-card" aria-label="Save Amarena Crema" :aria-pressed="liked('berry')" @click="favorite('berry')"><van-icon :name="liked('berry')?'like':'like-o'" aria-hidden="true"></van-icon></button><div class="card-price"><b>{{money(featuredShake.price)}}</b><button class="small-ink" :disabled="!roomFor('berry')" @click="add('berry')"><van-icon name="shopping-cart-o" aria-hidden="true"></van-icon> Add bag</button></div></article>
</div>
<h2 v-if="stacked" class="more-title">More chilled pours</h2>
<div v-if="catalogueItems.length" class="result-list"><article v-for="item in catalogueItems" :key="item.id" class="drink-card result" :class="item.id"><button :aria-label="'View '+item.name" class="open-card" @click="open(item.id)"></button><h2>{{item.name}}</h2><img :src="asset[item.id]" alt=""><button class="round save-on-card" :aria-label="'Save '+item.name" :aria-pressed="liked(item.id)" @click="favorite(item.id)"><van-icon :name="liked(item.id)?'like':'like-o'" aria-hidden="true"></van-icon></button><div class="card-price"><b>{{money(item.price)}}</b><button class="small-ink" :disabled="!roomFor(item.id)" @click="add(item.id)"><van-icon name="shopping-cart-o" aria-hidden="true"></van-icon> Add bag</button></div></article></div>
</section>
<section v-else-if="screen==='detail'" class="screen detail"><header class="tool-row"><button class="round" aria-label="Back" @click="backToList"><van-icon name="arrow-left" aria-hidden="true"></van-icon></button><button class="round" :aria-label="'Save '+selected.name" :aria-pressed="liked(selected.id)" @click="favorite(selected.id)"><van-icon :name="liked(selected.id)?'like':'like-o'" aria-hidden="true"></van-icon></button></header><div class="pack-view" :class="selected.id"><img :src="asset[selected.id]" :alt="selected.name"></div><div class="detail-panel"><h1>{{selected.name}}</h1><p>{{selected.copy}}</p><div class="purchase-row"><b>{{money(selected.price)}}</b><del v-if="selected.regular">{{money(selected.regular)}}</del><span v-if="selected.regular" class="discount">−{{Math.round((1-selected.price/selected.regular)*100)}}%</span><div class="quantity"><button class="round" :disabled="quantity<=1" aria-label="Decrease quantity" @click="quantity--">−</button><strong>{{quantity}}</strong><button class="round" :disabled="quantity>=roomFor(selected.id)" aria-label="Increase quantity" @click="quantity++">+</button></div></div><button class="primary" :disabled="quantity>roomFor(selected.id)" @click="buy">{{roomFor(selected.id)?'Order for '+money(selected.price*quantity):'Bag limit reached'}}</button></div></section>
<section v-else-if="screen==='cart'" class="screen list-screen"><header class="list-head"><h1>Your bag</h1><span>{{totalCount}} {{totalCount===1?'item':'items'}}</span></header><div v-if="!cartItems.length" class="empty"><h2>Ready for aperitivo</h2><button class="plain-action" @click="go('shop')">Browse menu</button></div><article v-for="item in cartItems" :key="item.id" class="basket-row"><button class="cart-photo" :class="item.id" :aria-label="'View '+item.name" @click="open(item.id,'cart')"><img :src="asset[item.id]" alt=""></button><div><b>{{item.name}}</b><small>{{money(item.price)}} each</small><div class="quantity"><button class="round" :aria-label="'Remove one '+item.name" @click="change(item.id,-1)">−</button><strong>{{cart[item.id]}}</strong><button class="round" :aria-label="'Add one '+item.name" :disabled="!roomFor(item.id)" @click="change(item.id,1)">+</button></div></div><b>{{money(item.price*cart[item.id])}}</b></article>
<div v-if="cartItems.length" class="checkout"><div class="total"><span>Subtotal</span><b>{{money(total)}}</b></div><div class="chips" aria-label="Pickup window"><button v-for="slot in slots" :key="slot.at" :aria-pressed="pickupAt===slot.at" @click="selectPickup(slot)">{{slot.shortLabel}}</button></div><p v-if="pickupError" class="pickup-error" role="alert">{{pickupError}}</p><button class="primary" :disabled="!pickupAt" @click="placeOrder">Schedule bar pickup</button></div></section>
<section v-else-if="screen==='orders'" class="screen list-screen"><header class="list-head"><h1>Orders</h1><span>Bar Pickup</span></header><div v-if="!orders.length" class="empty"><h2>No orders yet</h2><button class="plain-action" @click="go('shop')">Browse menu</button></div><article v-for="order in orders" :key="order.id" class="order"><div><b>Order {{order.id}}</b><span>{{order.status}}</span></div><p>{{order.names}}</p><small><time v-if="order.pickupAt" :datetime="order.pickupAt">{{order.slot}}</time><template v-else>{{order.slot}}</template> · {{money(order.total)}}</small><button v-if="order.status==='Scheduled'" class="plain-action" @click="cancel(order)">Cancel pickup</button></article></section>
<section v-else class="screen list-screen profile"><img class="profile-photo" :src="asset.avatar" alt=""><h1>Ciao, Chiara</h1><p>Saved pours</p><div v-if="!favorites.length" class="empty"><h2>No saved pours</h2><button class="plain-action" @click="go('shop')">Browse menu</button></div><button v-for="item in products.filter(p=>liked(p.id))" :key="item.id" class="saved" @click="open(item.id,'profile')"><img :src="asset[item.id]" alt=""><b>{{item.name}}</b><van-icon name="arrow" aria-hidden="true"></van-icon></button></section>
</main>
<nav v-if="roots.some(item=>item[0]===screen)" class="dock" aria-label="Main navigation"><button v-for="item in roots" :key="item[0]" :aria-label="item[1]" :aria-current="screen===item[0]?'page':undefined" @click="go(item[0])"><van-icon :name="item[2]" aria-hidden="true"></van-icon><span v-if="item[0]==='cart'&&totalCount" class="badge">{{totalCount}}</span></button></nav>
<div class="home-bar" aria-hidden="true"></div>
<van-popup v-model:show="filterOpen" position="bottom" :teleport="null" round class="filters"><div><h2>Bar filters</h2><button class="round" aria-label="Close filters" @click="filterOpen=false"><van-icon name="cross" aria-hidden="true"></van-icon></button></div><button class="plain-action" :aria-pressed="onlyFav" @click="onlyFav=!onlyFav">Saved only <van-icon :name="onlyFav?'success':'like-o'" aria-hidden="true"></van-icon></button><button class="primary" @click="filterOpen=false">Show pours</button></van-popup>
<div v-if="statusText" class="snackbar" role="status">{{statusText}}</div>
</div></div></div>
</div><script>document.body.classList.toggle('is-embed',document.documentElement.classList.contains('is-embed'));
const {createApp,nextTick}=Vue;
const prefs='pickbits-sorbia-42-demo2';
const products=[
{id:'orange',name:'Sicilian Citrus Spritz',group:'Citrus',price:14,copy:'Cold-pressed Sicilian blood orange, sparkling mineral water, and bright bitter zest. Serve icy.'},
{id:'berry',name:'Amarena Gelato Crema',group:'Berry',price:18,regular:20,copy:'Whipped Amarena cherry gelato crema bottled chilled in small batches for an afternoon treat.'},
{id:'mint',name:'Basil Limone Tonic',group:'Herbal',price:13,copy:'Amalfi lemon juice infused with sweet Italian basil and dry botanical fizz.'},
{id:'berry-can',name:'Wild Berry Spritz',group:'Berry',price:12,copy:'A crisp, sparkling wild-berry aperitivo in a chilled 330 ml craft can.'}
];
const pickupDate = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'});
const pickupHour = new Intl.DateTimeFormat('en-US',{hour:'numeric',hour12:true});
function pickupSlots(now = new Date()) {
const shifts = [
{day:0,hour:16,label:'Today'},
{day:1,hour:9,label:'Tomorrow'},
{day:1,hour:16,label:'Tomorrow'},
];
return shifts.map(shift=>{
const date = new Date(now);
date.setDate(date.getDate()+shift.day);
date.setHours(shift.hour,0,0,0);
const hour = pickupHour.format(date).toLowerCase();
return {
at:date.toISOString(),
shortLabel:shift.label+' · '+hour,
longLabel:pickupDate.format(date)+' · '+hour,
};
}).filter(slot=>Date.parse(slot.at)>now.getTime()).slice(0,2);
}
function restore(){try{const saved=JSON.parse(localStorage.getItem(prefs)||'null');if(saved&&saved.cart&&Array.isArray(saved.favorites)&&Array.isArray(saved.orders))return saved;}catch{}return {cart:{orange:1,berry:1},favorites:['orange','berry'],orders:[{id:'SB-204',names:'1 × Sicilian Citrus Spritz · 1 × Wild Berry Sorbetto',total:28,slot:'Today · 4:30 PM',pickupAt:Date.now()+3600000,status:'Scheduled'}]};}
const app=createApp({
data(){return {...restore(),screen:'welcome',back:'shop',returnTop:0,returnRail:0,selectedId:'berry',quantity:1,category:'All',categories:['All','Citrus','Herbal','Berry'],onlyFav:false,query:'',needle:'',composing:false,filterOpen:false,statusText:'',statusTimer:0,pickupAt:'',pickupError:'',slots:pickupSlots(),products,
flavorArt:{Citrus:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-07.webp',Herbal:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-08.webp',Berry:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-09.webp'},
asset:{'berry-can':null,berry:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-01.webp',orange:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-02.webp',mint:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-03.webp',can:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-04.webp',melon:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-05.webp',avatar:'https://pickbits.mayplay.app/template-assets/st-9c749b0f-1030-490a-8cf3-0fca6731d8a3/slot-06.webp'},
previews:[['welcome','Welcome'],['shop','Bar'],['detail','Pour'],['cart','Bag'],['orders','Orders'],['profile','Profile']],roots:[['shop','Bar','wap-home-o'],['orders','Orders','calendar-o'],['cart','Bag','bag-o'],['profile','Profile','user-o']]};},
created(){this.asset['berry-can']=this.asset.can;},
computed:{featuredShake(){return this.products.find(item=>item.id==='berry');},selected(){return this.products.find(x=>x.id===this.selectedId)||products[1];},filtered(){return this.products.filter(x=>(this.category==='All'||x.group===this.category)&&(!this.onlyFav||this.liked(x.id))&&(!this.needle||(x.name+' '+x.group).toLowerCase().includes(this.needle)));},stacked(){return !this.needle&&!this.onlyFav&&this.category==='All';},catalogueItems(){return this.stacked?this.filtered.filter(item=>!['orange','berry'].includes(item.id)):this.filtered;},cartItems(){return this.products.filter(x=>this.cart[x.id]>0);},total(){return this.cartItems.reduce((sum,x)=>sum+x.price*this.cart[x.id],0);},totalCount(){return this.cartItems.reduce((sum,x)=>sum+this.cart[x.id],0);}},
methods:{
money(n){return '$'+Number(n).toFixed(2);},persist(){try{localStorage.setItem(prefs,JSON.stringify({cart:this.cart,favorites:this.favorites,orders:this.orders}));return true;}catch{return false;}},
go(screen,top=0,rail=0){
this.filterOpen=false;this.composing=false;this.screen=screen;
if(screen==='cart'){
this.slots=pickupSlots();
if (!this.slots.some(slot=>slot.at===this.pickupAt)) this.pickupAt=this.slots[0]?.at||'';
this.pickupError='';
}
nextTick(()=>{
this.$refs.view.scrollTop=top;
if(this.$refs.flavors)this.$refs.flavors.scrollLeft=rail;
});
},
open(id,back='shop'){
this.returnTop=this.screen===back?this.$refs.view.scrollTop:0;
this.returnRail=this.screen===back?this.$refs.flavors?.scrollLeft||0:0;
this.selectedId=id;this.quantity=1;this.back=back;this.go('detail');
},
backToList(){this.go(this.back,this.returnTop,this.returnRail);},
preview(screen){this.clearFilters();if(screen==='detail'){this.open('berry');return;}this.go(screen);},
reset(){this.cart={};this.favorites=[];this.orders=[];this.persist();this.preview('welcome');},
liked(id){return this.favorites.includes(id);},favorite(id){this.favorites=this.liked(id)?this.favorites.filter(x=>x!==id):[...this.favorites,id];this.persist();},
searchChanged(event){if(!this.composing)this.needle=event.target.value.trim().toLowerCase();},finishSearch(event){this.composing=false;this.searchChanged(event);},clearFilters(){this.query='';this.needle='';this.category='All';this.onlyFav=false;},
roomFor(id){return Math.max(0,20-(this.cart[id]||0));},
change(id,delta){
const before=this.cart[id]||0;
const n=Math.max(0,Math.min(20,before+delta));
if(n===before)return false;
if(n>0)this.cart[id]=n;else delete this.cart[id];
this.persist();return true;
},
add(id){if(!this.change(id,1))return;clearTimeout(this.statusTimer);this.statusText='Added to your bag';this.statusTimer=setTimeout(()=>this.statusText='',1600);},
buy(){if(this.quantity<=this.roomFor(this.selected.id)&&this.change(this.selected.id,this.quantity))this.go('cart');},
selectPickup(slot){
this.pickupAt=slot.at;
this.pickupError='';
},
placeOrder(){
if(!this.cartItems.length || !this.pickupAt)return;
const now=new Date();
this.slots=pickupSlots(now);
const pickup=this.slots.find(slot=>slot.at===this.pickupAt);
if(!pickup){
this.pickupAt='';
this.pickupError='That pickup time has passed. Choose another slot.';
return;
}
const code=now.getTime().toString(36).toUpperCase();
const repeated=this.orders.filter(order=>order.id===code || order.id.startsWith(code+'-')).length;
const id=repeated?code+'-'+(repeated+1):code;
const names=this.cartItems.map(item=>this.cart[item.id]+' × '+item.name).join(' · ');
const previousCart=this.cart;
this.orders.unshift({id,names,total:this.total,slot:pickup.longLabel,pickupAt:pickup.at,status:'Scheduled'});
this.cart={};
if(!this.persist()&&window===window.top){
this.orders.shift();
this.cart=previousCart;
this.pickupError='Could not save the order. Try again.';
return;
}
this.pickupAt='';
this.go('orders');
},
cancel(order){
if(order.status!=='Scheduled')return;
order.status='Cancelled';
if(!this.persist()&&window===window.top){
order.status='Scheduled';
clearTimeout(this.statusTimer);
this.statusText='Could not cancel the order. Try again.';
this.statusTimer=setTimeout(()=>this.statusText='',2200);
}
}
}
});app.use(vant);app.mount('#app');
</script><script>
(() => {
const qs = new URLSearchParams(location.search);
const route = qs.get('reviewScreen') || qs.get('screen');
if (!["detail", "shop", "welcome", "cart", "orders", "profile"].includes(route)) return;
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
