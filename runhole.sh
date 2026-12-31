. ./tpics.sh
run(){ ONE=1 timeout 110 node shot.js "$D/$1.png" "level='$2';const RR0=renderer.render;renderer.render=()=>{};const RES=(()=>{ $3 $(cat bot_hole.js) })();renderer.render=RR0;return RES" 0 2>&1 | cut -c1-2600 > "$D/$1.txt"; }
run h1 normal "" & run h2 hard "" & run h3 normal "const MAPONLY=1;const QUIET=1;" & wait; cat $D/h1.txt $D/h2.txt $D/h3.txt
