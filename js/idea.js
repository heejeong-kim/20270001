/* 물건 카드: 3주차 페이지에서만 씀 */
{
const R=[['obj','지금 쓰는 물건'],['bad','불편한 점'],['add','핵심 기능']];
const C=[['우산','자꾸 두고 옴','멀어지면 소리로 부름'],['컵','물 마시는 것을 잊음','마실 때가 되면 빛이 남'],['화분','언제 물을 줄지 모름','목이 마르면 말로 알려 줌'],['이어폰','한쪽을 잃어버림','부르면 소리로 대답함'],['열쇠','문을 잠갔는지 헷갈림','잠근 시각을 보여 줌'],['가방','챙길 것을 빠뜨림','빠진 물건을 알려 줌'],['알람 시계','끄고 다시 잠듦','일어나서 걸어야 꺼짐'],['지갑','얼마를 썼는지 모름','많이 쓴 날에는 색이 바뀜'],['냉장고','음식이 상한 줄 모름','먼저 먹을 것을 알려 줌'],['운동화','얼마나 걸었는지 모름','걸은 만큼 색이 바뀜'],['스탠드','가족과 떨어져 지냄','두드리면 가족 방에도 불이 켜짐'],['사진첩','소리는 남지 않음','사진을 누르면 그날의 소리가 남']];
const sv=get('card3',[]);let at=0;
$('reel').innerHTML=R.map(r=>`<div><label for="${r[0]}">${r[1]}</label><input type="text" id="${r[0]}" maxlength="40" autocomplete="off"></div>`).join('');
const v=()=>R.map(r=>$(r[0]).value.trim()||'?');
const line=()=>{const x=v();return `물건은 ${x[0]}, 불편한 점은 “${x[1]}”, 핵심 기능은 “${x[2]}”`};
const say=()=>{$('sayt').textContent=line();put('card3',R.map(r=>$(r[0]).value))};
R.forEach((r,i)=>{$(r[0]).value=typeof sv[i]==='string'?sv[i]:C[0][i];$(r[0]).oninput=say});say();
$('mix').onclick=()=>{at=(at+1+(Math.random()*(C.length-1)|0))%C.length;R.forEach((r,i)=>$(r[0]).value=C[at][i]);say()};
const cp=$('cp'),cpm=$('cpm');cp.onclick=async()=>{const ok=await clip(line());cp.classList.toggle('ok',ok);cpm.textContent=ok?'복사됨':'복사되지 않아 문장을 직접 선택해야 함';setTimeout(()=>{cp.classList.remove('ok');cpm.textContent=''},1800)};
}
