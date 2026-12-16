const skills = [
  ["01","產業邊界與利潤池拆解","共同診斷","拆解核心營收來源、找出利潤池與市場邊界","拆解目標商品的核心賺錢來源（池 A、池 B...），界定各池市場規模與競爭版圖。","強制閘門（確認邊界與年份）"],
  ["02","HHI 市場集中度計算","共同診斷","計算各池市占集中度、找出產業競爭程度","依前 3 年完整結算數據計算各池市占率、CR3 與 HHI 區間，判讀寡占或競爭類型。","強制閘門（確認市占與結構）"],
  ["03","外部環境掃描 (PESTEL/五力)","共同診斷","掃描產業外部環境、萃取機會 (O) 與威脅 (T)","掃描總體趨勢與各池五力議價結構，將具因果證據的機會 (O) 與威脅 (T) 封裝存檔。","步驟停頓（引導進入 Step 04）"],
  ["04","策略群組分析","共同診斷","鎖定直接競爭對手、評估移動障礙與攻防","從「垂直整合、產品廣度、國際化」3 選 2 劃分群組，繪製二維策略群組圖並鎖定 Benchmark。","步驟停頓（確認比較基準）"],
  ["05","價值鏈與 VRIO 護城河","共同診斷","盤點內部核心能力、找出持續性競爭優勢 (S / W)","盤點支援與主要活動（跨池必拆），逐一過 VRIO 檢驗並繪製價值鏈總覽圖，篩選 S/W。","步驟停頓（引導彙整 SWOT）"],
  ["06","SWOT 整合分析","共同診斷｜分流閘門","統整內外部所有資料、依市場現況分流策略路徑","彙整 S/W/O/T 並按「池 A → 池 B → 全池」排序編號，繪製 SWOT 四象限總覽圖。","分流閘門（選路徑 A 或路徑 B）"],
  ["07B","ADDING 價值計分卡（路徑 B）","路徑 B 專屬","量化評估為什麼要去海外的六大經濟價值","以 -2 至 +2 分量化評估六大經濟價值構面，執行無證據給 0 分與 Go / No-Go 閘門。","條件閘門（No-Go 時停下詢問）"],
  ["07","IR 整合－回應方格","路徑 A & B 共通","決定全球整合與在地回應的四象限營運策略","評估全球整合壓力 (I) 與當地回應壓力 (R)，判定全球標準化、跨國、國際複製或多國本土化。","路徑 A 停頓 / 路徑 B 自動串接"],
  ["07B-1","海外進入模式選擇（路徑 B）","路徑 B 專屬","評比六大進入載體與文化防火牆、決定如何進入","預先鎖定權重，以 1–5 分量化評比出口、授權、聯盟、JV、M&A、WOS 六大進入模式與防火牆。","步驟停頓（定調進入載體）"],
  ["08","TOWS 策略矩陣與路線圖","路徑 A & B 共通","嚴格溯源配對內外因子、產出短中長期建議","嚴格溯源配對 SO/ST/WO/WT，以 1–3 分排程（短期上限 5 項），繪製矩陣圖與執行路線圖。","步驟停頓（引導轉譯 KPI）"],
  ["09","BSC 平衡計分卡","路徑 A & B 共通","建立四大構面策略地圖與錨定 KPI 指標","透過因果鏈轉譯四大構面行動與領先／落後 KPI，錨定目標值並繪製策略地圖與衡量矩陣。","步驟停頓（準備生成計畫書）"],
  ["10","兩頁式 A4 執行計畫書","最終交付","自動對齊全管線數據、匯出董事會 Word 檔","自動對齊全管線數據，生成 MBB 顧問風格《兩頁式 A4 具體執行計畫書》Word 檔 (.docx)。","最終交付（下載 Word 檔案）"]
];
const nodes = [
  ["01","產業界定","拆解核心營收來源、找出利潤池與市場邊界"],
  ["02","HHI 市場集中度","計算各池市占集中度、找出產業競爭程度"],
  ["03","PEST & 五力分析","掃描產業外部環境"],
  ["04","策略群組分析","鎖定直接競爭對手、評估移動障礙與攻防"],
  ["05","價值鏈 & VRIO","盤點內部核心能力"],
  ["06","SWOT 整合分析【雙軌分流閘門】","統整內外部所有資料、依市場現況分流策略路徑"],
  ["07","IR 整合－回應方格","決定四象限營運策略定位"],
  ["08","TOWS 策略矩陣","內外交叉配對、產出短中長期建議"],
  ["09","BSC 平衡計分卡","建立四大構面策略地圖與 KPI 指標"],
  ["10","兩頁式執行計畫書","自動對齊全案數據、匯出董事會 Word 檔"],
  ["07B","ADDING 價值計分卡","量化評估為什麼要去海外的六大經濟價值"],
  ["07","IR 整合－回應方格","決定全球整合與在地回應策略"],
  ["07B-1","海外進入模式選擇","評比出口/授權/合資/併購/獨資、決定如何進入"],
  ["08","TOWS 策略矩陣","整合進入模式與內外分析、產出短中長期建議"],
  ["09","BSC 平衡計分卡","建立四大構面策略地圖與 KPI 指標"],
  ["10","兩頁式執行計畫書","自動對齊全案數據、匯出董事會 Word 檔"]
];
const how = [
  ["雙軌策略分流（Dual-Track Routing）","Step 06 SWOT 完成後自動分流：路徑 A（已進入市場｜10 步） 聚焦滲透率與防禦；路徑 B（尚未進入｜12 步） 增設「值不值得去（ADDING）」與「用哪種載體去（進入模式）」雙重評估。"],
  ["強制確認閘門（Hard Gate）","紅燈停頓標誌：涉及「利潤池邊界與年份（Step 01）」、「市占結構（Step 02）」、「市場身分分流（Step 06）」與「No-Go 風險警告（Step 07B）」時，AI 強制停下由經理人親自拍板，絕不擅自做主。"],
  ["背景無縫交棒（Auto-Chaining & State Carry-Forward）","數據膠囊接力：每步結束自動將精確財務數字、SWOT 編號與評分封裝傳遞給下一步；在路徑 B 中，Step 07 IR 方格與 Step 07B-1 進入模式更會在同一回合自動連貫執行，減少操作斷點。"]
];
const sop = [
  ["01","輸入三要素啟動管線（Step 01）","開啟新對話，輸入「目標公司＋目標國家＋目標商品」，系統自動拆解利潤池並界定產業邊界。"],
  ["02","配合 3 個確認閘門白話回覆（Step 01 → Step 06）","閘門 A 確認利潤池與前 3 年完整年份（如 2023–2025）➔ 閘門 B 確認市占、Benchmark 與價值鏈 ➔ 閘門 C 在 SWOT 結尾選擇「路徑 A 已進入」或「路徑 B 尚未進入」。"],
  ["03","檢視策略定調、進入模式與 KPI（Step 07 → Step 09）","依序檢視 IR 四象限策略（路徑 B 同步產出 ADDING 與六大進入模式評比）、TOWS 短中長期路線圖與 BSC 四大構面 KPI 衡量表，確認無誤回覆「確認，請繼續下一步」。"],
  ["04","一鍵匯出董事會 Word 計畫書（Step 10）","完成 BSC 後輸入收尾指令，系統自動對齊全管線數據，生成 MBB 顧問風格《兩頁式 A4 執行計畫書（.docx）》供直接下載。"]
];
const qa = [
  ["Q1：不小心在同一個視窗輸入錯國家，或想同時分析第二個國家怎麼辦？","切勿在原視窗硬改！系統設有「單一標的鎖定防污染機制」，請直接點擊左上角「開啟新對話」，重新輸入新國家與商品從 Step 01 開始。","請幫我分析【目標公司：任天堂 Nintendo】在【目標國家：美國】針對【目標商品：Switch 2 遊戲機】的國際市場策略，請從第一步產業邊界開始。"],
  ["Q2：覺得 Step 04 系統自動抓的直接競爭對手（Benchmark）不夠貼切怎麼辦？","直接在確認閘門回覆指定對手名稱即可重算。","我想把比較基準改為【指定對手名稱】，請幫我重新評估並進入下一步。"],
  ["Q3：手邊有公司內部的精確市占率或研發成本數據，該什麼時候給 AI？","在 Step 01 或 Step 02 確認閘門時直接貼上內部數據，系統會將您的內部數據列為第一優先基準重算（不再僅依賴公開財報推估）。","請優先採用以下公司內部數據，重新計算並標明與公開估算的差異：【貼上年份、單位與數據】。"],
  ["Q4：走路徑 B 跑到 ADDING 價值計分卡時，觸發「No-Go」警告閘門怎麼辦？","代表依現有公開數據進入該市場恐減損經濟價值。您可選擇放棄改測其他國家，或補充未公開優勢強制放行。","我掌握額外在地通路優勢（說明原因），已確認風險，請放行並繼續進入 Step 07。"]
];
const values = [
  ["價值 01｜多利潤池精準拆解（Profit Pool Disaggregation）","把硬體賣斷、軟體訂閱、耗材服務混在一起算市占，導致對手抓錯、定價失準。","先拆解商品背後的獨立賺錢引擎（池 A 硬體、池 B 軟體與訂閱），各池獨立計算規模、HHI 與五力壓力，精準鎖定各賽道真實對手。"],
  ["價值 02｜全鏈路數據零打架（Carry-Forward State）","前面寫市場規模 100 億、後面寫 120 億；前面說缺通路，後面卻寫靠自有門市大舉擴張。","每步結束自動將精確財務數字、SWOT 編號與評分封裝進背景數據包交棒，確保從 Step 01 到 Step 10 每一項行動 100% 溯源對齊。"],
  ["價值 03｜防偏差量化閘門與三層基準錨定","拍腦袋訂「營收成長 20%」，或把 15 件跨部門大專案全部塞進第一年執行導致資源崩盤。","強制執行「無證據給中性分」、TOWS 短期行動嚴控 3–5 項上限，BSC 目標值必須掛鉤上游財務承諾與標竿同業數據。"],
  ["價值 04｜一鍵產出顧問級圖表與兩頁式 Word 計畫書","文字密密麻麻，經理人還得花數小時自己畫矩陣圖、整理簡報與排版 Word。","分析過程自動繪製策略群組、VRIO、SWOT、IR、TOWS 與 BSC 策略地圖，最終一鍵匯出 MBB 顧問風格《兩頁式 A4 執行計畫書（.docx）》。"]
];
const limits = [
  ["單一對話鎖定單一標的","嚴禁同視窗混算多國或多產品，防止底層數據污染。"],
  ["HHI 禁抓當年度未結算數據","鎖定前 3 年完整結算財報，避免單季波動導致集中度失真。"],
  ["無證據強制給予中性分","缺乏客觀數據一律退回中性分，絕不自行腦補灌水。"],
  ["短期行動嚴控 3–5 項上限","第 6 項起自動遞延至中期（1–3 年），防止資源過度分散。"],
  ["AI 結構推理、經理人最終拍板","內部機密底牌與最終商業風險決策仍須經理人把關。"]
];
const scenes = [
  "第 1 幕：Step 01 產業界定（利潤池拆解＋強制閘門）",
  "第 2 幕：Step 04 策略群組（自動生圖＋鎖定對手 Benchmark）",
  "第 3 幕：Step 06 SWOT 整合（互動式雙軌分流閘門）",
  "第 4 幕：Step 09 BSC ＋ Step 10 兩頁式執行計畫書交付"
];
const responses = [
  "已寫入 market_status: existing，略過 ADDING 與進入模式，直接啟動 Step 07 IR 方格（判定為跨國策略 Transnational：全球統一主機硬體規格＋在地化數位行銷與定價） ➔ 銜接 Step 08 TOWS。",
  "已寫入 market_status: new_entry，啟動 Step 07B ADDING 價值計分卡（總分 +6 分｜Go 通過） ➔ 自動無縫串接 Step 07 IR 方格 與 Step 07B-1 六大進入模式評比（判定採『區域總代理出口＋數位商店直營』雙軌模式）。"
];

