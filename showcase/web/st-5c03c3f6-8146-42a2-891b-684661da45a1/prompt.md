## 一、复刻指令与设计规范

> 请严格按下方 `tokens.css` 与 `index.html` 落地 `440×956`（iPhone 比例）可交互移动应用界面，保留全部设计 Token、交互状态机与流畅微动效；外链素材可直接复用或替换为同比例素材。

- **应用主题**：Duskside · Evening Dream & Gratitude Diary
- **视觉风格**：保留温柔晚霞粉紫渐变、卡片式心情记录、轻柔插画装饰与回顾时间线。
- **原创转译**：聚焦睡前 5 分钟的梦境碎片、三件小确幸与夜间情绪落地日记（6 张柔雾黄昏与梦境插画）。

### 素材清单
- `slot-01.webp`: https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-01.webp
- `slot-02.webp`: https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-02.webp
- `slot-03.webp`: https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-03.webp
- `slot-04.webp`: https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-04.webp
- `slot-05.webp`: https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-05.webp
- `slot-06.webp`: https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-06.webp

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
@font-face{font-family:"Liberation Sans";src:url("fonts/LiberationSans-Regular.ttf") format("truetype");font-weight:400;font-display:swap}
@font-face{font-family:"Liberation Sans";src:url("fonts/LiberationSans-Bold.ttf") format("truetype");font-weight:700;font-display:swap}
:root,.pb-ui{--pb-brand:var(--violet);--pb-paper:var(--paper);--pb-ink:var(--ink);--ink:#19151e;--orchid:#e9a9df;--violet:#7950d6;--lilac:#cdbcf2;--paper:#faf4eb;--pb-font:"Liberation Sans",Arial,sans-serif;--pb-font-display:var(--pb-font);--pb-bg:var(--paper);--pb-surface:var(--paper);--pb-text:var(--ink);--pb-muted:#62596b;--pb-accent:var(--violet);--pb-radius:28px;--pb-control-h:54px;--pb-sheet-radius:30px;--pb-shadow:0 16px 40px #19151e24;--spring:cubic-bezier(.22,1.38,.36,1);--soft-motion:cubic-bezier(.2,.8,.2,1);--focus:#5e32c0;color:var(--ink);font-family:var(--pb-font);background:#eddfeb;}
*{box-sizing:border-box}
body{margin:0}
[v-cloak]{display:none}
button,textarea{font:inherit;color:inherit}
button{border:0;cursor:pointer}
button:disabled{opacity:.62;cursor:default}
button:focus-visible,textarea:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
button:active:not(:disabled){transform:scale(.97)}
button{transition:transform .24s var(--spring),background .22s var(--soft-motion),color .22s var(--soft-motion)}
h1,h2,p{margin:0}
img{display:block;max-width:100%;object-fit:contain}
.showcase{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:16px 12px 13px}
.showcase button{padding:11px 14px;min-height:44px;border-radius:16px;background:#fffaf8}
.showcase button[aria-pressed=true]{background:var(--violet);color:white}
.is-embed #app{display:block;height:100dvh;min-height:0;padding:0}
.is-embed .showcase{display:none}
.pb-phone-standalone{margin-inline:auto;margin-bottom:26px}
.is-embed .pb-phone-standalone{margin:0}
.device{width:440px;height:956px;max-width:100%;display:flex;flex-direction:column;position:relative;isolation:isolate;overflow:hidden;background:var(--paper)}
.is-embed .device{width:100%;height:100%;height:100dvh}
.status{height:61px;flex:none;display:flex;justify-content:space-between;align-items:flex-start;padding:16px 28px 0;position:relative;background:var(--paper);z-index:3}
.screen-0 .status{background:#e09bdd}
.status svg{width:63px;height:22px}
.status svg:first-child{width:42px}
.island{position:absolute;left:50%;top:12px;width:126px;height:37px;background:#0a0b0b;border-radius:28px;transform:translateX(-50%)}
.island:after{content:"";position:absolute;right:9px;top:13px;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle,#27424a,#10191e 52%,#090a0a 72%)}
.view{flex:1;min-height:0;overflow:auto;scrollbar-width:none}
.view::-webkit-scrollbar{display:none}
.scene{display:flex;flex-direction:column;min-height:100%;position:relative}
.scene>:where(header,h1,article){animation:arrive .34s var(--soft-motion) both}
.scene>:nth-child(3){animation-delay:.035s}
.scene>:nth-child(4){animation-delay:.07s}
@keyframes arrive{from{opacity:0;transform:translateY(6px)}
to{opacity:1;transform:none}
}
@keyframes pop{0%{opacity:.5;transform:scale(.9)}
80%{transform:scale(1.05)}
100%{opacity:1;transform:scale(1)}
}
.home-bar{height:28px;flex:none;display:grid;place-items:center;background:var(--paper)}
.home-bar::after{content:"";width:136px;height:5px;border-radius:8px;background:var(--ink)}
h1{font-family:var(--pb-font-display);font-size:42px;line-height:1.06;font-style:italic;letter-spacing:-1.3px}
.primary{min-height:58px;display:inline-flex;align-items:center;justify-content:center;gap:14px;padding:0 25px;border-radius:999px;color:#fff;background:var(--violet);font-size:16px;font-weight:700}
.primary span{display:grid;place-items:center;color:inherit;font-size:23px}
.ink{background:var(--ink)}
.ink span{height:35px;width:35px;border-radius:50%;background:var(--paper);color:var(--ink)}
.circle{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#dedbd4;font-size:20px;padding:0}
.pagebar{min-height:65px;display:grid;grid-template-columns:46px minmax(0,1fr) 46px;align-items:center;gap:10px;text-align:center;padding-inline:24px;flex:none}
.pagebar strong{font-size:17px}
.stage-title{text-align:center;margin-top:22px;padding-inline:18px}
.stage-title p{font-size:13px;color:#675d6b;margin-top:12px}
.action{align-self:center;width:min(100% - 54px,310px)}
.today{padding-bottom:11px}
.today-hero{min-height:406px;display:flex;flex-direction:column;position:relative;isolation:isolate;padding-top:12px}
.today-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(145deg,#df99db,#e5a3df 67%,#e9a9df);clip-path:url(#soft-today-wave)}
.today-top{display:grid;grid-template-columns:50px minmax(0,1fr) 50px;gap:15px;align-items:center;text-align:center;margin:0 29px}
.today-top div{display:flex;flex-direction:column;gap:5px}
.today-top div span{font-size:13px}
.today-top div strong{font-size:21px}
.mini-profile{width:44px;height:51px;display:grid;place-content:center;gap:3px;padding:0;border-radius:44% 57% 49% 66%;background:var(--paper);font-size:12px;font-weight:700}
.mini-profile small{justify-self:center;font-size:9px;padding:2px 5px;background:#fff;border-radius:12px}
.today h1{color:#fff;text-align:center;font-size:42px;margin-top:28px;font-weight:680;letter-spacing:-.021em}
.today-art{align-self:center;width:188px;height:191px;margin-top:13px;object-fit:contain}
.name-feeling{align-self:center;z-index:1;margin-top:-20px;width:266px;justify-content:flex-end;gap:20px}
.journal-board{color:#fff;position:relative;margin:30px 38px 15px;padding:24px 16px 68px;isolation:isolate;transform:rotate(3.4deg);min-height:300px;animation:none!important}
.journal-board::before,.journal-board::after{content:"";position:absolute;inset:0;clip-path:url(#soft-journal-board);z-index:-1;pointer-events:none}
.journal-board::before{inset:4px -7px -7px 0;background:var(--lilac)}
.journal-board::after{background:var(--ink)}
.journal-board header,.latest,.journal-characters{transform:rotate(-3.4deg)}
.journal-board header{text-align:center}
.journal-board header p{text-transform:uppercase;font-size:14px;margin-bottom:9px}
.mini-pill{background:#3d3547;color:white;padding:7px 13px;border-radius:999px;font-size:12px;min-height:35px}
.latest{display:grid;grid-template-columns:52px minmax(0,1fr) 20px;gap:12px;align-items:center;width:100%;margin-top:17px;background:#f4cee9;color:var(--ink);text-align:left;border-radius:17px;padding:15px 10px;font-size:16px}
.latest>img{height:49px;width:49px}
.latest span{display:grid;gap:5px}
.latest small{font-size:10px;color:#644e62}
.latest span strong{overflow-wrap:anywhere}
.journal-characters{position:relative;margin-top:8px;display:grid;grid-template-columns:1.28fr 1fr .78fr .76fr;align-items:end;gap:9px;padding:0 4px 4px 13px}
.journal-characters button{aspect-ratio:1;border-radius:50%;background:var(--character);padding:5px;width:100%;min-height:44px}
.journal-characters button:first-child{position:absolute;left:-8px;bottom:-28px;width:52px;z-index:1}
.journal-characters button:nth-child(3){transform:translateY(-6px)}
.journal-characters button:nth-child(4){transform:translateY(7px)}
.journal-characters button:last-child{transform:translate(4px,26px)}
.journal-characters img{height:100%;width:100%}
.root-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:19px;align-items:center;width:max-content;flex:none;padding:20px 22px 9px;margin:-44px auto 0;position:relative;z-index:2;isolation:isolate}
.root-tabs::before{content:"";position:absolute;inset:-10px -4px -5px;background:#ebdff6;clip-path:url(#soft-chip-rise);z-index:-1}
.root-tabs::after{content:"";position:absolute;left:calc(50% - 3px);bottom:0;width:6px;height:6px;border-radius:50%;background:var(--violet)}
.root-tabs button{background:var(--paper);border-radius:50%;width:49px;height:49px;display:grid;place-items:center;padding:0;font-size:22px}
.root-tabs button:nth-child(2){margin-top:-26px}
.root-tabs button[aria-current=page]{background:var(--violet);color:white;animation:pop .31s var(--spring) both}
.orbit{position:relative;align-self:center;width:min(350px,calc(100% - 47px));aspect-ratio:1;margin:35px auto 12px;display:grid;place-items:center;border:1px solid #e7dfcb;border-radius:50%;background:radial-gradient(circle,transparent 0,transparent 58%,#e9e1d1 58.3%,transparent 58.7%,transparent 67%,#e9e1d1 67.3%,transparent 67.7%)}
.orbit-inner{width:72%;height:72%;display:grid;place-items:center;border-radius:50%;background:#ece4d1}
.orbit-center{width:90%;height:90%;animation:pop .4s var(--spring) both}
.satellite{position:absolute;width:60px;height:60px;border-radius:50%;display:grid;place-items:center;padding:6px;background:var(--character)}
.satellite img{width:100%;height:100%}
.sat-0{left:-8px;top:35%}
.sat-1{right:9px;top:0}
.sat-2{right:14px;bottom:15px}
.sat-3{left:23px;bottom:-5px}
.mood-copy{text-align:center}
.mood-copy h2{font-size:31px;font-style:italic}
.mood-copy p{color:#665b64;font-size:13px;margin-top:6px}
.positions{display:flex;justify-content:center;gap:2px;margin:9px 0 5px}
.positions button{position:relative;width:44px;height:44px;background:none;padding:0;font-size:11px;color:#68606d}
.positions button[aria-pressed=true]{font-weight:700;color:var(--violet)}
.positions button[aria-pressed=true]::after{content:"";position:absolute;bottom:1px;left:calc(50% - 4px);width:8px;height:8px;border-radius:50%;background:var(--violet)}
.feel>.action,.reflect>.action{margin-top:auto;margin-bottom:24px}
.feel>.action{position:relative;width:min(100% - 54px,292px);padding-inline:50px}
.feel>.action span{position:absolute;inset-inline-end:8px;width:42px;height:42px}
.reflection-title{position:relative;margin:22px 27px 35px;min-height:224px}
.reflection-title h1{position:relative;z-index:1}
.reflection-title small{display:block;margin-top:26px;color:#665b67;font-size:11px;text-transform:uppercase}
.mood-tag{min-height:44px;padding:5px 21px;min-width:160px;border-radius:25px;background:var(--lilac);font-size:15px;font-weight:700;margin-top:15px}
.reflection-title img{position:absolute;width:139px;height:154px;right:8px;bottom:-42px;pointer-events:none;transform:rotate(-4deg)}
.note-board{position:relative;isolation:isolate;color:white;min-height:373px;padding:34px 20px 46px;margin:0 37px 10px}
.note-board label{display:block;font-size:12px;text-align:center;text-transform:uppercase;font-weight:700;margin:0 0 22px}
.note-board textarea{width:100%;min-height:174px;font-size:16px;resize:none;background:#f6d6ec;border:0;border-radius:22px;padding:19px;color:var(--ink);line-height:2}
.note-board textarea::placeholder{color:#6c5967}
.note-board>span{display:block;margin:15px 0 10px;font-size:10px;text-transform:uppercase;color:#f1dff0}
.tags{display:flex;gap:8px;flex-wrap:wrap}
.tags button:nth-child(1){width:32%}
.tags button:nth-child(2){width:39%}
.tags button,.sheet-tag-list button{background:var(--tag-tint,#e8d9f3);border-radius:999px;color:var(--ink);font-size:12px;font-weight:700;min-height:39px;padding:6px 12px}
.tags button{min-height:44px}
.tags button[aria-pressed=false]{background:#483a50;color:white}
.tags .add-tag{background:var(--lilac);font-size:17px;min-width:53px}
.note-foot{font-size:12px;color:#675c69;text-align:center;margin:19px 0}
.saved .pagebar strong{font-size:12px;text-transform:uppercase}
.saved-hero{min-height:374px;text-align:center;margin-top:16px;position:relative;isolation:isolate;padding:44px 20px 0}
.saved-hero h1{color:#fff;font-size:41px;letter-spacing:-.018em}
.saved-hero img{height:194px;width:194px;margin:36px auto 0;animation:pop .48s var(--spring) both}
.saved-board{min-height:265px;color:#fff;position:relative;isolation:isolate;margin:25px 37px 9px;padding:34px 18px 37px;text-align:center}
.saved-board p:first-child{text-transform:uppercase;font-size:12px;color:#e8d7f7}
.saved-board h2{font-size:28px;font-style:italic;margin:14px 0}
.saved-board .saved-tags{font-size:13px;color:#f1e0eb}
.saved-board small{display:block;border-top:1px solid #554557;max-width:225px;padding-top:10px;margin:20px auto 0;color:#eee1eb;font-size:12px}
.saved-actions{display:grid;justify-items:center;gap:3px;margin-top:auto;padding:12px 0 3px}
.text-action{min-height:34px;padding:4px 13px;background:none;font-weight:700}
.patterns{padding-bottom:42px}
.pattern-title{text-align:center;margin:27px 0 29px}
.pattern-title div{margin:0 auto 11px;width:76px;height:76px;border-radius:50%;background:var(--orchid);padding:6px}
.pattern-title img{width:100%;height:100%}
.pattern-title h1{font-size:29px;letter-spacing:-.4px}
.pattern-title p,.pattern-foot{font-size:13px;color:#675c69;margin-top:8px}
.pattern-tally{display:grid;grid-template-columns:78px minmax(0,1fr) 38px;text-align:left;align-items:center;gap:22px;padding:20px 18px;margin:0 30px 22px;background:var(--orchid);border-radius:24px}
.pattern-tally span{display:grid;gap:9px}
.pattern-tally span:first-child{border-right:1px solid #cb80bc}
.pattern-tally span:first-child strong{font-size:25px}
.pattern-tally small{font-size:11px;color:#5a425e}
.pattern-tally span:first-child small{text-transform:uppercase}
.pattern-tally i{display:grid;place-items:center;background:var(--paper);width:36px;height:36px;border-radius:50%;font-style:normal;font-size:20px}
.rhythm{position:relative;isolation:isolate;margin:0 29px;min-height:372px;padding:20px 16px 28px;display:flex;flex-direction:column}
.rhythm header{display:flex;align-items:center;justify-content:space-between;gap:10px}
.rhythm h2{font-size:13px;text-transform:uppercase}
.range{min-height:36px;background:var(--paper);border-radius:999px;padding:7px 12px;font-size:12px}
.bars{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));column-gap:12px;align-items:end;min-height:255px;padding-bottom:5px}
.bars button{display:grid;background:none;padding:0;min-width:0;text-align:center}
.bars button>span{display:flex;height:232px;align-items:end;justify-content:center}
.bars button i{height:var(--bar-height);max-width:49px;width:100%;border-radius:25px;background:var(--paper);display:flex;justify-content:center;align-items:flex-start;transition:height .37s var(--spring)}
.bars button i.empty{padding:0;background:#f9f4eb74}
.bars button img{height:44px;width:100%;padding:3px}
.bars button small{font-size:10px;margin-top:9px}
.pattern-foot{margin:5px 25px 0;text-align:center}
.space .stage-title p{text-transform:uppercase;font-size:11px}
.space .stage-title{margin-top:26px}
.breath-art{min-height:388px;display:grid;place-items:center;position:relative;background:none;margin-top:39px;isolation:isolate}
.breath-rings{width:334px;max-width:90%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle closest-side,transparent 74%,#e8dcf3 74.5% 75%,transparent 75.5% 86%,#e8dcf3 86.5% 87%,transparent 87.5% 98%,#e8dcf3 98.5% 99%,transparent 99.5%)}
.breath-rings img{width:75%;height:68%;object-fit:contain}
.breathing img{animation:breathe 10s var(--soft-motion) infinite}
@keyframes breathe{0%,100%{transform:scale(.96)}
40%{transform:scale(1.11)}
}
.breath-art strong{position:absolute;bottom:-8px;text-transform:uppercase;font-size:12px;background:var(--ink);color:white;padding:11px 22px;border-radius:30px}
.breath-control{text-align:center;display:grid;justify-items:center;margin:35px 70px 17px;gap:12px}
.breath-control h2{font-size:30px;font-style:italic}
.breath-control p{font-size:13px;color:#675c69}
.breath-progress{position:relative;width:100%;margin-top:18px}
.breath-progress i{position:absolute;width:12px;height:12px;top:50%;left:var(--elapsed);transform:translate(-50%,-50%);border-radius:50%;background:var(--violet);pointer-events:none}
.breath-control progress{display:block;appearance:none;width:100%;height:4px;border-radius:5px;overflow:hidden;border:0;background:#ded1e9}
.breath-control progress::-webkit-progress-bar{background:#ded1e9}
.breath-control progress::-webkit-progress-value{background:var(--violet);transition:width .2s var(--soft-motion)}
.breath-time{display:flex;width:100%;justify-content:space-between;font-size:11px;color:#675c69}
.breath-control button{min-width:147px}
.sheet-body{padding:12px 4px 18px}
.sheet-body p{line-height:1.55}
.sheet-list{display:grid;gap:9px}
.sheet-list button{display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-height:53px;border-radius:15px;background:#f1e5f4;padding:8px 12px}
.sheet-list button img{width:38px;height:40px}
.sheet-list button span{flex:1;display:grid;gap:5px}
.sheet-list button small,.entry-sheet small{color:#62536a}
.sheet-list button[aria-pressed=true],.sheet-tag-list button[aria-pressed=true]{background:var(--violet);color:white}
.entry-sheet{display:grid;gap:10px}
.entry-sheet p{white-space:pre-wrap;overflow-wrap:anywhere}
.entry-actions{display:flex;flex-wrap:wrap;gap:8px}
.read-tags,.sheet-tag-list{display:flex;gap:7px;flex-wrap:wrap}
.read-tags span{background:#eadcf2;border-radius:30px;padding:6px 10px}
.soft-btn{background:#e9dbf1;border-radius:999px;min-height:44px;padding:6px 17px;color:var(--ink)}
.sheet-actions{display:flex;gap:10px;margin-top:15px;justify-content:flex-end}
.sheet-tag-list{margin-bottom:16px}
.sheet-body .action{display:block;margin-inline:auto}
@media(max-width:465px){.is-embed .device{height:100dvh}
.pattern-tally{gap:8px}
.root-tabs{gap:15px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
.paper-outlines{position:absolute;pointer-events:none;height:0;width:0;overflow:hidden}
.saved-hero::before,.breath-art::before,.note-board::before,.note-board::after,.saved-board::before,.saved-board::after,.rhythm::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
.saved-hero::before{background:var(--orchid);clip-path:url(#soft-art-wave)}
.breath-art::before{background:var(--lilac);clip-path:url(#soft-breath-wave)}
.rhythm::before{clip-path:url(#soft-paper-board)}
.note-board::before,.note-board::after{clip-path:url(#soft-note-board)}
.saved-board::before,.saved-board::after{clip-path:url(#soft-saved-board)}
.note-board::before,.saved-board::before{background:var(--lilac);inset:-5px -7px -9px}
.note-board::after,.saved-board::after{background:var(--ink)}
.rhythm::before{background:var(--lilac)}
.orbit{touch-action:pan-y}
.orbit:focus-visible{outline:2px solid var(--focus);outline-offset:7px}
.orbit-center{user-select:none;-webkit-user-drag:none}
.sheet-range{margin:3px 0 5px;color:var(--pb-muted);font-size:13px}
.feel .stage-title h1{font-size:40px;letter-spacing:-.025em}
.pb-phone-frame{--pb-phone-width: 466px;position: relative;box-sizing: border-box;width: var(--pb-phone-width);aspect-ratio: 466 / 982;border-radius: 16.52% / 7.84%;background: linear-gradient(122deg, #737674, #282929 9%, #080909 22%, #0a0b0b 70%, #4b4e4c);box-shadow: 0 1px 2px #1118, 0 16px 38px #272a2630, inset 0 0 0 1px #a4a7a3, inset 0 0 0 3px #181b1a;overflow: hidden;}
.pb-phone-display{position: absolute;inset: 1.324% 2.79%;border-radius: 14.318% / 6.59%;box-shadow: 0 0 0 1px #060707;overflow: hidden;background: #101311;}
.pb-phone-standalone > .pb-phone-display > .device{width: 100%;height: 100%;border: 0;outline: 0;border-radius: 0;box-shadow: none;}
body.is-embed .pb-phone-standalone{width: 100%;height: 100%;aspect-ratio: auto;border-radius: 0;background: none;box-shadow: none;}
body.is-embed .pb-phone-standalone > .pb-phone-display{inset: 0;border-radius: 0;box-shadow: none;}
```

## 三、页面源码（index.html）

```html
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Duskside · Evening dream & gratitude diary</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/index.css" integrity="sha384-o1juEqBuQXlbcVwUHfemiIGDnwnzHQg7NJ/IbFnCMvFtgAKNAHkqZTr9kVKgy1bX" crossorigin="anonymous">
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
<span>{{label}}</span><strong>{{display || 'Choose ' + label}}</strong><van-icon name="arrow" />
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
</script></head>
<body>
<div id="app" class="pb-ui" v-cloak>
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" class="paper-outlines" aria-hidden="true"><defs>
<clipPath id="soft-today-wave" clipPathUnits="objectBoundingBox"><path d="M0 0H1V.875C.871 .923 .786 .984 .647 .994C.509 1 .383 .988 .247 .966C.152 .95 .064 .889 0 .831Z"/></clipPath>
<clipPath id="soft-chip-rise" clipPathUnits="objectBoundingBox"><path d="M.04 .86C0 .71 .06 .43 .2 .36C.3 .3 .33 .32 .38 .17C.42 .01 .59 -.02 .67 .13C.75 .27 .78 .34 .89 .38C.98 .42 1 .7 .96 .86C.92 .97 .79 .96 .7 .92C.53 .88 .48 .85 .28 .93C.17 .97 .09 1 .04 .86Z"/></clipPath>
<clipPath id="soft-journal-board" clipPathUnits="objectBoundingBox"><path d="M.004 .102C.007 .035 .029 .013 .085 .012C.217 .011 .336 .022 .471 .023L.865 .03C.953 .031 .997 .081 .996 .177L.982 .82C.98 .914 .952 .957 .906 .951C.825 .941 .778 .857 .717 .817C.647 .767 .573 .776 .506 .808C.413 .854 .354 .889 .245 .927C.178 .951 .095 .973 .045 .929C.008 .9 0 .856 .003 .79Z"/></clipPath>
<clipPath id="soft-note-board" clipPathUnits="objectBoundingBox"><path d="M.012 .042C.055 .006 .107 .012 .181 .037C.31 .065 .491 .066 .655 .075C.763 .081 .906 .068 .953 .119C.981 .147 1 .188 .988 .237L.943 .831C.935 .934 .902 .973 .84 .974C.789 .978 .731 .942 .673 .92C.526 .875 .391 .92 .287 .961C.187 1 .111 1 .053 .954C.015 .926 .007 .877 .008 .798Z"/></clipPath>
<clipPath id="soft-paper-board" clipPathUnits="objectBoundingBox"><path d="M.015 .11C.016 .023 .078 .012 .16 .026C.24 .042 .28 .012 .35 .018C.55 .038 .63 .063 .81 .042C.92 .03 .976 .053 .984 .12C1 .28 .967 .58 .975 .8C.979 .91 .95 .973 .89 .977C.83 .978 .756 .941 .685 .929C.548 .899 .426 .925 .328 .954C.247 .977 .14 1 .073 .99C.028 .979 .005 .94 .009 .835Z"/></clipPath>
<clipPath id="soft-saved-board" clipPathUnits="objectBoundingBox"><path d="M.026 .116C.028 .039 .082 .032 .163 .033C.238 .038 .288 .012 .357 .018C.537 .022 .64 .063 .806 .037C.915 .025 .97 .046 .98 .128C.995 .255 .957 .6 .948 .801C.944 .908 .906 .953 .851 .955C.79 .958 .725 .91 .665 .884C.531 .827 .436 .859 .312 .904C.223 .938 .136 .991 .068 .969C.022 .956 .007 .905 .01 .816Z"/></clipPath>
<clipPath id="soft-art-wave" clipPathUnits="objectBoundingBox"><path d="M0 .047C.098 -.008 .194 .067 .318 .047C.473 .02 .532 -.01 .68 .008C.823 .013 .908 .026 1 .077L1 .993C.9 .963 .815 .958 .697 .972C.563 .99 .438 .94 .292 .962C.155 .985 .08 .991 0 .942Z"/></clipPath>
<clipPath id="soft-breath-wave" clipPathUnits="objectBoundingBox"><path d="M0 .13C.119 -.005 .181 .062 .306 .043C.408 .03 .482 -.01 .586 .006C.745 .021 .878 .075 1 .192L1 .89C.876 .965 .795 .981 .679 .966C.526 .942 .446 .955 .322 .967C.185 .981 .104 .935 0 .827Z"/></clipPath>
</defs></svg>
<nav class="showcase" aria-label="Show design screens"><button v-for="(label,i) in pages" :key="label" :data-jump="i" type="button" :aria-pressed="page===i" @click="jump(i)">{{label}}</button></nav>
<div class="pb-phone-frame pb-phone-standalone"><div class="pb-phone-display"><div class="device pb-host" :class="'screen-'+page">
<div class="status" aria-hidden="true"><svg viewBox="0 0 42 22"><text x="0" y="15" font-size="13" font-weight="700" fill="currentColor">9:41</text></svg><div class="island"></div><svg viewBox="0 0 64 22"><path fill="currentColor" d="M1 14h3v5H1zm5-3h3v8H6zm5-4h3v12h-3zm5-5h3v17h-3z"/><path d="M24 8q7-7 14 0m-11 3q4-4 8 0m-6 3q2-2 4 0" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="31" cy="17" r="1" fill="currentColor"/><rect x="42" y="5" width="18" height="12" rx="2.5" stroke="currentColor" fill="none"/><rect x="44" y="7" width="14" height="8" rx="1" fill="currentColor"/><rect x="61" y="9" width="1.5" height="4" rx="1" fill="currentColor"/></svg></div>
<main class="view" ref="view">
<section v-if="page===0" class="scene today">
<div class="today-hero">
<header class="today-top"><button class="mini-profile" type="button" aria-label="Your dusk diary" @click="show('journal')">NO<small>{{countWeek}}</small></button><div><span>Good evening,</span><strong>Nora</strong></div><button type="button" class="circle" aria-label="Open night wind-down" @click="go(5)"><van-icon name="like-o"></van-icon></button></header>
<h1>Every evening<br> deserves a page.</h1>
<img class="today-art" src="https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-01.webp" alt="A lavender twilight lantern mascot waving warmly">
</div>
<button type="button" class="primary name-feeling" @click="begin">Log tonight’s tone <span aria-hidden="true">→</span></button>
<article class="journal-board">
<header><p>Duskside diary</p><button class="mini-pill" type="button" @click="showWeek">This week <van-icon name="arrow-down"></van-icon></button></header>
<button v-if="latest" type="button" class="latest" @click="viewEntry(latest)"><img :src="moods[latest.mood].src" alt=""><span><small>{{entryTime(latest)}}</small><strong>{{entryTitle(latest)}}</strong></span><van-icon name="arrow"></van-icon></button>
<button v-else type="button" class="latest" @click="begin">Start tonight’s page <van-icon name="arrow"></van-icon></button>
<div class="journal-characters" aria-label="Evening tones"><button v-for="i in [4,3,2,1,0]" :key="i" type="button" :aria-label="moods[i].full" :style="{'--character':moods[i].tint}" @click="beginAt(i)"><img :src="moods[i].src" alt=""></button></div>
</article>
</section>
<section v-else-if="page===1" class="scene feel">
<header class="pagebar"><button class="circle" type="button" aria-label="Back" @click="backFromFeel"><van-icon name="arrow-left"></van-icon></button><strong>Find tonight’s tone</strong><button type="button" class="circle" aria-label="All evening tones" @click="show('feelings')"><van-icon name="ellipsis"></van-icon></button></header>
<header class="stage-title"><h1>How did tonight<br> settle in?</h1><p>Turn through the dusk charms.</p></header>
<div class="orbit" role="group" tabindex="0" aria-label="Pick an evening tone" @keydown.left.prevent="stepMood(-1)" @keydown.right.prevent="stepMood(1)" @pointerdown="startOrbit" @pointerup="endOrbit" @pointercancel="orbitStart=null"><div class="orbit-inner" :style="{'--mood-tint':mood.tint}"><img :key="mood.full" :src="mood.src" :alt="mood.full" class="orbit-center"></div><button v-for="(i,p) in satellites" :key="i" type="button" :aria-label="moods[i].full" :class="'satellite sat-'+p" :style="{'--character':moods[i].tint}" @click="selected=i"><img :src="moods[i].src" alt=""></button></div>
<div class="mood-copy" aria-live="polite"><h2>{{mood.full}}</h2><p>{{mood.description}}</p></div>
<div class="positions" aria-label="Tone index"><button v-for="(i,n) in moodOrder" :key="i" type="button" :aria-label="moods[i].full" :aria-pressed="selected===i" @click="selected=i">0{{n+1}}</button></div>
<button type="button" class="primary ink action" @click="confirmFeeling">Write tonight’s page <span aria-hidden="true">→</span></button>
</section>
<section v-else-if="page===2" class="scene reflect">
<header class="pagebar"><button type="button" class="circle" :aria-label="editContext?'Back to page':'Back to tones'" @click="backFromReflect"><van-icon name="arrow-left"></van-icon></button><strong>An evening, kept</strong><button v-if="!editContext" type="button" class="circle" aria-label="View dusk diary" @click="show('journal')"><van-icon name="ellipsis"></van-icon></button><span v-else></span></header>
<div class="reflection-title"><h1>What stayed with<br> you at dusk?</h1><small>{{editContext?entryDate(editContext.entry):'Tonight'}} / {{entryTime(editContext?.entry||{created:Date.now()})}}</small><button type="button" class="mood-tag" aria-label="Change tone" @click="reviseFeeling">{{mood.full}}</button><img src="https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-03.webp" alt="A coral crescent-moon mascot hugging a cream dream diary"></div>
<div class="note-board">
<label for="reflection-note">Your bedside note</label>
<textarea id="reflection-note" maxlength="600" placeholder="A dream fragment or quiet gratitude…" :value="draft" @input="typeNote" @compositionstart="composing=true" @compositionend="finishComposition"></textarea>
<span>What shaped tonight?</span>
<div class="tags"><button v-for="(tag,i) in currentTags" :key="tag" type="button" :style="{'--tag-tint':tagColors[i%3]}" :aria-pressed="selectedTags.includes(tag)" @click="toggleTag(tag)">{{tag}}</button><button type="button" class="add-tag" aria-label="Add a tag" @click="show('tags')">+</button></div>
</div>
<p class="note-foot">Kept softly for morning. Never judged.</p>
<button type="button" class="primary action" :disabled="composing" @click="saveEntry">{{editContext?'Save changes':'Tuck away tonight'}}</button>
</section>
<section v-else-if="page===3" class="scene saved">
<header class="pagebar"><button type="button" class="circle" aria-label="Close and return to Evening" @click="go(0)"><van-icon name="cross"></van-icon></button><strong>A page tucked away</strong><span></span></header>
<div class="saved-hero"><h1>You closed the<br> day with care.</h1><img src="https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-04.webp" alt="An amber shooting-star mascot celebrating"></div>
<article class="saved-board"><p>Page saved</p><h2>{{moods[saved.mood].full}}</h2><p class="saved-tags">{{saved.tags.length?saved.tags.join(' + '):'A quiet evening'}}</p><small>{{countWeek}} dusk pages kept this week</small></article>
<div class="saved-actions"><button type="button" class="primary action" @click="go(0)">Back to tonight</button><button type="button" class="text-action" @click="go(4)">Explore night patterns</button></div>
</section>
<section v-else-if="page===4" class="scene patterns">
<header class="pagebar"><button type="button" class="circle" aria-label="Back to Tonight" @click="go(0)"><van-icon name="arrow-left"></van-icon></button><strong>Night patterns</strong><button class="circle" type="button" aria-label="View dusk diary" @click="show('journal')"><van-icon name="ellipsis"></van-icon></button></header>
<header class="pattern-title"><div><img src="https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-05.webp" alt=""></div><h1>Nora’s dusk shelf</h1><p>A week of dreams and small gratitudes</p></header>
<button type="button" class="pattern-tally" @click="showRange"><span><strong>{{rangeEntries.length}}</strong><small>Pages kept</small></span><span><strong>{{rangeEntries.length?moods[mostFrequent].full:'—'}}</strong><small>Your most frequent tone</small></span><i aria-hidden="true">→</i></button>
<article class="rhythm"><header><h2>Evening rhythm</h2><button type="button" class="range" @click="show('range')">{{range}} nights <van-icon name="arrow-down"></van-icon></button></header><div class="bars"><button v-for="(item,i) in moods" :key="item.full" type="button" :aria-label="item.full+', '+counts[i]+' pages'" @click="showMood(i)"><span><i :class="{empty:!counts[i]}" :style="{'--bar-height':barHeight(i)}"><img v-if="counts[i]" :src="item.src" alt=""></i></span><small>{{item.label}}</small></button></div></article>
<p class="pattern-foot">{{patternNote}}</p>
</section>
<section v-else class="scene space">
<header class="pagebar"><button type="button" class="circle" aria-label="Back to previous page" @click="go(spaceBack)" ><van-icon name="arrow-left"></van-icon></button><strong>Night wind-down</strong><button type="button" class="circle" aria-label="Wind-down options" @click="show('breathing')"><van-icon name="ellipsis"></van-icon></button></header>
<header class="stage-title"><h1>Set down the day.<br> Just drift.</h1><p>One quiet minute before sleep</p></header>
<div class="breath-art"><div class="breath-rings" :class="{breathing:running&&motionOn}"><img src="https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-06.webp" alt="A sleeping blush cloud mascot with a sage leaf"></div><strong>{{finished?'Rest easy':breath.phase}}</strong></div>
<div class="breath-control"><h2>{{finished?'One calm minute kept':breath.seconds+' seconds'}}</h2><p>{{finished&&!breathPreview?'Your wind-down is saved.':'Slow inhale. Long soft exhale.'}}</p><div class="breath-progress" :style="{'--elapsed':(elapsed/60*100)+'%'}"><progress :value="elapsed" max="60" aria-label="Elapsed wind-down time"></progress><i aria-hidden="true"></i></div><div class="breath-time"><span>{{timerLabel}}</span><span>01:00</span></div><button type="button" class="primary" @click="toggleBreath">{{finished?'Start again':running?'Pause':elapsedMs?'Resume':'Begin'}}</button></div>
</section>
</main>
<nav v-if="page===0||page===4" class="root-tabs" aria-label="Main destinations"><button v-for="item in tabs" :key="item.page" type="button" :aria-label="item.label" :aria-current="page===item.page?'page':undefined" @click="go(item.page)"><van-icon :name="item.icon"></van-icon></button></nav>
<div class="home-bar" aria-hidden="true"></div>
<pb-sheet :show="!!sheet" :title="sheetTitle" @update:show="closeSheet">
<div v-if="sheet==='feelings'" class="sheet-body sheet-list"><button v-for="(item,i) in moods" :key="item.full" type="button" @click="selected=i;closeSheet()"><img :src="item.src" alt="">{{item.full}}</button></div>
<div v-else-if="sheet==='journal'" class="sheet-body"><div v-if="entries.length" class="sheet-list"><p v-if="journalDays" class="sheet-range">Past {{journalDays}} nights</p><button v-for="entry in journalList" :key="entry.id" type="button" @click="viewEntry(entry)"><img :src="moods[entry.mood].src" alt=""><span><strong>{{entryTitle(entry)}}</strong><small>{{entryDate(entry)}} · {{moods[entry.mood].full}}</small></span><van-icon name="arrow"></van-icon></button><p v-if="!journalList.length">No dusk pages in this view.</p></div><p v-else>No pages recorded yet.</p></div>
<article v-else-if="sheet==='entry'&&reading" class="sheet-body entry-sheet"><strong>{{moods[reading.mood].full}}</strong><small>{{entryDate(reading)}} · {{entryTime(reading)}}</small><p>{{reading.note||'A quiet evening kept'}}</p><div class="read-tags"><span v-for="tag in reading.tags" :key="tag">{{tag}}</span></div><div class="entry-actions"><button type="button" class="soft-btn" @click="editEntry(reading)">Edit this page</button><button type="button" class="soft-btn" @click="sheet='delete'">Delete this page</button></div></article>
<div v-else-if="sheet==='delete'" class="sheet-body"><p>Remove this page from your dusk diary?</p><div class="sheet-actions"><button type="button" class="soft-btn" @click="sheet='entry'">Keep it</button><button type="button" class="primary" @click="deleteEntry">Delete</button></div></div>
<div v-else-if="sheet==='tags'" class="sheet-body"><div class="sheet-tag-list"><button v-for="tag in allTags" :key="tag" type="button" :aria-pressed="selectedTags.includes(tag)" @click="toggleTag(tag)">{{tag}}</button></div><button type="button" class="primary action" @click="closeSheet">Done</button></div>
<div v-else-if="sheet==='range'" class="sheet-body sheet-list"><button v-for="span in [7,14,30]" :key="span" type="button" :aria-pressed="range===span" @click="range=span;closeSheet()">{{span}} nights</button></div>
<div v-else-if="sheet==='breathing'" class="sheet-body sheet-list"><button type="button" @click="motionOn=!motionOn">{{motionOn?'Turn off':'Turn on'}} wind-down animation</button><button type="button" @click="resetBreath();closeSheet()">Reset this pause</button><p>{{pauses.length}} completed wind-downs</p></div>
</pb-sheet>
</div></div></div>
</div>
<script>
const key='duskside-diary-refresh-v1';
const pages=['Tonight','Tone','Reflect','Saved','Patterns','Unwind'];
const tabs=[{page:4,label:'Patterns',icon:'apps-o'},{page:0,label:'Tonight',icon:'wap-home-o'},{page:5,label:'Unwind',icon:'like-o'}];
const moods=[
{full:'Dreamy',label:'Dreamy',description:'Soft scenes lingering from sleep.',src:'https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-03.webp',tint:'#f5d3cc'},
{full:'Wondering',label:'Wonder',description:'A quiet spark of curiosity.',src:'https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-05.webp',tint:'#d8e8f8'},
{full:'Hushed',label:'Hushed',description:'Lamps low, house finally still.',src:'https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-01.webp',tint:'#e8dbfa'},
{full:'Grateful',label:'Grateful',description:'Small kindnesses remembered warmly.',src:'https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-02.webp',tint:'#e8efc3'},
{full:'Luminous',label:'Bright',description:'A lingering glow after dusk.',src:'https://pickbits.mayplay.app/template-assets/st-5c03c3f6-8146-42a2-891b-684661da45a1/slot-04.webp',tint:'#f9e2c5'},
];
const moodOrder=[0,1,3,2,4];
const allTags=['Gratitude','Dream','Slow tea','Reading','Stargaze','Music','Unplug'];
const tagColors=['#cfee7b','#e9a9df','#cdbcf2'];
const dayMs=864e5;
const sampleNote='Chamomile tea on the balcony.\nPink clouds lingering past eight.\nGrateful for a quiet table tonight.';
const id=()=>crypto.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2);
const sample=(mood,tags,note,days,n)=>({id:'sample-'+n,mood,tags,note,created:Date.now()-days*dayMs-1800000});
function defaultEntries(){
return [
sample(3,['Gratitude','Slow tea'],sampleNote,0,1),
sample(2,['Unplug'],'Left my phone in the hallway before ten.',1,2),
sample(3,['Gratitude'],'Neighbor left warm sourdough on the porch.',2,3),
sample(1,['Dream'],'Dreamed of a quiet train crossing blue water.',2.4,4),
sample(4,['Stargaze'],'Clear crescent moon above the cedar trees.',3,5),
sample(0,['Reading'],'Finished two chapters by bedside lamp.',4,6),
sample(3,['Music'],'Soft cello record while folding linen.',5,7),
];
}
function initial(){
const state={entries:defaultEntries(),pauses:[]};
try{
const saved=JSON.parse(localStorage.getItem(key));
if(Array.isArray(saved?.entries)&&Array.isArray(saved?.pauses))return saved;
}catch{}
return state;
}
const formatDate=new Intl.DateTimeFormat('en',{month:'short',day:'numeric'});
const formatTime=new Intl.DateTimeFormat('en',{hour:'2-digit',minute:'2-digit',hour12:true});
const app=Vue.createApp({
data(){
const {entries,pauses}=initial();
return {pages,tabs,moods,allTags,tagColors,entries,pauses,page:0,selected:3,sheet:'',reading:null,journalFilter:null,journalDays:null,range:7,moodOrder,orbitStart:null,previousFeeling:null,editContext:null,
draft:'',selectedTags:[],composing:false,saved:entries[0]||{mood:3,tags:[]},spaceBack:0,breathPreview:null,elapsedMs:0,started:0,ticker:null,running:false,finished:false,motionOn:true};
},
computed:{
latest(){return this.entries.find(item=>this.inPastDays(item,7));},
mood(){return this.moods[this.selected];},
satellites(){return [0,2,1,4,3].filter(i=>i!==this.selected);},
countWeek(){return this.entries.filter(item=>this.inPastDays(item,7)).length;},
rangeEntries(){return this.entries.filter(item=>this.inPastDays(item,this.range));},
counts(){return moods.map((_,i)=>this.rangeEntries.filter(item=>item.mood===i).length);},
mostFrequent(){return this.counts.indexOf(Math.max(...this.counts));},
patternNote(){
if(!this.rangeEntries.length)return 'Evening tones will gather here as you write.';
const tally=Object.fromEntries(allTags.map(tag=>[tag,0]));
this.rangeEntries.forEach(entry=>entry.tags.forEach(tag=>{if(tag in tally)tally[tag]++;}));
const best=allTags.reduce((a,b)=>tally[a]>=tally[b]?a:b);
return tally[best]?best+' appears most often in your evening pages.':'A gentle archive of what stayed with you.';
},
currentTags(){return [...new Set([...allTags.slice(0,2),...this.selectedTags])];},
journalList(){return this.entries.filter(entry=>(this.journalFilter===null||entry.mood===this.journalFilter)&&(!this.journalDays||this.inPastDays(entry,this.journalDays)));},
sheetTitle(){return {feelings:'Find tonight’s tone',journal:'Duskside diary',entry:'An evening, kept',delete:'Delete this page?',tags:'What shaped tonight?',range:'Choose a time range',breathing:'Night wind-down'}[this.sheet]||'';},
elapsed(){return Math.floor(this.elapsedMs/1000);},
breath(){
const p=this.elapsed%10;
return p<4?{phase:'Breathe in',seconds:4-p}:{phase:'Breathe out',seconds:10-p};
},
timerLabel(){return this.elapsed===60?'01:00':'00:'+String(this.elapsed).padStart(2,'0');},
},
methods:{
persist(){try{localStorage.setItem(key,JSON.stringify({entries:this.entries,pauses:this.pauses}));}catch{}},
go(page){
if(page===5&&this.page!==5)this.spaceBack=this.page;
if(page!==5&&this.breathPreview)this.restoreBreathSession();
else if(page!==5&&this.running)this.pauseBreath();
this.page=page;
this.closeSheet();
this.$nextTick(()=>{this.$refs.view.scrollTop=0;});
},
jump(page){
this.editContext=null;
if(page===1){this.begin();return;}
if(page===2){this.selected=3;this.draft=sampleNote;this.selectedTags=['Gratitude','Slow tea'];}
this.go(page);
if(page===5)this.previewBreath();
},
show(sheet){this.journalFilter=null;this.journalDays=null;this.sheet=sheet;},
showWeek(){this.showJournal(null,7);},
showRange(){this.showJournal(null,this.range);},
showJournal(mood,days){this.journalFilter=mood;this.journalDays=days;this.sheet='journal';},
inPastDays(entry,days){const age=Date.now()-entry.created;return age>=0&&age<days*dayMs;},
stepMood(step){
const position=moodOrder.indexOf(this.selected);
this.selected=moodOrder[(position+step+moodOrder.length)%moodOrder.length];
},
startOrbit(event){
if(!event.isPrimary||event.button!==0||event.target.closest('button'))return;
this.orbitStart={x:event.clientX,y:event.clientY};
},
endOrbit(event){
if(!this.orbitStart)return;
const dx=event.clientX-this.orbitStart.x,dy=event.clientY-this.orbitStart.y;
this.orbitStart=null;
if(Math.abs(dx)>=40&&Math.abs(dx)>Math.abs(dy)*1.3)this.stepMood(dx<0?1:-1);
},
closeSheet(){this.sheet='';this.reading=null;},
begin(){this.beginAt(3);},
beginAt(i){this.selected=i;this.previousFeeling=null;this.editContext=null;this.draft='';this.selectedTags=[];this.composing=false;this.go(1);},
reviseFeeling(){this.previousFeeling=this.selected;this.go(1);},
backFromFeel(){
if(this.previousFeeling===null){this.go(0);return;}
this.selected=this.previousFeeling;
this.confirmFeeling();
},
confirmFeeling(){this.previousFeeling=null;this.go(2);},
typeNote(event){if(!this.composing&&!event.isComposing)this.draft=event.target.value;},
finishComposition(event){this.composing=false;this.typeNote(event);},
toggleTag(tag){this.selectedTags=this.selectedTags.includes(tag)?this.selectedTags.filter(t=>t!==tag):[...this.selectedTags,tag];},
editEntry(entry){
this.editContext={entry,page:this.page};
this.selected=entry.mood;
this.previousFeeling=null;
this.draft=entry.note;
this.selectedTags=[...entry.tags];
this.go(2);
},
backFromReflect(){
if(this.editContext)this.returnToEntry(this.editContext.entry);
else this.go(1);
},
returnToEntry(entry){
const {page}=this.editContext;
this.editContext=null;
this.go(page);
this.viewEntry(entry);
},
saveEntry(){
if(this.page!==2||this.composing)return;
const original=this.editContext?.entry;
const entry={id:original?.id||id(),mood:this.selected,note:this.draft.trim(),tags:[...this.selectedTags],created:original?.created??Date.now()};
if(original){
this.entries=this.entries.map(item=>item.id===entry.id?entry:item);
this.persist();
this.returnToEntry(entry);
return;
}
this.entries=[entry,...this.entries];
this.saved=entry;
this.persist();
this.go(3);
},
entryTime(entry){return formatTime.format(entry.created);},
entryDate(entry){return formatDate.format(entry.created);},
entryTitle(entry){
if(entry.id==='sample-1'&&entry.note===sampleNote)return 'A gentler kind of night';
return entry.note.split('\n')[0].slice(0,52)||moods[entry.mood].full;
},
viewEntry(entry){this.reading=entry;this.sheet='entry';},
deleteEntry(){
if(this.reading)this.entries=this.entries.filter(item=>item.id!==this.reading.id);
this.persist();
this.showJournal(this.journalFilter,this.journalDays);
},
showMood(i){this.showJournal(i,this.range);},
barHeight(i){return this.counts[i]?(40+Math.round(this.counts[i]/Math.max(...this.counts)*44))+'%':'8px';},
previewBreath(){
if(!this.breathPreview){
this.pauseBreath();
this.breathPreview={elapsedMs:this.elapsedMs,finished:this.finished};
}
this.resetBreath();
this.elapsedMs=20000;
this.toggleBreath();
},
restoreBreathSession(){
const {elapsedMs,finished}=this.breathPreview;
this.stopBreath();
this.elapsedMs=elapsedMs;
this.finished=finished;
this.breathPreview=null;
},
toggleBreath(){
if(this.running){this.pauseBreath();return;}
if(this.finished)this.resetBreath();
this.started=Date.now()-this.elapsedMs;
this.running=true;
this.ticker=setInterval(()=>this.tickBreath(),180);
},
tickBreath(){
this.elapsedMs=Math.min(60000,Math.max(this.elapsedMs,Date.now()-this.started));
if(this.elapsedMs!==60000)return;
this.stopBreath();
this.finished=true;
if(this.breathPreview)return;
this.pauses=[{id:id(),created:Date.now()},...this.pauses];
this.persist();
},
pauseBreath(){if(this.running)this.tickBreath();this.stopBreath();},
stopBreath(){clearInterval(this.ticker);this.ticker=null;this.running=false;},
resetBreath(){this.stopBreath();this.elapsedMs=0;this.finished=false;},
},
mounted(){
const n=Number(new URLSearchParams(location.search).get('screen'));
if(Number.isInteger(n)&&n>0&&n<pages.length)this.jump(n);
},
});
if(self!==top||new URLSearchParams(location.search).get('embed')==='1'||innerWidth<=480)document.body.classList.add('is-embed');
app.use(PickbitsUI).mount('#app');
</script>
<script>
(() => {
const route = new URLSearchParams(location.search).get('reviewScreen');
if (!["0", "1", "2", "3", "4", "5"].includes(route)) return;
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
