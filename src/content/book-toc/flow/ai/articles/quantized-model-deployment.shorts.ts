// 장면 1 overview, 장면 2 weight-budget, 장면 3 resident-ledger, 장면 4 runtime-release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/quantized-model-deployment(4권 7부 28장). 장 그림의 "배포 메모리" 칸(C0·R2)을 확대한 그림이다.
 * 주인공 "가중치"는 27B parameter를 담은 weight 상자다. 숫자는 글의 산수이며 장비에서 잰 값이 아니다.
 * 장면 3의 14→3.5 GB, 24→13.8 GB는 글이 따로 가정한 더 작은 설명용 model이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "배포 메모리"], origin: { x: 66, y: 173 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]];
const BOXES: readonly Box[] = [
  ["byte 계산", "BF16 약 54 GB", C[0], R[1]],
  ["dtype별 합", "INT4 약 13.5 GB", C[0], R[2]],
  ["실행 peak", "24→13.8 GB", C[0], R[3], "warn"],
  ["요청 전체", "최대 약 1.43배", C[1], R[3]],
];

/** 가중치 상자(C0·R0)에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number, role: string) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role, x: C[0], y: R[0], tone: "accent" }];
  BOXES.slice(0, count).forEach(([label, sub, x, y, tone], i) => nodes.push({ id: `s${i + 1}`, label, role: sub, x, y, tone: tone ?? (i === count - 1 ? "accent" : "base") }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [count ? `s${count}` : "w"] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-qmd",
  tag: "배포 메모리",
  question: "GPU에 정말 들어가나?",
  scenes: [
    {
      label: "개요",
      title: "parameter 수를 GPU byte로 바꿔 센다",
      subtitle: "1절 · 27B와 48 GB 카드",
      diagram: scene(1, "27B"),
      takeaway: "**byte 계산**으로 보면 BF16 27B는 48 GB 카드를 넘는다",
      narration: "가중치 27B를 BF16으로 담으면 byte 계산 결과가 약 54 GB라서 48 GB 카드 한 장에는 raw weights조차 들어가지 않는다.",
      mentions: ["byte 계산"],
    },
    {
      label: "바닥값",
      title: "bit 폭을 바꾸면 바닥값이 함께 바뀐다",
      subtitle: "2절 · 8로 나눈 값",
      diagram: scene(2, "FP8 약 27 GB"),
      takeaway: "**dtype별 합**에 metadata를 더해야 한다",
      narration: "가중치 27B의 raw 바닥값은 FP8이면 약 27 GB, packed INT4면 약 13.5 GB다. 실제로는 dtype별 합을 구하고 scale 같은 metadata를 더한다.",
      mentions: ["가중치", "dtype별 합"],
    },
    {
      label: "실행 합산",
      title: "줄인 파일 위에 실행 때의 항이 얹힌다",
      subtitle: "3절 · 더 작은 설명용 model",
      diagram: scene(3, "14→3.5 GB"),
      takeaway: "가중치가 4분의 1이 돼도 **실행 peak**는 4분의 1이 안 된다",
      narration: "더 작은 설명용 model의 가중치는 14 GB에서 3.5 GB로 줄지만, metadata와 activation·state, 작업 공간이 얹혀 실행 peak는 24 GB에서 13.8 GB에 그친다.",
      mentions: ["가중치", "실행 peak"],
    },
    {
      label: "속도 판정",
      title: "압축률과 요청 속도는 따로 잰다",
      subtitle: "4절 · p=0.6, 2배 kernel",
      diagram: scene(4, "kernel 2배"),
      takeaway: "kernel이 2배여도 **요청 전체**는 최대 약 1.43배다",
      narration: "교체된 구간이 60%이고 kernel이 2배 빨라도 남은 시간이 그대로라서 요청 전체는 최대 약 1.43배다. 파일 크기 축소와 속도 향상은 다른 판정이다.",
      mentions: ["kernel", "요청 전체"],
    },
  ],
};