const $ = selector => document.querySelector(selector);
const svg = (w,h,body,attrs='') => `<svg viewBox="0 0 ${w} ${h}" ${attrs}>${body}</svg>`;
const rect = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const sprites = {
  gem:'...wwww.../..wccccw../.wccwwccw./wccwbbwc c w/ccwbbbbwcc/.cbbaabbc./..baaaab../...baab.../....bb....'.replaceAll(' ',''),
  star:'....y..../...ywy.../...ywy.../yyyyyyyyy/.yyyyyyy./..yyyyy../..yyoyy../.yyo.oyy./.o.....o.',
  bar:'.......g./.......g./....c..g./....c..g./.y..c..g./.y..c..g./.y..c..g./........./wwwwwwwww',
  book:'.yyyyyyy./ywpppppyy/ywpppppyy/.ypooopy./.ypppppy./.ypooopy./.ypppppy./yypppppy./oyyyyyyo.',
  lock:'..yyyyy../.yy...yy./.yy...yy./yyyyyyyyy/ypyyyyyyy/yyyyayyyy/yyyyayyyy/yyyyyyyyy/ooooooooo',
  date:'..w...w../rrrrrrrrr/rrrrrrrrr/wwwwwwwww/wbbwbbrww/wwwwwwwww/wbbwbbrww/wwwwwwwww',
  scales:'....y..../.yyyyyyy./.y..y..y./y.y.y.y.y/y.y.y.y.y/ggg.y.rrr/....y..../...yyy.../..yyyyy..',
  light:'..wwwww../..wrrrw../..wrrrw../..wyyyw../..wyyyw../..wgggw../..wgggw../..wwwww../....w....',
  compass:'..wwwww../.wc....w./ww...rr.w/w...rr..w/w..crc..w/w..cc...w/w.cc....w/.w.....w./..wwwww..',
  route:'..wwwww../..wbbbw../..wwwww../....w..../.wwwwwww./.w.....w./bbb...ggg/bbb...ggg',
  gate:'..rrrrr../.rrrrrrr./rrrrwrrrr/rrrrwrrrr/rrrrwrrrr/rrrrrrrrr/rrrrwrrrr/.rrrrrrr./..rrrrr..',
  link:'......ccc/.....c..c/....c...c/....c..c./..ggggg../.g..g..../g...g..../g..g...../ggg......',
  hero:'...........yyy...../..........yooy...../.........yr........ /........wwwww....../.......wpppppw...../.......wppppppw..../......wwwwwwwww..../......apaaaaaya..../......apaaaaaya..../.......bpppppb...../.....rrrrrrrrr...../..rrrrrorrrrypw..../rrroorrbcccbbpw..../...rrrwbcccybbw..../..rrrawbbbbbbba..../.rrra..oooyooo...../rr....abbbabbb...../.....aabba.abba..../.....aaaaa.aaaaa...'
};
function sprite(name,x=0,y=0){
  const colors={w:'#fff9e4',y:'#ffd04b',o:'#b76035',p:'#baceee',a:'#101735',b:'#4266bb',c:'#66ebff',r:'#ff494e',g:'#38dfaa'};
  return sprites[name].split('/').map((row,j)=>[...row].map((k,i)=>colors[k]?rect(i+x,j+y,1,1,colors[k]):'').join('')).join('');
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=svg(10,10,sprite(el.dataset.icon),'aria-hidden="true" shape-rendering="crispEdges"'));

