import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/xml-prompting의 절 머리 흐름 그림. 값과 조건은 각 절 본문의 것이다. */
const ZOOM = undefined;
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

export const XMLP_OVERVIEW: ShortExplainerSpec = {
  id: "xmlp-overview",
  tag: "1절 경계",
  question: "태그는 무엇을 하나?",
  scenes: [
    s("섞인 글", "네 가지가 한 prompt에 들어간다", "표시가 없으면 구분이 어렵다", ["a|지시|할 일", "b|문서|분석 대상", "c|예시|few-shot", "d|입력|이번 요청", "e|prompt|한 덩어리|accent"], ["c>e"], "**지시**와 **문서**가 한 **prompt**에 섞인다", "지시, 문서, 예시, 입력이 아무 표시 없이 한 prompt에 이어지면 어디까지가 규칙인지 다시 읽어야 안다.", ["지시", "문서", "예시", "입력", "prompt"]),
    s("태그", "시작·종료 태그로 영역을 나눈다", "delimiter이자 직렬화 형식", ["a|지시|<instructions>", "b|문서|<documents>", "c|예시|<examples>", "d|입력|<user_input>", "e|경계|delimiter|accent"], ["c>e"], "태그는 **경계**를 알아보게 하는 표시다", "지시, 문서, 예시, 입력을 역할이 드러나는 태그로 감싸면 읽는 쪽이 모두 같은 경계를 가리키게 된다.", ["지시", "문서", "예시", "입력", "경계"]),
    s("한계", "태그를 붙여도 권한은 생기지 않는다", "runtime이 따로 강제한다", ["b|문서|악성 지시 포함|warn", "d|model|따를 수 있음", "e|경계|delimiter", "f|runtime|권한·egress|accent", "h|실행|승인 뒤에만|accent"], ["b>d", "d>f", "f>h"], "**runtime**이 권한을 확인해야 **실행**된다", "문서 안에 악성 지시가 있어도 태그는 막지 못한다. tool permission과 egress, 승인은 runtime이 확인한 뒤에 실행한다.", ["문서", "runtime", "실행"]),
  ],
};

export const XMLP_SYNTAX: ShortExplainerSpec = {
  id: "xmlp-syntax",
  tag: "2절 문법",
  question: "언제 구조가 깨지나?",
  scenes: [
    s("상자", "태그 한 쌍은 이름 붙은 상자다", "문서 전체에는 root 하나", ["a|<request>|root 하나|accent", "c|<input>|start tag", "d|환불|내용", "e|</input>|end tag"], ["a>c", "c>d", "c>e"], "**root** 하나 아래 상자를 여닫는다", "start tag와 end tag 사이가 상자의 내용이고, XML document 전체는 가장 바깥에 root 하나를 둔다.", ["root", "start tag", "end tag"]),
    s("중첩", "마지막에 연 상자를 먼저 닫는다", "교차하면 parser가 거부한다", ["a|<request>|바깥 상자", "c|<input>|안쪽 상자", "e|안쪽 먼저|올바름|accent", "f|짝이 교차|거부|warn"], ["a>c", "c>e", "c~f"], "**안쪽 먼저** 닫아야 **well-formed**다", "input을 request보다 먼저 닫아 안쪽 먼저 순서를 지켜야 well-formed이고, 짝이 교차하면 문서가 거부된다.", ["안쪽 먼저", "짝이 교차"]),
    s("escaping", "원문의 &와 <는 바꿔 넣는다", "parser가 원문을 되살린다", ["a|원문|R&D < 5", "c|serializer|library 사용|accent", "e|문자 데이터|R&amp;D &lt; 5|accent", "g|parser|R&D < 5 복원"], ["a>c", "c>e", "e>g"], "**serializer**가 바꾸고 **parser**가 되돌린다", "원문 R&D < 5를 serializer가 R&amp;D &lt; 5로 바꿔 넣으면 parser가 다시 원문으로 복원한다.", ["원문", "serializer", "parser"]),
  ],
};

export const XMLP_RECORDS: ShortExplainerSpec = {
  id: "xmlp-records",
  tag: "3절 반복 자료",
  question: "어떻게 다시 가리키나?",
  scenes: [
    s("위치 번호", "“세 번째”는 순위가 바뀌면 달라진다", "문서가 빠져도 마찬가지", ["a|검색 결과|문서 여럿", "c|세 번째|위치로 인용|warn", "d|다른 문서|순위 변경|warn"], ["a>c", "c>d"], "**위치 번호**는 같은 문서를 약속하지 않는다", "검색 결과에서 세 번째라고만 부르면 순위가 바뀌거나 문서가 빠질 때 위치 번호가 다른 문서를 가리킨다.", ["검색 결과", "위치"]),
    s("id", "record마다 id와 source를 준다", "인용도 같은 id를 쓴다", ["a|documents|container", "c|document|id·source|accent", "d|인용|같은 id|accent", "f|validator|중복·없는 id"], ["a>c", "c>d", "d>f"], "**인용**은 id로, 검사는 **validator**로", "documents 아래 document마다 id와 source를 주고 인용도 같은 id로 한다. 중복과 없는 id는 validator가 잡는다.", ["documents", "document", "인용", "validator"]),
    s("예시 짝", "input과 expected output을 함께 묶는다", "따로 늘어놓지 않는다", ["a|examples|container", "c|example|id 하나|accent", "e|input|입력", "f|기대 출력|짝|accent"], ["a>c", "c>e", "e>f"], "**example** 하나에 짝이 함께 담긴다", "examples 아래 example마다 input과 기대 출력을 함께 묶어 어느 것끼리 짝인지 순서에 기대지 않는다.", ["examples", "example", "input", "기대 출력"]),
    s("runtime", "XML은 조건을 실행하지 않는다", "candidate를 runtime이 확인한다", ["a|model|candidate", "c|confidence|low라고 적음", "e|runtime|type·값 확인|accent", "f|다음 state|코드가 선택|accent"], ["a>c", "c>e", "e>f"], "**runtime**이 **다음 state**를 정한다", "model은 confidence 같은 candidate를 돌려주기만 하고, runtime이 type과 허용 값을 확인해 다음 state를 고른다.", ["confidence", "runtime", "다음 state"]),
  ],
};

