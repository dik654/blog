// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/latin-america-exports-import-substitution-and-debt.
 * 장 그림(4장 수출과 세금)의 "외채 이자" 칸(C0·R1, history-positions.tsv 확대 좌표 66·99)을 확대한다.
 * 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다. 장부 숫자는 글의 설명용 가정, 나머지 값은 본문에 있는 값만 쓴다.
 */
const ZOOM = { path: ["3권 경제사", "수출과 세금", "수출액이 줄고 이자까지 늘면"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const REC = (role: string): ShortNode => N("record", "기록 한 줄", role, C[0], R[0], "accent");
const EXPORT = (role: string, tone: Tone = "base"): ShortNode => N("exp", "수출액", role, C[1], R[0], tone);
const INTEREST = (role: string, tone: Tone = "base"): ShortNode => N("int", "외채 이자", role, C[1], R[1], tone);
const BAL = (role: string, tone: Tone = "store"): ShortNode => N("bal", "남는 외화", role, C[0], R[1], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-lx-art",
  tag: "수출과 외채",
  question: "흑자는 왜 적자가 될까?",
  scenes: [
    {
      label: "뒤집힘",
      title: "흑자 10이 적자 18이 된다",
      subtitle: "(가정) 한 나라의 장부",
      diagram: { nodes: [REC("외화 장부"), EXPORT("100 → 80"), INTEREST("10 → 18"), BAL("+10 → −18", "warn")], edges: [E("record", "exp"), E("exp", "int", { dir: "none" }), E("int", "bal")], zoom: ZOOM, highlight: ["bal"] },
      takeaway: "**남는 외화**가 +10에서 −18로 바뀐다",
      narration: "(가정) 수출액이 100에서 80으로, 외채 이자가 10에서 18로 바뀌면 남는 외화는 +10에서 −18이 된다.",
      mentions: ["수출액", "외채 이자", "남는 외화"],
    },
    {
      label: "네 칸",
      title: "무역 증가가 곧 여유는 아니다",
      subtitle: "빼고 남는 것을 본다",
      diagram: { nodes: [REC("네 칸으로 나눔"), EXPORT("물량 × 가격"), N("imp", "수입·송금", "빼는 몫", C[1], R[1]), INTEREST("원리금도", "base"), BAL("다 빼고 남음")].map((n) => n.id === "int" ? { ...n, y: R[2] } : n), edges: [E("record", "exp"), E("exp", "imp"), E("imp", "int"), E("int", "bal", { dir: "none" })], zoom: ZOOM, highlight: ["imp"] },
      takeaway: "**남는 외화**는 수입·송금·이자를 빼야 나온다",
      narration: "수출액은 물량과 가격의 곱이다. 수입·송금과 외채 이자 같은 원리금을 빼야 남는 외화가 나온다.",
      mentions: ["수출액", "수입·송금", "남는 외화"],
    },
    {
      label: "계산",
      title: "두 해의 장부를 나란히 놓는다",
      subtitle: "(가정) 물량·환율 고정",
      diagram: { nodes: [REC("두 해 장부"), N("y1", "첫해", "100−80−10", C[1], R[0]), N("y2", "둘째 해", "80−80−18", C[1], R[1], "warn"), BAL("−18", "warn")], edges: [E("record", "y1"), E("y1", "y2"), E("y2", "bal")], pulses: [{ from: "y1", to: "y2", kind: "payload" }], zoom: ZOOM, highlight: ["y2"] },
      takeaway: "**둘째 해**에는 18이 모자란다",
      narration: "(가정) 첫해에는 100−80−10으로 10이 남고, 둘째 해에는 80−80−18로 −18이 된다. 실제 국가 통계가 아니다.",
      mentions: ["첫해", "둘째 해"],
    },
    {
      label: "시간",
      title: "같은 장부를 긴 시간에 놓는다",
      subtitle: "식민기에서 1982년까지",
      diagram: { nodes: [REC("시간 위의 장부"), N("col", "식민 수출", "은·강제 노동", C[1], R[0]), N("boom", "1870~1913", "수출 호황", C[1], R[1]), N("isi", "수입대체", "대공황 뒤", C[0], R[1]), N("bust", "1982년", "부채위기", C[0], R[2], "warn")], edges: [E("record", "col"), E("col", "boom"), E("boom", "isi"), E("isi", "bust")], zoom: ZOOM, highlight: ["boom", "bust"] },
      takeaway: "**1982년** 위기 앞에 여러 시기가 쌓였다",
      narration: "식민 수출과 1870~1913년 호황, 대공황 뒤 수입대체를 거쳐 1982년 부채위기가 왔다.",
      mentions: ["식민 수출", "1870~1913", "수입대체", "1982년"],
    },
    {
      label: "산업",
      title: "수입대체는 능력과 비용을 함께 남겼다",
      subtitle: "나라마다 결과가 다르다",
      diagram: { nodes: [REC("만든 것과 비용"), N("policy", "관세·공기업", "보호 정책", C[1], R[0]), N("cap", "생산 능력", "철강·차·화학", C[1], R[1], "store"), N("cost", "남은 비용", "약한 수출", C[0], R[1], "warn")], edges: [E("record", "policy"), E("policy", "cap"), E("cap", "cost")], zoom: ZOOM, highlight: ["cap", "cost"] },
      takeaway: "**생산 능력**과 **남은 비용**을 따로 센다",
      narration: "관세·공기업 정책은 생산 능력을 만들었지만 작은 시장과 수입 부품 의존은 남은 비용이 될 수 있었다.",
      mentions: ["관세·공기업", "생산 능력", "남은 비용"],
    },
    {
      label: "이름",
      title: "세 가지 이름을 붙인다",
      subtitle: "수출·대체·중단",
      diagram: { nodes: [REC("세 이름"), N("grow", "수출 주도", "팔아서 키움", C[1], R[0]), N("isi", "수입대체", "국내에서 만듦", C[1], R[1]), N("stop", "자금 중단", "대출이 끊김", C[0], R[1], "warn")], edges: [E("record", "grow"), E("grow", "isi"), E("isi", "stop", { dashed: true, dir: "none" })], zoom: ZOOM, highlight: ["grow", "stop"] },
      takeaway: "**자금 중단**은 만기를 잇던 돈이 끊기는 일이다",
      narration: "수출 주도 성장, 수입대체 산업화, 갑작스러운 자금 중단은 서로 다른 장면을 가리킨다.",
      mentions: ["수출 주도", "수입대체", "자금 중단"],
    },
    {
      label: "번짐",
      title: "적자 18은 환율과 예산으로 번진다",
      subtitle: "손실은 고르지 않다",
      diagram: { nodes: [REC("−18의 뒤"), N("dev", "평가절하", "물가·외채 비용", C[1], R[0]), N("tight", "긴축", "투자·고용 감소", C[1], R[1], "warn"), N("who", "비용 나눔", "집단마다 다름", C[0], R[1], "store")], edges: [E("record", "dev"), E("dev", "tight", { dir: "none" }), E("tight", "who")], zoom: ZOOM, highlight: ["dev", "who"] },
      takeaway: "**비용 나눔**은 사람마다 다르게 온다",
      narration: "평가절하와 긴축 가운데 무엇을 쓰든 비용 나눔은 채권자·기업·노동자·빈곤 가구마다 다르다.",
      mentions: ["평가절하", "긴축", "비용 나눔"],
    },
    {
      label: "호황 연구",
      title: "개방은 낮은 관세를 뜻하지 않았다",
      subtitle: "NBER 연구",
      diagram: { nodes: [REC("19세기 말"), N("boom", "수출 호황", "운송비 하락", C[1], R[0]), N("tariff", "높은 관세", "여러 나라", C[1], R[1]), N("gap", "불평등 증가", "1차 대전 전", C[0], R[1], "warn")], edges: [E("record", "boom"), E("boom", "tariff", { dir: "none" }), E("tariff", "gap", { dir: "none" })], zoom: ZOOM, highlight: ["tariff", "gap"] },
      takeaway: "**수출 호황**과 **불평등 증가**가 함께 있었다",
      narration: "연구는 19세기 말 수출 호황 속에 높은 관세와 여러 나라의 불평등 증가가 함께 있었다고 본다.",
      mentions: ["수출 호황", "높은 관세", "불평등 증가"],
    },
    {
      label: "1982",
      title: "가격·금리·대출이 한꺼번에 왔다",
      subtitle: "IMF·연준 자료",
      diagram: { nodes: [REC("1982년 8월"), N("oil", "산유국 흑자", "은행에 예치", C[1], R[0]), N("loan", "외채 3,270억", "1982년 달러", C[1], R[1], "store"), N("mex", "멕시코", "800억 상환 불가", C[0], R[1], "warn")], edges: [E("record", "oil"), E("oil", "loan"), E("loan", "mex", { label: "중단" })], pulses: [{ from: "oil", to: "loan", kind: "payload" }], zoom: ZOOM, highlight: ["loan", "mex"] },
      takeaway: "**멕시코**는 800억 달러를 못 갚겠다고 알렸다",
      narration: "산유국 흑자가 은행을 거쳐 대출이 됐고 라틴아메리카 외채 3,270억 달러까지 늘었다. 1982년 8월 멕시코가 800억 달러 상환 불가를 알렸다.",
      mentions: ["산유국 흑자", "외채 3,270억", "멕시코"],
    },
    {
      label: "차이",
      title: "나라마다 다른 장부를 남긴다",
      subtitle: "한 문장에 담지 않는다",
      diagram: { nodes: [REC("나라별 장부"), N("mex", "멕시코", "생산망", C[1], R[0]), N("and", "안데스", "광물", C[1], R[1]), N("car", "카리브해", "관광·금융", C[0], R[1]), N("who", "누가 냈나", "자산·세금·통화", C[0], R[2], "accent")], edges: [E("record", "mex", { dir: "none" }), E("car", "who")], zoom: ZOOM, highlight: ["who"] },
      takeaway: "**누가 냈나**를 나라마다 따로 묻는다",
      narration: "멕시코의 생산망, 안데스의 광물, 카리브해의 관광과 금융은 장부가 다르므로 누가 냈나를 나라마다 묻는다.",
      mentions: ["멕시코", "안데스", "카리브해", "누가 냈나"],
    },
  ],
};
