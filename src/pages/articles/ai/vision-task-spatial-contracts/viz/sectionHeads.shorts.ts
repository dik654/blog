import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(본문 절 4개 가운데 1절 overview는 h2 바로 아래의 VisionTaskViz가, 3절 preservation은 h2 바로 아래의 StrideGridViz가 절 전체를 보이므로 새로 만들지 않았다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 틀을 쓰고, 장면은 절마다 3개다.
 * 값은 글에 있는 것만 쓴다: 출력 축 B×C_cls, B×K×(C_cls+4), B×C_cls×H_o×W_o와 release 근거로 든 지표 이름(AP·IoU·boundary slice·distortion·perceptual metric).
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
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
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

export const SHAPES_HEAD_SHORT: ShortExplainerSpec = { id: "vtask-head-shapes", ...head("출력 축", "같은 feature가 과제마다 어떤 모양의 답이 될까?", [
  ["feature 텐서", "B×C×H×W"],
  ["공간축 모음", "H·W를 합침"],
  ["분류 출력", "B×C_cls"],
  ["탐지 출력", "물체 K개마다"],
  ["분할 출력", "출력 격자 유지"],
], [
  [3, "분류", "분류는 공간축을 모아 class 축만 남긴다", "2절 · 이미지 하나에 답 하나", "**분류 출력**은 **feature 텐서**의 H·W를 모아 B×C_cls로 만든다", "backbone이 만든 feature 텐서 F의 H와 W를 모으면 이미지마다 class score 하나가 남아 분류 출력은 B×C_cls가 된다. 위치 축은 이 출력에 남지 않는다."],
  [4, "탐지", "탐지는 물체 K개마다 class와 상자 좌표를 붙인다", "2절 · 물체마다 답 하나", "**탐지 출력**은 후보 물체 K개마다 class와 상자 좌표 네 개를 붙인 B×K×(C_cls+4)이다", "분류 출력과 달리 탐지 출력은 선택한 물체 수 K를 축으로 갖고, 물체마다 class score와 상자 좌표 네 개를 함께 낸다. K는 head가 보존하거나 선택한 후보 수다."],
  [5, "분할", "분할은 출력 격자를 유지해 pixel마다 class score를 낸다", "2절 · pixel마다 답 하나", "**분할 출력**은 H_o×W_o 격자를 유지한 B×C_cls×H_o×W_o이다", "분할 출력은 label과 대응할 출력 격자 H_o×W_o를 끝까지 유지하고 격자의 각 위치에 class score를 둔다. 구현마다 anchor·query·mask 표현은 다를 수 있고, 출력 모양만으로 label 좌표와 metric이 정해지지는 않는다. 탐지 출력과 달리 물체 수 K 축은 없다."],
]) };

export const RELEASE_HEAD_SHORT: ShortExplainerSpec = { id: "vtask-head-release", ...head("채택 근거", "분류 정확도가 다른 과제의 채택 근거가 될까?", [
  ["분류 정확도", "한 과제의 증거", "muted"],
  ["공간 과제", "탐지·분할·복원"],
  ["과제별 지표", "AP·IoU·경계"],
  ["같은 조건", "해상도·지연"],
  ["채택", "backbone 선택"],
], [
  [3, "범위", "분류 정확도는 분류 과제의 증거일 뿐이다", "4절 · 한 과제의 증거", "**분류 정확도**는 **공간 과제**의 품질을 대신 증명하지 못한다", "classification 정확도가 높아도 탐지와 분할, 복원이 요구하는 공간 품질은 그 숫자에서 나오지 않는다. 과제마다 label 좌표와 보는 지표가 따로 있다."],
  [4, "지표", "과제마다 봐야 하는 지표가 다르다", "4절 · AP·IoU·경계", "**과제별 지표**는 물체 크기별 AP, IoU와 경계 구간, distortion이다", "탐지는 물체 크기별 AP와 상자 오차를, 분할은 IoU와 경계 구간(boundary slice)을, 복원은 distortion·perceptual metric과 실패한 이미지를 본다. 같은 조건에서 재야 비교가 된다."],
  [5, "채택", "조건을 맞춘 비교를 마친 뒤에야 backbone을 채택한다", "4절 · paired evaluation", "**같은 조건**으로 맞춘 paired evaluation 뒤에야 **채택**한다", "input 해상도·latency·activation memory·pretraining·head budget을 맞춘 paired evaluation을 마친 뒤에야 backbone을 채택한다."],
]) };
