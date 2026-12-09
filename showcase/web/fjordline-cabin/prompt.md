## 一、复刻指令与设计规范

> 请严格按下方 `tokens.css` 与 `index.html` 落地 `440×956`（iPhone 比例）可交互移动应用界面，保留全部设计 Token、交互状态机与流畅微动效；外链素材可直接复用或替换为同比例素材。

- **应用主题**：Fjordline · Nordic Cabin Booking
- **视觉风格**：保留冷蓝远山渐变、荧光青柠高亮词块、深黑胶囊 CTA 与通透自然摄影节奏。
- **原创转译**：从热带巴厘岛海滨切换为挪威峡湾雪峰、木屋桑拿、温泉无边池与水上飞机（12 张新图）。

### 素材清单
- `slot-01.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-01.webp
- `slot-02.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-02.webp
- `slot-03.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-03.webp
- `slot-04.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-04.webp
- `slot-05.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-05.webp
- `slot-06.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-06.webp
- `slot-07.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-07.webp
- `slot-08.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-08.webp
- `slot-09.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-09.webp
- `slot-10.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-10.webp
- `slot-11.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-11.webp
- `slot-12.webp`: https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-12.webp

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
:root{--ink:#11151b;--paper:#eeedf0;--lime:#dcf575;--mint:#c4e5ef;--muted:#626571;--font:"Avenir Next",Avenir,system-ui,sans-serif;--ease-spring:cubic-bezier(.2,.78,.23,1.13)}
*{box-sizing:border-box}
[v-cloak]{display:none}
body{margin:0;background:#d9dbe3;color:var(--ink);font:490 16px/1.38 var(--font);-webkit-font-smoothing:antialiased}
button,input{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;transition:transform .18s var(--ease-spring)}
button:not(:disabled):active{transform:scale(.974)}
button:focus-visible,input:focus-visible{outline:2px solid #3b617c;outline-offset:3px}
h1,h2,p{margin:0}
h1{font-size:49px;line-height:1.12;letter-spacing:-.065em;font-weight:570}
h2{font-size:23px;line-height:1.2;letter-spacing:-.035em;font-weight:650}
img{display:block;max-width:100%}
#app{display:grid;justify-items:center;gap:13px;padding:12px 0 25px;--pb-brand:#627e11;--pb-paper:var(--paper);--pb-surface:#f4f3f6;--pb-ink:var(--ink);--pb-font:var(--font);--pb-font-display:var(--font);--pb-radius:31px;--pb-control-h:56px;--pb-sheet-radius:34px;--pb-overlay:#26374970}
.preview-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;max-width:calc(100% - 18px)}
.preview-nav button{border:1px solid #b9bbc6;background:white;padding:6px 12px;border-radius:16px;font-size:13px}
.preview-nav button[aria-pressed=true]{background:var(--ink);color:white}
html.is-embed,body.is-embed{height:100%;overflow:hidden}
body.is-embed #app{display:block;width:100%;height:100%;padding:0}
body.is-embed .preview-nav{display:none}
.device{width:440px;height:956px;max-width:100%;min-width:0;display:flex;flex-direction:column;position:relative;isolation:isolate;overflow:hidden;background:#eeeef1}
.device.theme-detail{background:#fff}
.statusbar{height:68px;position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;align-items:flex-start;padding:20px 32px 0 49px;z-index:5;pointer-events:none;color:#15191e}
.statusbar .status-time{font:720 16px system-ui,sans-serif}
.statusbar svg{display:block}
.island{width:132px;height:38px;background:#050505;border-radius:999px;position:absolute;left:50%;top:13px;translate:-50%}
.homebar{position:absolute;inset:auto 0 0;height:25px;display:grid;place-items:center;z-index:4;pointer-events:none}
.homebar::after{content:"";width:153px;height:4px;border-radius:6px;background:#111319}
.view{flex:1;min-height:0;min-width:0;overflow:auto;scrollbar-width:none;display:flex;outline:none!important}
.screen{width:100%;min-width:0;flex:none;display:flex;flex-direction:column;padding:68px 24px 31px;min-height:100%;animation:enter .27s var(--ease-spring) backwards}
@keyframes enter{from{opacity:.24;transform:translateY(5px)}
to{opacity:1;transform:translateY(0)}
}
.welcome,.home{position:relative;isolation:isolate}
.home,.screen.result{align-self:flex-start;padding-bottom:108px}
.view:has(.home,.screen.result){scroll-padding-bottom:108px}
.peaks{position:absolute;z-index:-1;width:100%;height:76%;max-width:none;inset:0 0 auto;object-fit:cover;object-position:68% 0%;mask-image:linear-gradient(#000 81%,transparent)}
.plane{position:absolute;z-index:-1;left:160px;top:58px;width:200px;height:112px;object-fit:contain}
.welcome{padding-top:75px}
.welcome h1{font-size:53px}
h1 em{font-style:normal;background:var(--lime);border-radius:9px;padding:0 5px}
.intro p{font-size:17px;line-height:1.47;color:#535967;margin-top:18px}
.landing-categories,.home-categories{display:flex;gap:9px;overflow:auto;scrollbar-width:none;margin:23px 0 21px}
.landing-categories button,.home-categories button{display:flex;align-items:center;gap:9px;flex:none;white-space:nowrap;border:1px solid #ffffffcc;min-height:45px;padding:4px 14px;border-radius:999px;background:#fbfbfe9e;font-size:13px;font-weight:680}
.landing-categories .van-icon{font-size:17px;color:#6770a3}
.landing-categories button:first-child{background:#f0fcff9e}
.landing-categories button:nth-child(3){background:#d4e8f580}
.stay-card{position:relative;isolation:isolate;border:7px solid white;background:#f7f7f8;border-radius:47px;padding:0;overflow:hidden;min-width:0}
.stay-link{display:grid;gap:2px;padding:0;width:100%;text-align:left}
.stay-link>img{width:100%;height:225px;object-fit:cover;border-radius:36px 36px 29px 29px}
.card-foot{display:grid;grid-template-columns:48px 1fr auto;align-items:center;gap:9px;padding:12px 12px 11px;background:#efeff1;border-radius:0 0 31px 31px}
.card-foot i,.rating,.round,.facilities i,.service-list i{display:grid;place-items:center}
.card-foot i,.round,.facilities i,.service-list i{border-radius:50%;width:48px;height:48px;background:white;font-size:22px}
.card-foot b,.card-foot small,.section-title span{display:block}
.card-foot b{font-size:17px;font-weight:630}
.card-foot small{font-size:13px;color:var(--muted)}
.card-foot strong{font-size:25px;font-weight:630;letter-spacing:-.055em}
.rating{display:flex;gap:5px;background:#fff;border-radius:32px;position:absolute;left:10px;top:10px;min-height:40px;padding:7px 11px;font-size:13px;font-weight:680;pointer-events:none}
.rating .van-icon{color:#efb42b;font-size:18px}
.round{display:grid;place-items:center;flex:none;width:49px;height:49px;padding:0}
.round .van-icon{font-size:21px}
.heart{position:absolute;right:10px;top:10px;background:white}
.stay-card.featured{margin-top:auto;border-width:7px}
.featured .stay-link>img{height:222px}
.get-started{display:grid;grid-template-columns:72px 1fr 39px;align-items:center;gap:7px;margin-top:30px;background:#050609;border-radius:999px;min-height:78px;color:white;padding:5px 10px 5px 5px;font-weight:680}
.get-started span{width:66px;height:66px;border-radius:50%;border:3px solid #fff;background:var(--lime);color:#1b2615;display:grid;place-items:center;font-size:28px}
.get-started .depart{width:29px;height:29px}
.get-started .forward{width:22px;height:22px;justify-self:center}
.home{padding-bottom:106px;padding-top:70px}
.home-header{display:grid;grid-template-columns:61px minmax(0,1fr) 48px 48px;gap:8px;align-items:center}
.home-header b,.home-header small{display:block}
.home-header b{font-size:22px;font-weight:680}
.home-header small{font-size:13px;color:var(--muted);margin-top:5px}
.home-header .round{background:#f5f7fb9c;border:1px solid #fff6}
.home-header .portrait{width:59px;height:59px;overflow:hidden;border:2px solid #fff}
.portrait img{height:100%;width:100%;object-fit:cover}
.home h1{font-size:53px;margin-top:25px}
.search{display:flex;align-items:center;gap:8px;min-height:52px;border-radius:999px;background:#f8f9fd;min-width:0;padding:8px 14px;margin-top:12px}
.search input{width:100%;min-width:0;border:0;background:none;outline:none}
.home-categories{margin:24px 0 18px}
.home-categories button{min-height:55px;padding:4px 13px 4px 5px;background:#fafcfdc7;font-size:13px}
.home-categories button[aria-pressed=true]{background:#313236;color:white;border-color:#fff}
.home-categories button>i{width:42px;height:42px;border-radius:50%;background:#fff;color:#232630;display:grid;place-items:center;font-size:20px;font-style:normal}
.section-title{display:flex;justify-content:space-between;align-items:center;gap:9px;margin-bottom:10px}
.section-title button{font-size:13px;color:#60656d}
.slide-list{display:flex;overflow:auto;scroll-snap-type:x mandatory;gap:12px;scrollbar-width:none}
.slide-list article{flex:0 0 100%;scroll-snap-align:start}
.slide-list .stay-link>img{height:222px}
.flash-title{margin-top:22px}
.flash-title span{border-radius:10px;background:#eb7168;color:white;padding:4px 6px;font-size:12px}
.flash-card{position:relative}
.flash-card .flash-link{background:#fff;overflow:hidden;border-radius:22px;display:grid;grid-template-columns:112px minmax(0,1fr);gap:11px;text-align:left;padding:0 14px 0 0;width:100%;min-height:81px}
.flash-card img{width:112px;height:90px;object-fit:cover}
.flash-card span{display:grid;gap:2px;align-content:center}
.flash-card small{color:#ad6a64}
.flash-card strong{font-size:15px}
.flash-card .heart{width:40px;height:40px;right:9px;top:7px}
.dock{position:absolute;left:50%;bottom:27px;translate:-50%;display:flex;gap:7px;justify-content:center;align-items:center;background:#08090c;border-radius:999px;padding:6px 9px;z-index:4;color:white}
.dock button{width:55px;height:49px;color:white;border:1px solid #343e42;border-radius:999px;display:flex;justify-content:center;align-items:center;gap:8px;white-space:nowrap;padding:0 7px;font-size:14px}
.dock button[aria-current=page]{background:var(--lime);color:#17200c;border-color:var(--lime);width:auto;min-width:106px;padding:0 14px}
.dock .van-icon{font-size:21px}
.service-list,.compact-list,.reservations{display:grid;gap:11px}
.service-list button,.compact-list button{width:100%;display:grid;grid-template-columns:51px minmax(0,1fr) auto;gap:10px;align-items:center;border-radius:22px;background:#fff;padding:12px;text-align:start}
.service-list b,.service-list small,.compact-list small{display:block}
.service-list small,.compact-list small{color:var(--muted);font-size:13px;margin-top:4px}
.service-list i{background:#e2f2f7}
.detail{padding:0 0 12px;background:white}
.detail-scene{position:relative;display:grid;height:497px;flex:none;color:#fff;isolation:isolate}
.detail-scene>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:64% 49%;z-index:-2}
.detail-scene::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 51%,#3971839e);z-index:-1}
.detail-cover{display:flex;flex-direction:column;justify-content:space-between;padding:68px 24px 60px}
.detail-cover .actions{display:flex;justify-content:space-between}
.detail-cover .round{background:#e2f3f66e;border:1px solid #fff9;color:#183042;width:58px;height:58px}
.detail-cover h1{font-size:48px;line-height:1.09;margin:6px 0 13px}
.detail-cover p{font-size:16px}
.guests{display:flex;align-items:center;padding-left:4px}
.guests i{width:40px;height:40px;border-radius:50%;background:#d7ebef;display:grid;place-items:center;font-size:12px;color:#183f4b;border:1.5px solid #fff;overflow:hidden;font-style:normal;margin-left:-4px}
.guests img{height:100%;width:100%;object-fit:cover}
.detail-panel{margin-top:-38px;z-index:1;position:relative;border-radius:48px 48px 0 0;background:white;padding:30px 22px 6px}
.detail-panel::before{content:"";position:absolute;top:9px;left:50%;translate:-50%;width:59px;height:4px;border-radius:10px;background:#e6e6e8}
.detail-panel h2{font-size:21px}
.facilities{display:flex;gap:9px;overflow:auto;scrollbar-width:none;margin:15px 0 21px}
.facilities button{display:flex;align-items:center;gap:5px;padding:4px 12px 4px 3px;flex:none;white-space:nowrap;background:#efeff1;border-radius:999px;font-size:13px}
.facilities i{width:41px;height:41px;font-size:19px}
.detail-panel>p{margin-top:12px;font-size:15px;line-height:1.52;color:#505466}
.read-more{color:#1b4052;padding:0;font-weight:680}
.gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:17px}
.gallery button{padding:0;overflow:hidden;border-radius:15px;min-width:0}
.gallery button[aria-pressed=true]{outline:2px solid #5e7a22;outline-offset:2px}
.gallery img{width:100%;height:67px;object-fit:cover}
.detail-footer{z-index:3;background:#fff;display:grid;grid-template-columns:.79fr 1.21fr;align-items:center;gap:8px;padding:5px 22px 27px;min-height:86px}
.detail-footer small,.detail-footer span b{display:block}
.detail-footer small{color:#717684;font-size:13px}
.detail-footer b{font-size:23px}
.detail-footer b small{display:inline}
.detail-footer button,.lime{background:var(--lime);border:1px solid #c9e347;border-radius:999px;min-height:57px;padding:6px 10px;font-weight:710;font-size:15px;text-align:center}
.result{gap:20px;padding:75px 24px 113px}
.compact-list button{grid-template-columns:112px minmax(0,1fr) 18px;padding:0 13px 0 0;overflow:hidden}
.compact-list img{width:112px;height:83px;object-fit:cover}
.reservations article{background:white;border-radius:21px;padding:13px 16px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:11px}
.reservations article small{display:block;color:var(--muted);font-size:13px;margin-top:4px}
.reservations article button{grid-column:1/-1;background:#f3f2f5;border-radius:13px;min-height:39px;text-align:left;padding:5px 12px;font-size:13px}
.empty{padding:20px 3px;color:var(--muted)}
.local-sheet.van-popup,.device .van-popup.van-calendar{position:absolute;background:white;padding:16px 22px 24px}
.device .van-overlay{position:absolute}
.sheet-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.sheet-head .round{background:#f0f0f2;width:44px;height:44px}
.filter-sheet,.amenity-list,.booking{display:grid;gap:11px}
.filter-sheet button,.amenity-list p,.date-button,.stepper{background:#eff1f5;min-height:47px;border-radius:16px;padding:9px 14px;text-align:start}
.filter-sheet button[aria-pressed=true]{background:var(--lime);font-weight:680}
.date-button,.stepper{display:flex;align-items:center;justify-content:space-between;gap:12px}
.quote{font-weight:690}
.error{color:#a53a40;font-size:13px}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
.facilities .source-glyph{width:22px;height:22px}
.welcome h1,.home h1,.detail-cover h1{font-weight:490}
.section-title h2,.detail-panel h2{font-weight:570}
.featured .stay-link>img{height:239px}
.get-started{margin-top:42px}
.home .peaks{filter:blur(2px)}
.home-categories{flex:none;margin-top:24px;margin-bottom:20px}
.home .section-title:not(.flash-title){margin-bottom:17px;flex:none}
.slide-list{flex:none}
.slide-list .stay-link>img{height:246px}
.detail-cover{padding-bottom:80px}
.detail-panel{padding-top:40px}
.facilities button{min-height:56px}
.facilities i{width:46px;height:46px}
.detail-panel>p{font-size:17px}
.gallery{margin-top:20px}
:root{--paper:#eae9e9;--ink:#0c1111;--lime:#e2f77d}
.device{background:var(--paper)}
.welcome .peaks,.home .peaks{mask-image:linear-gradient(90deg,transparent 15%,rgb(0 0 0/.11) 41%,rgb(0 0 0/.68) 67%,#000 81%),linear-gradient(180deg,transparent 0%,#000 20% 62%,transparent 96%);mask-composite:intersect;object-position:center top;opacity:.87}
.welcome .peaks{inset:34px 0 auto;height:615px;filter:saturate(.92) contrast(.96)}
.home .peaks{inset:36px 0 auto;height:574px;filter:blur(3.7px) saturate(.91);opacity:.82}
.welcome .plane{width:147px;height:77px;left:166px;top:58px;rotate:-6deg}
.welcome h1{font-size:51px;letter-spacing:-.061em}
.intro p{color:#585b60;font-size:16px;margin-top:30px;line-height:1.43}
.stay-card{border-width:7px}
.stay-card.featured{margin-top:21px}
.featured .stay-link>img{height:222px;object-position:center 6%;filter:saturate(.91) brightness(.98)}
.get-started{margin-top:auto;min-height:79px;font-weight:560}
.welcome .landing-categories{flex:none;margin:35px 11px 12px 0}
.landing-categories button{flex:1 0 auto;justify-content:center;min-height:47px;font-weight:580}
.card-foot{background:#e9e8e9}
.card-foot i .shore-icon{width:27px;height:27px}
.card-foot b,.card-foot strong{font-weight:560}
.home-header{grid-template-columns:57px minmax(0,1fr) 44px 44px}
.home-header .round:not(.portrait){width:44px;height:44px}
.home-header b{font-size:21px;font-weight:550}
.home-header small{font-size:13px;color:#646263}
.home-header .portrait{position:relative;width:55px;height:55px;overflow:visible}
.home-header .portrait img{border-radius:50%}
.home-header .pro-badge{position:absolute;bottom:-5px;left:5px;padding:2px 6px;border-radius:9px;background:#15191c;color:#fff;font-size:9px;line-height:1}
.home-header .portrait img{object-position:50% 30%}
.home h1{font-size:53px;letter-spacing:-.054em}
.home-categories{gap:7px;margin-top:23px}
.home-categories button{flex:1 0 auto;padding-right:10px;gap:7px;font-weight:580;min-height:56px;justify-content:flex-start}
.home-categories button>i{width:39px;height:39px}
.home .section-title:not(.flash-title){margin-bottom:11px}
.home .section-title h2{font-size:22px;font-weight:550}
.slide-list{padding-top:10px}
.slide-list .stay-card,.stay-card.featured{box-shadow:0 -13px 0 -6px #ffffff9e}
.slide-list .stay-link>img{height:222px;object-position:center 18%;filter:saturate(.89) brightness(1.04)}
.slide-list .stay-link:focus-visible{outline-offset:-8px}
.section-title button{color:#424d56}
.flash-title{margin-top:18px}
.flash-title span{background:none;display:flex;padding:0;gap:2px}
.flash-title time{font-size:11px;font-variant-numeric:tabular-nums;min-width:26px;padding:4px 5px;background:#e2776f;text-align:center}
.flash-title time:first-child{border-radius:9px 0 0 9px}
.flash-title time:last-child{border-radius:0 9px 9px 0}
.detail-scene{height:512px}
.detail-scene>img{object-position:62% 53%}
.detail-scene::after{background:linear-gradient(#ffe9d24c,transparent 120px),linear-gradient(112deg,#12455555 6%,transparent 64%)}
.detail-cover{padding-bottom:85px}
.detail-panel{padding-top:33px;border-radius:48px 48px 0 0}
.facilities{margin-top:10px;margin-bottom:20px}
.facilities button{min-height:53px}
.facilities i{width:43px;height:43px}
.detail-panel>p{font-size:16px;margin-top:9px}
.gallery{margin-top:17px}
.detail-footer{padding-inline:24px}
.detail-footer button{font-weight:620}
.stay-card.featured{margin-top:52px}
.home{padding-top:76px}
.home h1{margin-top:33px}
.home .section-title button{min-height:33px;border-radius:999px;padding:0 7px;background:#efeff366}
.detail-cover{padding-bottom:93px}
.detail-cover h1{font-size:51px;letter-spacing:-.051em;font-weight:490}
.detail-panel .gallery{margin-top:48px}
.detail-panel h2{font-size:21px;font-weight:550}
.detail-footer{padding-bottom:31px}
.detail-footer button{min-height:55px}
.pb-phone-frame{--pb-phone-width: 466px;position: relative;box-sizing: border-box;width: var(--pb-phone-width);aspect-ratio: 466 / 982;border-radius: 16.52% / 7.84%;background: linear-gradient(122deg, #737674, #282929 9%, #080909 22%, #0a0b0b 70%, #4b4e4c);box-shadow: 0 1px 2px #1118, 0 16px 38px #272a2630, inset 0 0 0 1px #a4a7a3, inset 0 0 0 3px #181b1a;overflow: hidden;}
.pb-phone-display{position: absolute;inset: 1.324% 2.79%;border-radius: 14.318% / 6.59%;box-shadow: 0 0 0 1px #060707;overflow: hidden;background: #101311;}
.pb-phone-standalone > .pb-phone-display > .device{width: 100%;height: 100%;border: 0;outline: 0;border-radius: 0;box-shadow: none;}
body.is-embed .pb-phone-standalone{width: 100%;height: 100%;aspect-ratio: auto;border-radius: 0;background: none;box-shadow: none;}
body.is-embed .pb-phone-standalone > .pb-phone-display{inset: 0;border-radius: 0;box-shadow: none;}
```

