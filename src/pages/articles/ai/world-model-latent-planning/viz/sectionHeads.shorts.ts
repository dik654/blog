import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 5개(본문 절 10개 가운데 2절 black-box, 3절 case, 4절 picture, 8절 source는 h2 바로 아래의 장면형 Viz가 절 전체를 보이고,
 * 1절 overview는 WorldPlanningViz를 h2 바로 아래로 올려 절 전체를 보이므로 새로 만들지 않았다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 같은 틀을 모든 절이 쓴다. 첫 상자는 주인공 "행동 하나"다.
 * 값은 모두 본문에 있는 것이다: 위치 0·목표 2, 위치 −1·0·1을 모두 z=0으로, [+1,+1]·[+1,−1]의 평균 [+1,0], H=2·K=1, 20단계 뒤 목표, 20점(저자 평가).
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "request" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const NEED_HEAD_SHORT: ShortExplainerSpec = { id: "wmlp-head-need", ...head("예쁜 화면", "그럴듯한 다음 화면이면 행동을 고를 수 있을까?", [
  ["행동 하나", "위치 0, 목표 2"],
  ["영상 복원", "배경·색은 잘 맞음"],
  ["행동 구별", "왼쪽·오른쪽 차이"],
  ["필요한 정보", "위치·가림·접촉"],
  ["표현 검사", "버린 정보 없나"],
], [
  [3, "구별", "배경과 색을 잘 복원해도 행동의 차이를 구별하지 못하면 후보를 고를 수 없다", "5절 · 영상 복원과 행동 구별", "**영상 복원**이 좋아도 **행동 구별**이 안 되면 후보를 고를 수 없다", "움직이지 않아도 배경과 색을 잘 복원하는 영상은 예측 오차가 작을 수 있다. 하지만 왼쪽과 오른쪽 행동의 차이를 구별하지 못하면 목표로 갈 후보를 고를 수 없다."],
  [4, "정보", "필요한 것은 행동에 민감한 상태 정보다", "5절 · 필요한 정보", "표현에 **필요한 정보**가 남아 있어야 한다", "필요한 것은 행동에 민감한 상태 정보다. 물체 위치·가림·접촉처럼 뒤따르는 행동을 가르는 정보가 표현에 남아 있어야 한다."],
  [5, "표현", "위치·가림·접촉 정보를 버리지 않았는지 검사한다", "5절 · 표현 검사", "**필요한 정보**를 버리지 않았는지 **표현 검사**로 확인한다", "픽셀 하나하나를 재구성하지 않고 계획에 필요한 표현만 예측하면 계산을 줄일 수 있다. 대신 물체 위치·가림·접촉처럼 뒤따르는 행동에 필요한 정보를 버리지 않았는지 검사해야 한다."],
]) };

export const NAMES_HEAD_SHORT: ShortExplainerSpec = { id: "wmlp-head-names", ...head("이름 붙이기", "각 부품을 무슨 이름으로 부르나?", [
  ["행동 하나", "위치 0, 목표 2"],
  ["변환기", "관측을 표현 z로"],
  ["예측기", "z와 행동으로"],
  ["JEPA", "표현 예측 구조"],
  ["CEM", "후보 분포를 좁힘"],
  ["MPC", "실행 뒤 재계획"],
], [
  [3, "변환·예측", "변환기는 관측을 표현으로 바꾸고 예측기는 다음 표현을 예상한다", "6절 · Encoder와 Predictor", "**변환기**가 관측을 표현으로, **예측기**가 다음 표현을 예상한다", "관측을 숫자 묶음으로 바꾸는 부품이 Encoder(표현 변환기)이고, 그 표현과 행동으로 다음 표현을 예상하는 부품이 Predictor(예측기)다. 이번 가정에서는 z=x, x′=x+a다."],
  [4, "JEPA", "JEPA라는 이름만으로 행동 조건은 보장되지 않는다", "6절 · 표현 예측 구조", "**JEPA**는 표현을 예측하는 구조이고 행동 조건은 보장하지 않는다", "JEPA는 관측을 latent 표현으로 바꾼 뒤 다른 시점·부분의 표현을 예측하는 구조다. 행동을 비교하려면 predictor에 action을 넣고 그 결과를 다시 입력으로 쓰는 rollout이 필요하다."],
  [6, "CEM·MPC", "탐색 방법 CEM과 운영 방식 MPC는 서로 다른 선택이다", "6절 · 탐색과 재관측", "**CEM**은 후보 탐색, **MPC**는 재계획 방식이다", "CEM은 비용이 작은 후보들의 통계로 다음 표본 분포를 좁히는 계획 방법이고, MPC는 계획의 일부를 실행한 뒤 관측을 받아 다시 계획하는 운영 방식이다. 모델 학습, 후보 탐색, 재관측 주기는 서로 다른 선택이다."],
]) };

export const MECHANISM_HEAD_SHORT: ShortExplainerSpec = { id: "wmlp-head-mechanism", ...head("후보 고르기", "후보를 고르는 동안 무엇이 바뀌고 무엇이 그대로일까?", [
  ["행동 하나", "위치 0, 목표 2"],
  ["가중치", "후보별 학습 없음"],
  ["마지막 비용", "목표와 제곱거리"],
  ["elite 평균", "평균 [+1,0]"],
  ["다음 분포", "전역 최적 아님", "warn"],
  ["H=2, K=1", "둘 보고 하나 실행"],
], [
  [3, "비용", "후보마다 마지막 표현과 목표 표현의 제곱거리를 비교한다", "7절 · 가중치는 그대로", "**가중치**는 그대로 두고 **마지막 비용**만 후보마다 구한다", "현재 관측과 목표를 같은 encoder로 표현하고 각 후보를 predictor에 순서대로 넣는다. 마지막 표현과 목표 표현의 제곱거리가 후보의 비용이고, predictor의 학습된 parameter는 후보마다 다시 학습하지 않는다."],
  [5, "CEM", "비용이 낮은 후보들의 평균으로 다음 표본 분포를 만든다", "7절 · CEM의 한 걸음", "**elite 평균** [+1,0]으로 **다음 분포**를 만들지만 최적은 보장하지 않는다", "비용이 낮은 후보 두 개가 [+1,+1]과 [+1,−1]이면 두 행동 좌표의 평균은 [+1,0]이다. CEM은 이 elite 통계를 다음 표본 분포에 쓰고, 탐색 분산도 결과를 바꾸며 전역 최적해는 보장되지 않는다."],
  [6, "H와 K", "미래를 보는 길이 H와 먼저 실행하는 행동 수 K는 다르다", "7절 · H=2, K=1", "**H=2, K=1**은 둘을 보고 하나만 실행한다", "계획을 실행할 때 행동 몇 개를 먼저 쓸지를 뜻하는 K와 미래를 몇 단계 볼지를 뜻하는 H는 서로 다르다. 이 글의 상호작용은 H=2, K=1이다."],
]) };

export const COMPARISON_HEAD_SHORT: ShortExplainerSpec = { id: "wmlp-head-comparison", ...head("표현 붕괴", "예측 오차가 0이면 좋은 표현일까?", [
  ["행동 하나", "위치 0, 목표 2"],
  ["모두 z=0", "위치 −1, 0, 1"],
  ["오차 0", "그러나 구별 불가", "warn"],
  ["SIGReg", "분포 제약"],
  ["V-JEPA 2.1", "20점은 저자 평가"],
], [
  [3, "붕괴", "모든 위치가 같은 표현이면 오차는 0이어도 후보를 구별하지 못한다", "9절 · 모두 0으로", "**모두 z=0**이면 **오차 0**이어도 후보를 구별하지 못한다", "서로 다른 위치 −1, 0, 1을 encoder가 모두 z=0으로 바꾸고 predictor도 0을 내면 다음 표현의 예측 오차는 0이다. 그러나 어떤 행동과 목표도 구별할 수 없다."],
  [4, "SIGReg", "분포 제약이 모든 표현을 0으로 만드는 쉬운 해를 막는다", "9절 · 분포를 맞춤", "**SIGReg**는 표현 분포가 등방 Gaussian과 맞도록 제약한다", "LeWM은 latent prediction loss에 SIGReg를 더해 표현 분포가 등방 Gaussian과 맞도록 제약한다. 모두 0이면 관측별 변화가 없어 이 분포 조건을 충족하지 못한다."],
  [5, "후속", "V-JEPA 2.1의 20점은 저자의 평가이고 훈련 설정도 서로 다르다", "9절 · 같은 줄에 놓기 전", "**V-JEPA 2.1**의 20점은 저자 평가다", "V-JEPA 2.1은 보이는 조각에도 예측 손실을 걸었고, 저자들은 로봇 집기 성공률이 V-JEPA 2-AC보다 20점 오른다고 주장한다(저자 평가). V-JEPA 2, V-JEPA 2-AC, LeWM은 훈련 설정이 서로 다르다."],
]) };

export const LIMITS_HEAD_SHORT: ShortExplainerSpec = { id: "wmlp-head-limits", ...head("계획 범위", "예측이 정확하면 먼 목표도 고를 수 있을까?", [
  ["행동 하나", "2단계 예측"],
  ["따로 재기", "오차·순위·성공률"],
  ["계획 범위", "목표가 안에 있나"],
  ["20단계 뒤", "벽 너머 목표"],
  ["마지막 거리", "이것만으론 모자람", "warn"],
  ["다른 장치", "subgoal·value"],
], [
  [3, "범위", "예측 정확도와 별개로 목표가 계획 범위 안에 있는지 따진다", "10절 · 측정과 범위", "**따로 재기**와 함께 **계획 범위**를 따진다", "1단계 예측 오차, 긴 rollout 오차, 후보 행동의 순위, 실제 closed-loop 성공률은 따로 재야 한다. 2026-09-30의 논문은 예측 정확도만이 아니라 목표가 계획 범위 안에 있는지를 따진다."],
  [5, "벽 너머", "20단계 뒤 목표는 마지막 거리만으로 고르지 못할 수 있다", "10절 · 20단계 뒤", "**20단계 뒤** 목표는 **마지막 거리**만으로 고르지 못할 수 있다", "우리의 2단계 모델이 틀림없이 정확하다고 하자. 목표는 20단계 뒤 장애물 너머에 있고, 네 후보의 마지막 거리만으로는 최선 경로를 고르지 못할 수 있다."],
  [6, "대안", "더 긴 예측이나 subgoal·value가 필요한지 판단한다", "10절 · 이 경계에서", "**다른 장치**가 필요한지 판단한다", "이 경계에서 더 긴 예측이 필요한지 판단해야 하고, 가까운 subgoal이나 별도 value, 제약 모델이 필요한지도 살펴야 한다. 같은 논문의 초록은 계획 범위 안에서는 월드 모델이 도움이 된다고 보고한다."],
]) };
