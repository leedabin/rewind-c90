# 새로 더하는 법

빠뜨린 것은 대부분 `npm run build`가 알려 준다. 이름이나 값을 틀리게 적어도 마찬가지다.

## 물건 (발판, 함정, 장치, 줍는 것)

1. `src/things/<이름>.ts`: 크기, 저장 이름, 방에서 적는 값, 움직임을 `ThingDef` 하나로 적는다.
2. `src/things/index.ts`의 `THINGS`에 한 줄.
3. `src/view/props/`에 모델을 만들고 `src/view/entity.ts`의 `PICTURES`에 한 줄. 보이지 않는 물건이면 `null`.
4. 방 정의(`rooms.ts`)에 `['이름', x, y, { … }]`로 놓는다.

줍는 물건은 `take`만 적으면 된다. 보스가 쥐고 있을 물건이면 방에서 `by: '보스 이름'`을 적는다.
`id`로 정한 저장 이름은 플레이하는 사람의 저장에 남으므로 나중에 바꾸지 않는다.
길을 막거나 열지 않으면 `check: 'soft'`, 반드시 닿아야 하면 `check: 'goal'`. 데키가 지나다니는 길을 바꾸는 물건이면 `tools/solve.ts`에도 알려 준다.

## 사건 (소리, 연출, 진동이 붙는 일)

1. `src/engine/events.ts`에 이름과 내용을 한 줄.
2. 규칙에서 `sim.ev('이름', { … })`.
3. `src/view/audio.ts`의 `SFX`에 소리. 조용한 일이면 빈 함수로 적는다. 빠뜨리면 빌드가 막는다.
4. 필요하면 `src/view/render.ts`의 `event`(연출), `src/app/haptics.ts`(진동), `src/main.ts`의 `onEvent`(알림, 저장).

## 적

1. `src/engine/types.ts`의 `EnemyName`에 이름.
2. `src/zones/<구역>/enemies/<이름>.ts`(규칙과 도감 글), 옆에 `<이름>.view.ts`(모델).
3. 그 구역의 `index.ts`와 `src/zones/views.ts`에 한 줄씩.

## 중간보스

`src/zones/minis/<이름>.ts`, `minis/index.ts`에 한 줄, 모델은 `minis.view.ts`. `tools/minis.ts`에 상대할 봇을 더해 모르면 지고 알면 이기는지 본다.

## 방과 구역

방은 구역의 `rooms.ts`에, 자리와 문은 `src/world/map.ts`에. 바꾼 뒤 `npm run world`를 돌리고 `tools/world-matrix.json`도 커밋한다.

## 저장에 새 칸

- 기본값으로 충분하면 `src/engine/types.ts`의 `Save`와 `src/engine/save.ts`의 `newSave`에 더하면 끝이다.
- 이미 있는 칸의 뜻이나 모양이 바뀌면
  1. 지금 모양의 저장을 `tests/saves/v<지금 번호>.json`으로 남긴다.
  2. `SAVE_VERSION`을 하나 올리고 `STEPS`에 한 단계를 더한다. 이미 있는 단계는 고치지 않는다.
  3. 새 모양의 예시를 `tests/saves/v<새 번호>.json`으로 더한다. `npm test`가 버전마다 진행이 이어지는지 본다.

## 구조만 고쳤을 때

`npm run same`이 마지막 커밋과 지금의 규칙을 같은 입력으로 돌려 견준다. 방 45곳과 중간보스 싸움이 한 프레임도 다르지 않아야 한다.