// Paint the landscape on a fixed pixel grid with a repeatable star field.
function landscape(){
  let seed=74;
  const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
  let art='<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#09132f"/><stop offset=".47" stop-color="#243d83"/><stop offset=".74" stop-color="#915ca1"/><stop offset=".87" stop-color="#ffa27d"/><stop offset="1" stop-color="#ffce84"/></linearGradient></defs>'+rect(0,0,400,190,'url(#sky)');
  const add=(...args)=>art+=rect(...args);
  for(let i=0;i<220;i++){
    let x=rand(400),y=rand(122);
    add(x,y,1,1,['#819ce0','#6478c0','#fff4ba'][rand(3)]);
    if(i%17===0){add(x-1,y,3,1,'#fff4ba');add(x,y-1,1,3,'#fff4ba')}
  }
  for(let i=0;i<24;i++){
    let x=rand(410)-15,y=rand(94)+42;
    for(let j=0;j<7;j++)add(x+rand(30),y+rand(5),5+rand(19),1+rand(3),y<91?'#48599e':'#b27ab5');
    add(x+5,y+7,34,1,y<91?'#6570b9':'#f7a6ad');
  }
  for(let j=-12;j<=12;j++){
    let r=Math.round(Math.sqrt(144-j*j));add(49-r,64+j,r*2+1,1,'#fff0a9');
  }
  for(let j=-10;j<=10;j++){
    let r=Math.round(Math.sqrt(100-j*j));add(53-r,61+j,r*2+1,1,'#2b4187');
  }
  for(let layer=0;layer<3;layer++){
    let base=150+layer*9;
    for(let x=0;x<400;x++){
      let y=Math.round(base-(18-layer*4)*Math.abs(Math.sin(x*.049+layer*2))-9*Math.sin(x*.107+layer)+rand(3));
      add(x,y,1,190-y,['#685699','#394681','#1b315f'][layer]);
    }
  }
  function tower(x,y,w,h){
    add(x,y,w,h,'#182452');add(x,y,3,h,'#686dab');add(x+3,y,w-6,h,'#38467e');
    for(let j=0;j<w+3;j++){
      let r=Math.ceil(j/2);add(x+Math.floor(w/2)-r,y-w-3+j,r*2+1,1,j%4===0?'#845696':'#562f68');
      add(x+Math.floor(w/2)-r,y-w-3+j,2,1,'#ff8274');
    }
    add(x-1,y,w+2,2,'#9192ca');
    for(let j=4;j<h-2;j+=8)for(let k=3;k<w-2;k+=5)add(x+k,y+j,2,4,'#ffda78');
    let f=x+Math.floor(w/2);add(f,y-w-12,1,10,'#181e48');add(f+1,y-w-12,8,4,'#ff5261');add(f+8,y-w-11,4,4,'#b92a54');
  }
  tower(347,95,16,55);tower(333,112,11,38);tower(367,109,11,41);
  add(327,129,60,25,'#273463');
  for(let x=327;x<387;x+=5)add(x,126,3,4,'#515e99');
  tower(323,124,10,32);tower(381,120,10,36);tower(350,131,12,24);
  add(353,144,6,11,'#ffb459');
  for(let x=0;x<400;x++){
    let y=x<79?141+Math.max(0,x-65)*2:x>313?153+Math.max(0,335-x):184+Math.round(4*Math.sin(x*.09));
    y+=rand(2);add(x,y,1,190-y,'#0c1735');add(x,y,1,2+rand(3),'#235170');add(x,y,1,1,'#51b69c');
    if(x<73||x>329)add(x,y+6+rand(18),1,rand(9),'#19284d');
  }
  for(const [x,y,h] of [[5,142,48],[19,142,33],[29,142,20],[80,181,28],[95,184,19],[304,184,24],[316,182,34],[397,154,39]]){
    for(let j=0;j<h;j++){let r=Math.floor(j*.24*(.65+(j%8)/18));add(x-r,y-h+j,r*2+1,1,'#0d193a')}
  }
  art+=sprite('hero',40,123);
  $('.land').innerHTML=svg(400,190,art,'preserveAspectRatio="none" shape-rendering="crispEdges"');
}
landscape();


