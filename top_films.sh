. ./runks.sh
timeout 100 node shot.js $D/f.png "HB.land(true);FILM.play('top',()=>{});go(100)||FILM.cut(1);go(75)||FILM.cut(2);go(80)||FILM.stop();HT.start();go(5);HT.quiet();me.x=2.6;me.z=-193.6;me.y=H(2.6,-193.6)+1.66;go(120);go(110)||HT.win();go(90)||FILM.cut(1);go(120)||FILM.stop();go(5)" 0
python3 sheet.py $D/f.png $D/f0.png $D/f1.png $D/f2.png $D/f3.png $D/f4.png $D/f5.png $D/f6.png
