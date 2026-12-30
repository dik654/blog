import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: 1절 compression, 3절 guidance, 4절 evaluation. 2절 pipeline은 h2 바로 아래에 절 전체를 보이는 장면형 Viz(LatentPipelineViz)를 올려 두어 새로 만들지 않았다.
 * 각 장면에서 새로 쓰는 상자를 더하고, 같은 입력으로 따로 계산하는 항목에서는 화살표가 갈라진다.
 * 값은 모두 본문에 있는 것이다: 512×512 → 64×64와 위치 수 262,144 → 4,096, εu=2·εc=1.5와 w=1(1.5)·w=3(0.5), 평가 다섯 기준과 p95 지연.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], layout: "chain" | "guidance" = "chain"): Omit<ShortExplainerSpec, "id"> {
  let before = 1;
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
      let links = nodes.slice(1).map((_, i) => [i, i + 1]);
      if (layout === "guidance") {
        nodes[1] = { ...nodes[1], x: C[0], y: R[1] };
        nodes[2].y = R[0];
        if (nodes[3]) nodes[3].x = C[1];
        links = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4]];
      }
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === nodes[use - 1].id || (layout === "guidance" && use === 3 && to === "n1")).map((edge) => ({ ...edge, kind: "payload" })),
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

export const COMPRESSION_HEAD_SHORT: ShortExplainerSpec = { id: "latent-head-comp", ...head("잠재 압축", "복원할 격자를 얼마나 줄일 수 있을까?", [
  ["픽셀 격자", "512×512"],
  ["인코더", "가로·세로 8배씩"],
  ["잠재 격자", "64×64"],
  ["위치 수", "4,096개"],
  ["디코더", "픽셀로 되돌림"],
], [
  [3, "줄이기", "그림의 가로와 세로를 각각 8배 줄이면 64×64 잠재 격자가 된다", "00절 · 두 축을 함께 줄인다", "**인코더**가 두 축을 모두 8배 줄인다", "인코더는 512×512 픽셀 격자의 가로와 세로를 각각 8배 줄여 64×64 잠재 격자를 만든다. 한 축만 줄이는 것이 아니어서 위치의 수는 8배가 아니라 8×8배로 준다."],
  [4, "위치 수", "위치가 262,144개에서 4,096개로 64배 준다", "00절 · 위치 수 계산", "**위치 수**가 64배 적다", "512×512는 위치가 262,144개이고 64×64는 4,096개라서 64배 줄어든다. 다만 채널 수·어텐션·NFE가 달라 실제 속도가 정확히 64배 빨라지지는 않는다."],
  [5, "되돌리기", "디퓨전은 잠재 격자에서 돌고 디코더가 마지막에 픽셀로 되돌린다", "00절 · 손실 압축의 한계", "**디코더**가 되돌려도 버린 세부는 돌아오지 않는다", "디퓨전은 인코더와 디코더 사이의 잠재 격자에서 돌아가고 디코더가 마지막에 픽셀로 되돌린다. 인코더가 버린 세부는 디퓨전이 원본에서 되찾을 수 없으므로 압축은 품질의 상한이 된다."],
]) };

export const GUIDANCE_HEAD_SHORT: ShortExplainerSpec = { id: "latent-head-guide", ...head("조건 안내", "조건은 복원 방향에 어떻게 더할까?", [
  ["잠재값", "잡음 낀 격자"],
  ["무조건 예측", "εu=2"],
  ["조건 예측", "εc=1.5"],
  ["차이 방향", "−0.5"],
  ["안내 예측", "w=3이면 0.5"],
], [
  [3, "두 예측", "같은 잠재값에서 조건을 비운 예측과 조건을 준 예측을 얻는다", "02절 · 한 신경망의 두 동작", "**두 예측**은 같은 잠재값과 시점에서 나온다", "조건을 일부러 비워 가며 학습한 신경망 하나가 같은 잠재값과 시점에서 무조건 예측 εu=2와 조건 예측 εc=1.5를 낸다."],
  [4, "차이", "두 예측의 차이가 조건이 더한 방향이다", "02절 · 조건만의 방향", "**차이 방향**이 조건의 몫이다", "조건 예측에서 무조건 예측을 뺀 εc−εu=−0.5가 조건 때문에 더해진 방향이다. 무조건 예측은 조건과 무관한 공통 방향을 맡는다."],
  [5, "w배", "차이에 w를 곱해 무조건 예측에 더한다", "02절 · 안내 계수 w", "**w=3**이면 조건 예측 너머로 간다", "차이 방향을 한 번 더하면(w=1) 2+1×(−0.5)=1.5로 조건 예측과 같다. 안내 예측은 w=3에서 0.5로 조건 예측을 지나 같은 방향으로 더 나가며, 이때 다양성이 줄고 두 갈래 계산이 든다."],
], "guidance") };

export const EVALUATION_HEAD_SHORT: ShortExplainerSpec = { id: "latent-head-eval", ...head("출시 판정", "좋아 보이는 한 장으로 출시해도 될까?", [
  ["표본 묶음", "같은 조건으로"],
  ["품질 기준", "재구성·FID·포괄"],
  ["조건 기준", "prompt 충실도"],
  ["지연 기준", "p95 지연"],
  ["출시 판정", "모두 통과해야"],
], [
  [3, "따로 재기", "재구성·품질·분포 포괄과 조건 충실도를 따로 잰다", "03절 · 평균 내지 않는다", "**조건 기준**은 품질 기준과 따로 잰다", "같은 조건으로 뽑은 표본 묶음에서 재구성·품질·분포 포괄을 한 갈래로, prompt 충실도를 다른 갈래로 잰다. 서로 다른 단계의 실패를 한 점수로 섞지 않기 위해서다."],
  [4, "비용", "지연도 목표 하드웨어에서 따로 잰다", "03절 · 비용 기준", "**지연 기준**이 비용을 맡는다", "p95 지연은 목표 하드웨어·정밀도·배치·표본추출기에서 잰다. 품질과 조건이 좋아도 예산을 넘는 비용은 다른 기준으로 상쇄되지 않는다."],
  [5, "모두 통과", "한 기준이라도 실패하면 출시하지 않고 기준선은 판본과 함께 적는다", "03절 · AND로 묶는다", "**출시 판정**은 모두 통과해야 난다", "FID가 좋아져도 prompt 충실도가 낮거나 p95 지연이 예산을 넘으면 출시하지 않는다. 기준선은 데이터셋·평가기·표본 수·하드웨어·표본추출기 판본과 함께 적어 두어야 같은 판정을 재현할 수 있다."],
]) };
