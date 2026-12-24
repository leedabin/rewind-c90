/** 재생 덱의 정비. 상자에서 나온 릴로 산다. 도장(상자를 전부 부순 방)이 모여야 다음 단계가 열린다. */
export interface Upgrade {
  name: string;
  /** 단계마다의 값과 효과 */
  steps: { cost: number; stamps: number; gives: string }[];
  /** 정비사가 첫 선물로 내줄 수 있다 */
  gift?: true;
  /** 살 때마다 최대 체력이 는다 */
  cells?: number;
}
export const UPGRADES = {
  lens: {
    name: '화물 수신기',
    gift: true,
    steps: [{ cost: 60, stamps: 0, gives: '지도에 남은 상자, 소포, 금 간 벽이 표시된다' }],
  },
  oil: {
    name: '릴 윤활유',
    gift: true,
    steps: [
      { cost: 90, stamps: 1, gives: '되감기에 쓰는 테이프가 18% 준다' },
      { cost: 200, stamps: 6, gives: '되감기에 쓰는 테이프가 18% 더 준다' },
    ],
  },
  cell: {
    name: '예비 배터리',
    cells: 1,
    steps: [
      { cost: 130, stamps: 2, gives: '최대 체력 +1' },
      { cost: 280, stamps: 8, gives: '최대 체력 +1' },
    ],
  },
  head: {
    name: '헤드 연마',
    steps: [{ cost: 180, stamps: 4, gives: '보스에게 주는 피해 +1' }],
  },
} satisfies Record<string, Upgrade>;
export type UpgradeId = keyof typeof UPGRADES;
export const upgradeOf = (k: UpgradeId): Upgrade => UPGRADES[k];
