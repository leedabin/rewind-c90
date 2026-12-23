# 작업 안내

- 먼저 `docs/DESIGN.md`와 `docs/ROADMAP.md`를 읽는다.
- 규칙은 `src/engine`과 구역의 규칙 파일에만 둔다. 거기서 three나 DOM을 가져오지 않는다.
- 커밋 전에 `npm test`와 `npm run build`. 지형이나 문을 바꿨으면 `npm run world`를 돌리고 `tools/world-matrix.json`도 커밋한다.
- 물건 이름(`log:0`, `track:bass`)은 저장에 남으므로 바꾸지 않는다. 저장 모양을 바꾸면 `SAVE_VERSION`을 올리고 `migrate`를 고친다.
- 모든 캐릭터와 이름은 오리지널이다. 다른 작품의 캐릭터나 로고를 넣지 않는다.
- 커밋 메시지는 한국어로, 기능 단위로 나눈다.