## 三、页面源码（index.html）

```html
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Fjordline · Nordic cabin stays</title>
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
<div class="statusbar" aria-hidden="true"><svg class="status-time" viewBox="0 0 53 18" width="53" height="18" fill="currentColor" aria-hidden="true"><text x="0" y="15">11:30</text></svg><span class="island"></span><svg viewBox="0 0 74 18" width="74" height="18" fill="none"><rect x="0" y="11" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="8" width="3" height="8" rx="1" fill="currentColor"/><rect x="10" y="5" width="3" height="11" rx="1" fill="currentColor"/><rect x="15" y="2" width="3" height="14" rx="1" fill="currentColor"/><path d="M24 6a12 12 0 0 1 16 0m-13 4a8 8 0 0 1 10 0m-7 3a3 3 0 0 1 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="16" r="1" fill="currentColor"/><rect x="47" y="3" width="23" height="12" rx="3" stroke="currentColor"/><rect x="49" y="5" width="19" height="8" rx="1.5" fill="currentColor"/><path d="M72 7v4" stroke="currentColor" stroke-linecap="round"/></svg></div>
<main class="view" ref="view" tabindex="-1" :data-screen="page">
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="shore" viewBox="0 0 24 24"><path d="M12 4 6.5 14h11L12 4Zm0 5.2-3.8 6.8h7.6L12 9.2ZM12 16v4M4 20h16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>
<section v-if="page==='welcome'" class="screen welcome">
<img class="peaks" :src="art.peaks" alt=""><img class="plane" :src="art.plane" alt="">
<div class="intro"><h1>Smart<br>Fjord <em>Cabin</em><br>Booking</h1><p>Discover quiet Nordic fjords and<br>book your alpine escape</p></div>
<div class="landing-categories" aria-label="Travel options"><button @click="enter('Flight')"><van-icon aria-hidden="true" name="guide-o"></van-icon> Flights</button><button @click="enter('Cabins')"><van-icon aria-hidden="true" name="shop-o"></van-icon> Cabins</button><button @click="enter('Experiences')"><van-icon aria-hidden="true" name="star-o"></van-icon> Experiences</button></div>
<article class="stay-card featured">
<button class="stay-link" aria-label="Open Lysefjord Haven" @click="openStay(hotels[0],'welcome')"><img :src="art.terraces" alt="Cedar cabin deck overlooking a misty Norwegian fjord"><span class="card-foot"><i><svg class="shore-icon" aria-hidden="true"><use href="#shore"></use></svg></i><span><b>Lysefjord Haven</b><small>Norway</small></span><strong>$240</strong></span></button>
<span class="rating"><van-icon aria-hidden="true" name="star"></van-icon> 4.9</span><button class="round heart" :aria-label="favorite(hotels[0])?'Remove Lysefjord Haven from favorites':'Save Lysefjord Haven'" :aria-pressed="favorite(hotels[0])" @click="toggleFavorite(hotels[0])"><van-icon aria-hidden="true" :name="favorite(hotels[0])?'like':'like-o'"></van-icon></button>
</article>
<button class="get-started" @click="enter('Cabins')"><span><svg class="depart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 14 5 .5 2-2-2-3 1.4-.8 3.2 1.8 4.3-3.2c1.3-.9 3.1-.8 3.7.2s-.1 2.1-1.5 3.2L12 16H6.2L3 14zm.5 5h17"/></svg></span>Get Started<svg class="forward" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 6 6 6-6 6m6-12 6 6-6 6"/></svg></button>
</section>
<section v-if="page==='home'" class="screen home">
<img class="peaks" :src="art.peaks" alt="">
<header class="home-header"><button class="round portrait" aria-label="Profile" @click="go('profile')"><img :src="art.host" alt=""><small class="pro-badge" aria-hidden="true">Pro</small></button><span><b>Hello, Henrik</b><small>Let's plan a Nordic escape</small></span><button class="round" aria-label="Search destinations" @click="searchOpen=!searchOpen"><van-icon aria-hidden="true" name="search"></van-icon></button><button class="round" aria-label="Travel filters" @click="sheet='filter'"><svg class="source-glyph" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><path d="M4 7h6m4 0h6M4 16h10m4 0h2M10 5v4m8 5v4"/></svg></button></header>
<h1>Find Your<br><em>Nordic</em> Cabin</h1>
<div v-if="searchOpen" class="search"><van-icon aria-hidden="true" name="search"></van-icon><input type="search" v-model="search" aria-label="Search destinations" placeholder="Search fjords or cabins" @compositionstart="composing=true" @compositionend="finishComposition" @input="readSearch"></div>
<div class="home-categories" aria-label="Travel services"><button v-for="item in frontCategories" :key="item.name" :aria-pressed="category===item.name" @click="category=item.name"><i><svg v-if="item.name==='Cabins'" class="source-glyph" aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10 12 3l9 7v11H3z M9 21v-6h6v6M8 10h2m4 0h2"/></svg><svg v-else-if="item.name==='Flight'" class="source-glyph" aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m2 13 8 1 7-6c1.7-1.5 3.5-1.6 4.5-.5s.4 2.2-1.2 3.6L12 18H5l-3-5z M10 14 8 9l2-1 5 3"/></svg><svg v-else class="source-glyph" aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14l2 7v5h-3v-2H6v2H3v-5z M4 13h16M7 15h2m6 0h2"/></svg></i>{{item.name}}</button></div>
<div class="section-title"><h2>{{category==='Cabins'?'Recommended':category}}</h2><button @click="go('explore')">See all</button></div>
<template v-if="category==='Cabins'">
<div class="slide-list"><article v-for="item in visibleHotels" :key="item.id" class="stay-card">
<button class="stay-link" :aria-label="'Open '+item.name" @click="openStay(item,'home')"><img :src="art[item.cover]" :alt="item.name"><span class="card-foot"><i><svg class="shore-icon" aria-hidden="true"><use href="#shore"></use></svg></i><span><b>{{item.name}}</b><small>{{item.country}}</small></span><strong>{{money(item.price)}}</strong></span></button>
<span class="rating"><van-icon aria-hidden="true" name="star"></van-icon> {{item.rating}}</span><button class="round heart" :aria-label="favorite(item)?'Remove '+item.name+' from favorites':'Save '+item.name" :aria-pressed="favorite(item)" @click="toggleFavorite(item)"><van-icon aria-hidden="true" :name="favorite(item)?'like':'like-o'"></van-icon></button>
</article></div>
<p v-if="!visibleHotels.length" class="empty">No stays match this search.</p>
<div v-if="showOffer" class="section-title flash-title"><h2>Flash Deals</h2><span aria-label="Time remaining"><time v-for="(part,idx) in dealTime" :key="idx">{{part}}</time></span></div>
<article v-if="showOffer" class="flash-card"><button class="flash-link" @click="openStay(hotels[1],'home',true)"><img :src="art.ocean" alt=""><span><small>Up to 50% Off</small><b>Aurland Thermal</b><strong>{{money(flashRate)}}</strong></span></button><button class="round heart" :aria-label="favorite(hotels[1])?'Remove Aurland Thermal from favorites':'Save Aurland Thermal'" :aria-pressed="favorite(hotels[1])" @click="toggleFavorite(hotels[1])"><van-icon aria-hidden="true" :name="favorite(hotels[1])?'like':'like-o'"></van-icon></button></article>
</template>
<div v-else class="service-list"><button v-for="item in visibleServices" :key="item.name" @click="openService(item)"><i><van-icon aria-hidden="true" :name="item.icon"></van-icon></i><span><b>{{item.name}}</b><small>{{item.info}}</small></span><strong>{{money(item.price)}}</strong></button><p v-if="!visibleServices.length" class="empty">No options found.</p></div>
</section>
<section v-if="page==='detail'" class="screen detail">
<div class="detail-scene"><img :src="art[photo]" :alt="stay.name"><div class="detail-cover">
<div class="actions"><button class="round" aria-label="Back" @click="go(fromPage)"><van-icon aria-hidden="true" name="arrow-left"></van-icon></button><button class="round" :aria-label="favorite(stay)?'Remove favorite':'Save favorite'" :aria-pressed="favorite(stay)" @click="toggleFavorite(stay)"><van-icon aria-hidden="true" :name="favorite(stay)?'like':'like-o'"></van-icon></button></div>
<div><p>{{stay.country}}</p><h1>{{stay.name}}</h1><span class="guests"><i><img :src="art.host" alt=""></i><i><img :src="art.guest1" alt=""></i><i><img :src="art.guest2" alt=""></i><i>2k</i></span></div>
</div></div>
<div class="detail-panel">
<div class="section-title"><h2>Facilities</h2><button @click="sheet='facilities'">See all</button></div>
<div class="facilities"><button v-for="item in amenities.slice(0,3)" :key="item.name" @click="showAmenity(item)"><i><svg v-if="item.name==='WiFi'" class="source-glyph" aria-hidden="true"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
stroke-width="2"
stroke-linecap="round"
stroke-linejoin="round"
>
<path d="M12 20h.01" />
<path d="M2 8.82a15 15 0 0 1 20 0" />
<path d="M5 12.859a10 10 0 0 1 14 0" />
<path d="M8.5 16.429a5 5 0 0 1 7 0" />
</svg>
<svg v-else-if="item.name==='Food'" class="source-glyph" aria-hidden="true"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
stroke-width="2"
stroke-linecap="round"
stroke-linejoin="round"
>
<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
<path d="M7 2v20" />
<path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
</svg>
<svg v-else class="source-glyph" aria-hidden="true"
xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
stroke-width="2"
stroke-linecap="round"
stroke-linejoin="round"
>
<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
<path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
<path d="M12 4v6" />
<path d="M2 18h20" />
</svg>
</i>{{item.name}}</button><button aria-label="All facilities" @click="sheet='facilities'"><van-icon aria-hidden="true" name="apps-o"></van-icon></button></div>
<h2>Description</h2><p>{{expanded?stay.long:stay.intro}} <button class="read-more" @click="expanded=!expanded">{{expanded?'Show less':'Read more…'}}</button></p>
<div class="gallery" aria-label="Stay photos"><button v-for="key in ['evening','ocean','canopy','glow']" :key="key" :aria-label="'View '+key+' photo'" :aria-pressed="key===photo" @click="photo=key"><img :src="art[key]" alt=""></button></div>
</div>
</section>
<section v-if="page==='explore'" class="screen result">
<h1>Explore Norway</h1><div class="compact-list"><button v-for="item in hotels" :key="item.id" @click="openStay(item,'explore')"><img :src="art[item.cover]" alt=""><span><b>{{item.name}}</b><small>{{item.country}} · {{money(item.price)}}</small></span><van-icon aria-hidden="true" name="arrow"></van-icon></button></div>
</section>
<section v-if="page==='saved'" class="screen result">
<h1>Your favorites</h1><div class="compact-list"><button v-for="item in hotels.filter(favorite)" :key="item.id" @click="openStay(item,'saved')"><img :src="art[item.cover]" alt=""><span><b>{{item.name}}</b><small>{{item.country}} · {{money(item.price)}}</small></span><van-icon aria-hidden="true" name="arrow"></van-icon></button></div><p v-if="!favorites.length" class="empty">No saved cabins yet.</p>
</section>
<section v-if="page==='profile'" class="screen result profile">
<h1>Your trips</h1><p>Henrik</p><div class="reservations"><article v-for="item in reservations" :key="item.id"><span><b>{{item.name}}</b><small>{{item.dates}} · {{item.guests}} {{item.guests===1?'guest':'guests'}}</small></span><strong>{{money(item.total)}}</strong><button v-if="!item.cancelled" @click="requestCancel(item)">Cancel reservation</button><small v-else>Cancelled</small></article></div><p v-if="!reservations.length" class="empty">No reservations yet.</p>
</section>
</main>
<div v-if="page==='detail'" class="detail-footer"><span><small>Total Cost</small><b>{{money(stayRate)}}<small> / per day</small></b></span><button @click="openBooking(stay)">Reserve Your Spot</button></div>
<nav v-if="roots.some(item=>item.id===page)" class="dock" aria-label="Main navigation"><button v-for="item in roots" :key="item.id" :aria-label="item.title" :aria-current="page===item.id?'page':undefined" @click="go(item.id)"><van-icon aria-hidden="true" :name="item.icon"></van-icon><span v-if="page===item.id">{{item.title}}</span></button></nav>
<van-popup v-model:show="popup" class="local-sheet" position="bottom" round :teleport="null">
<div class="sheet-head"><h2>{{sheetTitle}}</h2><button class="round" aria-label="Close" @click="sheet=''"><van-icon aria-hidden="true" name="cross"></van-icon></button></div>
<div v-if="sheet==='filter'" class="filter-sheet"><button v-for="item in categories" :key="item.name" :aria-pressed="item.name===category" @click="category=item.name;sheet=''">{{item.name}}</button></div>
<div v-if="sheet==='facilities'" class="amenity-list"><p v-for="item in amenities" :key="item.name"><b>{{item.name}}</b> · {{item.info}}</p></div>
<p v-if="sheet==='amenity'">{{selectedAmenity.info}}</p>
<div v-if="sheet==='booking'" class="booking"><p>{{booking.name}}</p><small v-if="booking.flash">Flash rate · {{money(booking.nightly)}} / day</small><button class="date-button" @click="calendar=true">{{dates.length?dateRange(dates):booking.mode==='single'?'Select a date':'Select your dates'}}<van-icon aria-hidden="true" name="calendar-o"></van-icon></button><label class="stepper" v-if="booking.guestLabel!=='none'">{{booking.guestLabel || 'Guests'}} <van-stepper v-model="guestCount" min="1" max="6" input-width="38px" button-size="38px"></van-stepper></label><p class="quote">{{nights?money(total)+(booking.mode==='single'?'':' · '+nights+' '+(nights===1?'day':'days')):booking.mode==='single'?'Choose a travel date':'Choose a stay length'}}</p><p v-if="error" class="error" role="alert">{{error}}</p><button class="lime" @click="reserve">Confirm reservation</button></div>
<div v-if="sheet==='cancel'" class="booking"><p>Cancel {{cancelItem.name}}?</p><button class="lime" @click="cancel">Cancel this reservation</button></div>
</van-popup>
<van-calendar :key="bookingKey" v-model:show="calendar" :default-date="calendarSelection" :type="booking.mode||'range'" :min-date="minimum" :max-date="maximum" :teleport="null" color="#7a9820" :title="booking.mode==='single'?'Your travel date':'Your stay dates'" confirm-text="Use these dates" @confirm="pickDates"></van-calendar>
<div class="homebar" aria-hidden="true"></div>
</div></div></div>
</div>
<script>
document.body.classList.toggle('is-embed',document.documentElement.classList.contains('is-embed'));
const {createApp,nextTick}=Vue;
const key='pickbits-fjordline-demo2';
const hotels=[
{id:'lysefjord',name:'Lysefjord Haven',country:'Norway',price:240,nightly:115,rating:4.9,cover:'pool',hero:'canoe',intro:'Lysefjord Haven is a timber-and-glass fjord sanctuary in Norway, known for its quiet waters and cedar sauna decks.',long:'Lysefjord Haven is a timber-and-glass fjord sanctuary in Norway with private birch groves, a wood-fired sauna, cold-plunge pier and seasonal Nordic kitchen.'},
{id:'ocean',name:'Aurland Thermal',country:'Norway',price:175,nightly:90,rating:4.8,cover:'ocean',hero:'ocean',intro:'A sunlit cliffside lodge with heated infinity pools above the fjord.',long:'A sunlit cliffside lodge overlooking blue glacial water, with quiet morning swims and warm sourdough breakfast on the stone deck.'},
{id:'lofoten',name:'Lofoten Pine Villas',country:'Norway',price:260,nightly:130,rating:4.9,cover:'terraces',hero:'terraces',intro:'A misty valley hideaway nestled among coastal pines and granite peaks.',long:'A misty valley hideaway nestled among coastal pines and granite peaks, with hiking trails and a geothermal cedar plunge pool.'},
];
const serviceOptions={
Flight:[{name:'Bergen seaplane hop',info:'Bergen · Window seat',price:185,nightly:185,icon:'guide-o'},{name:'Oslo evening flight',info:'Oslo · Flexible fare',price:215,nightly:215,icon:'guide-o'}],
'Rental Car':[{name:'Nordic electric SUV',info:'Bergen · 5 seats',price:58,nightly:58,icon:'logistics'},{name:'Fjord touring wagon',info:'Stavanger · AWD',price:72,nightly:72,icon:'logistics'}],
Experiences:[{name:'Dawn fjord kayak tour',info:'Lysefjord · 2 hours',price:42,nightly:42,icon:'star-o'},{name:'Cedar sauna & plunge',info:'Aurland · 90 minutes',price:36,nightly:36,icon:'star-o'}],
};
function restore(){try{const data=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(data?.favorites)&&Array.isArray(data?.reservations))return data;}catch{}return {favorites:['lysefjord','lofoten'],reservations:[{id:101,name:'Lysefjord Haven',dates:'May 14 – May 17',guests:2,total:345},{id:102,name:'Lofoten Glass Cabin',dates:'Jun 4 – Jun 6',guests:2,total:310}]};}
const data=restore();
const offerEndsAt=Number.isFinite(data.offerEndsAt)?data.offerEndsAt:Date.now()+(2*3600+44*60+38)*1000;
function stayDateBounds(){
const minimum=new Date();
minimum.setHours(0,0,0,0);
const maximum=new Date(minimum);
maximum.setDate(maximum.getDate()+90);
return {minimum,maximum};
}
const app=createApp({
data(){return {...data,page:'welcome',fromPage:'home',category:'Cabins',query:'',search:'',searchOpen:false,composing:false,stay:hotels[0],photo:'canoe',expanded:false,hotels,
sheet:'',calendar:false,bookingKey:0,...stayDateBounds(),dates:[],guestCount:1,error:'',booking:hotels[0],cancelItem:{},selectedAmenity:{},
offerEndsAt,offerSeconds:0,clock:0,dealSelected:false,
categories:[{name:'Cabins',icon:'shop-o'},{name:'Flight',icon:'guide-o'},{name:'Rental Car',icon:'logistics'},{name:'Experiences',icon:'star-o'}],
amenities:[{name:'WiFi',icon:'wifi',info:'High-speed fiber across all timber suites.'},{name:'Food',icon:'hot-o',info:'Nordic sourdough breakfast and hearth dinner.'},{name:'Room',icon:'hotel-o',info:'Panoramic glass cabins with cedar fireplaces.'},{name:'Sauna',icon:'water-o',info:'Fjord-facing wood-fired sauna and thermal pool.'}],
roots:[{id:'home',title:'Home',icon:'home-o'},{id:'explore',title:'Explore',icon:'guide-o'},{id:'saved',title:'Favorites',icon:'like-o'},{id:'profile',title:'Profile',icon:'user-o'}],
screens:[{id:'welcome',label:'Welcome'},{id:'home',label:'Home'},{id:'detail',label:'Detail'},{id:'explore',label:'Explore'},{id:'saved',label:'Favorites'},{id:'profile',label:'Trips'}],
art:{peaks:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-01.webp',plane:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-02.webp',terraces:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-03.webp',pool:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-04.webp',canoe:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-05.webp',evening:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-06.webp',ocean:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-07.webp',canopy:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-08.webp',glow:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-09.webp',host:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-10.webp',guest1:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-11.webp',guest2:'https://pickbits.mayplay.app/template-assets/st-10a51e89-5b25-4ef8-aba9-644d979a2867/slot-12.webp'},
};},
computed:{
calendarSelection(){return this.booking.mode==='single'?this.dates[0]||null:this.dates.length===2?this.dates:null;},
popup:{get(){return Boolean(this.sheet);},set(open){if(!open)this.sheet='';}},
sheetTitle(){return {filter:'Travel options',facilities:'Facilities',amenity:this.selectedAmenity.name,booking:'Reserve your spot',cancel:'Cancel reservation'}[this.sheet]||'';},
visibleHotels(){return this.hotels.filter(item=>!this.query||(item.name+' '+item.country).toLowerCase().includes(this.query));},
visibleServices(){return (serviceOptions[this.category]||[]).filter(item=>!this.query||(item.name+' '+item.info).toLowerCase().includes(this.query));},
frontCategories(){return this.category==='Experiences'?this.categories.filter(item=>item.name!=='Rental Car'):this.categories.slice(0,3);},
showOffer(){return this.offerSeconds>0&&this.visibleHotels.some(item=>item.id==='ocean');},
flashRate(){return hotels[1].nightly/2;},
stayRate(){return this.dealSelected&&this.offerSeconds>0?this.flashRate:this.stay.nightly;},
dealTime(){const n=this.offerSeconds;return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(i=>String(i).padStart(2,'0'));},
nights(){if(this.booking.mode==='single')return this.dates.length?1:0;return this.dates.length===2?Math.max(0,Math.round((this.dates[1]-this.dates[0])/86400000)):0;},
total(){return this.nights*this.booking.nightly*(this.booking.mode==='single'?this.guestCount:1);},
},
mounted(){this.tickOffer();this.store();this.clock=setInterval(()=>this.tickOffer(),1000);},
beforeUnmount(){clearInterval(this.clock);},
methods:{
go(page){this.page=page;this.sheet='';this.error='';this.composing=false;nextTick(()=>{this.$refs.view.scrollTop=0;});},
preview(page){this.searchOpen=false;this.search='';this.query='';this.category='Cabins';if(page==='detail'){this.dealSelected=false;this.stay=hotels[0];this.photo='canoe';this.expanded=false;}this.go(page);},
enter(category){this.category=category;this.go('home');},
favorite(item){return this.favorites.includes(item.id);},
toggleFavorite(item){this.favorites=this.favorite(item)?this.favorites.filter(id=>id!==item.id):[...this.favorites,item.id];this.store();},
store(){try{localStorage.setItem(key,JSON.stringify({favorites:this.favorites,reservations:this.reservations,offerEndsAt:this.offerEndsAt}));}catch{}},
money(n){return '$'+(Number.isInteger(n)?n:n.toFixed(2));},
tickOffer(){this.offerSeconds=Math.max(0,Math.ceil((this.offerEndsAt-Date.now())/1000));},
readSearch(event){if(!this.composing)this.query=event.target.value.trim().toLowerCase();},
finishComposition(event){this.composing=false;this.readSearch(event);},
openStay(item,from,flash=false){this.dealSelected=flash&&item.id==='ocean';this.stay=item;this.photo=item.hero;this.fromPage=from;this.expanded=false;this.go('detail');},
showAmenity(item){this.selectedAmenity=item;this.sheet='amenity';},
dateRange(d){return d.map(date=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(date)).join(' – ');},
pickDates(d){this.dates=Array.isArray(d)?d:[d];this.calendar=false;this.error='';},
openBooking(item){Object.assign(this,stayDateBounds());this.tickOffer();this.booking=item===this.stay&&this.dealSelected&&this.offerSeconds>0?{...item,nightly:this.flashRate,flash:true}:item;this.bookingKey++;this.dates=[];this.guestCount=1;this.sheet='booking';this.error='';},
openService(item){const car=this.category==='Rental Car';this.openBooking({...item,mode:car?'range':'single',guestLabel:car?'none':this.category==='Flight'?'Travelers':'Participants'});},
reserve(){
if(this.sheet!=='booking'||this.calendar)return;
const bounds=stayDateBounds();
if(this.dates.some(date=>date<bounds.minimum||date>bounds.maximum)){
Object.assign(this,bounds);
this.bookingKey++;
this.dates=[];
this.error='These dates have passed. Choose new dates.';
return;
}
this.tickOffer();if(this.booking.flash&&!this.offerSeconds){this.booking={...this.booking,flash:false,nightly:this.stay.nightly};this.error='This offer ended. Review the regular rate.';return;}if(!this.nights){this.error=this.booking.mode==='single'?'Select a travel date.':'Select check-in and check-out dates.';return;}this.reservations.unshift({id:Date.now(),name:this.booking.name,dates:this.dateRange(this.dates),guests:this.guestCount,total:this.total});this.store();this.go('profile');},
requestCancel(item){this.cancelItem=item;this.sheet='cancel';},
cancel(){this.cancelItem.cancelled=true;this.store();this.sheet='';},
},
});
app.use(vant);
app.mount('#app');
</script><script>
(() => {
const route = new URLSearchParams(location.search).get('reviewScreen');
if (!["detail", "home", "welcome"].includes(route)) return;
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
