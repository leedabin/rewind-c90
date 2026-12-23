#!/usr/bin/env bash
# GitHub Pages 배포: npm run deploy
# 검사하고 빌드한 결과(dist)만 gh-pages 브랜치에 올린다. 작업 중인 브랜치와 파일은 건드리지 않는다.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

npm test --silent | tail -1
npm run build
touch dist/.nojekyll

export GIT_INDEX_FILE
GIT_INDEX_FILE="$(mktemp -u)"
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git --work-tree=dist add -A -f .
tree="$(git write-tree)"

git fetch -q origin gh-pages 2>/dev/null && parent="$(git rev-parse FETCH_HEAD)" || parent=""
if [ -n "$parent" ] && [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then
  echo "바뀐 것이 없어 배포하지 않았다"
  exit 0
fi
commit="$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "배포: $(git log -1 --format='%h %s')")"
git push origin "$commit:refs/heads/gh-pages"
echo "배포했다. 1~2분 뒤 https://leedabin.github.io/rewind-c90/ 에 반영된다"
