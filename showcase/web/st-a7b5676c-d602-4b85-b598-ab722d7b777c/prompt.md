## 一、复刻指令与设计规范

- **应用主题**：DoodleFox · Daily Sketch Club（`440×956` 可交互移动界面）
- **视觉风格**：晴空点阵蓝横幅、珊瑚橘进度条、可爱3D红熊猫活体动图与真实手绘画板

## 二、实际样式（tokens.css）

```css
:root,.pb-ui{--pb-brand:var(--accent,#285746);--pb-paper:var(--paper,#f6f5f0);--pb-surface:var(--surface,#fff);--pb-ink:var(--ink,#202923);--pb-muted:color-mix(in srgb,var(--pb-ink) 65%,var(--pb-surface));--pb-line:color-mix(in srgb,var(--pb-ink) 12%,var(--pb-surface));--pb-focus:color-mix(in srgb,var(--pb-brand) 60%,var(--pb-surface));--pb-error:#a33330;--pb-radius:16px;--pb-sheet-radius:24px;--pb-border-w:1px;--pb-shadow:none;--pb-control-h:46px;--pb-overlay:rgb(17 26 22 / 36%);--pb-font:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,"Segoe UI",Arial,Roboto,"PingFang SC","Hiragino Sans GB","Microsoft Yahei",sans-serif;--pb-font-display:var(--pb-font);--pb-press:140ms;--pb-change:260ms;--pb-enter:400ms;--pb-press-scale:.968;--ease-spring:cubic-bezier(.22,1,.36,1);--ease-bounce:cubic-bezier(.34,1.56,.64,1);--pb-spring:var(--ease-spring);--pb-bounce:var(--ease-bounce);--van-primary-color:var(--pb-brand);--van-success-color:var(--pb-brand);--van-danger-color:var(--pb-error);--van-text-color:var(--pb-ink);--van-text-color-2:var(--pb-muted);--van-text-color-3:var(--pb-muted);--van-background:var(--pb-paper);--van-background-2:var(--pb-surface);--van-border-color:var(--pb-line);--van-border-width:var(--pb-border-w);--van-active-color:color-mix(in srgb,var(--pb-brand) 7%,var(--pb-surface));--van-radius-lg:var(--pb-radius);--van-radius-md:calc(var(--pb-radius) * .65);--van-base-font:var(--pb-font);--van-padding-md:16px;--van-font-size-md:15px;--van-button-default-height:var(--pb-control-h);--van-button-radius:var(--pb-radius);--van-button-primary-background:var(--pb-brand);--van-field-error-message-color:var(--pb-error);--van-field-input-text-color:var(--pb-ink);--van-popup-round-radius:var(--pb-sheet-radius);--van-overlay-background:var(--pb-overlay);--van-tabs-bottom-bar-color:var(--pb-brand);--van-tabs-bottom-bar-height:3px;--van-tabbar-item-active-color:var(--pb-brand);--van-calendar-selected-day-background:var(--pb-brand);--van-picker-confirm-action-color:var(--pb-brand);--van-animation-duration-fast:var(--pb-press);--van-animation-duration-base:var(--pb-change);--van-ease-out:var(--pb-spring);--van-ease-in:cubic-bezier(.4,0,1,1)}.pb-ui{font-family:var(--pb-font)}.pb-ui:is(button,[role=button]):focus-visible{outline:2px solid var(--pb-focus);outline-offset:2px}.pb-ui .van-button{transition:transform var(--pb-press) var(--pb-bounce),background var(--pb-change)}.pb-ui .van-button:not(:disabled):active{transform:scale(var(--pb-press-scale))}.pb-ui .van-field:focus-within{box-shadow:inset 3px 0 var(--pb-focus)}.pb-ui .van-field__error-message{line-height:1.45;margin-top:4px}.pb-ui .van-popup--bottom.van-popup-slide-bottom-enter-active{transition:transform var(--pb-enter) var(--pb-spring)}.pb-ui .van-popup--bottom.van-popup-slide-bottom-leave-active{transition:transform var(--pb-change) ease-in}.pb-sheet{box-shadow:var(--pb-shadow);max-height:88%;display:flex;flex-direction:column;overflow:hidden}.pb-grip{width:34px;height:4px;flex:none;background:var(--pb-line);border-radius:999px;margin:10px auto 0}.pb-sheet-head,.pb-sheet-foot{flex:none;padding:12px 20px;background:var(--pb-surface)}.pb-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:16px}.pb-sheet-head h2{margin:0;font-family:var(--pb-font-display);font-size:22px;line-height:1.3;letter-spacing:-.035em}.pb-close{width:44px;height:44px;border:none;display:grid;place-items:center;background:transparent;color:var(--pb-muted);font-size:20px}.pb-sheet-body{min-height:0;overflow-y:auto;padding:0 20px 16px;overscroll-behavior:contain}.pb-sheet-foot{border-top:var(--pb-border-w) solid var(--pb-line);padding-bottom:max(16px,env(safe-area-inset-bottom))}.pb-choice-row{width:100%;display:flex;align-items:center;gap:10px;min-height:50px;font:inherit;font-size:15px;padding:10px 16px;text-align:left;background:var(--pb-surface);color:var(--pb-ink);border:none;border-bottom:var(--pb-border-w) solid var(--pb-line);cursor:pointer}.pb-choice-row strong{margin-left:auto;font-size:15px;font-weight:550;font-variant-numeric:tabular-nums}.pb-choice-row i{color:var(--pb-muted)}.pb-ui .van-picker-column__item--selected{font-weight:650;color:var(--pb-brand)}.pb-ui .van-picker__frame{background:color-mix(in srgb,var(--pb-brand) 6%,transparent);border-radius:calc(var(--pb-radius) * .65)}.pb-picker{padding-bottom:max(12px,env(safe-area-inset-bottom))}@media(prefers-reduced-motion:reduce){.pb-ui,.pb-ui *,.pb-ui *::before,.pb-ui *::after{animation-duration:.01ms!important;animation-delay:0ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}.pb-form [hidden]{display:none !important}.pb-form .pb-bridged-choice{border:var(--pb-border-w) solid var(--pb-line);border-radius:var(--pb-radius);overflow:hidden}.pb-form .pb-choice-row{border-bottom:0}.pb-field-error{display:block;color:var(--pb-error);font-size:13px;line-height:1.4}:root,.pb-ui{--pb-brand:var(--green);--pb-paper:var(--paper);--ink:#252523;--cream:#fffefa;--paper:#fcf3ec;--honey:#ffc95c;--orange:#f9931b;--gold:#f1b842;--green:#09b45e;--pink:#dea8b3;--blue:#315da1;--danger:#e54e29;--pb-font:"Avenir Next","Trebuchet MS",Arial,sans-serif;--pb-font-display:"Avenir Next","Arial Rounded MT Bold",Arial,sans-serif;--pb-ink:var(--ink);--pb-bg:var(--cream);--pb-surface:var(--cream);--pb-accent:var(--green);--pb-radius:23px;--pb-control-h:53px;--pb-sheet-radius:29px;--pb-shadow:0 13px 25px #6a542c26;--ease-spring:cubic-bezier(.2,1.37,.37,1);--ease-soft:cubic-bezier(.2,.72,.26,1);color:var(--ink);font-family:var(--pb-font);background:#eee6d6}*,*::before,*::after{box-sizing:border-box}body{margin:0}[v-cloak]{visibility:hidden}h1,h2,p,figure{margin:0}button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;transition:transform .21s var(--ease-spring),color .19s var(--ease-soft),background .19s var(--ease-soft)}button:focus-visible{outline:3px solid #176940;outline-offset:2px}button:active:not(:disabled){transform:scale(.964)}button:disabled{opacity:.46;cursor:default}img{display:block;max-width:100%;object-fit:contain}#app{display:grid;justify-items:center;gap:13px;padding:16px 0 23px;min-height:100vh}.is-embed #app{display:block;width:100%;height:100dvh;min-height:0;padding:0}.showcase{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;padding:0 10px}.showcase button{min-height:44px;padding:4px 12px;border-radius:13px;background:var(--cream)}.showcase button[aria-pressed=true]{background:var(--ink);color:white}.is-embed .showcase{position:absolute;width:0;height:0;visibility:hidden;padding:0}.device{width:440px;height:956px;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;background:var(--cream);isolation:isolate}.screen-1{background:#f7dfc0}.screen-2{background:var(--honey)}.home-bar{height:32px;flex:none;background:var(--cream)}.screen-1 .home-bar,.screen-2 .home-bar{display:none}.view{flex:1;min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none}.view::-webkit-scrollbar{display:none}.scene{min-width:0;min-height:100%;display:flex;flex-direction:column;position:relative}.scene>header,.scene>article,.scene>nav{animation:arrive .29s var(--ease-soft) both}.scene>:nth-child(3){animation-delay:.05s}@keyframes arrive{from{opacity:0;translate:0 6px}to{opacity:1;translate:0}}@keyframes lift{0%{transform:scale(.82);opacity:.5}74%{transform:scale(1.07);opacity:1}100%{transform:scale(1)}}h1,h2,strong{font-family:var(--pb-font-display)}h1{font-weight:660;line-height:1.05}.hero{padding:43px 21px 17px;min-height:400px;border-radius:43px;background:radial-gradient(circle,#a5783a55 .8px,transparent 1px) center / 16px 16px,radial-gradient(ellipse 30px 64px at 3% 51%,#f5ba4c 45%,transparent 49%),radial-gradient(ellipse 43px 32px at 14% 62%,#f6bd50 42%,transparent 47%),radial-gradient(ellipse 310px 162px at 5% 73%,#ffdb85 50%,transparent 51%),radial-gradient(ellipse 415px 260px at 96% 81%,#f2ba49 53%,transparent 54%),linear-gradient(165deg,#fdc85d 0%,#ffca60 62%,#f4b748 89%);position:relative}.hero-top{display:grid;grid-template-columns:59px minmax(0,1fr) 46px;align-items:start;gap:59px;padding:0 11px 0 8px;position:relative;z-index:1}.hero-top div{display:grid;color:#5b4015;gap:1px;padding:11px 0}.hero-top strong{font-size:20px;font-weight:600;line-height:1.08}.hero-top div span{font-size:13px}.avatar,.bell{display:grid;place-items:center;outline:2px solid #ffeeb1;background:#fff6cf;border-radius:28px;width:50px;height:50px}.avatar img{width:45px;height:45px}.bell{border-radius:16px;background:#fff9e4;color:#e89602;width:44px;height:44px;outline:none;font-size:22px;box-shadow:0 4px #ecb648}.hero-action{min-height:174px;width:100%;position:relative;text-align:left;display:flex;justify-content:end;align-items:start;isolation:isolate;padding:21px 24px 0 0}.hero-action>img{width:246px;height:176px;position:absolute;left:35px;bottom:-27px;transform:rotate(-4deg);z-index:-1}.hero-action strong{font-size:20px;font-weight:630;line-height:1.08;background:#ffe8a2;color:#4b3413;padding:11px 13px;border-radius:22px 18px 20px 17px;transform:rotate(-4deg);margin-right:35px}.experience{min-height:96px;background:#fffefb;box-shadow:0 7px 0 #efaf3b;border-radius:25px;padding:12px 17px 14px;position:relative;z-index:0}.experience header{display:flex;align-items:center;justify-content:space-between;gap:9px}.experience header b{font-size:18px}.experience header button{color:#77736a;font-size:13px;min-height:34px}.experience-bar{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:9px;align-items:center;margin-top:6px}.experience-bar>span{position:absolute;left:39%;font-size:11px;color:#646052;padding:1px 4px;pointer-events:none}.experience-bar>b,.reward-progress b{background:#33322e;color:#fff;font-size:12px;border-radius:14px;padding:5px 10px;white-space:nowrap}progress{appearance:none;-webkit-appearance:none;display:block;width:100%;background:#ecebe8;border:0;border-radius:999px;height:19px;overflow:hidden}progress::-webkit-progress-bar{background:#eeedeb}progress::-webkit-progress-value{background:linear-gradient(#00bc60 12%,#13c36a 49%,#009e4f 100%);border-radius:999px}.categories{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:26px 23px 11px;flex:none}.categories button{display:grid;justify-items:center;gap:5px;font-size:12px;color:#5b554a;min-width:0}.categories button span{display:grid;place-items:center;width:min(100%,63px);height:62px;border-radius:23px;font-size:25px;background:#f4f4f1}.drawing-glyph{display:inline-block;width:32px;height:32px;vertical-align:middle}.experience header .drawing-glyph,.reward h2 .drawing-glyph{width:19px;height:19px;vertical-align:-4px}.categories button[aria-pressed=true] span{background:var(--accent);animation:lift .29s var(--ease-spring)}.challenge-head{display:flex;align-items:center;gap:14px;margin:12px 23px 18px}.challenge-head h1{font-size:19px;font-weight:620;flex:1}.challenge-head:focus-visible{outline:2px solid var(--green);outline-offset:4px}.display-mode,.free{width:34px;height:38px;display:grid;place-items:center;color:#8d846f;font-size:22px}.free{border-radius:50%;width:34px;height:34px;background:var(--green);color:white;font-size:19px}.challenge-list{display:grid;gap:12px;margin:0 21px 54px}.challenge{width:100%;display:grid;grid-template-columns:58px minmax(0,1fr) 41px 48px;gap:11px;align-items:center;border:1px solid #eeeee7;border-radius:24px;padding:11px;min-height:87px;text-align:left;background:#fffefa}.challenge>span:nth-child(2){display:grid;gap:5px;align-content:center}.challenge strong{font-size:15px;line-height:1.08;font-weight:625}.challenge small{font-size:13px;color:#6b6252}.challenge-glyph{display:grid;place-items:center;min-height:50px;font-size:23px;background:var(--accent);clip-path:polygon(50% 0,91% 19%,100% 70%,76% 91%,43% 100%,11% 79%,0 38%,18% 13%)}.challenge-glyph img{width:38px;height:36px;object-fit:contain}.challenge>b{font-size:12px;white-space:nowrap}.challenge>b span{color:#ed9f27;font-weight:900}.challenge>i{width:44px;height:44px;display:grid;place-items:center;border-radius:14px;background:#fff0d7;color:#a96418;font-size:20px;font-style:normal}.challenge>i.done{box-shadow:inset 0 -2px #f5c883}.compact .challenge{min-height:61px}.compact .challenge-glyph{min-height:36px}.peek{position:absolute;right:-107px;bottom:-104px;width:303px;max-width:none;pointer-events:none;z-index:4;transform:rotate(-8deg)}.root-tabs{margin:-42px 21px 0;border-radius:28px;display:grid;grid-template-columns:repeat(3,1fr);background:#fffdf7e8;z-index:3;position:relative;border:1px solid #ece3d0;flex:none;padding:5px 48px 6px 12px;box-shadow:0 5px 20px #5d472617}.screen-0 .root-tabs{min-height:88px;border-radius:36px;padding-inline:8px 155px}.screen-0 .home-bar{height:24px}.root-tabs button{display:grid;justify-items:center;align-content:center;gap:4px;min-height:53px;font-size:13px;color:#847e72;font-weight:600}.root-tabs button>.van-icon{font-size:22px}.root-tabs button[aria-current=page]{color:#008749;font-weight:800}.draw{padding:37px 20px 25px;border-radius:51px;background:radial-gradient(circle,#b8966a94 .65px,transparent .9px) center / 18.5px 18.5px,var(--paper)}.draw-header{display:grid;grid-template-columns:49px minmax(0,1fr) 49px;align-items:center;gap:10px;min-height:52px;padding:0 8px}.draw-header>div{justify-self:center;background:#fffefa;border:1px solid #ece2d3;border-radius:29px;display:flex;align-items:center;gap:7px;min-height:45px;padding:2px 15px 2px 3px;min-width:0}.draw-header>div>strong{font-size:17px;font-weight:650;line-height:1.1}.draw-header img{height:39px;width:39px}.tiny{width:44px;height:43px;display:grid;place-items:center;border-radius:16px;font-size:24px;box-shadow:inset 0 -3px #9e6c282a}.yellow{background:#ffd270;color:#715124}.red{background:#f94b36;color:#fff}.cream{background:#fff2ba;color:#826223}.paper{position:relative;min-height:430px;flex:1;isolation:isolate}.paper canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair;z-index:1}.example{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;padding:98px 8px 8px;pointer-events:none;text-align:center}.example img{width:268px;height:253px}.example>span{font-size:126px}.example>b{font:700 35px/1 "Chalkboard SE","Comic Sans MS",cursive;letter-spacing:.025em;text-transform:uppercase}.example.faint{opacity:.08}.draw-action{display:flex;justify-content:center;align-items:center;gap:13px;padding:6px 0 42px}.green-button,.black-button{min-height:53px;border-radius:999px;font-size:17px;line-height:1.2;font-weight:800;background:var(--green);color:white;padding:8px 20px;display:inline-flex;align-items:center;justify-content:center;gap:7px}.draw-action .green-button{min-width:178px;min-height:49px;outline:5px solid #62de765e;box-shadow:0 0 9px 12px #61d97426}.round-secondary{background:transparent;display:grid;place-items:center;width:41px;height:41px;border-radius:50%;font-size:20px;color:#896024}.round-secondary[aria-pressed=true]{color:#437b5c}.round-secondary:disabled{visibility:hidden}.draw-error{margin:-20px 4px 9px;text-align:center;color:#963523;font-size:13px}.toolbox{margin-inline:4px;padding:13px 9px 12px;background:#fffefa;border:1px solid #f4e6c8;border-radius:32px;box-shadow:0 5px 0 #f2ce744a}.colors{display:flex;justify-content:space-around;gap:3px;margin-bottom:13px}.colors button{border:2px solid #fefaf3;background:var(--swatch);border-radius:50%;width:28px;height:28px;flex:none;box-shadow:0 1px 1px #5b4b322d}.colors button[aria-pressed=true]{outline:2px solid #d8cdb7}.tools{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;border-radius:32px;background:linear-gradient(#ffbf45,#ffbc31);padding:12px 10px 14px}.tools button{height:79px;border-radius:24px;background:#fffdef;display:grid;place-items:center;box-shadow:inset 0 -3px #ecd392;position:relative}.tools button[aria-pressed=true]{background:#ffe999;box-shadow:inset 0 0 0 2px #e89f1d}.tools button[aria-pressed=true]::after{content:"";position:absolute;bottom:-7px;left:calc(50% - 3px);width:6px;height:6px;border-radius:50%;background:#886324}.pen{display:block;width:23px;height:47px;position:relative}.pen::before,.pen::after{content:"";position:absolute}.brush::before{inset:16px 7px 0;background:#c88f4b;border-radius:6px 6px 3px 3px}.brush::after{width:20px;height:25px;left:1px;top:0;border-radius:67% 52% 51% 55%;background:#365364;transform:rotate(12deg)}.pencil::before{inset:13px 2px 1px;background:linear-gradient(90deg,#e59f22 15%,#ffc34d 15% 70%,#f6a625 72%);border-radius:2px}.pencil::after{inset:0 2px auto;height:18px;background:linear-gradient(#40413b 0 35%,#cfb992 36%);clip-path:polygon(50% 0,100% 100%,0 100%)}.marker::before{inset:12px 3px 0;background:linear-gradient(90deg,#222 0 55%,#40413e 55% 80%,#21211c 80%);border-radius:5px 5px 3px 3px}.marker::after{width:14px;height:16px;top:1px;left:4px;background:#292925;clip-path:polygon(55% 0,100% 85%,82% 100%,0 100%,16% 39%)}.eraser{width:24px;height:38px;transform:rotate(44deg);border-radius:6px;background:linear-gradient(#57b4d3 0 32%,#ffeced 32% 62%,#f8aec2 62% 84%,#f4c8d5 84%)}.result{padding:45px 21px 32px;isolation:isolate;overflow-x:clip;background:repeating-conic-gradient(at 51% 45%,#ffd170 0deg 12deg,#ffc85b 12deg 24deg)}.result .result-top{z-index:1;padding:0;position:relative;min-height:52px}.result h1{font-size:20px;text-align:center;line-height:1.07;color:#362916;paint-order:stroke fill;-webkit-text-stroke:2px #fff3d7}.confetti{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}.confetti i{position:absolute;width:7px;height:12px;rotate:var(--r);background:var(--c);left:var(--x);top:var(--y)}.reward{position:relative;display:flex;flex-direction:column;margin:132px 0 22px;padding:130px 16px 0;background:linear-gradient(180deg,#ffefe2 0%,#fffaf6 33%,#fffdfa 79%,#faedcf 100%);border-radius:29px;box-shadow:0 8px 0 #e4a943;min-height:588px;isolation:isolate}.art-result{width:169px;height:178px;position:absolute;left:calc(50% - 80px);top:-97px;transform:rotate(-1deg);padding:9px 10px 19px;background:#fffdf4;border-radius:22px;box-shadow:0 10px 20px #8d621b34;overflow:visible}.art-result img,.art-result canvas{width:100%;height:100%;border-radius:15px;display:block;background:#c6e9f6;object-fit:cover}.art-result::after{content:"";position:absolute;top:8px;right:9px;width:31px;height:30px;border-radius:0 15px 0 7px;background:#fff4d5;box-shadow:-2px 3px 3px #17476938;clip-path:polygon(0 0,100% 91%,100% 100%,0 100%);pointer-events:none}.paperclip{position:absolute;right:-12px;bottom:34px;border:4px solid #fb872a;width:28px;height:50px;border-radius:15px;rotate:42deg}.stars{display:flex;justify-content:center;gap:11px;color:#f7b12e;font-size:53px;margin:-40px auto 4px;left:7px;text-shadow:0 3px white;position:relative}.stars .van-icon{animation:lift .43s var(--ease-spring) both}.stars .van-icon::before{-webkit-text-stroke:3px #fff8ee;paint-order:stroke fill}.stars .van-icon:nth-child(2){translate:0 -10px;animation-delay:.06s}.stars .van-icon:nth-child(3){animation-delay:.11s}.reward h2{text-align:center;font-size:19px;font-weight:625;margin:28px 0 9px}.reward-progress{padding-bottom:17px;margin:0 4px;border-bottom:1px dashed #e8ddc6}.reward-progress>div{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-top:7px;text-align:center;font-size:13px;color:#817b70}.reward-progress strong{color:#007d42}.reward-progress small{background:#fbf0d7;padding:4px 7px;border-radius:12px}.stats{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:34px 1px 10px}.gain{position:absolute;top:-23px;left:0;padding:4px 8px;background:#ff781b;color:white;border-radius:12px 12px 9px 0;font-size:12px}.stats>div{display:flex;align-items:center;gap:11px;min-height:70px;background:#fffdf8;border:1px solid #ebdfc7;border-radius:15px;padding:8px 11px}.stats>div>span:first-child .drawing-glyph{width:25px;height:25px}.stats>div:nth-of-type(3)>span:first-child{border-radius:50%;background:#fff4d3;padding:3px}.stats .coin .drawing-glyph{width:17px;height:17px}.stats>div>span:nth-child(2){display:grid;gap:5px;font-size:15px;line-height:1.05}.stats small{color:#6b6251;font-size:11px}.stats>div:nth-of-type(3){grid-column:1/-1}.stats .coin{margin-left:auto;color:#99731b;white-space:nowrap;font-size:14px}.reward-footer{position:relative;margin-top:auto;min-height:95px;display:flex;justify-content:flex-start;align-items:flex-end;gap:22px;padding:0 3px 15px;overflow:hidden}.reward-footer button{min-height:30px;display:flex;align-items:center;gap:5px;font-size:14px;color:#75520e;font-weight:660;z-index:1}.reward-footer strong{font-size:13px;color:#75520e;align-self:start;margin:13px 0 0 6px;z-index:1}.reward-footer img{width:145px;max-height:141px;position:absolute;right:-13px;bottom:-26px;transform:rotate(-8deg)}.result>.pen{position:absolute;z-index:1;pointer-events:none;width:28px;height:65px}.award-pencil{left:13px;top:72%;transform:rotate(124deg)}.award-marker{right:8px;top:37%;transform:rotate(-115deg)}.black-button{background:var(--ink);border-radius:19px}.result-action{margin-top:auto;width:100%;min-height:58px;font-weight:660}.gallery,.ranks{padding:28px 23px 55px}.gallery header,.ranks header{padding:18px 0 20px;display:flex;justify-content:space-between;align-items:center;gap:10px}.gallery header small,.ranks header small{font-size:13px;font-weight:700;color:#9a6716}.gallery h1,.ranks h1{font-size:37px;margin-top:7px}.big-glyph{font-size:32px;border-radius:26px;background:#ffdd93;padding:12px}.gallery>p{font-size:14px;color:#645b4b;margin-bottom:15px}.art-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-bottom:23px}.art-grid button{display:grid;border:1px solid #f0e0c4;border-radius:18px;min-width:0;padding:8px;text-align:left;gap:7px;background:#fffdf7}.art-grid img,.art-grid canvas{display:block;height:127px;width:100%;border-radius:12px;background:#e7f6ff;object-fit:cover}.art-grid strong{overflow-wrap:anywhere;font-size:15px}.art-grid small{color:#706450;font-size:11px}.gallery>.green-button,.ranks>.green-button{align-self:start}.rank-hero{min-height:167px;padding:22px;border-radius:26px;background:#ffd472;display:grid;gap:14px}.rank-hero span{font-size:14px;font-weight:800}.rank-hero strong{font-size:36px}.rank-hero progress{background:#fff2c5}.rank-list{margin:15px 0 22px;display:grid;gap:9px}.rank-list p{display:flex;justify-content:space-between;border-radius:16px;background:#fff7e4;padding:16px;font-size:15px}.sheet-body{padding:12px 4px 15px;display:grid;gap:12px}.sheet-body p{line-height:1.6}.sheet-body button{min-height:45px}.topic-sheet{grid-template-columns:1fr 1fr}.topic-sheet button{background:#ffedbf;border-radius:28px}.topic-sheet button[aria-pressed=true]{background:var(--green);color:white}@media(max-width:380px){.categories{padding-inline:10px}.hero-top{gap:21px}.tools{gap:5px}.colors button{width:24px;height:24px}.challenge{gap:6px;grid-template-columns:47px minmax(0,1fr) 31px 42px}.root-tabs{padding-right:22px}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}.device{position:relative}.share-art{display:block;width:180px;height:180px;margin:0 auto 14px;border-radius:15px;background:#c6e9f6;object-fit:cover}.pb-phone-standalone > .pb-phone-display > .device{width:100%;height:100%;border:0;outline:0;border-radius:0;box-shadow:none}body.is-embed .pb-phone-standalone{width:100%;height:100%;aspect-ratio:auto;border-radius:0;background:none;box-shadow:none}body.is-embed .pb-phone-standalone > :root,.pb-ui{--v3-outer:#e1eef4;--ink:#1e2a38;--cream:#fffefa;--paper:#f7f9fc;--honey:#8ad0ee;--orange:#ef6744;--green:#ef6744;--pb-brand:var(--green);--pb-accent:var(--green);background:var(--v3-outer)}.device{background:var(--cream)}.screen-1{background:#e8f5fb}.screen-2{background:var(--honey)}.hero{background:radial-gradient(circle,#2a6e9838 .85px,transparent 1px) center / 16px 16px,linear-gradient(165deg,#7ecae9 0%,#9cd8f2 62%,#72c0e3 89%)}.hero-top div{color:#153c56}.avatar{outline-color:#ffffffcc;background:#fffefa}.bell{background:#fffefa;color:var(--green);box-shadow:0 4px #70bada}.hero-action strong{background:#fff9eb;color:var(--ink)}.experience{box-shadow:0 7px 0 #70bada}progress::-webkit-progress-value{background:var(--green)}.free,.gain,.green-button{background:var(--green)}.challenge > b span,.root-tabs button[aria-current=page],.reward-progress strong{color:var(--green)}.challenge > i,.big-glyph,.rank-list p,.topic-sheet button{background:#e6f4fb;color:#153c56}.yellow,.cream{background:#e6f4fb;color:#153c56}.draw-action .green-button{outline:5px solid color-mix(in srgb,var(--green) 28%,transparent);box-shadow:none}.tools{background:linear-gradient(#8ed2ef,#72c0e3)}.tools button[aria-pressed=true]{background:#fff8e6;box-shadow:inset 0 0 0 2px var(--green)}.tools button[aria-pressed=true]::after{background:var(--green)}.result{background:repeating-conic-gradient(at 51% 45%,#9bd6f0 0deg 12deg,#85c9e8 12deg 24deg)}.result h1{color:#153c56;-webkit-text-stroke:2px #fffefa}.reward{box-shadow:0 8px 0 #70bada}.rank-hero{background:var(--honey)}.device{position:relative}.device::before{content:"";position:absolute;top:11px;left:50%;transform:translateX(-50%);width:126px;height:35px;border-radius:999px;background:#070709;z-index:99;pointer-events:none}.hero{padding-top:58px}.draw{padding-top:54px}.result{padding-top:58px}.gallery,.ranks{padding-top:54px}
```

