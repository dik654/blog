// 장면 1 overview, 장면 2 korea-baseline, 장면 3 texas, 장면 4 pjm, 장면 5 ireland, 장면 6 singapore, 장면 7 japan, 장면 8 compare
/**
 * 글 머리 큰 그림: gpu/dc-overseas-grid-rules. 16장(한국에서 짓고 계약한다)의 "전력 심사" 칸에서 갈라지는 사례 글이다. 주인공 "대형 센터"는 장 층과 같은 자리에 있다. 값은 각 나라 공식 문서 확인 값이며 50MW 상계 한도는 2차 해설이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CH = N("ch", "전력 심사", "16장의 칸", 1, 0, "muted");
const ZOOM = { path: ["2권 추론", "한국 계약", "해외 규칙"], origin: { x: 222, y: 25 } } as const;

type Pair = readonly [label: string, role: string];
function scene(label: string, title: string, subtitle: string, reqRole: string, a: Pair, b: Pair, takeaway: string, narration: string, mentions: readonly string[]) {
  return {
    label, title, subtitle,
    diagram: {
      nodes: [N("req", "대형 센터", reqRole, 0, 0, "accent"), CH, N("a", a[0], a[1], 0, 1), N("b", b[0], b[1], 1, 1, "accent")],
      edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }],
      pulses: [{ from: "a", to: "b", kind: "payload" as const }],
      zoom: ZOOM,
      highlight: ["b"],
    },
    takeaway, narration, mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-dco",
  tag: "해외 접속 규칙",
  question: "나라마다 무엇을 물을까?",
  scenes: [
    {
      label: "질문",
      title: "신청하는 곳마다 받는 질문이 다르다",
      subtitle: "1절 · 전력 심사 칸에서 갈라짐",
      diagram: {
        nodes: [N("req", "대형 센터", "계통 접속 신청", 0, 0, "accent"), CH, N("me", "해외 규칙", "나라마다 다름", 1, 1, "warn")],
        edges: [{ from: "req", to: "ch" }, { from: "ch", to: "me", label: "갈라짐", dashed: true }],
        zoom: ZOOM,
        highlight: ["me"],
      },
      takeaway: "**대형 센터**에 전기를 공급할 때 적용하는 **해외 규칙**을 비교한다",
      narration: "16장의 전력 심사에서 해외 규칙으로 넘어간다. 대형 센터가 전력망에 접속할 때 갖춰야 할 요건을 나라별로 살펴본다.",
      mentions: ["전력 심사", "대형 센터", "해외 규칙"],
    },
    scene("한국", "한국은 붙을 수 있는지를 먼저 묻는다", "2절 · 기준선", "평가를 기다림", ["평가서", "10MW 초과"], ["통보서", "그 뒤 신청"], "**평가서**를 내고 **통보서**를 받는다", "한국은 평가서를 내고 통보서를 받아야 전기 사용을 신청한다.", ["평가서", "통보서"]),
    scene("텍사스", "신청서에 비용을 단다", "3절 · SB 6", "신청이 걸러짐", ["75MW 문턱", "대형 부하"], ["보증과 수수료", "진지함 확인"], "**75MW 문턱**에 **보증과 수수료**를 단다", "텍사스는 75MW 문턱 이상의 신청에 부지 증명, 보증과 수수료, 비상 책임을 요구한다.", ["75MW 문턱", "보증과 수수료"]),
    scene("PJM", "발전소 옆 부하는 서비스를 고른다", "4절 · FERC 명령", "송전을 고름", ["공동 입지", "발전소 옆"], ["서비스 셋", "하나를 택함"], "**공동 입지** 부하는 **서비스 셋** 중 고른다", "PJM의 공동 입지 부하는 서비스 셋 가운데 하나를 반드시 택하고, 상계 한도 50MW는 2차 해설 값이다.", ["공동 입지", "서비스 셋"]),
    scene("아일랜드", "발전기를 가져오면 붙여 준다", "5절 · CRU 결정", "설비를 갖춤", ["접속 용량", "10MVA 이상"], ["발전·저장", "그만큼 둠"], "**접속 용량**만큼 **발전·저장**을 둔다", "아일랜드의 10MVA 이상 센터는 접속 용량만큼 발전·저장을 따로 두고 시장에 참여한다.", ["접속 용량", "발전·저장"]),
    scene("싱가포르", "정부가 총량을 나눠 준다", "6절 · 로드맵", "순위를 겨룸", ["총량", "최소 300MW"], ["조건 경쟁", "저탄소·효율"], "**총량** 안에서 **조건 경쟁**으로 정한다", "싱가포르는 최소 300MW의 총량을 저탄소·효율 조건 경쟁으로 나눈다.", ["총량", "조건 경쟁"]),
    scene("일본", "남는 자리를 지도로 알린다", "7절 · 와트·비트", "자리를 찾음", ["여유 지도", "기존 계통"], ["GW급 거점", "먼저 정비"], "**여유 지도**를 보이고 **GW급 거점**을 깐다", "일본은 여유 지도를 공개하고 GW급 거점에는 전기와 통신을 먼저 정비하겠다고 적었다.", ["여유 지도", "GW급 거점"]),
    scene("비교", "같은 장치가 같은 효과를 낼지는 모른다", "8절 · 닮은 곳과 다른 곳", "한국에 대 봄", ["닮은 점", "조건을 요구"], ["다른 구조", "송전은 한전"], "**닮은 점**보다 **다른 구조**를 먼저 따진다", "비용·설비를 조건으로 거는 점은 닮은 점이지만, 전제하는 시장 구조가 다른 구조라 효과는 확인하지 못했다.", ["닮은 점", "다른 구조"]),
  ],
};