const join = (list,render)=>list.map(render).join('');
const icon = key=>svg(10,10,sprite(key),'aria-hidden="true" shape-rendering="crispEdges"');
function card([id,title,goal],interactive=false){
  const step = `<span>Step ${id}</span>`;
  const description = `<strong>${title}</strong><small>${goal}</small>`;
  if (!interactive) return `<div class="card" data-step="${id}">${step}${description}</div>`;
  return `<button class="card" data-step="${id}">${step}<em>點擊查看詳情 ▸</em>${description}</button>`;
}
$('#common').innerHTML=join(nodes.slice(0,6),n=>card(n));
$('#a').innerHTML='<h4>路徑 A：已進入目標市場<small>共 10 步｜深耕滲透與防守</small></h4>'+join(nodes.slice(6,10),n=>card(n));
$('#b').innerHTML='<h4>路徑 B：評估進入新興市場<small>共 12 步｜跨國擴張與模式選擇</small></h4>'+join(nodes.slice(10),n=>card(n));

// Read actual card bounds so connectors follow font changes and line wraps.
function connect(){
  const map=$('#map').getBoundingClientRect(), narrow=getComputedStyle($('#map')).display==='flex';
  const boxes=id=>[...$(id).children].map(el=>{
    const r=el.getBoundingClientRect(),l=r.left-map.left,t=r.top-map.top;
    return {l,t,b:t+r.height,x:l+r.width/2,y:t+r.height/2};
  });
  const main=boxes('#common'),gate=main[5];
  let lines='';
  function line(d,c,dash=false){
    lines+=`<path d="${d}" stroke="${c}" stroke-width="3" fill="none" ${dash?'stroke-dasharray="6 5"':''} marker-end="url(#tip${c.slice(1)})"/>`;
  }
  const colors=['#9bc7ff','#0068B7','#10B981','#ffc85b','#6fe5ee'];
  for(const c of colors)lines+=`<defs><marker id="tip${c.slice(1)}" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="${c}"/></marker></defs>`;
  function chain(list,color){
    list.slice(1).forEach((r,i)=>line(`M${r.x} ${list[i].b}V${r.t-5}`,color));
  }
  chain(main,colors[0]);
  [main[2],main[4]].forEach((r,i)=>{
    const x=narrow?15+i*31:r.l*(.2+.55*i),y=gate.y+(i?-18:18),mid=(r.y+y)/2;
    line(`M${r.l} ${r.y}H${x}V${y}H${gate.l-5}`,colors[3+i],true);
    const rows=i?['S/W',...'內部因子匯入']:['O/T',...'外部因子匯入'];
    const pitch=16, height=rows.length*pitch+6;
    const label=join(rows,(row,j)=>`<tspan x="0" y="${(j-(rows.length-1)/2)*pitch}" dominant-baseline="central">${row}</tspan>`);
    lines+=`<g transform="translate(${x} ${mid})">
      <rect x="-14" y="${-height/2}" width="28" height="${height}" fill="#101d36"/>
      <text fill="${colors[3+i]}" text-anchor="middle" font-size="12" font-weight="bold">${label}</text>
    </g>`;
  });
  ['#a','#b'].forEach((id,i)=>{
    const list=boxes(id),r=list[0],c=colors[i+1];
    line(narrow?`M${gate.x} ${gate.b}v${22+i*10}H${38-i*26}V${r.y}H${r.l-5}`:`M${gate.x} ${gate.b}v30H${r.x}V${r.t-5}`,c);
    chain(list,c);
  });
  $('#lines').innerHTML=lines;
}
new ResizeObserver(connect).observe($('#map'));
connect();
$('#how').innerHTML=join(how,([title,body],i)=>`<article>${icon(['route','gate','link'][i])}<h4>${title}</h4>${body}</article>`);
$('#sop').innerHTML=join(sop,([num,title,body])=>`<article><b class="pix">STAGE ${num}</b><h4>${title}</h4><p>${body}</p></article>`);
$('#faq').innerHTML=join(qa,([q,a,cmd])=>`<details><summary>${q}</summary><p>NPC 解答：${a}</p><p class="rescue">救援指令：${cmd}</p></details>`);
$('#values').innerHTML=join(values,([title,pain,solution])=>`<article><h4>${title}</h4><div><p><b>傳統痛點</b>${pain}</p><p><b>IBSM 解法</b>${solution}</p></div></article>`);
$('#limits').innerHTML=join(limits,([title,body],i)=>`<article>${icon(['lock','date','scales','light','compass'][i])}<h4>${title}</h4>${body}</article>`);
function controls(id,labels,render){
  const el=$(id);
  el.innerHTML=join(labels,l=>`<button>${l}</button>`);
  [...el.children].forEach((btn,i)=>btn.onclick=()=>{
    for(const item of el.children)item.setAttribute('aria-pressed',item===btn);
    render(i);
  });
  el.firstElementChild.click();
}
controls('#filters',['全部 12 支技能','前段共同診斷 (6)','路徑 A：已進入市場 (4)','路徑 B：新興市場 (6)'],i=>{
  const ids=[nodes,nodes.slice(0,6),nodes.slice(6,10),nodes.slice(10)][i];
  $('#deck').innerHTML=join(skills.filter(s=>ids.some(n=>n[0]===s[0])),([id,name,,goal])=>card([id,name,goal],true));
});
const modal=$('dialog');
modal.onclick=e=>{
  const r=modal.getBoundingClientRect();
  if(e.target===modal && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom))modal.close();
};
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(btn.matches('#deck .card[data-step]')){
    const [id,name,type,goal,task,control]=skills.find(s=>s[0]===btn.dataset.step);
    $('#info').innerHTML=`<b>Step ${id} ｜ ${type}</b><h3 id="quest">${name}</h3><p>${goal}</p><h4>核心分析任務與輸出產物</h4><p>${task}</p><h4>控制機制</h4><p>${control}</p>`;
    modal.showModal();
  }
  if(btn.dataset.route){
    $('#result').innerHTML=bubble(responses[Number(btn.dataset.route)]);
    for(const item of document.querySelectorAll('[data-route]'))item.setAttribute('aria-pressed',btn===item);
  }
});


