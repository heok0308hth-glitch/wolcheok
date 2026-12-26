cd /home/claude/w; for b in b1 b2 b3 b4 b5; do timeout 400 node test/boss.mjs $b 0 knife 4; done
