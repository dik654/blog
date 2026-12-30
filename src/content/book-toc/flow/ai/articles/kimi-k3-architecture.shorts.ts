// 장면 1 overview, 장면 2 axes, 장면 3 configuration, 장면 4 serving, 장면 5 evidence
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/kimi-k3-architecture(1권 5부 19장 19.1절). 장 층(flow-model-arch)의 "Kimi K3" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다. 첫 절(overview)은 <section>에 id가 없고 바깥 <article id="overview">가 id다.
 * 무대 틀: 주인공 "토큰 하나"(분홍 원)는 장 층과 같은 자리(C0·R0)에서 시작하고, 상자를 하나씩 더하며 이어지는 같은 길(C0·R0 → C1·R0 → C1·R1 → C0·R1 → C0·R2)을 지난다.
 * 숫자는 모두 글에 있는 값이다: 93층 = KDA 69층(23×3) + MLA 24층(23×1+1), 토큰 하나당 MLA KV 24층×576×2byte = 27KiB, 1M 문맥 27GiB,
 * TP16이면 rank마다 27GiB, DCP16이면 약 1.7GiB, KDA state 약 414MiB, 약 2.5× 보고.
 * 질문 하나: 한 토큰은 과거·이전 층·전문가 사이를 어떻게 오가나?
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "최신 모델 구조", "Kimi K3"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 세 축은 한 토큰에서 갈라지고, 배치 비교는 같은 문맥 길이에서 시작한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "axes" | "counts" | "placement" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  if (layout === "axes") {
    edges = steps.map((_, i) => ({ from: "req", to: SLOTS[i].id }));
  } else if (layout === "counts") {
    nodes[2].x = C[0];
    nodes[3].x = C[1];
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s2" },
      { from: "s1", to: "s3" }, { from: "s2", to: "s3" },
    ];
  } else if (layout === "placement") {
    nodes[4].x = C[1];
    edges = [
      { from: "req", to: "s1" }, { from: "s1", to: "s2" },
      { from: "s2", to: "s3" }, { from: "s2", to: "s4" },
    ];
  }
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges
        .filter(({ to }) => layout === "axes" || to === last || (layout === "placement" && to === "s3"))
        .map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: layout === "axes" ? ["s1", "s2", "s3"] : layout === "placement" ? ["s3", "s4"] : [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kimi-k3",
  tag: "Kimi K3 구조",
  question: "한 토큰은 과거·이전 층·전문가 사이를 어떻게 오가나?",
  scenes: [
    scene(
      "개요",
      "크기보다 먼저 토큰이 이동하는 세 방향을 나눈다",
      "0절 · 2.8T보다 세 축",
      "입력",
      [["과거 축", "KDA와 MLA"], ["층 축", "Block AttnRes"], ["전문가 축", "LatentMoE"]],
      "크기 하나가 아니라 **세 축**을 따로 본다",
      "2.8T라는 숫자부터 외우면 구조가 보이지 않는다. 토큰 하나가 과거 토큰, 이전 층, 전문가 사이를 어떻게 이동하는지 나누면 K3의 세 축이 KDA와 MLA, Block AttnRes, LatentMoE로 나뉜다.",
      ["토큰 하나", "과거 축", "층 축", "전문가 축"],
      "axes",
    ),
    scene(
      "세 축",
      "과거 토큰을 읽는 방법, 이전 층을 고르는 방법, 전문가 계산 폭을 나눠 본다",
      "1절 · 저장 대 압축, 직전 대 선택",
      "질문의 입력",
      [["과거 질문", "저장 대 압축"], ["층 질문", "직전 대 선택"], ["폭 질문", "전체 대 축소"]],
      "어디서 정보를 읽고 어느 폭으로 계산하는지 **세 질문**으로 나눈다",
      "토큰 하나가 던지는 질문은 셋이다. 과거 전체를 저장할지 고정 state로 압축할지, 직전 층만 받을지 이전 block을 고를지, 전문가 계산을 full width로 할지 routed path만 줄일지를 묻는다. K3에서는 KDA와 MLA가 과거를 읽고 Block AttnRes가 층을 고른다. LatentMoE는 선택형 전문가의 계산 폭을 줄인다.",
      ["토큰 하나", "과거 질문", "층 질문", "폭 질문"],
      "axes",
    ),
    scene(
      "구성",
      "93층은 KDA 69층과 MLA 24층의 장부다",
      "2절 · 23×3과 23×1+1",
      "93층을 통과",
      [["KDA 69층", "23×3"], ["MLA 24층", "23×1에 1 추가"], ["합계 93층", "69+24"]],
      "93개 block이 아니라 **93개 층**이다",
      "토큰 하나가 지나는 공개 구성은 3 KDA와 1 MLA 묶음 23개 뒤에 마지막 MLA 하나가 붙는다. KDA 69층과 MLA 24층을 더하면 합계 93층이고, 93개 block이 있다는 뜻이 아니다.",
      ["토큰 하나", "KDA 69층", "MLA 24층", "합계 93층"],
      "counts",
    ),
    scene(
      "서빙",
      "길이에 비례하는 기록은 MLA 24층의 토큰당 27KiB뿐이다",
      "3절 · 27GiB를 rank에 놓기",
      "문맥에 기록",
      [["MLA 24층", "토큰당 27KiB"], ["1M 문맥", "27GiB"], ["TP16만", "rank마다 27GiB", "warn"], ["DCP16", "약 1.7GiB"]],
      "TP만 쓰면 **복제**되고 DCP가 나눈다",
      "토큰 하나가 MLA 24층에 남기는 기록은 BF16을 가정하면 27KiB다. 여기서 1M 문맥은 1,048,576토큰이므로 27GiB다. TP16만 쓰면 rank마다 같은 27GiB가 복제되고, DCP16을 켜면 약 1.7GiB로 나뉜다.",
      ["토큰 하나", "MLA 24층", "1M 문맥", "TP16만", "DCP16"],
      "placement",
    ),
    scene(
      "근거",
      "구성 사실, 부품 실험, 통합 결과를 다른 근거로 읽는다",
      "4절 · 사실과 해석을 가르기",
      "근거로 읽기",
      [["구성 사실", "공식 config"], ["부품 실험", "제한된 비교"], ["통합 결과", "약 2.5× 보고", "warn"]],
      "2.5×를 부품 하나의 효과로 **바꾸지 않는다**",
      "공식 config는 재현 사실이고 작은 model의 ablation은 제한된 비교다. 같은 loss에 약 2.5× 적은 compute를 보고한 통합 결과는 architecture, data, training을 합친 값이라 KDA 단독 속도 향상으로 바꾸지 않는다.",
      ["토큰 하나", "구성 사실", "부품 실험", "통합 결과"],
    ),
  ],
};
