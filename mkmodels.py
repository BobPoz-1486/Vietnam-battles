# makes viet_models.js out of the WW2 soldier maker (base.js) plus huey.js
t=open('base.js',encoding='utf-8').read()
import re
i=t.index('/* ---------- The list, and the file ---------- */'); j=t.index('const MID = {'); k=t.index('function simpler(')
head,tail=t[:i],t[k:]
def rep(s,a,b,n=1):
    assert s.count(a)>=1,a[:80]; return s.replace(a,b)
head=re.sub(r"HBT = '#\w+'","HBT = '#4f5637'",head); head=re.sub(r"JPC = '#\w+'","JPC = '#66683f'",head); head=re.sub(r"ASH = '#\w+'","ASH = '#7a4e34'",head); head=re.sub(r"KHAKI = '#\w+'","KHAKI = '#5a5c3e'",head)
head=rep(head,"base = rgb('#7d8262'), cols = ['#4b5738', '#5f4d36', '#8f8a66', '#3c4730']","base = rgb('#66704a'), cols = ['#3f4d2e', '#5b4c33', '#7d8258', '#2f3a24']")
# trousers bloused over black and green jungle boots, instead of canvas leggings
a=head.index("const lg = cloth('#7a6f51'"); b=head.index("boot(B, leather('#6a4a33')",a)
head=head[:a]+"const lg = cloth('#4c5238', { dust: ASH, dirt: 1, low: [-0.42, 0.1] });\n    B.add(loft(finer([[-0.135, 0.058, 0.061, 0, -0.004], [-0.15, 0.066, 0.07, 0, -0.005], [-0.21, 0.066, 0.071, 0, -0.008], [-0.25, 0.06, 0.065, 0, -0.005], [-0.262, 0.046, 0.052, 0, -0.003], [-0.33, 0.044, 0.052, 0, 0.004], [-0.362, 0.047, 0.066, 0, 0.018], [-0.378, 0.046, 0.068, 0, 0.022]], 2), 16, { out: (x, y, z) => (y > -0.255 ? 0.012 : 0.003) * (noise(x * 40, y * 60, z * 40) - 0.5) }), (x, y, z) => y > -0.258 ? lg(x, y, z) : mul(rgb('#434a30'), 0.8 + 0.3 * noise(x * 60, y * 60, z * 60))); "+head[b:].replace("boot(B, leather('#6a4a33')","boot(B, leather('#2b2622')",1)
tail=tail.replace('IWO_CACHE','VIET_CACHE').replace("'iwo_parts'","'viet_parts'").replace("'iwojima.glb'","'viet.glb'").replace('iwo_models.js','viet_models.js').replace("console.log('iwojima.glb'","console.log('viet.glb'")
open('viet_models.js','w',encoding='utf-8').write(head+open('huey.js',encoding='utf-8').read()+tail)
