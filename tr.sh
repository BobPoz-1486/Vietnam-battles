# pictures of Khe Sanh Part 2: films, trenches, gun, flag
. ./runks.sh; J="level='normal';touch=true;"
timeout 90 node shot.js $D/p.png "${J}const a=performance.now();KS.land(true);FM.build();const b=performance.now();IN.build();const c=performance.now();FILM.play('incoming',IN.start);go(90);return [b-a,c-b]||go(180)||go(210)||FILM.stop();go(60)" 0 > $D/p.txt 2>&1 &
timeout 90 node shot.js $D/q.png "${J}IN.start();go(20);IN.incT=1e9;IN.put('s1',-1.77);go(20)||IN.put('m1',2.9);go(20)||IN.put('l1',2.56);go(20)||IN.load='shells';IN.hold.visible=IN.box.visible=true;IN.fold.visible=false;IN.put('m8',-1.2);go(20)" 0 > $D/q.txt 2>&1 &
timeout 90 node shot.js $D/r.png "${J}IN.start();go(5);queue.length=0;IN.go('gun1');go(60);KS.yaw=wayTo(...HOTGUNS[0]);IN.gun.flashT=0;go(8)||queue.length=0;IN.go('flag');IN.incT=1e9;go(3);IN.put('F',-1);go(20);IN.duck();go(150)||IN.win();go(120)||go(200)" 0 > $D/r.txt 2>&1 & wait
cat $D/[pqr].txt; python3 sheet.py $D/s.png $D/p0.png $D/p1.png $D/p2.png $D/p3.png $D/q0.png $D/q1.png $D/q2.png $D/q3.png $D/r0.png $D/r1.png $D/r2.png $D/r3.png
