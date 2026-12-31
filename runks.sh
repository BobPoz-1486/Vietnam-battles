D=/tmp
names(){ cat game/{settings,models,models_dig,models_pit,models_gag,models_hb,models_hue,moves,world,people,soldiers,heli,effects,sound,battle,mission,lost,hold,tunnel,crimp,maze,hq,pit,film,fire,trench,gaggle,climb,woods,storm,top,city,drill,bridge,houses,tower,medals,home,game}.js > $D/all.js; node --check $D/all.js && echo names ok; }
P(){ ONE=1 timeout 100 node shot.js "$D/$1.png" "level='$2';const RR0=renderer.render;renderer.render=()=>{};const RES=(()=>{ $4 $(cat $3) })();renderer.render=RR0;return RES" 0 2>&1 | tail -n +2 | cut -c1-900 > "$D/$1.txt"; }
