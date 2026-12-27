// 장면 1 overview, 장면 2 why-delegate, 장면 3 agency, 장면 4 rules-or-discretion, 장면 5 measurement, 장면 6 control, 장면 7 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulse } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 정치 2권 2장 그림의 ‘현장 점검’ 칸(222,25)에서 확대해 들어온다. 차량 수·기간·속도는 모두 가상 수치다.
const zoom = { path: ["2권 대표와 집행", "집행과 국제질서", "현장 점검"], origin: { x: 222, y: 25 } } as const;

const SLOTS = {
  decision: [0, 0], time: [0, 1], agency: [1, 0], inspector: [1, 1],
  car: [1, 2], reward: [0, 2], recheck: [1, 3], fix: [0, 3],
} as const;
type Id = keyof typeof SLOTS;

// 앞 장면의 상자를 남기고 하나씩 더한다. 분홍 원은 이번 장면에서 결정이 닿는 길이다.
const LINKS: readonly (readonly [Id, Id])[] = [
  ["decision", "time"], ["decision", "agency"], ["agency", "inspector"], ["inspector", "car"],
  ["reward", "inspector"], ["recheck", "car"], ["recheck", "fix"],
];

function picture(step: number, texts: Partial<Record<Id, readonly [string, string]>>): ShortDiagram {
  const ids = Object.keys(texts) as Id[];
  const [from, to] = LINKS[step];
  const nodes: ShortNode[] = ids.map((id) => {
    const [label, role] = texts[id]!;
    const [col, row] = SLOTS[id];
    return { id, label, role, x: C[col], y: R[row], tone: id === to ? "accent" : id === "decision" ? "store" : "base" };
  });
  const edges = LINKS.slice(0, step + 1).map(([a, b]) => ({ from: a, to: b }));
  const pulses: ShortPulse[] = [{ from, to, kind: "request" }];
  return { nodes, edges, pulses, highlight: [to], zoom };
}

const decision = ["공동 결정", "점검 1,000대"] as const;
const time = ["검사 시간", "200 검사관·일"] as const;
const agency = ["집행기관", "개별 판정"] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-bureau",
  tag: "관료제와 집행",
  question: "점검 결정은 그대로 될까?",
  scenes: [
    {
      label: "결정",
      title: "결정은 1,000대, 시간은 200일분",
      subtitle: "(가정) 검사관 10명에게 주어진 20일",
      diagram: picture(0, { decision, time }),
      takeaway: "같은 **검사 시간**으로 전부를 자세히 볼 수는 없다.",
      narration: "도시가 차량 1,000대를 20일 안에 점검하고 위험한 차량을 먼저 자세히 보라고 정했다고 하자(가정). 검사 시간은 200 검사관·일이어서 모두 정밀하게 보면 200대에서 멈춘다.",
      mentions: ["검사 시간", "200 검사관·일"],
    },
    {
      label: "위임",
      title: "개별 판정은 집행기관의 몫",
      subtitle: "1절 · 직접 볼 수 없어 맡긴다",
      diagram: picture(1, { decision, time, agency }),
      takeaway: "맡길지가 아니라 **어떤 조건으로** 맡길지가 남는다.",
      narration: "의회는 목표와 권한, 금지선을 정하고 차량 한 대씩의 판정은 집행기관에 맡긴다. 양과 전문성, 변화하는 속도 때문에 공동 결정을 한 곳에서 직접 집행하기 어렵다.",
      mentions: ["집행기관", "공동 결정"],
    },
    {
      label: "정보",
      title: "흔적은 검사관이 본다",
      subtitle: "2절 · 아는 것이 갈린다",
      diagram: picture(2, { decision, time, agency, inspector: ["검사관", "흔적을 본다"] }),
      takeaway: "**검사관**이 본 것을 맡긴 쪽은 그대로 보지 못한다.",
      narration: "의회는 점검을 시작한 이유를 알지만 어느 배터리 덮개가 수상한지는 모른다. 검사관은 흔적을 보지만 도시 전체의 우선순위를 혼자 정할 수 없다.",
      mentions: ["검사관"],
    },
    {
      label: "예외",
      title: "목록을 통과한 차량 B",
      subtitle: "3절 · 규칙 밖 흔적 (가정)",
      diagram: picture(3, { decision, time, agency, inspector: ["검사관", "이유를 기록"], car: ["차량 B", "새 개조 흔적"] }),
      takeaway: "목록 밖 흔적은 **기록을 남기는 재량**으로 다시 본다.",
      narration: "차량 B는 목록의 수치를 모두 통과했지만 새 개조 흔적이 있다. 검사관이 정밀 점검으로 넘길 수 있게 하고 그 이유를 남기게 하면 다른 사람이 판단을 다시 볼 수 있다.",
      mentions: ["차량 B", "검사관"],
    },
    {
      label: "평가",
      title: "완료 건수에 건 보상",
      subtitle: "4절 · 설명용 모형",
      diagram: picture(4, { decision, time, agency, inspector: ["검사관", "시간을 나눔"], car: ["차량 B", "새 개조 흔적"], reward: ["완료 보상", "빠른 점검 쪽"] }),
      takeaway: "두 일이 시간을 다투면 **정밀 조사**가 밀릴 수 있다.",
      narration: "완료 보상을 올리면 검사관의 시간은 빠른 점검 쪽으로 옮겨 갈 수 있다. 이 모형에서는 두 일이 같은 시간을 두고 다툴 때 정밀 조사 노력이 줄어든다.",
      mentions: ["완료 보상", "검사관"],
    },
    {
      label: "통제",
      title: "표본을 다른 눈으로",
      subtitle: "5절 · 네 통제 가운데 하나",
      diagram: picture(5, { decision, time, agency, inspector: ["검사관", "시간을 나눔"], car: ["차량 B", "새 개조 흔적"], reward: ["완료 보상", "빠른 점검 쪽"], recheck: ["재검사", "비용이 든다"] }),
      takeaway: "**재검사**는 첫 판정을 드러내지만 검사 시간을 더 쓴다.",
      narration: "통제에는 미리 조건 걸기, 재검사, 팀끼리 견주기, 밖에 공개하기가 있다. 재검사는 첫 판정의 오류를 확인하지만 같은 차량을 두 번 보므로 비용이 든다.",
      mentions: ["재검사"],
    },
    {
      label: "되짚기",
      title: "어느 선택이 결과를 바꿨나",
      subtitle: "6절 · 고칠 곳을 나눠 본다",
      diagram: picture(6, { decision, time, agency, inspector: ["검사관", "시간을 나눔"], car: ["차량 B", "새 개조 흔적"], reward: ["완료 보상", "빠른 점검 쪽"], recheck: ["재검사", "같은 오류?"], fix: ["고칠 곳", "어느 선택?"] }),
      takeaway: "**고칠 곳**은 사람 탓이 아니라 갈라진 선택에서 찾는다.",
      narration: "위험 신호 기준, 검사 순서, 완료 보상, 재검사 결과를 나눠 보면 고칠 곳이 드러난다. 결정과 결과의 차이는 담당자가 게으르지 않아도 생길 수 있다.",
      mentions: ["고칠 곳", "재검사", "완료 보상"],
    },
  ],
};
