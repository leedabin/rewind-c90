# 작업 안내

- 먼저 `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/ROADMAP.md`를 읽는다.
- 새로 무언가를 더할 때는 `docs/ADDING.md`를 따른다.
- 규칙은 `src/engine`, `src/game`과 콘텐츠의 규칙 파일에만 둔다. 거기서 three나 DOM을 가져오지 않는다.
- 커밋 전에 `npm run check`. 고친 파일을 보고 필요한 검사만 돌린다. 지형이나 문을 바꿨으면 `npm run world`를 돌리고 `tools/world-matrix.json`도 커밋한다.
- 구조만 고쳤으면 `npm run same`으로 규칙이 그대로인지, 화면이나 메뉴를 고쳤으면 `npm run ui`로 확인한다.
- 물건 이름(`log:0`, `track:bass`)은 저장에 남으므로 바꾸지 않는다. 저장 모양을 바꾸면 `SAVE_VERSION`을 올리고 `STEPS`에 한 단계를, `tests/saves`에 예시를 더한다.
- 모든 캐릭터와 이름은 오리지널이다. 다른 작품의 캐릭터나 로고를 넣지 않는다.
- 커밋 메시지는 한국어로, 기능 단위로 나눈다.
