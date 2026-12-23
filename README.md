# 리와인드 C-90

카세트 퓨처리즘 2.5D 메트로베니아. 브라우저에서 바로 실행된다. 빌드 단계가 없고 음원·이미지 파일도 없다(소리는 WebAudio 합성, 그림은 코드로 만든 모델).

## 실행

```bash
npm run dev        # http://localhost:5173  (Node 20 이상, npm install 불필요)
npm test           # 규칙 검사 (몇 초)
npm run routes     # 모든 구간이 통과 가능한지 자동 풀이 (몇 분). 일부만: node tools/solve.mjs metal 40e6
```

Three.js와 글꼴은 jsDelivr에서 받으므로 인터넷 연결이 필요하다.

## 조작

| 동작 | 키보드 | Xbox 패드 |
| --- | --- | --- |
| 이동 / 점프 / 스핀 | 방향키 / Space / X | 스틱 / A / X |
| 빨리감기 / 되감기 | C / V | B / Y |
| 저장(재생 덱) / 지도 / 일시정지 | ↑ / M / Esc | 십자키 위 / View / Menu |

## 구조

| 파일 | 역할 |
| --- | --- |
| `site/js/sim.js` | 게임 규칙. 화면과 소리를 모르고 60Hz로 계산해 이벤트만 내보낸다 |
| `site/js/level.js` | 방 배치, 구역, 녹음 글 |
| `site/js/data.js` | 곡, 적 도감, 능력, 스토리보드 |
| `site/js/dress.js` | 구역별 무대 장치 |
| `site/js/world.js`, `kit.js`, `actors.js` | 지형, 색과 텍스처, 캐릭터·적·아이템 모델 |
| `site/js/render.js`, `audio.js`, `glyph.js` | 카메라·후처리, 효과음·음악, 버튼 아이콘 |
| `site/js/main.js` | 입력, HUD, 메뉴, 저장, 루프 |
| `tools/` | 개발 서버, 검사, 자동 풀이 |

설계 원칙은 [docs/DESIGN.md](docs/DESIGN.md)에 있다.
