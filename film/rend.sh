cd /home/claude/w/film; rm -f r_*.log
for a in F1 F2 F3 F4 F5; do nice -n 8 python3 films.py $a go > r_$a.log 2>&1; done; echo done > r_all.log
