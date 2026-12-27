// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: reasoning/argument-and-counterexample(1권 1부 1장 1.1절).
 * 장 층(chapter:ph-inference)의 "반례 찾기" 칸(222,25)을 확대한 그림이다. 앞뒤 칸에는 "카드 결제 90곳 → 다른 업종 50곳"이 오간다.
 * 주인공 "주장 한 줄"(왼쪽 위, accent)은 장 그림과 같고, 둘째 줄만 절마다 지금 따질 주장으로 바뀐다.
 * 가게 숫자는 글의 가정이다. 묵가의 구분을 가게에 대 보는 9번 장면은 원문이 아니라 이 글의 적용이다.
 */
const ZOOM = { path: ["1권 기초", "추론과 지식", "반례 찾기"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CLAIM = (role: string) => N("req", "주장 한 줄", role, C[0], R[0], "accent");
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/** 주장에서 시작해 오른쪽 → 아래 → 왼쪽으로 한 칸씩 따라가는 배치. */
function path(claim: string, a: [string, string, Tone?], b: [string, string, Tone?], c?: [string, string, Tone?]) {
  const nodes = [CLAIM(claim), N("a", a[0], a[1], C[1], R[0], a[2]), N("b", b[0], b[1], C[1], R[1], b[2])];
  if (c) nodes.push(N("c", c[0], c[1], C[0], R[1], c[2]));
  return {
    nodes,
    edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }, ...(c ? [{ from: "b", to: "c" }] : [])],
    pulses: [c ? ask("b", "c") : ask("a", "b")],
    zoom: ZOOM,
    highlight: c ? ["b", "c"] : ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-argument",
  tag: "반례 찾기",
  question: "카드를 받으면 전자제품일까?",
  scenes: [
    {
      label: "첫 주장",
      title: "그럴듯한 말에서 근거와 결론 사이를 본다",
      subtitle: "1절 · 결론이 따라오는가",
      diagram: path("전자제품 가게", ["근거", "카드를 받는다"], ["다리", "따라오는가?", "accent"]),
      takeaway: "**근거**와 **주장 한 줄** 사이의 **다리**를 검사한다",
      narration: "이 가게는 카드를 받으니 전자제품 가게라는 주장 한 줄이 있다. 근거는 카드를 받는다는 것이고, 살필 것은 그 다리다.",
      mentions: ["주장 한 줄", "근거", "다리"],
    },
    {
      label: "나누기",
      title: "이유와 결론을 떼어 놓는다",
      subtitle: "2절 · 검사는 두 번",
      diagram: path("전자제품 가게", ["전제", "이유 문장"], ["사실 검사", "문장이 참인가", "accent"], ["연결 검사", "결론만 거짓?", "accent"]),
      takeaway: "**전제**마다 **사실 검사**와 **연결 검사**를 따로 한다",
      narration: "전제 쪽에는 이유로 내놓은 문장을 둔다. 사실 검사는 그 문장이 참인지 묻고, 연결 검사는 전제를 참으로 놓아도 결론만 거짓일 수 있는지 묻는다.",
      mentions: ["전제", "사실 검사", "연결 검사"],
    },
    {
      label: "가게 100곳",
      title: "카드를 받는 가게는 90곳이다",
      subtitle: "3절 · (가정) 가게 100곳",
      diagram: path("A는 전자제품?", ["카드 결제", "90곳"], ["전자제품", "40곳"], ["다른 업종", "50곳", "warn"]),
      takeaway: "**카드 결제** 90곳 가운데 50곳은 **다른 업종**이다",
      narration: "카드 결제 90곳은 전자제품 40곳과 다른 업종 50곳이다. 가게 A가 카드를 받는다는 것만으로는 어느 쪽인지 정해지지 않는다.",
      mentions: ["카드 결제", "전자제품", "다른 업종"],
    },
    {
      label: "참과 연결",
      title: "참인 문장 둘이 결론을 정해 주지는 않는다",
      subtitle: "4절 · 거꾸로인 경우도 있다",
      diagram: path("A는 전자제품", ["참인 두 문장", "업종은 미정", "warn"], ["폐점 규칙", "모양은 빈틈없음"], ["24시간 영업점", "첫 문장 깨짐", "warn"]),
      takeaway: "**참인 두 문장**도 새고, 빈틈없는 **폐점 규칙**도 틀릴 수 있다",
      narration: "참인 두 문장을 놓아도 A의 업종은 정해지지 않는다. 폐점 규칙은 모양에 빈틈이 없지만 24시간 영업점이 하나라도 있으면 첫 문장을 고쳐야 한다.",
      mentions: ["참인 두 문장", "폐점 규칙", "24시간 영업점"],
    },
    {
      label: "우연",
      title: "맞았다고 해서 알아낸 것은 아니다",
      subtitle: "5절 · 경로를 평가한다",
      diagram: path("A는 전자제품", ["결론", "우연히 맞음"], ["근거", "카드 결제뿐"], ["다음 가게", "실패할 수 있음", "warn"]),
      takeaway: "**결론**이 맞아도 그 **근거**는 **다음 가게**에서 실패한다",
      narration: "A가 정말 전자제품 가게라면 결론은 맞다. 그러나 근거가 카드 결제뿐이면 같은 방법을 다음 가게에 쓸 때 실패할 수 있다.",
      mentions: ["결론", "근거", "다음 가게"],
    },
    {
      label: "이름",
      title: "네 가지 이름은 서로 다른 것을 가리킨다",
      subtitle: "6절 · 전제에서 건전성까지",
      diagram: path("A는 카드 결제", ["전제", "이유 문장"], ["타당성", "연결의 성질", "accent"], ["건전성", "타당+전제 참", "accent"]),
      takeaway: "**타당성**은 연결이고 **건전성**은 참인 전제까지 요구한다",
      narration: "전제를 모두 참으로 놓으면 빠져나갈 데가 없는 연결이 타당성이다. 건전성은 그 위에 전제가 실제로 참일 것을 더한다.",
      mentions: ["전제", "타당성", "건전성"],
    },
    {
      label: "두 형식",
      title: "두 형식 가운데 하나에만 반례가 있다",
      subtitle: "7절 · 같은 가게 A",
      diagram: path("A는 전자제품?", ["첫 형식", "반례 0곳", "store"], ["둘째 형식", "반례 50곳", "warn"], ["식당 A", "결론만 거짓", "warn"]),
      takeaway: "**둘째 형식**은 **식당 A** 한 곳으로 무너진다",
      narration: "첫 형식은 A를 전자제품으로 두고 카드를 받는다고 끌어내므로 반례가 없다. 둘째 형식은 거꾸로 가므로 식당 A를 고르면 결론만 거짓이 된다.",
      mentions: ["첫 형식", "둘째 형식", "식당 A"],
    },
    {
      label: "원전",
      title: "따라온다고 모두 증명은 아니다",
      subtitle: "8절 · 『분석론 전서』",
      diagram: path("A는 10시 폐점", ["추론", "결론이 따라옴"], ["증명", "추론의 한 종류"], ["좋은 전제", "조사가 필요", "accent"]),
      takeaway: "**추론**이 서도 **증명**에는 **좋은 전제**가 필요하다",
      narration: "아리스토텔레스는 추론 일반과 증명을 구분한다. 형식상 따라와도 좋은 전제를 조사하지 않았다면 현실을 증명한 것은 아니다.",
      mentions: ["추론", "증명", "좋은 전제"],
    },
    {
      label: "묵가",
      title: "필요한 이유와 충분한 이유를 가른다",
      subtitle: "9절 · 소고와 대고",
      diagram: path("카드면 충분?", ["소고", "없으면 안 됨"], ["대고", "있으면 된다"], ["카드 결제", "충분하지 않음", "warn"]),
      takeaway: "**소고**는 필요 조건이고 **대고**는 더 큰 원인 묶음이다",
      narration: "『묵자』의 해설 편은 소고와 대고를 나눈다. 이 구분을 가게에 빌려 오면 카드 결제만으로는 업종을 정하기에 충분하지 않다.",
      mentions: ["소고", "대고", "카드 결제"],
    },
    {
      label: "남는 것",
      title: "말의 뜻과 확률은 따로 확인한다",
      subtitle: "10절 · 40/90",
      diagram: path("A는 전자제품?", ["말의 뜻", "어떤 카드?"], ["확률", "40/90 출발점", "accent"], ["새 근거", "간판·재고", "store"]),
      takeaway: "**확률** 40/90은 **새 근거**가 들어오면 바뀐다",
      narration: "카드를 받는다는 말의 뜻부터 맞춘다. 무작위로 한 곳을 골랐다면 확률 40/90이 출발점이고, 간판과 재고 같은 새 근거가 판단을 바꾼다.",
      mentions: ["말의 뜻", "확률", "새 근거"],
    },
  ],
};