function bubble(body,user=false){
  return `<div class="bubble ${user?'user':''}"><b>${user?'USER':'IBSM AI'}</b>${body}</div>`;
}
const plot=svg(320,160,`
<path d="M20 5V141H311M20 78H310M165 5V141" stroke="#7892ad" fill="none"/>
<g font-size="12" text-anchor="middle" fill="#152742">
<circle cx="251" cy="35" r="31" fill="#fbc859"/><text x="251" y="39">1 任天堂</text>
<circle cx="85" cy="63" r="37" fill="#85caff"/><text x="85" y="67">2 PS / Xbox</text>
<circle cx="172" cy="113" r="24" fill="#60e6bf"/><text x="172" y="117">3 PC</text>
<text x="9" y="16">Y</text><text x="308" y="155">X</text></g>`,'role="img" aria-label="策略群組定位示意圖"');
const bsc=svg(320,188,join(['學習與成長（次世代開發工具鏈）','內部流程（eShop 轉換率與供應鏈備貨）','顧客構面（NSO 會員續訂率）','財務構面（池 B 軟體毛利佔比提升）'],(t,i)=>`<g transform="translate(0 ${50*i})">${rect(4,0,312,36,['#cce2fd','#a8d5fa','#9feed9','#ffdb80'][i])}<text x="160" y="23" text-anchor="middle" font-size="14">${t}</text>${i<3?'<path d="M158 36h4v6h5l-7 7-7-7h5z" fill="#123756"/>':''}</g>`),'role="img" aria-label="BSC 四大構面因果策略地圖"');
const acts=[
  bubble("請幫我分析【目標公司：任天堂 Nintendo】在【目標國家：美國】針對【目標商品：Switch 2 遊戲機】的國際市場策略，請從第一步產業邊界開始。",true)+bubble(`系統已鎖定單一分析標的：任天堂 Nintendo × 美國 × Switch 2。
    <table><tr><th>池 A｜專用遊戲主機硬體（Hardware）</th><td>核心營收為 Switch 2 主機銷售，主要對手 Sony PlayStation 5、Microsoft Xbox Series X|S（排除純 PC 與手機裝置）。</td></tr><tr><th>池 B｜遊戲軟體與 NSO 訂閱服務（Software & Services）</th><td>高毛利核心利潤池，涵蓋本家獨佔大作、第三方權利金抽成與 Nintendo Switch Online 會員年費。</td></tr></table>
    <aside>【Step 01 強制確認閘門】：「請確認上述『池 A 硬體 / 池 B 軟體與訂閱』利潤池邊界是否無誤？並請指定 Step 02 HHI 計算欲採用的完整結算年份（建議採前 3 年完整財報 2023–2025 年，系統禁止使用未結算當年度數據）。」</aside>`)+bubble('確認利潤池邊界無誤，時間範圍請抓 2023–2025 年完整結算數據。',true),
  bubble(`承接 Step 02 HHI（美國家用主機呈現高寡占格局）與 Step 03 外部環境（關稅波動威脅、掌機混合場景需求成長機會），已完成分池策略群組定位。
    <figure>${plot}<figcaption>X 軸：硬體效能規格導向 ←→ 獨家 IP 與家庭娛樂生態導向<br>Y 軸：單一硬體銷售 ←→ 軟硬體＋跨媒體高整合<br>Group 1 任天堂 Nintendo（高 IP 生態整合）<br>Group 2 Sony PlayStation & Microsoft Xbox（高效能主機陣營）<br>Group 3 Steam Deck / 掌上型 PC（開放生態利基）</figcaption></figure>
    <aside>【Step 04 步驟停頓確認】：「系統已自動鎖定美國市場直接競爭基準（Benchmark）為 Sony Interactive Entertainment (PlayStation)。請確認此比較基準是否貼切，或指定其他對手後進入 Step 05 VRIO 內部分析？」</aside>`)+bubble('確認鎖定 Sony PlayStation 為比較基準，請繼續下一步。',true),
  bubble(`彙整完成並按 池 A → 池 B → 全池 排序編號，產出 SWOT 四象限總覽（S1 獨家第一方 IP 護城河、S2 軟硬體一體化高毛利生態、W1 高階算力與第三方 3A 移植受限、O1 掌機混合市場與家庭數位訂閱擴張、T1 美國半導體關稅與手遊時間排擠）。<aside>【Step 06 雙軌分流閘門（請點擊下方按鈕預覽不同路線）】：</aside>
    <button data-route="0">模擬點選：路徑 A（已進入美國市場）</button>
    <button data-route="1">模擬點選：路徑 B（評估新興市場如東南亞）</button>`)+'<div id="result"></div>',
  bubble(`已完成 Step 08 TOWS 排程（短期行動嚴控 4 項，第 5 項起遞延至中期）與 Step 09 BSC 四大構面因果策略地圖，並自動執行全鏈路數據 100% 反向追溯校驗。<figure>${bsc}</figure>
    <aside>【Step 10 最終交付完成】</aside><div class="file">${icon('book')}<strong>IBSM_Executive_Plan_Nintendo_USA_2Page.docx</strong><br>MBB 顧問風格｜嚴格兩頁 A4 版面｜全案數據零誤差對齊</div>`)
];
controls('#tabs',['01 產業界定','02 策略群組','03 SWOT 分流','04 計畫書交付'],i=>{
  $('#chat').innerHTML=`<h4>${scenes[i]}</h4>${acts[i]}`;
});
function progress(){
  const pct=Math.min(100,Math.max(0,Math.round(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)));
  $('output').textContent=pct+'%';
  $('.exp span').style.width=pct+'%';
  for(const a of document.querySelectorAll('nav a')){
    const r=$(a.hash).getBoundingClientRect();
    a.classList.toggle('active',pct===100?a.hash==='#stage5':r.top<=155 && r.bottom>155);
  }
}
addEventListener('scroll',progress,{passive:true});
new ResizeObserver(progress).observe(document.body);
progress();

