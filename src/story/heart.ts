/** 가슴속 테이프. 앉아서 들으면 한 줄씩 들린다. 능력을 얻고 큰 결함을 넘을수록 뒷부분이 또렷해진다. */
import type { Save } from '../engine/types.ts';

export const HEART: string[] = [
  '“(치직) …키야. …들려?”',
  '“데키야, 들려? 나는 네가 넘어지는 소리로 몇 층인지 맞히곤 했어.”',
  '“겁나면 세 박자로 걸어. 하나, 둘, 되감고. 알지?”',
  '“네가 늦는 날엔 다들 문을 안 잠갔어. 아무도 그러자고 한 적은 없는데.”',
  '“큰 녀석을 만나면 먼저 들어 봐. 뭐든 움직이기 전에 소리를 내거든.”',
  '“지우는 소리가 가까워. 그래서 너한테 맡기는 거야. 서두르지 말고, 부서지지도 말고.”',
  '“잘 때 부르던 노래 기억나? 라, 라라, 라… 뒤는 네가 불러.”',
  '“여기까지 들었으면 거의 다 왔네. 고마워. 정말로.”',
];
/** 지금 들을 수 있는 줄의 수 */
export const heartOpen = (s: Save) =>
  Math.min(HEART.length, 1 + Math.floor((Object.keys(s.abil).length + Object.keys(s.got).filter(k => k.startsWith('mini:')).length) / 2));
