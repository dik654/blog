// 장면 1 overview, 장면 2 settlement-range, 장면 3 no-overlap, 장면 4 selection, 장면 5 shadow, 장면 6 access, 장면 7 procedure, 장면 8 boundary
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: dispute-resolution/settlement-and-access(2권 2장 2.1 합의 범위).
 * 주인공 "사건 한 건"과 분홍 원은 장 그림과 같고, 첫 장면은 장 그림의 "합의 범위" 칸(222,25)을 확대한다.
 * 금액·전망·비용은 모두 글의 가정이다. 그림은 어느 합의가 공정한지 정하지 않는다.
 */
const ZOOM = {
  path: ["2권 형벌과 분쟁", "합의와 재판", "합의 범위"],
  origin: { x: 222, y: 25 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

const SLOT = {
  c: { x: C[0], y: R[0] },
  r0: { x: C[1], y: R[0] },
  r1: { x: C[1], y: R[1] },
  l1: { x: C[0], y: R[1] },
  l2: { x: C[0], y: R[2] },
} as const;
type Slot = keyof typeof SLOT;
type Box = readonly [slot: Slot, label: string, role: string, tone?: ShortNode["tone"]];

/** 첫 상자가 주인공이다. links의 마지막 선에 분홍 원이 간다. */
function scene(
  text: Omit<ShortScene, "diagram">,
  boxes: readonly Box[],
  links: readonly (readonly [Slot, Slot])[],
  highlight: readonly Slot[],
): ShortScene {
  const [from, to] = links[links.length - 1];
  return {
    ...text,
    diagram: {
      nodes: boxes.map(([slot, label, role, tone]) => ({
        id: slot,
        ...SLOT[slot],
        label,
        role,
        tone: tone ?? (highlight.includes(slot) ? "accent" : "base"),
      })),
      edges: links.map(([a, b]) => ({ from: a, to: b })),
      pulses: [{ from, to, kind: "request" }],
      highlight,
      zoom: ZOOM,
    },
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-settle-top",
  tag: "합의 범위",
  question: "이 청구는 어디서 끝날까?",
  scenes: [
    scene(
      {
        label: "청구",
        title: "1,200만 원 청구가 곧 합의금은 아니다",
        subtitle: "1절 · 사건과 숫자는 가정",
        takeaway: "청구액은 협상의 **출발점**일 뿐이다",
        narration: "주인 M은 업체 V가 계약대로 알람을 보내지 않아 손해가 커졌다며 1,200만 원을 요구한다. V는 책임이 확실하지 않다며 거절한다. M 앞에는 포기, 합의, 재판이 있다.",
        mentions: ["1,200만 원", "주인 M", "업체 V"],
      },
      [["c", "사건 한 건", "1,200만 원", "accent"], ["r0", "주인 M", "포기·합의·재판"], ["r1", "업체 V", "거절"]],
      [["c", "r1"], ["c", "r0"]],
      ["r0", "r1"],
    ),
    scene(
      {
        label: "합의 범위",
        title: "재판 대안값 사이에서 범위가 열린다",
        subtitle: "2절 · 할인 0.9, 비용 포함 (가정)",
        takeaway: "M의 최저선이 V의 최고선보다 낮아 **합의 범위**가 있다",
        narration: "재판하면 M에게 남는 값은 456만 원이고 V가 물게 될 값은 848만 원이다. 그 사이 금액은 둘 다 받아들일 수 있다. 가운데가 공정한 정답이라는 뜻은 아니다.",
        mentions: ["456만", "848만", "합의 범위"],
      },
      [["c", "사건 한 건", "1,200만 원"], ["r0", "주인 M", "최소 456만"], ["r1", "업체 V", "한도 848만"], ["l1", "합의 범위", "456~848만"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["l1"],
    ),
    scene(
      {
        label: "겹침 없음",
        title: "전망이 벌어지면 범위가 사라질 수 있다",
        subtitle: "3절 · M 90%, V 30% (가정)",
        takeaway: "672만 원과 524만 원은 **겹치지 않는다**",
        narration: "M이 승소 가능성을 90%로 올려 보고 V는 30%로 낮춰 보면 M은 672만 원 이상을 원하고 V는 524만 원까지만 낸다. 정보 차이가 이런 엇갈림을 만들 수 있다.",
        mentions: ["672만", "524만", "90%"],
      },
      [["c", "사건 한 건", "1,200만 원"], ["r0", "주인 M", "최소 672만"], ["r1", "업체 V", "한도 524만"], ["l1", "합의 범위", "겹침 없음", "warn"], ["l2", "승소 전망", "90%와 30%"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"], ["l1", "l2"]],
      ["l2"],
    ),
    scene(
      {
        label: "선택효과",
        title: "재판 기록에는 걸러진 사건만 남는다",
        subtitle: "4절 · 전체 분쟁과의 차이",
        takeaway: "**재판 기록**은 전체 분쟁의 무작위 표본이 아니다",
        narration: "포기한 청구와 판결 전에 합의한 사건은 판결문에 남지 않는다. 그래서 재판 기록만 보고 전체 분쟁을 곧장 추론할 수 없다.",
        mentions: ["재판 기록", "포기", "합의"],
      },
      [["c", "사건 한 건", "어디에 남나"], ["r0", "포기·합의", "판결문에 없음", "muted"], ["r1", "재판 기록", "선택된 사건"]],
      [["c", "r0"], ["c", "r1"]],
      ["r1"],
    ),
    scene(
      {
        label: "법의 그림자",
        title: "새 판결은 재판 없이도 협상을 움직인다",
        subtitle: "5절 · 면책조항 판결 (가정)",
        takeaway: "법은 **재판 전망**을 거쳐 협상에 들어온다",
        narration: "면책조항을 제한하는 새 판결을 두 사람이 자기 사건과 비슷하다고 받아들이면 M의 재판 전망이나 인정 금액이 올라갈 수 있다. 그러면 합의 범위가 함께 움직인다.",
        mentions: ["새 판결", "재판 전망", "합의 범위"],
      },
      [["c", "사건 한 건", "계약 분쟁"], ["r0", "새 판결", "면책조항 제한"], ["r1", "재판 전망", "오를 수 있다"], ["l1", "합의 범위", "함께 이동"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["r1", "l1"],
    ),
    scene(
      {
        label: "접근 비용",
        title: "부담이 커지면 재판이 대안이 못 된다",
        subtitle: "6절 · 부담 300만 → 800만 (가정)",
        takeaway: "M의 대안값이 **−44만 원**이 된다",
        narration: "M의 접근 비용이 800만 원으로 늘면 대안값은 456만 원에서 −44만 원으로 떨어진다. 이 단순 모형에서는 소송을 시작하지 않는 편이 낫다.",
        mentions: ["접근 비용", "−44만 원", "소송"],
      },
      [["c", "사건 한 건", "같은 권리"], ["r0", "접근 비용", "300→800만"], ["r1", "M의 대안값", "−44만 원", "warn"], ["l1", "소송 시작", "않는 편이 낫다"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["r1", "l1"],
    ),
    scene(
      {
        label: "끝나는 방식",
        title: "합의, 조정, 판결은 효력이 다르다",
        subtitle: "7절 · 누가 결론을 정했나",
        takeaway: "**법원 조정**은 사적 합의와 같지 않다",
        narration: "사적 합의는 두 사람의 계약이고, 법원 조정은 조서에 적어 재판상 화해와 같은 효력을 얻는다. 판결은 법원이 증거와 법으로 정한다.",
        mentions: ["사적 합의", "법원 조정", "판결"],
      },
      [["c", "사건 한 건", "어떻게 끝났나"], ["r0", "사적 합의", "당사자 계약"], ["r1", "법원 조정", "조서에 남김"], ["l1", "판결", "법원이 결정"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["r1", "l1"],
    ),
    scene(
      {
        label: "남는 질문",
        title: "600만 원에 합의해도 물을 것이 남는다",
        subtitle: "8절 · 계산이 닿지 않는 곳",
        takeaway: "**범위 안**이었다는 것과 공정했다는 것은 다르다",
        narration: "600만 원은 계산한 범위 안이다. M이 정보를 충분히 가졌는지, 법원에 갈 접근이 있었는지, 판결이 필요한 사건인지는 따로 살펴야 한다.",
        mentions: ["600만 원", "범위 안", "정보", "접근", "판결"],
      },
      [["c", "사건 한 건", "600만 원 합의", "accent"], ["r0", "합의 범위", "범위 안"], ["r1", "정보·접근", "따로 확인"], ["l1", "판결 필요", "공익·압박"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["r1", "l1"],
    ),
  ],
};
