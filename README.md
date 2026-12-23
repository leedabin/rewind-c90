# 리와인드 C-90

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
| `npm run world` | 방마다 실제로 지나갈 수 있는지, 처음부터 끝까지 진행되는지, 갇히는 곳이 없는지 | 지형이나 문을 바꿨을 때. 바뀐 방만 다시 계산 |
| `npm run world -- dock shaft` | 방 하나의 문과 물건 사이에 필요한 능력 | 방을 만드는 중 |
| `npm run room -- dock` | 방 모양을 글자로 출력 | 방을 만드는 중 |
| `npm run build` | 타입 검사와 배포용 빌드 | 공유 전 |

## 구조

```
src/
  engine/     물리, 규칙, 저장. 화면을 모른다
  world/      map.ts 한 파일에 방 45개의 자리와 문. build.ts가 타일로 만든다
  zones/      구역마다 폴더 하나
    dock/     index.ts(이름, 색, 곡) rooms.ts(방) stage.ts(무대) enemies/(적의 규칙과 모델)
  abilities/  능력
  items/      믹스테이프 곡, 메뉴 장치
  story/      녹음, 스토리보드
  view/       렌더링, 모델, 소리
  app/        입력, HUD, 메뉴, 지도
tools/        자동 풀이와 세계 검사
tests/        규칙 검사
```

의존 방향은 `app → view → zones → engine`이다. `engine`, `world`와 구역의 규칙 파일은 three를 가져오지 않는다.
`engine`, `world`, `zones`의 규칙은 엄격한 타입 검사(`tsconfig.json`)를, 화면 코드는 느슨한 검사(`tsconfig.view.json`)를 받는다.

- 설계 원칙: [docs/DESIGN.md](docs/DESIGN.md)
- 작업 순서와 완료 기준: [docs/ROADMAP.md](docs/ROADMAP.md)

## GitHub Actions 켜기 (선택)

`docs/github-actions/`에 자동 검사(`check.yml`)와 GitHub Pages 게시(`pages.yml`) 설정이 있다. 쓰려면 직접 옮겨서 푸시한다.

```bash
mkdir -p .github/workflows && cp docs/github-actions/*.yml .github/workflows/
git add .github && git commit -m "GitHub Actions 켜기" && git push
```

푸시가 거부되면 `gh auth refresh -s workflow`로 권한을 더한다. Pages는 저장소 Settings > Pages에서 Source를 GitHub Actions로 바꾼 뒤, Actions 탭에서 “Pages 게시”를 실행한다.
