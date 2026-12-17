export const css = `
:root{color-scheme:dark;--bg:#141419;--fg:#f7f7f7;--muted:#c5c5c6;--border:#363641;--field:#262730;--hover:#343641;--panel:#1c1d25;--brand:#f7a132;--accent:#91bce2;--primary:#aa5809;--good:#94c89f;--warning:#f3bb72;--bad:#ff8580;--shadow:#0005}
:root.light{color-scheme:light;--panel:#eeeef1;--bg:#fafafa;--fg:#242424;--muted:#666;--border:#ddd;--field:#fff;--hover:#eaeaea;--accent:#276597;--primary:#346999;--good:#267340;--warning:#995500;--bad:#be3229;--shadow:#0001}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--fg);font:12px/1.5 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{padding-bottom:35px}
svg{flex:none}
.high{color:#f7931e}.medium{color:#ffca55}.low{color:#81adff}
header{padding:10px 13px;position:sticky;top:0;background:var(--bg);z-index:3;border-bottom:1px solid var(--border)}
header strong{letter-spacing:-.4px;font-size:14px}
strong,b{font-weight:550}
.row,summary,button,.branches span{display:flex;align-items:center;gap:7px}
.wrap{flex-wrap:wrap}
.grow{flex:1}
input,button,select,textarea{font:inherit;color:inherit;background:none;border:0;border-radius:4px}
button,summary,select{cursor:pointer}
button{padding:4px 6px;justify-content:center;font-size:11px}
button:disabled{opacity:.5;cursor:default}
button:not(:disabled):hover,summary:hover{background:var(--hover)}
:focus-visible{outline:1px solid var(--accent);outline-offset:1px}
button:active:not(:disabled){opacity:.8}
.link{color:var(--accent)}
.outline{border:1px solid color-mix(in srgb,var(--accent) 50%,transparent);font-weight:500}
.primary{color:#fff;background:var(--primary);padding:6px 10px;font-size:12px;font-weight:550;box-shadow:0 1px 2px var(--shadow),inset 0 1px #ffffff18}
.primary:not(:disabled):hover{background:var(--primary);filter:brightness(1.15)}
.full{width:100%;height:34px}
.play{font-size:16px}
summary{list-style:none;user-select:none}
summary::-webkit-details-marker{display:none}
summary svg{color:var(--muted)}
.section{border-bottom:1px solid var(--border)}
.section>summary{font-weight:600;padding:6px 10px;gap:5px}
.section[open]>summary>svg,.status details[open]>summary>svg,.file[open]>summary>svg:last-child{transform:rotate(90deg)}
.account{padding:8px 12px 12px;border-bottom:1px solid var(--border)}
.account strong,.meta,.excerpt,code,.branches b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.avatar{width:26px;height:26px;border-radius:50%;background:#e8dace;color:#663c25;display:grid;place-items:center;font-weight:650}
.meta,.muted,.count,label{color:var(--muted);font-size:11px}
.count{font-weight:400;padding-left:3px}
.controls,.source,.status{display:grid;gap:10px;padding:10px 13px}
.branches{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.branches span{color:var(--fg);height:23px;font-size:12px}
.branches input{width:100%;padding:2px 0}
.branches input:hover{background:var(--hover)}
label.row{white-space:nowrap}
select,textarea{display:block;width:100%;background:var(--field);padding:6px 8px;color:var(--fg);border:1px solid var(--border);font-size:12px}
label select{flex:1}
textarea{resize:vertical}
.tools button,.mr{padding:2px 0;justify-content:start}
.tools{color:var(--muted)}
.source{padding-top:3px;gap:4px}
.status{font-size:11px;gap:5px;border-bottom:1px solid var(--border);color:var(--muted)}
.status>.row svg{color:var(--good)}
.status summary{padding:2px 0}
aside{background:var(--hover);border:1px solid var(--border);border-radius:6px;box-shadow:0 3px 10px var(--shadow);padding:10px;display:grid;gap:8px;max-height:330px;overflow:auto}
aside .row{justify-content:end}
.fix{margin:8px 12px}
.fixes{padding:10px 13px 3px}
.file>summary{padding:6px 13px;background:color-mix(in srgb,var(--field) 45%,transparent);font-size:11px}
code{font:11px/1.6 ui-monospace,Menlo,monospace}
.finding{margin:0 12px;border-bottom:1px solid var(--border)}
.finding:last-child{border-bottom:none}
.finding summary{align-items:flex-start;padding:9px 2px 10px;gap:9px}
.finding[open] .excerpt{display:none}
.finding .meta,.excerpt{margin-top:3px}
.excerpt{color:var(--muted);font-size:11px}
.severity{display:flex;padding-top:2px}
.severity svg{color:inherit}
.major{color:var(--warning)}
.minor{color:#c9aa59}
:root.light .minor{color:#866400}
.critical,.error{color:var(--bad)}
.detail{padding:0 4px 12px 26px;display:grid;gap:7px}
.prose{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6;user-select:text}
.reply{padding:7px 10px;border-left:2px solid var(--primary);color:var(--muted)}
p{margin:8px 13px;overflow-wrap:anywhere}
@media(prefers-reduced-motion:no-preference){button,summary,summary svg{transition:background-color .12s,transform .12s}}
main{min-height:100vh;background:var(--bg);overflow-wrap:anywhere}
:root:not(.light) .warm{--bg:#131211;--panel:#1b1918;--border:#383532;--field:#252222;--hover:#343130}
header{background:var(--panel);padding:9px 12px}
header .meta{font-size:12px;max-width:35%}
.org,.branch,.priority,.opened,.risk{display:inline-flex;align-items:center;gap:6px;border-radius:7px;font-size:11px;padding:2px 7px}
.org{background:#563222;color:#ffa371;padding:2px 4px}
nav{display:flex;border-bottom:1px solid var(--border);padding:0 10px;gap:4px;justify-content:space-around;background:var(--bg)}
button,select{border-radius:7px}
nav button{font-size:12px;color:var(--muted);padding:10px 6px;flex:1;border-radius:0;border-bottom:2px solid transparent;white-space:nowrap}
nav .active{color:var(--fg);border-color:var(--brand)}
.dash,.overview{padding:12px;display:grid;gap:12px}
.search{display:flex;border-radius:9px;border:1px solid var(--border);padding:6px 10px;background:var(--panel);flex:1;color:var(--fg);font-size:12px;width:100%}
.search input{flex:1}
.filters select{width:38%;max-width:195px}
.views{display:flex;gap:3px;justify-content:space-between;margin-bottom:9px;flex-wrap:wrap}
.views button{gap:4px;color:var(--muted);padding:5px;font-size:10.5px}
.selected,.views .selected,.views span,.sub{background:var(--field);color:var(--fg)}
.views span{padding:0 5px;background:var(--hover);border-radius:5px}
.lane{padding:8px;border-radius:11px;background:var(--panel);display:grid;gap:8px}
.lanehead{padding:5px 6px 9px;font-size:11px;color:var(--muted)}
.lanehead strong{display:block;font-size:13px;color:var(--fg);margin-bottom:3px}
.branch{background:#393945;color:#c3baf4;border:1px solid #635f7b}
.ticket,.tile{background:var(--field);border:1px solid var(--border);border-radius:14px;overflow:hidden;padding:12px}
.ticket{padding:10px 11px 0;--tone:#98999b}
.ticket:hover{background:var(--hover);border-color:#636363}
.p1{--tone:#ff6b67}.p2{--tone:#ffbd25}
.priority{border-radius:18px;color:var(--muted);border:1px solid #555658;background:#ffffff06}
.priority:before,.legend i{content:"";width:6px;height:6px;background:var(--tone);border-radius:50%}
.p2 .priority,.p1 .priority{color:var(--tone);background:color-mix(in srgb,var(--tone) 8%,transparent);border-color:color-mix(in srgb,var(--tone) 25%,transparent)}
.light .p2{--tone:#915200}
.face{width:24px;height:24px;display:grid;place-items:center;background:#808183;color:#fff;font-size:10px;border-radius:50%;flex-shrink:0}
.small{width:21px;height:21px}
.story,.event{display:grid;text-align:left;justify-content:stretch;width:100%;padding:9px 0 12px;gap:7px;font-size:11.5px}
.story strong,.desc{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.story strong{font-size:13px;line-height:1.4}
.desc{border-left:1px solid color-mix(in srgb,var(--tone,#888) 36%,transparent);padding-left:8px;line-height:1.5}
.data,.foot,.event{color:var(--muted);font-size:11px}
.data{flex-wrap:wrap;gap:5px;text-align:left}
.foot{border-radius:0;width:calc(100% + 22px);margin:0 -11px;border-top:1px solid var(--border);padding:10px 11px;justify-content:start}
.detailhead{padding:10px 12px;background:var(--panel)}
h3{font-size:14px;font-weight:590;margin:0}
.detailhead h3{margin:7px 0}
.opened{color:#38dd95;background:#112f21}
.warm .tile{border-radius:10px;background:var(--panel);display:grid;gap:10px}
.sub{padding:6px 9px;border:1px solid var(--border)}
.risk{color:#edb958;background:#47361d}
.scale,.bar{display:flex;gap:4px}
.scale div,.bar{height:6px;border-radius:5px;flex:1;background:var(--hover);overflow:hidden}
.scale .lit{background:#f2b94f}
.event{border-bottom:1px solid var(--border);padding:7px}
.metrics{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
.number{text-align:center;font-size:22px;font-weight:560;padding:12px 0 4px}
.chart{margin:18px 0 7px;gap:18px}
.ring{width:39%;border-radius:50%;aspect-ratio:1;display:grid;place-items:center}
.ring b{width:74%;border-radius:50%;aspect-ratio:1;display:grid;place-items:center;background:var(--field);font-size:20px}
.legend{font-size:11px;text-transform:capitalize;padding:4px 0}
.meter{display:grid;gap:7px}
.compact{padding:12px;border-bottom:1px solid var(--border)}
.bar div{background:#48ddb0}
.lines>.row{border-bottom:2px solid var(--border);margin-bottom:10px}.lines h3{font-size:16px;padding:4px 0 7px;position:relative}.lines h3:after{content:"";position:absolute;bottom:-2px;height:2px;background:var(--fg);width:155px;left:0}.lines .meter{gap:10px;border-radius:9px;border-color:#80859777}.lines .bar{height:8px;background:#8886}.lines strong{font-size:13px}.period{padding-top:8px;border-top:1px solid var(--border)}
.daily{height:115px;display:flex;gap:2px;margin:12px 0 5px;background:repeating-linear-gradient(0deg,var(--border),transparent 1px,transparent 25%)}
.daily>div{flex:1;display:flex;justify-content:end;flex-direction:column}
.daily>div div:first-child,.daily>div div:first-child[style*="height: 0%"]+div{border-radius:3px 3px 0 0}
.log>div,.log summary{padding:8px 2px;border-bottom:1px solid var(--border)}
.log>div{font-size:11px;color:var(--muted)}
.tree{max-height:158px;overflow:auto}
.tree button{width:100%;text-align:left}
.diff{margin:0;font:11px/1.65 ui-monospace,monospace;overflow:auto;max-height:48vh;user-select:text;background:var(--panel)}
.diff div{min-width:100%;width:max-content;padding-right:8px}
.diff span{display:inline-block;text-align:right;width:36px;color:var(--muted);border-right:1px solid var(--border);padding-right:4px}
.add{background:#1d9b5433}.del{background:#b22c2540}.hunk{color:var(--accent)}
@media(max-width:380px){.dash{padding:8px}.lane{padding:5px}.views button{font-size:10px;padding:4px 2px}.data{font-size:10px}nav button{font-size:11px;padding:9px 2px}.chart{gap:8px}}
@media(min-width:670px){.board{display:grid;grid-template-columns:175px 1fr;gap:16px}.views{display:block}.views button{width:100%;justify-content:space-between;font-size:12px;padding:9px}.metrics{grid-template-columns:repeat(4,1fr)}.chart{max-width:420px}.lane,.overview{max-width:800px}.overview{margin:auto}.ring{max-width:160px}}
.sour{--brand:#ffa13d;--primary:#ffa13d;color:var(--fg);font:12px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;min-height:100vh}
.paper{color-scheme:light;--bg:#fff;--fg:#18181b;--muted:#646e80;--panel:#f2f2f5;--field:white;--border:#d7dbe1;--hover:#f5f6f8;--accent:#82500a;--good:#027852;--warning:#865000;--bad:#b62236;--shadow:#12171f14}
.darkdocs{color-scheme:dark;--bg:#1a1a1f;--fg:#eee;--muted:#c3c3cd;--panel:#23232a;--field:#2a2a30;--border:#44444e;--hover:#393939;--accent:#fbc76f;--primary:#f5a623}
.sour header{background:var(--bg);padding:11px 14px}
.sour header strong{font-size:18px;letter-spacing:-.7px;font-weight:720}
.sour nav{gap:0;padding:0 12px}
.sour nav button{font-size:12px;gap:5px;font-weight:550;padding:10px 3px}
.sour nav:has(button:nth-child(5)) button{padding:10px 1px;flex:auto;font-size:clamp(10px,2.88vw,12px)}
.sour nav:has(button:nth-child(5)) svg{display:none}
.sour .cmd .modes{background:var(--panel);border-radius:24px;padding:3px}
.sour .cmd .modes button{flex:1;border-radius:24px;padding:6px}
.sour .cmd .modes [aria-pressed=true]{color:#191919;background:var(--brand)}
.cmd .plans{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin:12px 0 8px}
.cmd .plans div{display:grid;text-align:center;background:var(--panel);border-radius:6px;padding:6px 0}
.cmd .plans .muted{font-size:10px}
.cmd .plans b{font-size:14px}
.cmd .explain{border-top:1px solid var(--border);padding:9px 0}
.cmd summary:before{content:'›';color:var(--brand);font-size:18px}
.cmd details[open] summary:before{transform:rotate(90deg)}
.cmd .cmdrows{border:1px solid var(--border);border-radius:10px;overflow:hidden}
.cmd .cmdrow{padding:12px;display:grid;gap:5px}
.cmd .cmdrow+.cmdrow{border-top:1px solid var(--border)}
.cmd code{font-size:12px;white-space:normal;overflow-wrap:anywhere;user-select:text}
.cmd .kind{color:var(--warning);font-size:11px}
.cmd .sub{padding:5px 12px}
.sour nav button.active{border-color:var(--fg);font-weight:670}
.sour .overview,.sour .dash{padding:16px 14px;gap:12px}
.sour strong,.sour b{font-weight:620}
.sour .tile,.sour .finding{border-radius:9px;background:var(--field);border:1px solid color-mix(in srgb,var(--border) 75%,var(--muted))}
.sour .finding{margin:7px 10px;padding:4px 10px}
.sour .primary,.sour .primary:hover{color:#18181b;box-shadow:none}
.sour .sub,.sour select,.sour .search,.switch{border:1px solid color-mix(in srgb,var(--border) 65%,var(--muted));border-radius:22px;background:var(--panel);font-weight:550;color:var(--fg);font-size:11.5px;padding:7px 10px}
.sour .search{font-weight:400}
.sour .lines{display:grid;gap:10px}
.sour .lines>.row{margin:0}
.sour h2{margin:0;font-size:18px;letter-spacing:-.45px}
.sour h3{font-weight:650}
.sour input::placeholder{color:var(--muted)}
.smallring{width:62px;aspect-ratio:1;border-radius:100%;display:grid;place-items:center;margin:1px 8px 1px 0}
.smallring b{width:82%;aspect-ratio:1;display:grid;place-items:center;border-radius:100%;background:var(--field);font-size:16px}
.split,.kpis{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.split button{font-size:12px;justify-content:start}
.split button.selected{outline:1px solid var(--brand)}
.split i,.counts i{width:8px;height:8px;border-radius:50%}
.kpis{grid-template-columns:repeat(3,1fr)}
.kpis .tile{padding:10px 6px;display:grid;gap:6px;text-align:center}
.kpis .row{justify-content:center;gap:4px}
.kpis .row b{display:grid;place-items:center;width:21px;height:21px;border-radius:100%;color:white;font-size:17px;line-height:1}
.switch{justify-content:space-between;cursor:pointer}
.switch input{appearance:none;margin:0;padding:2px;width:33px;background:var(--field);border:1px solid #a1a4ac;border-radius:20px;cursor:pointer}
.switch input:after{content:"";display:block;width:13px;height:13px;border-radius:100%;background:#a1a4ac}
.switch input:checked{border-color:var(--brand)}
.switch input:checked:after{background:var(--brand);margin-left:auto}
.issueList,.sour .lane{border:1px solid var(--border);border-radius:8px;overflow:hidden}
.titles{padding:9px 12px;background:var(--panel);font-size:11px;font-weight:600;color:var(--muted)}
.issue,.sour .ticket{padding:11px 10px;width:100%;text-align:left;font-size:12px;background:var(--bg);border-radius:0;border:none;border-top:1px solid var(--border)}
.issue .meta{margin-top:3px}
.badge{display:inline-flex;align-items:center;gap:5px;background:color-mix(in srgb,var(--tone) 16%,var(--bg));color:var(--fg);border-radius:6px;padding:4px 7px;font-size:11px;white-space:nowrap}
.badge:before{content:"";width:7px;height:7px;display:block;border-radius:100%;background:var(--tone)}
.location{font:11px/1.6 ui-monospace,monospace;user-select:text;background:var(--panel);padding:8px;border-radius:5px}
.sour .lane{background:var(--bg);gap:0;padding:0}
.sour .lanehead{background:var(--panel);padding:10px 12px}
.sour .ticket{display:flex;align-items:center}
.sour .story{padding:0;gap:4px;flex:1}
.sour .story strong{font-size:12.5px}
.sour .story .desc{color:var(--muted);border:0;padding:0}
.sour .views .selected{background:var(--panel);font-weight:600}
.sour .views span{background:var(--border)}
.sour .views button{font-size:11px}
.sour .counts{display:flex;align-items:center;gap:4px}
.sour .counts i{margin-left:5px}
.sour .selected{background:var(--panel)}
.sour .high,.sour .medium{color:var(--warning)}
@media(max-width:370px){.sour nav svg{display:none}.sour nav button{font-size:11px}.sour .overview{padding:10px}.kpis .row{flex-direction:column}.split button{font-size:11px;padding:2px}.smallring{width:48px}.sour .views button{font-size:10px}}
`
