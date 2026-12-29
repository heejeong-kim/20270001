/* 박물관에 걸 작품을 구글 드라이브의 과제 시트에서 읽어 옴
   이름표에는 주제와 학번이 나옴 */
const MUSEUM={
/* 반이 늘면 시트의 탭 이름을 그대로 더함 */
rooms:['A반'],
/* 시트에 “도장” 칸이 있으면 이 수보다 적거나 비어 있는 작품은 준비 중 전시실에 둠 */
pass:10,
sheet:SHEET.match(/\/d\/([^/]+)/)[1]};
/* 깃허브 주소만 받아들이고, 저장소 주소를 적었으면 웹 주소로 바꿈 */
const site=v=>{let u;try{u=new URL(String(v||'').trim().replace(/^(?!https?:)/,'https://'))}catch{return ''}
let h=u.hostname.toLowerCase(),p=u.pathname.replace(/index\.html$/,'');
if(h==='github.com'){const [a,b]=p.split('/').filter(Boolean);if(!a||!b)return '';h=a.toLowerCase()+'.github.io';p='/'+b.replace(/\.git$/,'')+'/'}
return /^[a-z\d-]+\.github\.io$/.test(h)?`https://${h}${p.replace(/\/*$/,'/')}`:''};
/* 표의 첫 줄에서 칸 이름을 찾아 작품 목록으로 바꿈 */
const works=(rows,room)=>{const at=k=>(rows[0]||[]).findIndex(c=>String(c).replace(/\s/g,'').includes(k)),t=at('주제'),a=at('주소'),s=at('도장'),n=at('학번');
if(t<0||a<0)throw Error('주제와 깃허브주소 칸을 찾지 못함');
return rows.slice(1).map(r=>({room,id:n<0?'':String(r[n]??'').trim().slice(0,12),t:String(r[t]??'').trim().slice(0,40),u:site(r[a]),s:s<0?MUSEUM.pass:+r[s]||0})).filter(w=>w.t||w.u).map(w=>({...w,t:w.t||'제목을 정하는 중',on:!!w.u&&w.s>=MUSEUM.pass}))};
/* 방법 1, 웹에 올린 페이지: 링크로 볼 수 있는 시트를 바로 읽음 */
const viaWeb=room=>new Promise((ok,no)=>{const f='mus'+Math.random().toString(36).slice(2),s=document.createElement('script'),end=(g,v)=>{clearTimeout(z);delete window[f];s.remove();g(v)},z=setTimeout(()=>end(no,Error('시트가 답하지 않음')),12000);
window[f]=d=>d.status==='error'?end(no,Error('시트를 읽지 못함')):end(ok,works([d.table.cols.map(c=>c.label),...d.table.rows.map(r=>r.c.map(c=>c?c.v:''))],room));
s.onerror=()=>end(no,Error('시트에 연결하지 못함'));
s.src=`https://docs.google.com/spreadsheets/d/${MUSEUM.sheet}/gviz/tq?tqx=out:json;responseHandler:${f}&headers=1&sheet=${encodeURIComponent(room)}&t=${Date.now()}`;document.head.append(s)});
/* 방법 2, claude.ai에서 연 페이지: 보는 사람의 구글 드라이브 연결로 첫 번째 탭을 읽음 */
const csv=t=>{const o=[[]];let c='',q=false;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+=x;i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){o.at(-1).push(c);c=''}else if(x==='\n'){o.at(-1).push(c);c='';o.push([])}else if(x!=='\r')c+=x}o.at(-1).push(c);return o.filter(r=>r.some(Boolean))};
const text=v=>{if(v.includes('학번')||v.includes(','))return v;return new TextDecoder().decode(Uint8Array.from(atob(v.replace(/\s/g,'')),c=>c.charCodeAt(0)))};
const viaDrive=async()=>{const m=await Promise.race([window.claude.use('mcp'),new Promise(r=>setTimeout(()=>r(null),20000))]);if(!m)throw Error('구글 드라이브가 연결되지 않음');
const r=await m.callTool('Google Drive','download_file_content',{fileId:MUSEUM.sheet,exportMimeType:'text/csv'});
let p=r.payload;if(typeof p==='string')try{p=JSON.parse(p)}catch{}
const b=(r.result?.content||r.content||[]).map(x=>x.resource?.blob||x.resource?.text).find(Boolean),v=typeof p==='string'?p:p?.content||b;
if(!v)throw Error('시트의 내용을 받지 못함');
return works(csv(text(/^\(file/.test(v)?b:v).replace(/^\uFEFF/,'')),MUSEUM.rooms[0])};
const loadWorks=async()=>window.claude?.use?viaDrive():(await Promise.all(MUSEUM.rooms.map(viaWeb))).flat();

/* 예시 작품과 전시 썸네일에서 같은 그림을 씀 */
const sampleStroke = 'stroke="#17150e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const SAMPLE_DRAWINGS = [
`<g class="sw"><path d="M200 70A130 130 0 0 1 330 200H70A130 130 0 0 1 200 70Z" fill="#d92b1f" ${sampleStroke}/><path d="M200 70Q150 120 150 200M200 70Q250 120 250 200M200 54V70M200 200v120a24 24 0 0 0 48 0" fill="none" ${sampleStroke}/></g>`,
`<path d="M130 230h140l-18 110H148Z" fill="#d92b1f" ${sampleStroke}/><g class="sw2"><path d="M200 230V120M200 170Q140 170 130 110Q190 110 200 170M200 140Q210 70 280 80Q270 140 200 140" fill="#74827f" ${sampleStroke}/></g><path class="bl" d="M290 170h70v46h-40l-16 16v-16h-14Z" fill="#fff" ${sampleStroke}/>`,
`<path class="bl" d="M200 170 90 330H310Z" fill="#fff6c4"/><path d="M150 90h100l44 90H106Z" fill="#d92b1f" ${sampleStroke}/><path d="M200 180v150M140 336h120" fill="none" ${sampleStroke}/>`,
`<rect x="100" y="170" width="200" height="130" rx="46" fill="#fff" ${sampleStroke}/><g class="lid"><path d="M100 190v-14a46 46 0 0 1 46-46h108a46 46 0 0 1 46 46v14Z" fill="#d92b1f" ${sampleStroke}/></g><circle class="bl" cx="200" cy="246" r="9" fill="#d92b1f"/>`,
`<circle cx="200" cy="220" r="110" fill="#fff" ${sampleStroke}/><path d="M110 120 150 90M290 120 250 90M140 316l-22 26M260 316l22 26" fill="none" ${sampleStroke}/><path class="mh" d="M200 220V140" fill="none" ${sampleStroke}/><path d="M200 220l46 26" fill="none" ${sampleStroke}/><circle cx="200" cy="220" r="9" fill="#d92b1f"/>`];

