import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 basic-tags, 장면 3 advanced-tags, 장면 4 parsing, 장면 5 best-practices
/** 글 머리 큰 그림: ai/xml-prompting(4권 13장 더 읽기). 장 그림의 칸 "게이트웨이"에서 갈라진다. 구체물은 환불을 요청한 고객 이메일 한 건이다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "호출 운영", "게이트웨이", "XML 태그"], origin: { x: 222, y: 25 } };
const POS = { a: [0, 0], b: [1, 0], c: [0, 1], d: [1, 1], e: [0, 2], f: [1, 2], g: [0, 3], h: [1, 3] } as const;

/** 상자 "자리|이름|역할|색", 선 "from>to" 또는 "from>to:라벨"(점선은 "from~to"). 마지막 선에 점이 흐른다. */
function s(label: string, title: string, subtitle: string, boxes: readonly string[], links: readonly string[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = boxes.map((box) => {
    const [key, name, role, tone] = box.split("|");
    const [col, row] = POS[key as keyof typeof POS];
    return { id: key, label: name, role, x: C[col], y: R[row], tone: (tone ?? "base") as ShortNode["tone"] };
  });
  const edges = links.map((link) => {
    const [pair, text] = link.split(":");
    const [from, to] = pair.split(/[>~]/);
    return { from, to, label: text, dashed: pair.includes("~") };
  });
  const last = edges[edges.length - 1];
  const diagram = { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: last ? [last.to] : [] };
  return { label, title, subtitle, diagram: ZOOM ? { ...diagram, zoom: ZOOM } : diagram, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-xml-prompt",
  tag: "13장 곁가지",
  question: "태그는 무엇을 막나?",
  scenes: [
    s("경계", "태그는 지시와 자료의 경계만 그린다", "1절 · 경계와 권한", ["a|고객 이메일|환불 요청|accent", "b|게이트웨이|13.1 호출 칸|muted", "c|XML 태그|지시와 자료|accent", "d|권한|runtime 몫|warn"], ["b~a:곁", "a>c"], "**XML 태그**는 경계일 뿐 **권한**이 아니다", "게이트웨이가 부르는 요청 곁에서 고객 이메일 하나를 XML 태그로 감싼다. 자료의 경계는 보이지만 권한은 따로 강제해야 한다.", ["게이트웨이", "고객 이메일", "XML 태그", "권한"]),
    s("문법", "문자를 바꿔 넣어야 구조가 버틴다", "2절 · 중첩과 escaping", ["a|고객 이메일|R&D < 5", "b|게이트웨이|13.1 호출 칸|muted", "c|serializer|& → &amp;|accent", "d|well-formed|짝과 중첩|accent"], ["b~a", "a>c", "c>d"], "**serializer**가 **well-formed** 구조를 지킨다", "고객 이메일 속 R&D < 5 같은 글자는 serializer가 바꿔 넣어야 태그의 짝과 중첩이 well-formed로 남는다.", ["고객 이메일", "serializer", "well-formed"]),
    s("여러 건", "문서가 여럿이면 번호 대신 id로 부른다", "3절 · identity와 runtime", ["a|고객 이메일|+ 정책 문서", "b|게이트웨이|13.1 호출 칸|muted", "c|serializer|안전하게 넣기", "d|id·source|바뀌지 않음|accent", "f|runtime|실행은 여기|accent"], ["b~a", "a>c", "c>d", "d>f"], "**id·source**로 부르고 실행은 **runtime**", "고객 이메일에 정책 문서가 여럿 붙으면 id·source로 가리킨다. 조건 판정과 도구 실행은 XML이 아니라 runtime이 한다.", ["고객 이메일", "id·source", "runtime"]),
    s("출력 검사", "parse에 성공해도 세 번 더 본다", "4절 · 모델 출력", ["a|고객 이메일|한 건", "b|게이트웨이|13.1 호출 칸|muted", "c|모델 출력|XML 후보|accent", "d|parse|문법 검사", "f|schema·값|필드와 업무", "e|policy|권한 검사|accent"], ["b~a", "a>c", "c>d", "d>f", "f>e"], "**parse** 뒤에 **schema·값**과 **policy**", "고객 이메일을 읽은 모델 출력은 parse를 지난 뒤에도 schema·값 검사와 policy 검사를 거쳐야 실행에 쓴다.", ["고객 이메일", "모델 출력", "parse", "schema·값", "policy"]),
    s("형식 고르기", "같은 요청으로 다른 형식과 견준다", "5절 · paired eval", ["a|고객 이메일|같은 input", "b|게이트웨이|13.1 호출 칸|muted", "c|XML|태그 구획|accent", "d|JSON·기타|같은 조건", "e|paired eval|품질·비용|accent"], ["b~a", "a>c", "c~d", "c>e"], "**paired eval**로 **XML**을 남길지 정한다", "같은 고객 이메일을 XML과 JSON·기타 형식에 넣고 paired eval로 품질과 비용을 재서 형식을 고른다.", ["고객 이메일", "XML", "JSON·기타", "paired eval"]),
  ],
};
