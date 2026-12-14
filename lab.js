const ctx = $('pitch').getContext('2d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const games = {flight: fresh(), timing: fresh()};
let mode='flight', animation=0, running=false, start=0, duration=0, centre=0, radius=0, target=0;
function fresh(){return {balls:[],message:'',record:false}}
function total(game){return game.balls.reduce((sum,n)=>sum+n,0)}
function best(){try{return Number(localStorage.getItem('over-best-'+mode))||0}catch{return 0}}
function afterBall(runs,description){
  const game=games[mode];game.balls.push(runs);running=false;cancelAnimationFrame(animation);
  game.message=description+' · '+(runs===0?'Dot ball.':runs+' runs!');
  if(game.balls.length===6){
    const score=total(game);game.record=score>best();
    if(game.record)try{localStorage.setItem('over-best-'+mode,String(score))}catch{}
    game.message+=' Over complete: '+score+'/36.'+(game.record?' New personal best!':'');
  }
  update();
}
function update(){
  const g=games[mode],done=g.balls.length===6;
  $('runs').textContent=total(g);$('best').textContent=best()||'—';
  $('balls').replaceChildren(...Array.from({length:6},(_,i)=>{
    const ball=document.createElement('span'),n=g.balls[i];
    ball.textContent=n===undefined?'–':n===0?'•':n;
    ball.className=n===undefined?(i===g.balls.length?'current':''):'scored points-'+n;
    ball.setAttribute('aria-label','Ball '+(i+1)+': '+(n===undefined?'unplayed':n+' runs'));return ball;
  }));
  $('strike').textContent=done?'Play another over':'Play shot';
  $('swing').textContent=done?'Play another over':running?'Swing':'Start delivery';
  $(mode==='flight'?'result':'verdict').textContent=g.message;
  $('strike').disabled=mode==='flight'&&running;
}
function different(previous,low,high,gap){
  const choices=Array.from({length:high-low+1},(_,i)=>low+i).filter(n=>Math.abs(n-previous)>=gap);
  return choices[Math.floor(Math.random()*choices.length)];
}
function nextTarget(){target=different(target,21,70,8)}
function nextDelivery(){
  centre=different(centre,26,84,13);radius=9-games.timing.balls.length*.7;
  duration=1850+Math.random()*650-games.timing.balls.length*90;
  const band=$('lane').firstElementChild;
  band.style.left=(centre-radius)+'%';band.style.width=2*radius+'%';band.style.right='auto';
  $('deliveryInfo').textContent='Ball '+(games.timing.balls.length+1)+' · '+(duration<1800?'Quick':duration<2100?'Medium pace':'Slower ball');
}
function scene(x=0,y=0,trail=[]){
  const ground=216,px=n=>35+n*9,py=n=>ground-n*5;
  const sky=ctx.createLinearGradient(0,0,0,220);sky.addColorStop(0,'#071729');sky.addColorStop(1,'#477281');ctx.fillStyle=sky;ctx.fillRect(0,0,840,300);
  for(const side of [42,788]){
    ctx.strokeStyle='#8699a8';ctx.beginPath();ctx.moveTo(side,153);ctx.lineTo(side,39);ctx.stroke();
    ctx.fillStyle='#ffedce';for(let i=-2;i<=2;i++)ctx.fillRect(side+6*i,36,4,5);
  }
  ctx.fillStyle='#172e3d';ctx.beginPath();ctx.moveTo(0,116);ctx.quadraticCurveTo(420,195,840,116);ctx.lineTo(840,193);ctx.lineTo(0,193);ctx.fill();
  for(let i=0;i<168;i++){ctx.fillStyle=i%3?'#71939d':'#dab581';ctx.fillRect(i*5,145+20*Math.sin(i/168*Math.PI)+(i*17%13),2,2)}
  const turf=ctx.createLinearGradient(0,177,0,300);turf.addColorStop(0,'#41695e');turf.addColorStop(1,'#132e32');ctx.fillStyle=turf;ctx.fillRect(0,178,840,122);
  ctx.strokeStyle='#b5cec076';ctx.beginPath();ctx.moveTo(0,ground);ctx.lineTo(840,ground);ctx.stroke();
  ctx.font='15px monospace';ctx.fillStyle='#bed3cb';for(let m=0;m<=80;m+=10){ctx.fillRect(px(m),ground+4,1,8);ctx.fillText(m+'m',px(m)-10,269)}
  ctx.fillStyle='#ffd281';ctx.fillRect(px(target-3),ground-2,54,8);ctx.fillRect(px(target),ground-42,2,42);ctx.beginPath();ctx.moveTo(px(target),ground-42);ctx.lineTo(px(target)+22,ground-34);ctx.lineTo(px(target),ground-27);ctx.fill();ctx.font='bold 21px sans-serif';ctx.fillText(target+' m',px(target)-18,ground-51);
  ctx.strokeStyle='#e5faff';ctx.lineWidth=2;ctx.beginPath();trail.forEach(([u,v],i)=>i?ctx.lineTo(px(u),py(v)):ctx.moveTo(px(u),py(v)));ctx.stroke();
  ctx.fillStyle='#fca083';ctx.beginPath();ctx.arc(px(x),py(y)-5,6,0,Math.PI*2);ctx.fill();
}
function restart(){
  games[mode]=fresh();
  if(mode==='flight'){nextTarget();scene()}else{nextDelivery();$('lane').lastElementChild.style.left='0%'}
  update();
}
$('strike').onclick=()=>{
  if(running)return;if(games.flight.balls.length===6){restart();return}
  running=true;update();
  const theta=+$('loft').value*Math.PI/180,v=+$('pace').value,vx=v*Math.cos(theta),vy=v*Math.sin(theta),end=2*vy/9.81,begin=performance.now();
  function frame(now){
    const t=reduce.matches?end:Math.min(end,(now-begin)*.0025),trail=[];
    for(let i=0;i<=60;i++){const u=t*i/60;trail.push([vx*u,vy*u-4.905*u*u])}
    if(t>=end){
      const landing=vx*t,error=Math.abs(landing-target),old=target;
      if(games.flight.balls.length<5)nextTarget();
      afterBall(error<=1?6:error<=3?4:0,'Landed at '+landing.toFixed(1)+' m (flag '+old+' m)');
    }else animation=requestAnimationFrame(frame);
    scene(...trail[60],trail);
  }frame(begin);
};
function stopDelivery(pos){
  const error=Math.abs(pos-centre),runs=error<=radius*.35?6:error<=radius?4:0;
  afterBall(runs,pos>=100?'Through to the keeper':runs===6?'Timed perfectly':runs?'Clean contact':pos<centre?'Early swing':'Late swing');
  if(games.timing.balls.length<6)nextDelivery();else $('deliveryInfo').textContent='End of over';
}
$('swing').onclick=()=>{
  if(games.timing.balls.length===6){restart();return}
  if(running){stopDelivery(Math.min(100,100*(performance.now()-start)/duration));return}
  start=performance.now();running=true;update();$('verdict').textContent='Ball in play…';
  function tick(now){const pos=Math.min(100,100*(now-start)/duration);$('lane').lastElementChild.style.left=pos+'%';if(pos>=100)stopDelivery(pos);else animation=requestAnimationFrame(tick)}
  tick(start);
};
function switchMode(next){
  if(mode===next)return;cancelAnimationFrame(animation);running=false;mode=next;
  const flight=mode==='flight';$('flight').hidden=!flight;$('timing').hidden=flight;
  $('flightTab').setAttribute('aria-pressed',flight);$('timingTab').setAttribute('aria-pressed',!flight);
  if(flight)scene();else $('lane').lastElementChild.style.left='0%';update();
}
$('flightTab').onclick=()=>switchMode('flight');$('timingTab').onclick=()=>switchMode('timing');
document.addEventListener('keydown',e=>{if(mode==='timing'&&e.code==='Space'&&!e.repeat&&!document.querySelector('dialog[open]')&&(e.target===document.body||e.target===$('swing'))){e.preventDefault();$('swing').click()}});
function readSliders(){ $('degrees').value=$('loft').value+'°';$('speedOut').value=$('pace').value+' m/s' }
$('loft').oninput=$('pace').oninput=readSliders;
nextTarget();nextDelivery();readSliders();scene();update();
