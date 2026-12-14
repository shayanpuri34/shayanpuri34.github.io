const field = $('pitch'), pen = field.getContext('2d');
let target=45, flightFrame=0, deliveryFrame=0, started=null, duration=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function paint(x=0,y=0,trail=[]) {
  const ground=242, scale=9;
  pen.fillStyle='#101c23';pen.fillRect(0,0,840,300);
  pen.strokeStyle='#6c8a91';pen.beginPath();pen.moveTo(20,ground);pen.lineTo(820,ground);pen.stroke();
  pen.fillStyle='#e2b86b';pen.fillRect(24+(target-3)*scale,ground,6*scale,9);
  pen.font='17px monospace';pen.fillText(target+' m',10+target*scale,280);
  pen.strokeStyle='#a2d1e2';pen.beginPath();trail.forEach(([u,v],i)=>i?pen.lineTo(24+scale*u,ground-scale*v):pen.moveTo(24+scale*u,ground-scale*v));pen.stroke();
  pen.fillStyle='#faf3db';pen.beginPath();pen.arc(24+x*scale,ground-y*scale-4,6,0,2*Math.PI);pen.fill();
}
function setup(){
  cancelAnimationFrame(flightFrame);$('degrees').value=$('loft').value+'°';$('speedOut').value=$('pace').value+' m/s';
  $('result').textContent='Target zone: '+(target-3)+'–'+(target+3)+' m.';paint();
}
$('pace').oninput=$('loft').oninput=setup;
$('newTarget').onclick=()=>{target=22+(target-22+11+Math.floor(Math.random()*13))%41;setup()};
$('strike').onclick=()=>{
  cancelAnimationFrame(flightFrame);
  const v=+$('pace').value,theta=+$('loft').value*Math.PI/180,vx=v*Math.cos(theta),vy=v*Math.sin(theta),end=2*vy/9.81,start=performance.now();
  function frame(now){
    const t=reduced.matches?end:Math.min(end,(now-start)*.0025), trail=[];
    for(let i=0;i<=60;i++){const u=t*i/60;trail.push([vx*u,vy*u-4.905*u*u])}
    paint(...trail[60],trail);
    if(t<end)flightFrame=requestAnimationFrame(frame);
    else {const x=vx*end;$('result').textContent=x.toFixed(1)+' m · '+(Math.abs(x-target)<=3?'On target!':x<target?'Short. Try more speed.':'Long. Try less speed.')}
  }
  $('result').textContent='Ball in flight…';frame(start);
};
function endDelivery(message){cancelAnimationFrame(deliveryFrame);started=null;$('swing').textContent='Start delivery';$('verdict').textContent=message}
$('swing').onclick=()=>{
  if(started!==null){const fraction=(performance.now()-started)/duration;endDelivery(fraction<.67?'Early. Let it travel farther.':fraction>.79?'Late. Swing sooner.':'Clean contact!');return}
  started=performance.now();duration=1700+Math.random()*700;$('swing').textContent='Swing';$('verdict').textContent='Delivery in progress…';
  function tick(now){const pos=Math.min(1,(now-started)/duration);$('lane').lastElementChild.style.left=pos*100+'%';if(pos===1)endDelivery('Through to the keeper. Try again.');else deliveryFrame=requestAnimationFrame(tick)}
  tick(started);
};
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!$('timing').hidden&&!document.querySelector('dialog[open]')&&(e.target===document.body||e.target===$('swing'))){e.preventDefault();$('swing').click()}});
function selectFlight(active){
  $('flight').hidden=!active;$('timing').hidden=active;$('flightTab').setAttribute('aria-pressed',active);$('timingTab').setAttribute('aria-pressed',!active);
  endDelivery('Ready at the crease.');$('lane').lastElementChild.style.left='0%';setup();
}
$('flightTab').onclick=()=>selectFlight(true);$('timingTab').onclick=()=>selectFlight(false);setup();