// A4 preview: scale the entire typeset page, keeping table and chart geometry intact.
const paperObserver=new ResizeObserver(entries=>{
  for(const {target} of entries){
    const sheet=target.closest('.sheet');
    const page=sheet.querySelector('.plan');
    const {width,height}=sheet.getBoundingClientRect();
    const scale=Math.min(width/page.offsetWidth,height/page.offsetHeight);
    page.style.transform=`translateX(${(width-page.offsetWidth*scale)/2}px) scale(${scale})`;
  }
});
document.querySelectorAll('.sheet,.plan').forEach(el=>paperObserver.observe(el));

function marketChart(){
  const title='池A 美國主機硬體策略群組定位 (2023–2025)';
  const group=(x,y,rx,ry,color,label)=>`
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${color}" stroke-width="1.6" stroke-dasharray="6 3" fill="${color}" fill-opacity=".055"/>
    <text x="${x}" y="${y-ry-5}" fill="${color}">${label}</text>`;
  const bubbleAt=(x,y,rx,ry,color,name,share)=>`
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>
    <text fill="white" x="${x}" y="${y-2}">${name}<tspan x="${x}" dy="15">${share}</tspan></text>`;
  return svg(672,240,`
    <text x="336" y="16" font-size="15" font-weight="800">${title}</text>
    <path d="M346 24V217M28 128H668" stroke="#bfccdb"/>
    <path d="M28 24V217H668" fill="none" stroke="#163454" stroke-width="2"/>
    <text transform="translate(15 122) rotate(-90)">垂直整合程度 (低 → 高)</text>
    <text x="346" y="234">多角化／產品廣度 (單一平台 → 綜合生態)</text>
    ${group(187,83,124,37,'#c90031','焦點群組：高整合＋單一平台')}
    ${group(507,83,151,38,'#19385e','跨領域多角化生態型 (63.0%)')}
    ${group(187,181,104,28,'#006c6c','開放平台掌機型')}
    ${group(507,181,112,28,'#51647d','Windows OEM 代工型')}
    ${bubbleAt(187,83,74,29,'#d41140','任天堂','28.0% (焦點)')}
    ${bubbleAt(454,83,80,32,'#19385e','索尼 SIE','45.0% (Benchmark)')}
    ${bubbleAt(589,83,43,22,'#324259','微軟','18.0%')}
    ${bubbleAt(187,181,39,19,'#006764','Valve','4.5%')}
    ${bubbleAt(507,181,44,19,'#506580','ASUS/其他','4.5%')}`,
    'role="img" aria-label="'+title+'"');
}
function roadmapChart(){
  const periods=['第一階段：短期 (0–12 個月 ｜ 3–4 分)','第二階段：中期 (1–3 年 ｜ 5–7 分)','第三階段：長期 (3 年以上 ｜ 8–9 分)'];
  const lanes=[['池A 硬體','標準化底座'],['池B 軟體訂閱','美國在地化'],['跨池協同與','供應鏈治理']];
  const tasks=[
    [0,0,'SO1 雙場景性價比行銷 (3分)'],[0,1,'ST1 獨佔軟體同捆防禦 (4分)'],
    [0,2,'WO1 第三方3A支援與eShop改版 (4分)'],[0,3,'SO2 數位預購與電影樂園導流 (4分)'],
    [1,2,'WO2 NSO分層升級與GameChat (6分)'],[1,3,'ST3 長青大作季度免費更新 (6分)'],
    [1,4,'ST2 軟體毛利反哺通路促銷 (6分)'],[1,5,'SO3 第一方旗艦IP獨佔飛輪 (7分)'],
    [2,4,'WT2 家庭共享帳號與東南亞','供應鏈重組 (9分)']
  ];
  const colors={SO:'#086d70',ST:'#a84b00',WO:'#006da9',WT:'#b70e3b'};
  return svg(672,184,`
    ${rect(0,0,672,184,'#f5f8fc')}${rect(276,0,198,184,'#e8eff6')}
    <path d="M78 0V184M276 0V184M474 0V184" stroke="#92a9c3" stroke-dasharray="4 3"/>
    <path d="M0 26H672M0 79H672M0 132H672" stroke="#ced9e5"/>
    ${join(periods,(t,i)=>`<text x="${177+i*198}" y="17" font-size="11">${t}</text>`)}
    ${join(lanes,([a,b],i)=>`<text x="39" y="${50+i*53}" font-size="11">${a}<tspan x="39" dy="14">${b}</tspan></text>`)}
    ${join(tasks,([col,row,a,b])=>{
      const x=82+198*col,y=30+53*Math.floor(row/2)+23*(row%2);
      const fit=a.startsWith('WO')?'textLength="176" lengthAdjust="spacingAndGlyphs"':'';
      return rect(x,y,190,b?44:21,colors[a.slice(0,2)])+
        `<text x="${x+95}" y="${y+(b?18:15)}" font-size="11" fill="white" ${fit}>${a}${b?'<tspan x="'+(x+95)+'" dy="15">'+b+'</tspan>':''}</text>`;
    })}`,'role="img" aria-label="三階段策略執行泳道甘特圖"');
}
$('#market-chart').innerHTML=marketChart();
$('#roadmap-chart').innerHTML=roadmapChart();