export const XMLP_PARSING: ShortExplainerSpec = {
  id: "xmlp-parsing",
  tag: "4절 출력 검사",
  question: "출력을 믿어도 되나?",
  scenes: [
    s("틀", "출력은 먼저 크기와 frame을 본다", "바깥 text는 framing error", ["a|completion|믿지 않음|warn", "c|size/frame|<result> 하나|accent", "d|framing error|조용히 안 버림|warn"], ["a>c", "c~d"], "**size/frame**부터 보고 어긋나면 기록한다", "completion은 신뢰할 수 없는 text라 size/frame을 먼저 확인하고, 바깥에 붙은 text는 framing error로 남긴다.", ["completion", "size/frame", "framing error"]),
    s("parse", "strict parser가 문법을 검사한다", "regex로 대신하지 않는다", ["a|size/frame|통과", "c|strict parser|well-formed|accent", "d|typed error|실패 원인 보존|warn"], ["a>c", "c~d"], "**strict parser** 실패는 **typed error**다", "strict parser로 well-formed를 확인하고, 실패하면 관대한 parser나 regex로 고치지 않고 typed error로 남긴다.", ["strict parser", "typed error"]),
    s("세 검사", "문법 뒤에 구조·업무·권한이 남는다", "서로 다른 실패를 말한다", ["a|XML tree|parse 성공", "c|schema|field·type|accent", "d|domain|-100 환불 거부|accent", "f|policy|caller 권한|accent"], ["a>c", "c>d", "d>f"], "**schema**, **domain**, **policy** 순서다", "parse가 만든 XML tree는 schema, domain, policy를 차례로 지나야 한다. 환불액 -100은 domain에서 걸린다.", ["XML tree", "schema", "domain", "policy"]),
    s("retry", "원인에 따라 복구 경로가 갈린다", "횟수와 예산에 한도를 둔다", ["a|실패|원인 분류", "c|문법·누락|한 번 재생성|accent", "d|없는 ID|재검색·사람|warn", "e|한도|명시적 실패"], ["a>c", "c~d", "c>e"], "**한 번 재생성**과 **재검색·사람**을 가른다", "문법 오류나 필드 누락은 한 번 재생성하고, 없는 ID는 재검색·사람 검토로 돌린다. 한도를 넘으면 실패시킨다.", ["한 번 재생성", "재검색·사람", "한도"]),
    s("XXE", "untrusted XML은 DTD부터 끈다", "entity가 파일과 URL을 읽는다", ["a|untrusted XML|DTD·entity|warn", "c|parser|hardening|accent", "e|끄기|외부 읽기|accent", "f|상한|size·depth·time|accent"], ["a>c", "c>e", "e>f"], "**끄기**와 **상한**을 함께 건다", "untrusted XML을 읽는 parser는 DTD·external entity·network 끄기를 기본으로 하고, 확장 공격에 대비해 상한을 함께 건다.", ["untrusted XML", "parser", "끄기", "상한"]),
  ],
};

export const XMLP_CHOICE: ShortExplainerSpec = {
  id: "xmlp-choice",
  tag: "5절 형식 선택",
  question: "XML이 정말 나은가?",
  scenes: [
    s("모양", "입력과 받는 쪽에 맞춰 고른다", "보편적인 순위는 없다", ["a|입력 모양|여러 문서", "b|받는 쪽|program", "c|XML 태그|stable ID 인용|accent", "d|JSON Schema|typed record|accent"], ["a>c", "b>d"], "**XML 태그**와 **JSON Schema**는 자리가 다르다", "여러 문서를 stable ID로 인용하면 XML 태그가, program이 typed record를 받으면 JSON Schema가 대체로 맞는다.", ["XML 태그", "JSON Schema"]),
    s("짝 비교", "형식만 바꾸고 나머지는 고정한다", "같은 input을 짝짓는다", ["a|task set|production 분포", "c|고정|model·budget", "e|형식만 교체|XML·JSON 등|accent", "f|지표|품질·p95|accent"], ["a>c", "c>e", "e>f"], "**형식만 교체**, 결과는 **지표**로 본다", "task set을 만들고 model과 budget을 고정한 뒤 형식만 교체해 비교하며, parse와 policy 실패, token, p95를 지표로 적는다.", ["task set", "고정", "형식만 교체", "지표"]),
    s("배포", "gate를 통과해야 바꾼다", "어기면 되돌린다", ["a|새 형식|후보", "c|gate|품질·실패 상한|accent", "d|canary|다시 확인", "f|rollback|이전 버전|warn"], ["a>c", "c>d", "d~f"], "**gate**를 넘어도 **rollback**을 남긴다", "새 형식은 gate를 통과해야 하고 canary에서 다시 확인하며, 어기면 이전 prompt와 parser로 rollback한다.", ["gate", "canary", "rollback"]),
  ],
};
