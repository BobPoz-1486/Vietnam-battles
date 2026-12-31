KS.land(true);IN.build();IN.dig(true);const out=[];
const see=(ex,ey,ez,x,z,h)=>{const d=Math.hypot(x-ex,z-ez),y=hillsH(x,z)+h,n=Math.ceil(d/1.5);for(let i=1;i<n;i++){const t=i/n;if(hillsH(ex+(x-ex)*t,ez+(z-ez)*t)>ey+(y-ey)*t)return false}return true};
for(const [k,p] of Object.entries(TN2)){const c=[0,0],a0=Math.atan2(p[1]-c[1],p[0]-c[0]);const r=[];for(let q=-3;q<=3;q++){const a=a0+q*.3;let far=0;for(let d=6;d<150;d+=2){if(see(p[0],hillsH(...p)+1.02,p[1],p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d,1.2))far=d;else if(d-far>30)break}r.push(far)}out.push(k+' '+r.join(','))}
const guns=[];for(let a=0;a<6.28;a+=.26)for(let r=380;r<900;r+=65){const x=Math.cos(a)*r,z=Math.sin(a)*r;if(see(0,H(0,0)+1.65,0,x,z,2)&&!KS.trees.some(t=>Math.hypot(t.x-x,t.z-z)<9))guns.push([Math.round(x),Math.round(z)])}
SHAPE.bunker.computeBoundingBox();const bb=SHAPE.bunker.boundingBox;return[out,guns,bb.min.toArray().map(v=>+v.toFixed(1)),bb.max.toArray().map(v=>+v.toFixed(1))]
