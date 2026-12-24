/** 구역의 화면 쪽 목록: 적 모델과 무대. 규칙 쪽 목록은 index.ts */
import type { ZoneId } from '../engine/types.ts';
import type { View } from '../view/entity.ts';
import type { Stage } from '../view/stagekit.ts';
import { stage as anechoic } from './anechoic/stage.ts';
import { crosstalkView } from './antenna/enemies/crosstalk.view.ts';
import { preechoView } from './antenna/enemies/preecho.view.ts';
import { stage as antenna } from './antenna/stage.ts';
import { bossView } from './core/boss.view.ts';
import { clickView } from './core/enemies/click.view.ts';
import { humView } from './core/enemies/hum.view.ts';
import { stage as core } from './core/stage.ts';
import { dropoutView } from './dock/enemies/dropout.view.ts';
import { walkerView } from './dock/enemies/walker.view.ts';
import { stage as dock } from './dock/stage.ts';
import { stage as hub } from './hub/stage.ts';
import { feedbackView } from './server/enemies/feedback.view.ts';
import { flutterView } from './server/enemies/flutter.view.ts';
import { hissView } from './server/enemies/hiss.view.ts';
import { stage as server } from './server/stage.ts';
import { chewedView } from './wet/enemies/chewed.view.ts';
import { puffView } from './wet/enemies/puff.view.ts';
import { shedView } from './wet/enemies/shed.view.ts';
import { stage as wet } from './wet/stage.ts';

export const STAGES: Record<ZoneId, Stage> = { dock, server, hub, wet, anechoic, antenna, core };
export const ENEMY_VIEWS: Record<string, View> = {
  walker: walkerView,
  dropout: dropoutView,
  feedback: feedbackView,
  flutter: flutterView,
  hiss: hissView,
  hum: humView,
  click: clickView,
  crosstalk: crosstalkView,
  preecho: preechoView,
  shed: shedView,
  puff: puffView,
  chewed: chewedView,
  boss: bossView,
};
