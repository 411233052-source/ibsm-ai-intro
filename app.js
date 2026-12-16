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
  ["拒絕把營收攪成一鍋粥！多利潤池精準拆解","把硬體賣斷、軟體訂閱、耗材服務混在一起算市占，導致對手抓錯、定價失準。","先拆解商品背後的獨立賺錢引擎（池 A 硬體、池 B 軟體與訂閱），各池獨立計算規模、HHI 與五力壓力，精準鎖定各賽道真實對手。"],
  ["受夠前後數據自相矛盾？全鏈路精準溯源零打架","前面寫市場規模 100 億、後面寫 120 億；前面說缺通路，後面卻寫靠自有門市大舉擴張。","每步結束自動將精確財務數字、SWOT 編號與評分封裝進背景數據包交棒，確保從 Step 01 到 Step 10 每一項行動 100% 溯源對齊。"],
  ["終結拍腦袋喊口號！防偏差量化閘門與基準錨定","拍腦袋訂「營收成長 20%」，或把 15 件跨部門大專案全部塞進第一年執行導致資源崩盤。","強制執行「無證據給中性分」、TOWS 短期行動嚴控 3–5 項上限，BSC 目標值必須掛鉤上游財務承諾與標竿同業數據。"],
  ["不再深夜崩潰調格式！一鍵產出顧問圖表與董事會計畫書","文字密密麻麻，經理人還得花數小時自己畫矩陣圖、整理簡報與排版 Word。","分析過程自動繪製策略群組、VRIO、SWOT、IR、TOWS 與 BSC 策略地圖，最終一鍵匯出 MBB 顧問風格《兩頁式 A4 執行計畫書（.docx）》。"]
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
  if(btn.matches('.console [data-route]')){
    demoRoute=Number(btn.dataset.route);
    renderDemo();
  }
});