## 三、页面源码（index.html）

```html
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>DoodleFox · Daily sketch club</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/index.css" integrity="sha384-o1juEqBuQXlbcVwUHfemiIGDnwnzHQg7NJ/IbFnCMvFtgAKNAHkqZTr9kVKgy1bX" crossorigin="anonymous"><script src="https://cdn.jsdelivr.net/npm/vue@3.5.46/dist/vue.global.prod.js" integrity="sha384-yecw277Z8jRxFMq9QvJlrTKbJ6Mcsm0nsMCf2mi3CfQq3a/i6NGzlaiHHcp7RDir" crossorigin="anonymous"></script><script src="https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/vant.min.js" integrity="sha384-WCCMRj8ECJnXEarleZ/wDwoAdeklerb96T6FaOulLcrllvdj1JdZ571KRj2EvO5V" crossorigin="anonymous"></script><link rel="stylesheet" href="tokens.css"><script>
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
template: `<div class="pb-choice"><button type="button" ref="trigger" class="pb-choice-row" aria-haspopup="dialog" :aria-expanded="open" @click="choose"><span>{{label}}</span><strong>{{display || '选择' + label}}</strong><van-icon name="arrow" /></button><van-popup v-model:show="open" :teleport="portal" position="bottom" round class="pb-picker" :aria-label="label" @closed="restoreFocus" @keydown.esc.stop="open=false"><van-date-picker v-if="kind==='date'" v-model="draft" :title="label" :min-date="minDate" :max-date="maxDate" @cancel="open=false" @confirm="confirm"/><van-time-picker v-else-if="kind==='time'" v-model="draft" :title="label" @cancel="open=false" @confirm="confirm"/><van-picker v-else v-model="draft" :title="label" :columns="options" @cancel="open=false" @confirm="confirm"/></van-popup></div>`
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
:aria-label="title" @opened="opened" @closed="closed();$emit('closed')" @keydown.esc="$emit('update:show',false)"><div class="pb-grip" aria-hidden="true"></div><header class="pb-sheet-head"><h2>{{title}}</h2><button ref="closeButton" type="button" class="pb-close" aria-label="关闭" @click="$emit('update:show',false)"><van-icon name="cross"/></button></header><div class="pb-sheet-body"><slot/></div><footer v-if="$slots.footer" class="pb-sheet-foot"><slot name="footer"/></footer></van-popup>`
};
window.PickbitsUI = {
install(app) {
app.use(vant);
app.component('pb-choice', Choice);
app.component('pb-sheet', Sheet);
}
};
})();
</script></head><body><div id="app" class="pb-ui" v-cloak><nav class="showcase" aria-label="Show design screens"><button v-for="(label,i) in pages" :key="label" :data-jump="i" type="button" :aria-pressed="page===i" @click="jump(i)">{{label}}</button></nav><div class="pb-phone-frame pb-phone-standalone"><div class="pb-phone-display"><div class="device pb-host" :class="'screen-'+page"><main class="view" ref="view"><section v-if="page===0" class="scene home"><div class="hero"><header class="hero-top"><button type="button" class="avatar" aria-label="See your sketches" @click="go(3)"><img src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-02.webp" alt=""></button><div><span>Hi,</span><strong>Leo</strong></div><button type="button" class="bell" aria-label="Notifications" @click="show('notifications')"><van-icon name="bell"></van-icon></button></header><button type="button" class="hero-action" @click="start(tasks[0])"><img src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-01.webp" alt="Cute red panda artist riding an oversized yellow pencil"><strong>Let’s start<br>Sketching!</strong></button><article class="experience"><header><b>DoodleFox <drawing-glyph kind="trophy"></drawing-glyph></b><button type="button" @click="go(3)">Gallery <van-icon name="arrow"></van-icon></button></header><div class="experience-bar"><progress :value="points%40" max="40" aria-label="Experience points"></progress><span>{{points%40}}/40</span><b>Lv {{level}}</b></div></article></div><nav class="categories" aria-label="Drawing topics"><button v-for="item in topics" :key="item.name" type="button" :aria-pressed="topic===item.name" @click="pickTopic(item.name)"><span :style="{'--accent':item.tint}"><drawing-glyph :kind="item.icon"></drawing-glyph></span>{{item.name}}</button></nav><div ref="challengeHeader" class="challenge-head" tabindex="-1"><h1>Daily challenges</h1><button type="button" class="display-mode" :aria-label="compact?'Show more details':'Compact view'" @click="compact=!compact"><van-icon name="apps-o"></van-icon></button><button type="button" class="free" aria-label="Start a blank sketch" @click="start(freeTask)"><van-icon name="plus"></van-icon></button></div><div class="challenge-list" :class="{compact}"><button v-for="task in shownTasks" :key="task.id" type="button" class="challenge" @click="start(task)"><span class="challenge-glyph" :style="{'--accent':task.tint}"><img v-if="task.id==='whale'" src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-03.webp" alt=""><drawing-glyph v-else-if="task.icon" :kind="task.icon"></drawing-glyph><template v-else>{{task.glyph}}</template></span><span><strong>{{task.title}}</strong><small v-if="!compact">{{task.caption}}</small></span><b>{{task.points}} <span aria-hidden="true">ϟ</span></b><i :class="{done:finishedTask(task.id)}"><van-icon :name="finishedTask(task.id)?'success':'arrow'"></van-icon></i></button></div></section><section v-else-if="page===1" class="scene draw"><header class="draw-header"><button type="button" class="tiny yellow" aria-label="Back to challenges" @click="leaveDrawing"><van-icon name="arrow-left"></van-icon></button><div><img src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-02.webp" alt=""><strong>{{active.draw}}</strong></div><button type="button" class="tiny red" aria-label="Clear canvas" @click="show('clear')"><van-icon name="delete-o"></van-icon></button></header><div class="paper" ref="paper"><div v-if="guide" class="example" :class="{faint:strokes.length>0}"><img v-if="active.id==='whale'" src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-03.webp" alt=""><span v-else>{{active.glyph}}</span><b>{{active.guide}}</b></div><canvas ref="drawing" aria-label="Drawing canvas" @pointerdown="pointerStart" @pointermove="pointerMove" @pointerup="pointerEnd" @pointercancel="pointerEnd" @lostpointercapture="pointerEnd" @lostpointercapture="pointerEnd"></canvas></div><div class="draw-action"><button type="button" class="round-secondary" aria-label="Undo last stroke" :disabled="!strokes.length" @click="undo"><van-icon name="revoke"></van-icon></button><button type="button" class="green-button" :disabled="!previewCanvas&&!hasInk" @click="finish">Transform! <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M10.8 1.5 13 7.9l6.4 2.2-6.4 2.2-2.2 6.4-2.2-6.4-6.4-2.2 6.4-2.2 2.2-6.4m8.7 12.3 1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3 1.3-3.2"/></svg></button><button type="button" class="round-secondary" :aria-pressed="guide" aria-label="Toggle drawing guide" @click="guide=!guide"><van-icon name="eye-o"></van-icon></button></div><p v-if="drawError" class="draw-error" role="alert">{{drawError}}</p><div class="toolbox"><div class="colors" aria-label="Brush colors"><button v-for="item in colors" :key="item.name" type="button" :aria-label="item.name" :aria-pressed="color===item.value&&tool!=='eraser'" :style="{'--swatch':item.value}" @click="chooseColor(item.value)"></button></div><div class="tools" aria-label="Drawing tools"><button v-for="item in tools" :key="item.id" :aria-label="item.label" :aria-pressed="tool===item.id" type="button" @click="tool=item.id"><span :class="'pen '+item.id"></span></button></div></div></section><section v-else-if="page===2" class="scene result"><div class="confetti" aria-hidden="true"><i v-for="(piece,i) in confetti" :key="i" :style="piece"></i></div><header class="draw-header result-top"><button type="button" class="tiny cream" aria-label="Back to gallery" @click="go(3)"><van-icon name="arrow-left"></van-icon></button><h1>Challenge Completed!</h1><button type="button" class="tiny cream" aria-label="Draw this challenge again" @click="start(active,false)"><van-icon name="replay"></van-icon></button></header><article class="reward"><figure class="art-result"><img v-if="!current.strokes.length" src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-04.webp" alt="Painted retro blue-and-coral rocket soaring through starry sky"><canvas v-else ref="transformed" aria-label="Your finished drawing"></canvas><span class="paperclip" aria-hidden="true"></span></figure><div class="stars" aria-hidden="true"><van-icon v-for="i in 3" :key="i" name="star"></van-icon></div><h2>DoodleFox <drawing-glyph kind="trophy"></drawing-glyph></h2><div class="reward-progress"><progress :value="points%40" max="40" aria-label="Experience points"></progress><div><b>Lv {{level}}</b><span>{{points%40}}/40 <strong>· +{{current.points}}</strong></span><small>Lv {{level+1}}</small></div></div><div class="stats"><strong class="gain">+{{current.points}} XP</strong><div><span><drawing-glyph kind="bolt"></drawing-glyph></span><span><b>{{durationLabel(current.elapsed)}}</b><small>Sketch time</small></span></div><div><span><drawing-glyph kind="rainbow"></drawing-glyph></span><span><b>{{usedColors(current)}} {{usedColors(current)===1?'color':'colors'}}</b><small>Palette</small></span></div><div><span><drawing-glyph kind="fire"></drawing-glyph></span><span><b>{{streak}} {{streak===1?'day':'days'}} sketching</b><small>Streak</small></span><b class="coin"><drawing-glyph kind="coin"></drawing-glyph> ×{{current.points}}</b></div></div><div class="reward-footer"><button type="button" aria-label="Share drawing" @click="show('share')"><van-icon name="share-o"></van-icon> Share</button><strong>Out of this world!</strong><img src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-02.webp" alt=""></div></article><i class="pen pencil award-pencil" aria-hidden="true"></i><i class="pen marker award-marker" aria-hidden="true"></i><button type="button" class="black-button result-action" @click="go(0)">Keep Sketching</button></section><section v-else-if="page===3" class="scene gallery"><header><div><small>DoodleFox</small><h1>My sketchbook</h1></div><span class="big-glyph" aria-hidden="true">🎨</span></header><p>{{entries.length}} {{entries.length===1?'sketch':'sketches'}} saved</p><div class="art-grid"><button v-for="entry in entries" :key="entry.id" type="button" @click="openEntry(entry)"><img v-if="!entry.strokes.length" src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-04.webp" alt=""><canvas v-else :data-drawing="entry.id" aria-hidden="true"></canvas><strong>{{entry.title}}</strong><small>{{shortDate(entry.created)}}</small></button></div><button type="button" class="green-button" @click="start(freeTask)">New sketch</button></section><section v-else class="scene ranks"><header><div><small>DoodleFox</small><h1>My progress</h1></div><span class="big-glyph" aria-hidden="true">🏆</span></header><article class="rank-hero"><span>Level {{level}}</span><strong>{{points}} XP</strong><progress :value="points%40" max="40" aria-label="Experience points"></progress></article><div class="rank-list"><p><span>Saved drawings</span><b>{{entries.length}}</b></p><p><span>Drawing streak</span><b>{{streak}} days</b></p><p><span>Challenges finished</span><b>{{new Set(entries.filter(e=>e.task!=='free').map(e=>e.task)).size}}</b></p></div><button type="button" class="green-button" @click="go(3)">Open my artwork</button></section></main><nav v-if="[0,3,4].includes(page)" class="root-tabs" aria-label="Main destinations"><button v-for="tab in tabs" :key="tab.label" :aria-current="tab.page===page?'page':undefined" :aria-label="tab.label" type="button" @click="go(tab.page)"><van-icon :name="tab.icon"></van-icon>{{tab.label}}</button></nav><div class="home-bar" aria-hidden="true"></div><img v-if="page===0" class="peek" src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-02.webp" alt=""><pb-sheet :show="!!sheet" :title="sheetTitle" @update:show="sheet=''" @closed="onSheetClosed"><div v-if="sheet==='clear'" class="sheet-body"><p>Clear all the marks on this page?</p><button type="button" class="black-button" @click="clearDrawing">Clear canvas</button></div><div v-else-if="sheet==='notifications'" class="sheet-body"><p>New drawing ideas are ready in Daily challenges.</p><button type="button" class="green-button" @click="seeChallenges">See challenges</button></div><div v-else-if="sheet==='topics'" class="sheet-body topic-sheet"><button v-for="item in ['All','Space','Pets','Treats','Sky']" :key="item" type="button" :aria-pressed="topic===item" @click="topic=item;sheet=''">{{item}}</button></div><div v-else-if="sheet==='share'" class="sheet-body"><p>{{current.title}}</p><img v-if="!current.strokes.length" class="share-art" src="https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-04.webp" alt="Painted retro blue-and-coral rocket soaring through starry sky"><canvas v-else :ref="renderShare" class="share-art" aria-label="Shareable drawing preview"></canvas><button v-if="canSavePicture" type="button" class="green-button" @click="exportDrawing">Save picture</button></div></pb-sheet></div></div></div></div><script>
const key='doodlefox-gallery-v1';
const draftKey='doodlefox-drafts-v1';
function readDrafts(){
try{
const value=JSON.parse(localStorage.getItem(draftKey));
if(value&&typeof value==='object'&&!Array.isArray(value))return value;
}catch{}
return {};
}
function canDownload(){
if(self===top)return true;
try{
const frame=self.frameElement;
return !!frame&&(!frame.hasAttribute('sandbox')||frame.sandbox.contains('allow-downloads'));
}catch{return false;}
}
const pages=['Home','Draw a Rocket','Challenge Completed','Stars','Ranks'];
const tabs=[{page:0,label:'Home',icon:'wap-home'},{page:3,label:'Stars',icon:'star'},{page:4,label:'Ranks',icon:'bar-chart-o'}];
const drawingGlyph = {
props:['kind'],
template:`<svg class="drawing-glyph" viewBox="0 0 32 32" aria-hidden="true" fill="none"><g v-if="kind==='dog'"><path fill="#bd762d" d="m5 5 9 6-8 11L3 13zm22 0-9 6 8 11 3-9z"/><path fill="#ffca65" d="M7 13a9 9 0 0 1 18 0v7c0 5-4 9-9 9s-9-4-9-9z"/><path fill="#fff4cc" d="M10 21c0-4 4-5 6-2 2-3 6-2 6 2 0 4-3 6-6 6s-6-2-6-6z"/><path fill="#664628" d="M13 19h6l-3 4z"/><circle cx="12" cy="16" r="1.5" fill="#52382c"/><circle cx="20" cy="16" r="1.5" fill="#52382c"/></g><g v-else-if="kind==='car'"><path fill="#357cb7" d="M3 18c0-2 2-4 4-4l4-6h10l5 7c2 0 3 2 3 4v4H3z"/><path fill="#b5e6f6" d="m12 10-3 5h7v-5zm6 0v5h5l-3-5z"/><path d="M4 20h25" stroke="#27618b"/><circle cx="9" cy="23" r="3.5" fill="#27394a"/><circle cx="23" cy="23" r="3.5" fill="#27394a"/><path d="M8 23h2m12 0h2" stroke="#e2eff5" stroke-width="1.5"/></g><g v-else-if="kind==='flowers'"><path d="M15 28c2-7 .2-12-3-16m4 14 8-6" stroke="#508853" stroke-width="1.7" stroke-linecap="round"/><path fill="#64a16d" d="M15 25c-6 0-8-4-8-6 4 0 8 1 8 6Zm2-1c1-7 5-8 9-8-2 5-5 8-9 8Z"/><path fill="#ed9a39" d="M7 7c-3-5 3-8 5-3 3-4 8-1 6 3 5-1 6 5 1 6 1 5-5 6-7 2-4 3-8-1-6-4-5-2-3-6 1-4Z"/><circle cx="12" cy="9" r="3" fill="#ffdf84"/><circle cx="23" cy="11" r="4" fill="#f1c65c"/></g><g v-else-if="kind==='magic'"><path fill="#aa73d0" d="M5 21c0-9 6-14 14-12l4 5 4 9-4 4H10z"/><path fill="#f2cde7" d="m20 13 4-4v7l5 5v5l-5 2-8-4-2-6z"/><path fill="#ffcc6b" d="m22 10 5-6-1 8z"/><circle cx="22" cy="20" r="1.3" fill="#51354d"/><path d="M7 13h5M9.5 10.5v5" stroke="#f1b855" stroke-linecap="round"/></g><g v-else-if="kind==='sparkles'" fill="#efba54"><path d="M12 5c1 5 3 7 8 9-5 2-7 4-8 9-2-5-4-7-9-9 5-2 7-4 9-9Zm11 13c1 3 2 4 5 5-3 1-4 2-5 5-1-3-2-4-5-5 3-1 4-2 5-5Zm2-11 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></g><g v-else-if="kind==='trophy'"><path d="M9 7H3c0 6 3 10 8 10m12-10h6c0 6-3 10-8 10" stroke="#c38032" stroke-width="2.5"/><path fill="#f7b848" d="M8 5h16v6c0 6-3 9-6 10v4h5v3H9v-3h5v-4c-3-1-6-4-6-10z"/><path fill="#fff0a3" d="M12 7h8v3h-8z"/><path fill="#5799bc" d="M8 26h16v4H8z"/></g><path v-else-if="kind==='bolt'" fill="#f3b939" d="M17 2 6 18h9l-1 12 12-17h-9z"/><g v-else-if="kind==='rainbow'" stroke-width="2.6" stroke-linecap="round"><path d="M4 23a12 12 0 0 1 24 0" stroke="#e98062"/><path d="M7 23a9 9 0 0 1 18 0" stroke="#efc255"/><path d="M10 23a6 6 0 0 1 12 0" stroke="#58ac9b"/><path d="M13 23a3 3 0 0 1 6 0" stroke="#7e78b9"/></g><g v-else-if="kind==='fire'"><path fill="#ed9d49" d="M17 3c4 6 3 10 3 13 2 0 4-2 4-4 8 8 3 17-7 17C5 29 1 17 11 10c-1 4 1 7 3 7 2-4 2-9 3-14z"/><path fill="#ffd981" d="M17 16c4 4 6 11 0 11-6 0-6-5 0-11z"/></g><g v-else-if="kind==='coin'"><circle cx="16" cy="16" r="10.5" fill="#f5c465" stroke="#d99c39" stroke-width="2"/><circle cx="16" cy="16" r="6.5" stroke="#fbe2a1" stroke-width="1.5"/></g></svg>`,
};
const topics=[
{name:'Space',icon:'magic',tint:'#c8edf8'},{name:'Pets',icon:'dog',tint:'#ffdfa1'},{name:'Treats',icon:'flowers',tint:'#fbe7ba'},{name:'Sky',icon:'car',tint:'#f2dbfb'},{name:'More',icon:'sparkles',tint:'#ffe9b3'},
];
const tasks=[
{id:'whale',title:'Launch a Space Rocket!',draw:'Draw a Rocket',guide:'Rocket',caption:'Space adventure',topic:'Space',glyph:'🚀',tint:'#ffca66',points:7},
{id:'rainbow',title:'Paint a Rainbow Cake!',draw:'Draw a Rainbow Cake',guide:'Rainbow cake',caption:'Sweet treat',topic:'Treats',glyph:'🎂',icon:'rainbow',tint:'#8edaef',points:10},
{id:'car',title:'Design a Cloud Train!',draw:'Draw a Cloud Train',guide:'Cloud train',caption:'Sky ride',topic:'Sky',glyph:'🚂',icon:'car',tint:'#f6d0dd',points:8},
{id:'daisy',title:'Build a Cozy Treehouse!',draw:'Draw a Treehouse',guide:'Treehouse',caption:'Secret fort',topic:'Treats',glyph:'🏡',icon:'flowers',tint:'#fee5ab',points:6},
{id:'bird',title:'Sketch a Sleepy Fox!',draw:'Draw a Sleepy Fox',guide:'Sleepy fox',caption:'Pets',topic:'Pets',glyph:'🦊',tint:'#c0e5bc',points:6},
];
const freeTask={id:'free',title:'Free sketch',draw:'Free sketch',guide:'',glyph:'',points:3};
const tools=[
{id:'brush',label:'Paint brush',width:13},{id:'pencil',label:'Pencil',width:3},{id:'marker',label:'Marker',width:8},{id:'eraser',label:'Eraser',width:26},
];
const colors=[
{name:'Ink',value:'#262624'},{name:'Sky',value:'#54bade'},{name:'Pink',value:'#f598b4'},{name:'Lilac',value:'#aa7ded'},
{name:'Cream',value:'#f2e8d4'},{name:'Pine',value:'#13846a'},{name:'Lime',value:'#a7db8f'},{name:'Red',value:'#ed452a'},
{name:'Orange',value:'#fa701b'},{name:'Honey',value:'#f5b51c'},
];
const confetti=Array.from({length:27},(_,i)=>({'--x':(i*37%101)+'%','--y':(i*17%97)+'%','--r':(i*37%170)+'deg','--c':['#14a969','#32afd6','#f6674c','#ffe47f'][i%4]}));
const sample=(task,points,hours)=>({id:'sample-'+task.id,task:task.id,title:task.draw,strokes:[],points,elapsed:180,created:Date.now()-hours*3600e3});
const demoResult={...sample(tasks[0],5,0),id:'showcase'};
function pastNoon(days){
const date=new Date();
date.setDate(date.getDate()-days);date.setHours(12,0,0,0);
return +date;
}
const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const dayKey=date=>{
const d=new Date(date);
return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
};
function read(){
try{
const saved=JSON.parse(localStorage.getItem(key));
if(Array.isArray(saved))return saved;
}catch{}
const rainbow={...sample(tasks[1],6,49),created:pastNoon(2)};
rainbow.strokes=['#ed452a','#fa701b','#f5b51c','#a7db8f','#54bade','#aa7ded'].map((color,i)=>({
mode:'brush',color,width:13,points:Array.from({length:26},(_,n)=>{
const radius=.34-i*.04,theta=Math.PI-n*Math.PI/25;
return [.5+Math.cos(theta)*radius,.65-Math.sin(theta)*radius];
}),
}));
return [{...sample(tasks[0],7,26),created:pastNoon(1)},rainbow];
}
function paint(ctx,lines,w,h){
ctx.clearRect(0,0,w,h);
for(const line of lines){
const points=line.points;
if(!points.length)continue;
ctx.globalCompositeOperation=line.mode==='eraser'?'destination-out':'source-over';
ctx.strokeStyle=line.color;
ctx.lineWidth=line.width*w/360;
ctx.lineCap='round'; ctx.lineJoin='round';
ctx.beginPath();ctx.moveTo(points[0][0]*w,points[0][1]*h);
if(points.length===1)ctx.lineTo(points[0][0]*w+.05,points[0][1]*h+.05);
for(const [x,y] of points.slice(1))ctx.lineTo(x*w,y*h);
ctx.stroke();
}
ctx.globalCompositeOperation='source-over';
}
function size(canvas,ratio=2){
const {width,height}=canvas.getBoundingClientRect();
const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio));
if(canvas.width!==w)canvas.width=w;
if(canvas.height!==h)canvas.height=h;
return canvas;
}
function fixed(n){return Math.round(Math.min(1,Math.max(0,n))*1000)/1000;}
function hasVisibleInk(canvas){
if(!canvas)return false;
const {width,height}=canvas;
const pixels=canvas.getContext('2d').getImageData(0,0,width,height).data;
for(let i=3;i<pixels.length;i+=4){
if(pixels[i]>24)return true;
}
return false;
}
const paperColors={
whale:['#d4f8fc','#429acb','#c4eff7','#86dce9','#ffc4ac'],
rainbow:['#fff6d6','#d8bdf3','#fffdf2','#f8d77b','#fff0ba'],
car:['#ffecdc','#8acfea','#fff6df','#ffcf8d','#ffe78e'],
daisy:['#ecf7c9','#89c594','#ffffe5','#fff39b','#ecd6ad'],
bird:['#f8e6ce','#9ecedb','#fbf9ed','#fbe28a','#f8c39d'],
free:['#fcf5e6','#afe0ef','#fff9eb','#bce6ef','#e3bfe5'],
};
const lightSpecks=[[.12,.18,.023],[.21,.29,.014],[.82,.15,.03],[.9,.31,.022],[.08,.67,.021],[.89,.65,.022],[.75,.72,.014],[.18,.8,.022],[.7,.24,.01]];
function shoreLeaves(ctx,w,h,x,y,length,direction,color){
ctx.strokeStyle=color;
ctx.lineWidth=w*.012;
ctx.lineCap='round';
ctx.beginPath();
ctx.moveTo(x*w,y*h);
ctx.quadraticCurveTo((x+direction*.028)*w,(y-length*.55)*h,(x+direction*.007)*w,(y-length)*h);
for(const tip of [.3,.54,.73]){
const base=y-tip*length;
ctx.moveTo((x+direction*.014)*w,base*h);
ctx.quadraticCurveTo((x-direction*.026)*w,(base-length*.07)*h,(x-direction*.044)*w,(base-length*.24)*h);
ctx.moveTo((x+direction*.014)*w,base*h);
ctx.quadraticCurveTo((x+direction*.045)*w,(base-length*.08)*h,(x+direction*.057)*w,(base-length*.2)*h);
}
ctx.stroke();
}
function paintFinished(canvas,entry){
const {width:w,height:h}=canvas,ctx=canvas.getContext('2d');
const [light,deep,bubbles,leaves,coral]=paperColors[entry.task]||paperColors.free;
const sky=ctx.createLinearGradient(0,0,w,h);
sky.addColorStop(0,light);sky.addColorStop(1,deep);
ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
ctx.globalAlpha=.32;
ctx.fillStyle=bubbles;
ctx.beginPath();
ctx.ellipse(w*.48,h*.38,w*.5,h*.27,-.2,0,Math.PI*2);
ctx.fill();
ctx.globalAlpha=.68;
ctx.strokeStyle=bubbles;
ctx.lineWidth=w*.006;
for(const [x,y,r] of lightSpecks){
ctx.beginPath();ctx.arc(w*x,h*y,w*r,0,Math.PI*2);ctx.stroke();
}
shoreLeaves(ctx,w,h,.14,1,.29,-1,coral);
shoreLeaves(ctx,w,h,.215,1,.17,1,leaves);
shoreLeaves(ctx,w,h,.85,1,.30,1,leaves);
shoreLeaves(ctx,w,h,.96,1,.19,-1,coral);
ctx.globalAlpha=1;
const layer=document.createElement('canvas');
layer.width=w;layer.height=h;
paint(layer.getContext('2d'),entry.strokes,w,h);
ctx.drawImage(layer,0,0);
}
const app=Vue.createApp({
data(){
return {pages,tabs,tools,colors,topics,tasks,freeTask,confetti,page:0,topic:'All',compact:false,sheet:'',active:tasks[0],
entries:read(),drafts:readDrafts(),spent:0,color:colors[1].value,tool:'marker',guide:true,strokes:[],current:demoResult,pointer:null,started:0,previewCanvas:false,hasInk:false,drawError:'',focusChallenges:false,canSavePicture:canDownload()};
},
computed:{
shownTasks(){return this.topic==='All'?tasks:tasks.filter(item=>item.topic===this.topic);},
points(){return this.entries.reduce((sum,e)=>sum+e.points,0)+(this.page===2&&this.current.id==='showcase'?5:0);},
level(){return 1+Math.floor(this.points/40);},
streak(){
const dates=new Set(this.entries.map(e=>dayKey(e.created)));
let start=new Date();
if(!dates.has(dayKey(start)))start.setDate(start.getDate()-1);
let count=0;
while(dates.has(dayKey(start))){count++;start.setDate(start.getDate()-1);}
return count+(this.page===2&&this.current.id==='showcase'?1:0);
},
sheetTitle(){return {clear:'Clear canvas?',notifications:'Notifications',topics:'Drawing topics',share:'Share drawing'}[this.sheet]||'';},
},
methods:{
persist(entries){try{localStorage.setItem(key,JSON.stringify(entries));return true;}catch{return false;}},
go(page){
this.page=page;this.sheet='';this.pointer=null;
this.$nextTick(()=>{
this.$refs.view.scrollTop=0;
if(page===1)this.renderDraft();
if(page===2&&this.$refs.transformed)paintFinished(size(this.$refs.transformed),this.current);
if(page===3)this.renderGallery();
});
},
jump(page){
if(page===1){this.start(tasks[0],false);this.previewCanvas=true;return;}
if(page===2){this.active=tasks[0];this.current=demoResult;}
this.go(page);
},
show(sheet){this.sheet=sheet;},
seeChallenges(){this.topic='All';this.focusChallenges=true;this.sheet='';},
onSheetClosed(){
if(!this.focusChallenges)return;
this.focusChallenges=false;
const heading=this.$refs.challengeHeader;
if(!heading)return;
heading.scrollIntoView({block:'nearest'});
heading.focus({preventScroll:true});
},
start(task,restore=true){
const draft=restore?this.drafts[task.id]:null;
this.previewCanvas=false;this.drawError='';this.active=task;this.guide=draft?.guide??task.id!=='free';
this.strokes=JSON.parse(JSON.stringify(draft?.strokes||[]));
this.color=draft?.color||colors[1].value;this.tool=draft?.tool||'marker';
this.spent=draft?.spent||0;this.started=Date.now();this.hasInk=false;
if(this.page!==1)this.go(1);
this.$nextTick(()=>{this.renderDraft();this.hasInk=hasVisibleInk(this.$refs.drawing);});
},
leaveDrawing(){this.saveDraft();this.go(0);},
persistDrafts(){try{localStorage.setItem(draftKey,JSON.stringify(this.drafts));}catch{}},
saveDraft(){
if(this.previewCanvas)return;
if(this.strokes.length){
this.drafts[this.active.id]={strokes:JSON.parse(JSON.stringify(this.strokes)),guide:this.guide,color:this.color,tool:this.tool,spent:this.spent+Date.now()-this.started};
}else delete this.drafts[this.active.id];
this.persistDrafts();
},
pickTopic(name){if(name==='More')this.show('topics');else this.topic=this.topic===name?'All':name;},
finishedTask(id){return this.entries.some(e=>e.task===id);},
chooseColor(value){this.color=value;if(this.tool==='eraser')this.tool='marker';},
point(event){
const {left,top,width,height}=event.currentTarget.getBoundingClientRect();
return [fixed((event.clientX-left)/width),fixed((event.clientY-top)/height)];
},
pointerStart(event){
if(this.pointer!==null||event.button>0||this.strokes.length>=120)return;
this.previewCanvas=false;this.drawError='';
this.pointer=event.pointerId;
event.currentTarget.setPointerCapture(event.pointerId);
this.strokes.push({mode:this.tool,color:this.color,width:tools.find(t=>t.id===this.tool).width,points:[this.point(event)]});
this.renderDraft();
if(this.tool!=='eraser')this.hasInk=true;
},
pointerMove(event){
if(this.pointer!==event.pointerId)return;
const line=this.strokes.at(-1);
if(line.points.length>=450)return;
const point=this.point(event);
const prev=line.points.at(-1);
if(prev[0]===point[0]&&prev[1]===point[1])return;
line.points.push(point);this.renderDraft();
},
pointerEnd(event){
if(this.pointer!==event.pointerId)return;
if(event.type==='pointerup')this.pointerMove(event);
this.pointer=null;
this.hasInk=hasVisibleInk(this.$refs.drawing);
this.saveDraft();
},
undo(){
this.strokes.pop();
this.renderDraft();
this.hasInk=hasVisibleInk(this.$refs.drawing);
this.saveDraft();
},
clearDrawing(){this.previewCanvas=false;this.drawError='';this.strokes=[];this.hasInk=false;this.sheet='';this.renderDraft();this.saveDraft();},
renderDraft(){
const target=this.$refs.drawing;
if(target){
const canvas=size(target);
paint(canvas.getContext('2d'),this.strokes,canvas.width,canvas.height);
}
},
renderGallery(){
const byId=new Map(this.entries.map(entry=>[entry.id,entry]));
for(const tile of this.$refs.view.querySelectorAll('[data-drawing]')){
const entry=byId.get(tile.dataset.drawing);
if(entry)paintFinished(size(tile),entry);
}
},
finish(){
if(this.page!==1)return;
if(this.previewCanvas){this.previewCanvas=false;this.current=demoResult;this.go(2);return;}
if(!this.hasInk||!hasVisibleInk(this.$refs.drawing))return;
const now=Date.now();
const already=this.entries.some(e=>e.task===this.active.id&&dayKey(e.created)===dayKey(now));
const entry={id:uid(),task:this.active.id,title:this.active.draw,points:already?0:this.active.points,elapsed:Math.max(1,Math.round((this.spent+now-this.started)/1000)),created:now,strokes:JSON.parse(JSON.stringify(this.strokes))};
const next=[entry,...this.entries].slice(0,60);
if(!this.persist(next)&&self===top){this.drawError='Could not save your drawing. Try again.';return;}
this.drawError='';this.entries=next;
delete this.drafts[this.active.id];this.persistDrafts();
this.current=entry;this.go(2);
},
openEntry(entry){this.current=entry;this.active=tasks.find(item=>item.id===entry.task)||freeTask;this.go(2);},
durationLabel(seconds){return seconds<60?seconds+' sec':Math.round(seconds/60)+' min';},
usedColors(drawing){return drawing.strokes.length?new Set(drawing.strokes.filter(line=>line.mode!=='eraser').map(line=>line.color)).size:3;},
shortDate(created){return new Intl.DateTimeFormat('en',{month:'short',day:'numeric'}).format(created);},
renderShare(tile){
if(!tile)return;
requestAnimationFrame(()=>{
if(tile.isConnected)paintFinished(size(tile),this.current);
});
},
exportDrawing(){
if(!this.current.strokes.length){
const a=document.createElement('a');a.href='https://pickbits.mayplay.app/template-assets/st-a7b5676c-d602-4b85-b598-ab722d7b777c/slot-04.webp';a.download='little-artist.webp';a.click();this.sheet='';return;
}
const canvas=document.createElement('canvas');
canvas.width=720;canvas.height=720;
paintFinished(canvas,this.current);
canvas.toBlob(blob=>{
if(!blob)return;
const url=URL.createObjectURL(blob),a=document.createElement('a');
a.download='little-artist.png';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
});
this.sheet='';
},
},
mounted(){
const i=Number(new URLSearchParams(location.search).get('screen'));
if(Number.isInteger(i)&&i>0&&i<pages.length)this.jump(i);
},
});
if(self!==top||new URLSearchParams(location.search).get('embed')==='1'||innerWidth<=480)document.body.classList.add('is-embed');
app.component('drawing-glyph',drawingGlyph).use(PickbitsUI).mount('#app');
</script><script>
(() => {
const route = new URLSearchParams(location.search).get('reviewScreen');
if (!["0", "1", "2"].includes(route)) return;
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
</script></body></html>
```
