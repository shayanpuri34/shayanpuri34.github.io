// Analytical potential flow around a cylinder, integrated using normalized local velocity.
function drawFlow(){const c=$('flow'),ctx=c.getContext('2d'),r=+$('rad').value*.7,U=+$('vel').value; $('velout').value=U+' m/s';$('radout').value=(+$('rad').value/100).toFixed(2)+' m';ctx.fillStyle='#0a1017';ctx.fillRect(0,0,640,320);const cx=320,cy=160;for(let k=0;k<21;k++){let x=0,y=15+k*14;ctx.beginPath();ctx.moveTo(x,y);for(let i=0;i<390;i++){const dx=x-cx,dy=y-cy,rr=dx*dx+dy*dy;if(rr<=r*r)break;const ux=U*(1-r*r*(dx*dx-dy*dy)/(rr*rr)),uy=-U*2*r*r*dx*dy/(rr*rr),s=Math.hypot(ux,uy)||1;x+=2.1*ux/s;y+=2.1*uy/s;ctx.lineTo(x,y);if(x>640||y<0||y>320)break}ctx.strokeStyle=`rgba(143,206,236,${.22+U/70})`;ctx.stroke()}ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle='#344853';ctx.fill();ctx.strokeStyle='#d8ebf2';ctx.stroke();ctx.fillStyle='#a8c7d7';ctx.font='12px monospace';ctx.fillText('IDEAL POTENTIAL FLOW · U∞ = '+U+' m/s',16,20)}for(const id of ['vel','rad'])$(id).oninput=drawFlow;drawFlow();
function drawFrame(){const ctx=$('frame').getContext('2d'),a=+$('angle').value*Math.PI/180,F=+$('force').value; $('angleout').value=$('angle').value+'°';$('forceout').value=F+' N';const I=Math.PI*(.025**4-.021**4)/64,delta=F*.5**3/(3*200e9*I);$('beamout').textContent=`Illustrative 0.5 m steel cantilever (25 mm OD, 2 mm wall): tip deflection ${(delta*1000).toFixed(2)} mm.`;ctx.fillStyle='#0a1017';ctx.fillRect(0,0,640,320);const p=[[-2,-.65,-.5],[-2,.65,-.5],[2,-.65,-.5],[2,.65,-.5],[-1.2,-.65,.35],[-1.2,.65,.35],[.9,-.65,.8],[.9,.65,.8],[1.8,-.65,.1],[1.8,.65,.1]],edges=[[0,1],[0,2],[1,3],[2,3],[0,4],[1,5],[4,5],[4,6],[5,7],[6,7],[6,8],[7,9],[8,9],[8,2],[9,3],[0,6],[1,7],[4,1],[5,0],[6,2],[7,3],[6,9],[7,8],[4,7],[5,6]];const proj=([x,y,z])=>[320+100*(x*Math.cos(a)-y*Math.sin(a)),165+45*(x*Math.sin(a)+y*Math.cos(a))-100*z];ctx.lineWidth=2;edges.forEach(([i,j])=>{const x=proj(p[i]),y=proj(p[j]);ctx.strokeStyle='#9cc4da';ctx.beginPath();ctx.moveTo(...x);ctx.lineTo(...y);ctx.stroke()});p.forEach(v=>{ctx.fillStyle='#d4e9f5';ctx.beginPath();ctx.arc(...proj(v),3,0,7);ctx.fill()});ctx.fillStyle='#a8c7d7';ctx.font='12px monospace';ctx.fillText('GENERIC SPACEFRAME · ROTATE VIEW',16,20)}for(const id of ['angle','force'])$(id).oninput=drawFrame;drawFrame();
// A dye pulse follows the same potential-flow field as the streamlines.
let pulseFrame = 0;
function injectDye(height) {
  cancelAnimationFrame(pulseFrame);
  const canvas = $('flow'), ctx = canvas.getContext('2d');
  const particles = Array.from({length:15}, (_, i) => ({x:4,y:height+(i-7)*1.6,trail:[]}));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let previous = 0;
  function advance(time) {
    const steps = still ? 850 : Math.max(1,Math.round(Math.min(40,time-previous||16)/4));
    previous = time;
    drawFlow();
    for (const p of particles) {
      for (let i=0;i<steps && p.x<650;i++) {
        const x=p.x-320,y=p.y-160,rr=x*x+y*y,r=+$('rad').value*.7;
        if (rr<=r*r+0.05) break;
        const speed=+$('vel').value*.063;
        p.x+=speed*(1-r*r*(x*x-y*y)/(rr*rr));p.y-=speed*2*r*r*x*y/(rr*rr);
        p.trail.push([p.x,p.y]);
        if (!still && p.trail.length>95) p.trail.shift();
      }
      ctx.beginPath();p.trail.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle='#ffce86';ctx.lineWidth=1;ctx.stroke();
    }
    if (!still && time-start<12000 && particles.some(p=>p.x<640)) pulseFrame=requestAnimationFrame(advance);
  }
  const start=performance.now();
  advance(start);
}
$('inject').onclick=()=>injectDye(+$('inlet').value);
$('flow').onpointerdown=e=>{
  const b=$('flow').getBoundingClientRect();
  $('inlet').value=Math.round(320*(e.clientY-b.top)/b.height);
  injectDye(+$('inlet').value);
};
let dragStart;
$('frame').onpointerdown=e=>{dragStart=[e.clientX,+$('angle').value];$('frame').setPointerCapture(e.pointerId)};
$('frame').onpointermove=e=>{
  if (!dragStart) return;
  $('angle').value=((dragStart[1]+Math.round(e.clientX-dragStart[0]))%360+360)%360;drawFrame();
};
$('frame').onlostpointercapture=()=>{dragStart=null};
let baseline;
function compareLoad(){
  if (baseline===undefined) return;
  const force=+$('force').value, mmPerNewton=.5**3*1000/(3*200e9*Math.PI*(.025**4-.021**4)/64);
  $('comparison').textContent='Pinned '+baseline+' N · Current '+force+' N · Deflection change '+((force-baseline)*mmPerNewton).toFixed(2)+' mm';
}
$('record').onclick=()=>{baseline=+$('force').value;compareLoad()};
$('force').addEventListener('input',compareLoad);
