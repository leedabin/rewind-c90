# 리와인드 C-90

**▶ [바로 플레이하기](https://leedabin.github.io/rewind-c90/)** (설치 없이 브라우저에서 실행. 키보드 또는 Xbox 패드)

카세트 퓨처리즘 2.5D 메트로베니아. 브라우저에서 실행된다. 그림과 소리 파일 없이 전부 코드로 만든다.

## 실행

```bash
npm install
npm run dev        # http://localhost:5173 (Node 22.18 이상)
```

고치면 바로 새로 고쳐진다. 원하는 곳에서 바로 시작할 수도 있다. 이때 저장은 건드리지 않는다.

```
http://localhost:5173/?room=hull&at=5,3&abil=rew,dash,dbl&songs=echo,up&mods=all&flow=100
```

## 검사

| 명령 | 보는 것 | 언제 |
| --- | --- | --- |
| `npm test` | 규칙, 보스, 믹스테이프, 저장, 배치 원칙 | 커밋 전 항상 |
| `npm run check` | **고친 파일을 보고 아래에서 필요한 것만 골라 돌린다.** `-- --full`은 전부 | 평소에는 이것 하나 |
| `npm run world` | 방마다 실제로 지나갈 수 있는지, 처음부터 끝까지 진행되는지, 갇히는 곳이 없는지 | 지형이나 문을 바꿨을 때. 바뀐 방에서도 영향이 닿는 발판만 다시 계산 (보통 1분 안) |
| `npm run world -- dock shaft` | 방 하나의 문과 물건 사이에 필요한 능력 | 방을 만드는 중 |
| `npm run room -- dock` | 방 모양을 글자로 출력 | 방을 만드는 중 |
| `npm run minis` | 중간보스를 모르는 봇은 지고 아는 봇은 이기는지 | 중간보스를 고쳤을 때 |
| `npm run ui` | 진짜 브라우저에서 메뉴, 프로필, 패드, 재생 덱, 방 45곳. `-- 메뉴`처럼 이름을 주면 그것만, `-- --shots`를 주면 화면을 `.shots/`에 남긴다. 처음 한 번은 `npx playwright-core install chromium` | 화면이나 메뉴를 고쳤을 때, 배포 전 (약 4분) |
| `npm run same` | 마지막 커밋과 규칙이 한 프레임도 다르지 않은지 | 내용은 그대로 두고 구조만 고쳤을 때 |
| `npm run build` | 타입 검사와 배포용 빌드 | 공유 전 |

## 구조

```
src/
  engine/     물리, 타입, 사건 목록. 게임 내용을 모른다
  game/       규칙을 돌리는 sim.ts와 저장. 화면을 모른다
  songs/      믹스테이프 곡. 곡마다 규칙과 모델
  things/     발판, 함정, 장치, 줍는 것. 물건마다 파일 하나
  world/      map.ts 한 파일에 방 45개의 자리와 문. build.ts가 타일로 만든다
  zones/      구역마다 폴더 하나
    dock/     index.ts(이름, 색) song.ts(악보) rooms.ts(방) stage.ts(무대) enemies/(적의 규칙과 모델)
    minis/    중간보스의 규칙과 모델
  abilities/  능력
  items/      메뉴 장치, 정비
  story/      녹음, 스토리보드, 소포, 일지, 가슴속 목소리, 테마곡
  view/       렌더링, 모델, 소리
  app/        입력, HUD, 메뉴, 지도
tools/        자동 풀이, 세계 검사, 화면 검사(ui/)
tests/        규칙 검사, 버전마다의 저장 예시
```

의존 방향은 `app → view → game → 콘텐츠 → engine` 한쪽이고, `npm test`가 확인한다.
`engine`, `world`, `things`, `zones`의 규칙은 엄격한 타입 검사(`tsconfig.json`)를, 화면 코드는 느슨한 검사(`tsconfig.view.json`)를 받는다.

- 물건, 적, 방, 사건, 저장 칸을 새로 더하는 법: [docs/ADDING.md](docs/ADDING.md)
- 구조 원칙과, 하나를 더할 때 건드리는 파일 수: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- 게임 설계 원칙: [docs/DESIGN.md](docs/DESIGN.md)
- 작업 순서와 완료 기준: [docs/ROADMAP.md](docs/ROADMAP.md)

## 배포

```bash
npm run deploy
```

규칙 검사와 빌드를 통과하면 결과만 `gh-pages` 브랜치에 올리고, 1~2분 뒤 https://leedabin.github.io/rewind-c90/ 에 반영된다. 진행 상황은 플레이하는 사람의 브라우저에 저장되므로 새로 배포해도 남는다.

## 자동 검사 켜기 (선택)

푸시할 때마다 GitHub Actions로 검사하려면 설정 파일을 직접 옮긴다. 푸시가 거부되면 `gh auth refresh -s workflow`로 권한을 더한다.

```bash
mkdir -p .github/workflows && cp docs/github-actions/check.yml .github/workflows/
git add .github && git commit -m "자동 검사 켜기" && git push
```
