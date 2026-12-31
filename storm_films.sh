. ./runks.sh
timeout 100 node shot.js $D/f.png "HB.land(true);FILM.play('storm',()=>{});go(100)||FILM.cut(1);go(75)||FILM.cut(2);go(100)||FILM.stop();ST.start();go(5);ST.win();go(60)||go(110)||FILM.stop();go(5)||touch=true;ST.start();ST.go('carry',true);queue.length=0;say('');me.pitch=0;ST.loud=false;ST.burstT=9;go(8);keys.KeyW=true;go(9)" 0
python3 sheet.py $D/f.png $D/f0.png $D/f1.png $D/f2.png $D/f3.png $D/f4.png $D/f5.png $D/f6.png
