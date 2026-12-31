// plays the tunnel tryout: walks from place to place, uses what it finds, shoots who it sees
const R=[],D=1/30;let f=0;const way=(typeof SIDE!=='undefined'&&SIDE==='east')?['a1','a2','WIRE','a3','r1','e1','e2','e3','e4','e5']:['a1','a2','WIRE','a3','r1','w1','w2','w3','w4','r2'];const list=[...way,'HATCH','b1','b2','bn','b3','b4','r3','PAP','c1','c2','c3','c4','UP'];
TN.start();const adv=()=>{step(D);f++};for(let i=0;i<120;i++)adv();let i=0,stuck=0,seen=[];const quiet=typeof QUIET!=='undefined';
while(i<list.length&&f<30*400&&mode==='tunnel'){const n=list[i],P=TN.p;if(TN.over){R.push('down at '+n+' '+f/30);while(TN.over)adv();back();continue}
 if(sayText()!==seen[seen.length-1])seen.push(sayText());
 const foe=!quiet&&TN.men.find(s=>s.alive&&s.sees);held.fire=false;if(foe&&TN.t>3){me.yaw=Math.atan2(-(foe.pos.x-P.x),-(foe.pos.z-P.z));const d=Math.hypot(foe.pos.x-P.x,foe.pos.z-P.z);me.pitch=Math.atan2(foe.fy+(foe.crouch?.85:1.25)-camera.position.y,d);keys.KeyW=false;if((f%24)===0){TN.shoot()}adv();continue}
 let t=n==='WIRE'?[WIRE.x+.1,0,WIRE.z+.8]:n==='HATCH'?[-1.1,0,-27.2]:n==='PAP'?[-1,0,-14.6]:n==='UP'?[8,0,-2]:PLACES[n];
 if(quiet&&P.z<-20&&P.y>-4)TN.light=false;
 const dx=t[0]-P.x,dz=t[2]-P.z,d=Math.hypot(dx,dz);me.pitch=-.15;me.yaw=Math.atan2(-dx,-dz);
 const use=(n==='WIRE'&&!TN.cut)||(n==='HATCH'&&!TN.open)||(n==='PAP'&&!TN.got)||n==='UP';
 if(d<(use?.25:.45)){keys.KeyW=false;if(use){const q=n==='WIRE'?[WIRE.x,WIRE.z]:n==='HATCH'?[-2,-27.2]:n==='PAP'?[-1,-15.5]:[8,-2];me.yaw=Math.atan2(-(q[0]-P.x),-(q[1]-P.z));adv();if(!TN.near)R.push('nothing to use at '+n);TN.use();for(let k=0;k<90&&mode==='tunnel';k++)adv();if(n==='HATCH'){me.yaw=Math.PI/2;keys.KeyW=true;for(let k=0;k<45;k++)adv();keys.KeyW=false;for(let k=0;k<30;k++)adv()}}if(TN.over||(n==='HATCH'&&TN.at!=='deep')){while(TN.over)adv();R.push('down using '+n);back();continue}R.push(n+' '+(f/30).toFixed(0));i++;stuck=0;continue}
 keys.KeyW=true;if(quiet)keys.KeyC=true;adv();if(++stuck>30*40){R.push('STUCK '+n+' '+P.x.toFixed(2)+','+P.y.toFixed(2)+','+P.z.toFixed(2));break}}
function back(){i=TN.at==='top'?0:TN.at==='sleep'?5:list.indexOf('HATCH')+1;keys.KeyW=false}
function sayText(){return $('say').textContent}
return {R:R.join(' | '),mode,t:TN.t,shots:TN.shots,hits:TN.hits,downs:TN.downs,men:TN.men.map(s=>[s.alive,s.alert,s.sus]),seen,end:$('endText').textContent.slice(0,80)};
