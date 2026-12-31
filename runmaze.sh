. ./tpics.sh
run(){ ONE=1 timeout 110 node shot.js "$D/$1.png" "level='$2';const RR0=renderer.render;renderer.render=()=>{};const RES=(()=>{ $3 $(cat bot_maze.js) })();renderer.render=RR0;return RES" 0 2>&1 | cut -c1-3600 > "$D/$1.txt"; }
true
run q5 normal "const ROAD='kitchen';const QUIET=1;" & run q6 hard "const ROAD='water';const QUIET=1;" & run q4 hard "const ROAD='short';const QUIET=1;" & run q8 normal "const ROAD='short';const QUIET=1;" & wait
for i in 5 6 8 4; do echo "== $i"; cat $D/q$i.txt; done
