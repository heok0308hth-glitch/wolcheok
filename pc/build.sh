#!/bin/bash
# PC 빌드: pcb.sh 버전
set -e; V=$1; cd "$(dirname "$0")/src"; rm -rf web; mkdir web; cp ../../web/index.html ../../web/game.js web/; cp -r ../../web/assets web/assets
rm -f rsrc_*.syso; mkdir -p winres; cat > winres/winres.json <<J
{"RT_GROUP_ICON":{"APP":{"0000":["icon256.png"]}},"RT_MANIFEST":{"#1":{"0409":{"identity":{"name":"Wolcheok","version":"$V.0.0"},"description":"월척","minimum-os":"win10","execution-level":"as invoker","dpi-awareness":"per monitor v2"}}},"RT_VERSION":{"#1":{"0000":{"fixed":{"file_version":"$V.0.0","product_version":"$V.0.0"},"info":{"0412":{"FileDescription":"월척","ProductName":"월척","CompanyName":"허태혁","FileVersion":"$V","ProductVersion":"$V","LegalCopyright":"허태혁"}}}}}}
J
~/go/bin/go-winres make --arch amd64 --in winres/winres.json
mkdir -p ../../dist; CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "-s -w -H windowsgui" -o ../../dist/Wolcheok-$V-PC.exe .
ls -la ../../dist/Wolcheok-$V-PC.exe; file ../../dist/Wolcheok-$V-PC.exe