/* 각 물건의 그림 크기와 중심을 맞춰 작은 전시 썸네일에서도 실루엣이 보이게 함 */
const samplePortrait = [
  {mid: [200, 184], scale: .80, paper: '#decbb0', light: '#f7eee0', tint: '#a84237'},
  {mid: [244, 210], scale: .76, paper: '#aeb8a8', light: '#e4e8d6', tint: '#94503b'},
  {mid: [200, 213], scale: .83, paper: '#b47b68', light: '#edc3a3', tint: '#762e29'},
  {mid: [200, 234], scale: 1.2, paper: '#afada0', light: '#e9e5d6', tint: '#97483a'},
  {mid: [200, 220], scale: .89, paper: '#c3a373', light: '#f0ddba', tint: '#a54335'},
];

const sampleThumbnail = (drawing, {mid: [x, y], scale, paper, light, tint}) => {
  const art = drawing.replaceAll('#d92b1f', tint);
  return 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
      <defs>
        <radialGradient id="paper" cx="47%" cy="41%" r="73%">
          <stop stop-color="${light}"/>
          <stop offset="1" stop-color="${paper}"/>
        </radialGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="175%">
          <feDropShadow dx="3" dy="9" stdDeviation="11" flood-color="#271913" flood-opacity=".23"/>
        </filter>
      </defs>
      <rect width="480" height="300" fill="url(#paper)"/>
      <g transform="translate(240 148) scale(${scale}) translate(${-x} ${-y})" filter="url(#shadow)">${art}</g>
    </svg>`
  );
};

/* 작품이 하나도 없을 때 보여 줄 예시: 향기 사진기는 완성 샘플로, 나머지는 pages/sample.html로 이어짐 */
const SAMPLE = [
  {
    t: '향기 사진기',
    im: ['../images/museum_1.jpg', '../images/museum_2.jpg', '../images/museum_3.jpg'],
    d: '셔터를 누르면 그 순간의 냄새가 필름에 담기는 사진기',
  },
  {t: '따라오는 우산', d: '두고 멀어지면 주인을 부르는 우산'},
  {t: '말하는 화분', d: '목마른 때를 알려 주는 화분'},
  {t: '기분을 아는 스탠드', d: '하루의 기분에 맞춰 빛이 바뀌는 스탠드'},
  {t: '기다리는 이어폰 케이스', d: '한쪽이 빠지면 닫히지 않는 케이스'},
  {t: '잠을 지키는 알람 시계', d: '깊이 잠든 때를 피해 깨우는 시계'},
].map((work, index) => ({
  ...work,
  im: work.im || [sampleThumbnail(SAMPLE_DRAWINGS[index - 1], samplePortrait[index - 1])],
  id: index ? String(20270000 + index) : '교수',
  room: '예시',
  a: `아이디.github.io/${index ? 20270000 + index : 'scent-camera'}`,
  u: index ? `sample.html#work-${index}` : 'https://claude.ai/artifact/WkLbAh2pNP8GbyWzhyhYpy',
  p: index ? '' : 'talk.html',
  on: true,
  ex: true,
}));
