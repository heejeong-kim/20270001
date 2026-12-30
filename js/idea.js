/* 상상 카드: 3주차 페이지에서만 씀. 물건은 1주차에 고른 것을 적고, 만약에와 핵심 기능만 넘겨 봄 */
{
const R=[['obj','내 물건'],['bad','만약에'],['add','핵심 기능']];
const C=[['우산','주인을 따라온다면?','멀어지면 소리로 부름'],['컵','내 몸을 알아본다면?','물 마실 때가 되면 빛이 남'],['화분','말을 걸 수 있다면?','목이 마르면 말로 알려 줌'],['이어폰','부르면 대답한다면?','이름을 부르면 소리로 대답함'],['열쇠','지난 일을 기억한다면?','문을 잠근 시각을 보여 줌'],['가방','안에 든 것을 알아본다면?','빠진 물건을 알려 줌'],['알람 시계','나를 일으켜 세운다면?','일어나서 걸어야 꺼짐'],['지갑','기분을 드러낸다면?','많이 쓴 날에는 색이 바뀜'],['냉장고','음식의 말을 전한다면?','먼저 먹을 것을 말해 줌'],['운동화','걸은 길을 간직한다면?','걸은 만큼 색이 바뀜'],['스탠드','먼 곳까지 불을 켠다면?','두드리면 가족 방에도 불이 켜짐'],['사진첩','소리까지 간직한다면?','사진을 누르면 그날의 소리가 남']];
const sv=get('card3x',[]);let at=0;
$('reel').innerHTML=R.map(r=>`<div><label for="${r[0]}">${r[1]}</label><input type="text" id="${r[0]}" maxlength="40" autocomplete="off"${r[0]==='obj'?' placeholder="1주차에 고른 물건"':''}></div>`).join('');
const v=()=>R.map((r,i)=>$(r[0]).value.trim()||(i?'?':'내 물건'));
const line=()=>{const x=v();return `물건은 ${x[0]}, 만약에 “${x[1]}”, 핵심 기능은 “${x[2]}”`};
const say=()=>{$('sayt').textContent=line();put('card3x',R.map(r=>$(r[0]).value))};
R.forEach((r,i)=>{$(r[0]).value=typeof sv[i]==='string'?sv[i]:i?C[0][i]:'';$(r[0]).oninput=say});say();
$('mix').onclick=()=>{at=(at+1+(Math.random()*(C.length-1)|0))%C.length;R.forEach((r,i)=>{if(i)$(r[0]).value=C[at][i]});say()};
const cp=$('cp'),cpm=$('cpm');cp.onclick=async()=>{const ok=await clip(line());cp.classList.toggle('ok',ok);cpm.textContent=ok?'복사됨':'복사되지 않아 문장을 직접 선택해야 함';setTimeout(()=>{cp.classList.remove('ok');cpm.textContent=''},1800)};
}
