. ./runks.sh
timeout 100 node shot.js $D/f.png "HB.land(true);FILM.play('trees',()=>{});go(90)||FILM.cut(1);go(75)||FILM.cut(2);go(100)||FILM.stop();FILM.play('treesEnd',()=>{});go(140);return 1" 0
python3 sheet.py $D/f.png $D/f0.png $D/f1.png $D/f2.png $D/f3.png