function bubble(body,user=false){
  return `<div class="bubble ${user?'user':''}"><b>${user?'USER':'AI策略經理人'}</b>${body}</div>`;
}
function demoGroupChart(newEntry){
  const groups=newEntry?[
    [145,132,52,'#234d7c',['Sony PS','官方代理','52.0%']],
    [365,89,28,'#c82246',['任天堂官方通路','＋水貨存量','28.0%']],
    [145,245,14,'#126e62',['Xbox','14.0%']]
  ]:[
    [145,132,45,'#234d7c',['Sony SIE','45.0%']],
    [365,89,28,'#c82246',['任天堂','28.0%']],
    [145,245,22.5,'#126e62',['Microsoft','Xbox','22.5%']]
  ];
  const pc=newEntry?6:4.5;
  return svg(520,366,`
    <defs><marker id="demo-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#607c9b"/></marker></defs>
    ${rect(0,0,520,366,'#f5f8fc')}
    <path d="M44 30V310H494" fill="none" stroke="#607c9b" stroke-width="2" marker-end="url(#demo-arrow)"/>
    <path d="M44 175H494M270 30V310" stroke="#c9d7e6" stroke-dasharray="4 5"/>
    <rect x="61" y="64" width="177" height="235" rx="16" fill="#d9e6f5" fill-opacity=".4" stroke="#537ba5" stroke-dasharray="7 5"/>
    <rect x="306" y="42" width="116" height="100" rx="16" fill="#ffe8e8" stroke="#c82246" stroke-dasharray="7 5"/>
    <rect x="305" y="230" width="84" height="62" rx="16" fill="#e3f0eb" stroke="#3d7c6e" stroke-dasharray="7 5"/>
    <g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#173759">
    <text x="150" y="54">客廳高效能平台</text><text x="365" y="32">雙模式 IP 生態</text>
    <text x="347" y="219">掌上型 PC 利基</text>
    ${join(groups,([x,y,share,c,labels])=>{
      const r=8*Math.sqrt(share);
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><text fill="white" font-weight="700">${join(labels,(label,i)=>`<tspan x="${x}" y="${y+4+(i-(labels.length-1)/2)*15}">${label}</tspan>`)}</text>`;
    })}
    <circle cx="348" cy="261" r="${8*Math.sqrt(pc)}" fill="#5c718c"/>
    <path d="M389 261H404" stroke="#5c718c" fill="none"/>
    <text x="457" y="255">${newEntry?'掌上型 PC 利基':'ASUS / Valve 等'}<tspan x="457" dy="15">${pc.toFixed(1)}%</tspan></text>
    <text transform="translate(16 172) rotate(-90)">開放／第三方內容主導 ↔ 高度本家獨佔 IP 生態整合</text>
    <text x="270" y="340">單一客廳高效能 ↔ 客廳＋掌機雙模式混合</text>
    <text x="270" y="359" font-size="11" fill="#52647a">氣泡面積按市占比例繪製｜2023–2025 實證基準</text>
    </g>`,'role="img" aria-label="'+(newEntry?'東南亞':'美國')+'市場策略群組定位"');
}
const demoMarkets=[
  {
    target:'任天堂 Nintendo × 美國市場 × Switch 2',
    request:'幫我分析任天堂在美國的 Switch 2 國際市場策略。',
    pools:[
      ['池 A｜專用遊戲主機硬體','185 億美元','美國市場規模約','Switch 2 主機（USD 499.99）與周邊。','主要對手：Sony PS5 / Xbox Series X|S（客廳端）與 Steam Deck（便攜端）。'],
      ['池 B｜遊戲軟體與 NSO 訂閱服務','588 億美元','美國市場規模約','本家獨佔大作（佔平台軟體 74.7%）、第三方權利金抽成與 NSO 會員訂閱。','數位滲透率 60.7%。']
    ],
    benchmark:'Sony SIE 為主要對標基準，並納入 Steam Deck 作為便攜端參照',
    barrier:'第一方獨佔 IP、軟硬體整合與既有遊戲庫形成轉換成本；高效能客廳平台難以直接複製任天堂的雙模式家庭場景。',
    swot:[
      ['S1 雙模式硬體與家庭遊戲場景','S2 第一方獨佔 IP 與高毛利軟體生態'],
      ['W1 高階算力與歐美 3A 移植受限','W2 NSO 訂閱深度與 eShop 分發體驗待補強'],
      ['O1 家庭數位訂閱與 GameChat 社交需求','O2 電影、樂園與跨媒體 IP 導流'],
      ['T1 美國關稅與記憶體成本上升','T2 同價位 PS5、掌上型 PC 與訂閱分流']
    ],
    map:[
      ['財務構面','美國主機市占率 32.0% / 數位滲透率 62.0%'],
      ['顧客構面','NSO 家庭群組轉換率 38% 與 GameChat 月活'],
      ['內部流程','東南亞多基地供應鏈備貨與歐美 3A 同步首發'],
      ['學習與成長','第一方 IP 跨媒體團隊擴編與開發工具鏈升級']
    ]
  },
  {
    target:'任天堂 Nintendo × 東南亞新興市場（泰／越）× Switch 2',
    request:'幫我評估任天堂在東南亞新興市場（泰／越）的 Switch 2 擴張策略。',
    pools:[
      ['池 A｜專用主機硬體與水貨轉正市場','14.5 億美元','東南亞核心四國市場規模約','聚焦官方主機、周邊與水貨玩家轉正，評估官方保固與代理通路的進入條件。'],
      ['池 B｜數位遊戲與本地電子錢包訂閱生態','38.2 億美元','市場規模約','整合數位遊戲、NSO 訂閱及本地電子錢包支付，建立在地 eShop 金流與帳號生態。']
    ],
    benchmark:'Sony PlayStation 東南亞官方通路為主要對標基準',
    barrier:'官方代理覆蓋、在地電子錢包金流與兩年保固信任形成移動障礙；須以雙模式 IP 吸引力引導水貨玩家回流。',
    swot:[
      ['S1 獨家第一方 IP 跨媒體吸引力','S2 掌機家用二合一契合通勤場景'],
      ['W1 在地 eShop 金流與官方保固待建置','W2 初期行銷與通路覆蓋不足'],
      ['O1 年輕人口紅利與水貨玩家回流','O2 本地電子錢包普及帶動數位消費'],
      ['T1 免費手遊強勢與價格敏感度高','T2 匯率波動與跨區低價套利']
    ],
    map:[
      ['財務構面','首年水貨回流率達 40% / 官方數位滲透率 48%'],
      ['顧客構面','本地電子錢包綁定率 65% 與官方兩年保固信任度'],
      ['內部流程','Step 07B-1 拍板「輕資產出口＋在地經銷代理」與新加坡樞紐直供'],
      ['學習與成長','多語系在地化團隊與東南亞社群營運建置']
    ]
  }
];
let demoRoute=0, demoScene=0;
function demoAct(m,newEntry){
  switch(demoScene){
    case 0:return bubble(m.request,true)+bubble(`已鎖定：${m.target}。先將營收拆為兩個獨立利潤池。
      <div class="demo-pools">${join(m.pools,([title,value,scope,...body])=>`<div class="demo-card"><h5>${title}</h5><div class="demo-metric">${value}<small>${scope}</small></div>${join(body,p=>`<p>${p}</p>`)}</div>`)}</div>
      <aside>Step 01 確認閘門｜請確認池 A 與池 B 邊界，並指定完整財報統計期間。</aside>`)+
      bubble('確認池 A 與池 B 邊界，統計期間採 2023–2025 完整財報，請繼續。',true);
    case 1:return bubble(`承接 HHI 集中度與外部環境掃描，辨識${newEntry?'東南亞新興':'美國'}市場的直接對手。
      <div class="demo-columns demo-group"><figure>${demoGroupChart(newEntry)}<figcaption>策略群組縮圖｜平台定位與競爭障礙</figcaption></figure>
      <div class="demo-card"><h5>移動障礙：不只比硬體規格</h5><p>${m.barrier}</p><h5>Benchmark 鎖定</h5><p>鎖定 ${m.benchmark}。</p><aside>Step 04 確認閘門｜確認比較基準，再進入價值鏈與 VRIO 分析。</aside></div></div>`)+
      bubble(`確認以 ${m.benchmark}，請繼續。`,true);
    case 2:return bubble(`已整合${newEntry?'東南亞':'美國'}市場的內外部因子，依利潤池整理 SWOT。
      <div class="demo-swot">${join(m.swot,(items,i)=>`<div class="demo-card"><h5>${['S｜優勢','W｜劣勢','O｜機會','T｜威脅'][i]}</h5>${join(items,p=>`<p>${p}</p>`)}</div>`)}</div>
      <aside>Step 06 分流閘門｜請以文字回覆市場狀態；框外膠囊僅供展示預覽。</aside>`)+
      bubble(newEntry?'尚未進入東南亞新興市場，請走路徑 B 評估 Switch 2 擴張可行性。':'已進入美國市場，請走路徑 A 繼續分析。',true)+
      bubble(newEntry?
        '<h5>Step 07B ADDING 計分卡｜+5 分 Conditional Go</h5><div class="demo-scores"><span>銷售規模 +2</span><span>品牌差異化 +2</span><span>關稅與支付摩擦 -1</span></div><p>以上為重點構面節錄；六構面總分 +5。先確認在地通路、定價與服務支援條件，再銜接 Step 07 IR 方格與 Step 07B-1 進入模式評比。</p>':
        '<h5>Step 07 IR 方格｜跨國策略 Transnational</h5><p>全球整合硬體、OS 與第一方 IP 研發；美國端強化歐美 3A 移植、在地數位行銷與 NSO 分層服務，接續 Step 08 TOWS 矩陣。</p>');
    case 3:return bubble(`Step 08 TOWS 行動轉譯為 Step 09 BSC 因果鏈，接續 Step 10 ${newEntry?'東南亞新市場進入':'美國市場'}計畫書。
      <div class="demo-columns demo-delivery"><div class="demo-strategy-map" role="img" aria-label="四構面因果策略地圖">${join(m.map,([title,body],i)=>`${i?'<span class="demo-cause" aria-hidden="true">⇑</span>':''}<div><strong>${title}</strong><p>${body}</p></div>`)}</div>
      <div class="demo-card demo-clear"><span class="pix">QUEST CLEAR</span><h5>${newEntry?'東南亞新市場進入':'美國成熟市場深化'}</h5><p>兩頁式 A4 執行計畫書與完整策略分析報告，串連診斷、行動、KPI 與風控條件。</p>
      <span class="demo-download">下載兩頁式 A4 執行計畫書 (.docx)</span><span class="demo-download">匯出完整策略分析報告 (.docx)</span><small>交付樣式模擬預覽，非實際下載按鈕。</small></div></div>`);
  }
}
function renderDemo(){
  const newEntry=demoRoute===1,m=demoMarkets[demoRoute];
  $('#demo-target').textContent='範例標的：'+m.target;
  const steps=['01 產業界定','02 HHI 集中度','03 外部掃描','04 策略群組','05 價值鏈 VRIO','06 SWOT 分流',
    ...(newEntry?['07B ADDING 評估','07 IR 方格','07B-1 進入模式']:['07 IR 方格']),'08 TOWS 矩陣','09–10 BSC 與計畫書'];
  const active=[[0],[1,2,3],newEntry?[4,5,6,7,8]:[4,5,6],[steps.length-2,steps.length-1]][demoScene];
  $('.demo-progress').innerHTML=join(steps,(s,i)=>`<li class="${active.includes(i)?'is-active':''}" ${active.includes(i)?'aria-current="step"':''}>${s}</li>`);
  for(const btn of document.querySelectorAll('.console [data-route]')){
    btn.setAttribute('aria-pressed',Number(btn.dataset.route)===demoRoute);
  }
  $('.demo-routes').hidden=demoScene!==2;
  $('.console').dataset.scene=demoScene;
  $('#chat').innerHTML=`<h4>${scenes[demoScene]}</h4>${demoAct(m,newEntry)}`;
}
controls('#tabs',['01 產業界定','02 策略群組','03 SWOT 分流','04 計畫書交付'],i=>{
  demoScene=i;
  renderDemo();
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
