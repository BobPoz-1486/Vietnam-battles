. ./tpics.sh
run(){ ONE=1 timeout 110 node shot.js "$D/$1.png" "level='$2';const RR0=renderer.render;renderer.render=()=>{};const RES=(()=>{ $3 $(cat bot_hq.js) })();renderer.render=RR0;return RES" 0 2>&1 | cut -c1-3000 > "$D/$1.txt"; }
if [ "$1" != 2 ]; then run q1 normal "const FIRST='west';" & run q2 hard "const FIRST='east';" & run q3 normal "const FIRST='west';const QUIET=1;" & run q4 hard "const FIRST='east';const QUIET=1;" & wait; fi
if [ "$1" != 1 ]; then run q5 easy "const FIRST='east';const SLOW=1;" & run q6 normal "const FIRST='east';const QUIET=1;" & wait; fi
for i in 1 2 3 4 5 6; do [ -f $D/q$i.txt ] && echo "== $i" && sed 's/"seen":\[[^]]*\],//' $D/q$i.txt; done
