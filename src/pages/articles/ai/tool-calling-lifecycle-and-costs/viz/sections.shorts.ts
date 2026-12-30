import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 2장 절 머리 그림(2·5·8·9절). 숫자는 ../../tool-calling-lifecycle-and-costs.tsx 머리 주석의 공유 숫자다.
 * 넓은 상자를 위에서 아래로 하나씩 늘린다.
 */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Text = Pick<ShortScene, "label" | "title" | "subtitle" | "takeaway" | "narration" | "mentions">;

/** 상자 count개까지 그린다. linked이면 차례대로 화살표를 잇고 점이 마지막 화살표를 지난다. */
function step(boxes: readonly Box[], count: number, text: Text, linked = true): ShortScene {
  const nodes = boxes.slice(0, count).map(([label, role, tone], i): ShortNode => ({
    id: `n${i}`, label, role, x: C[0], y: R[i], w: 284, tone: tone ?? (i === count - 1 ? "accent" : "base"),
  }));
  const edges = linked ? nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })) : [];
  const last = edges[edges.length - 1];
  return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "payload" }] : [], highlight: [`n${count - 1}`] } };
}

// ── 2절: 정의 세 칸 ──
const DEF: readonly Box[] = [["이름", "실행할 함수를 찾는 열쇠"], ["설명", "모델이 읽는 사용 설명서"], ["스키마", "칸의 이름·형식"], ["필수 칸", "빠지면 안 되는 값"]];
export const DEFINITION_SHORT: ShortExplainerSpec = {
  id: "tc-definition",
  tag: "2장 · 정의",
  question: "정의에는 무엇이 드나?",
  scenes: [
    step(DEF, 2, { label: "이름", title: "이름은 함수를, 설명은 쓰임새를", subtitle: "모델은 내 코드를 볼 수 없다", takeaway: "선택을 가장 크게 움직이는 것은 **설명**이다", narration: "이름은 내 앱이 실행할 함수를 찾는 열쇠이고, 설명은 모델이 읽고 도구를 고르는 사용 설명서다.", mentions: ["이름", "설명"] }, false),
    step(DEF, 3, { label: "스키마", title: "입력 칸은 스키마가 적는다", subtitle: "이름·형식·필수 여부의 표", takeaway: "**스키마**는 입력 칸의 모양을 정한다", narration: "스키마는 입력 칸의 이름과 형식, 필수 여부를 적은 표다.", mentions: ["스키마"] }, false),
    step(DEF, 4, { label: "필수", title: "빠지면 안 되는 칸은 필수로", subtitle: "파일 고치기의 경로·바꿀 글·새 글", takeaway: "**필수 칸**이라야 빠뜨리면 형식 오류다", narration: "경로, 바꿀 글, 새 글은 필수 칸으로 둔다. 선택으로 남기면 모델이 빠뜨려도 형식은 맞는 호출이 된다.", mentions: ["필수 칸"] }, false),
  ],
};

// ── 5절: strict와 값 검사 ──
const STRICT: readonly Box[] = [["strict", "서버가 모양을 맞춤"], ["cart.py", "문자열이라 통과", "warn"], ["내 앱 검사", "경로·범위·존재"], ["응답 확인", "불일치면 버림"]];
export const STRICT_SHORT: ShortExplainerSpec = {
  id: "tc-strict",
  tag: "2장 · strict",
  question: "모양이 맞으면 옳을까?",
  scenes: [
    step(STRICT, 2, { label: "모양", title: "strict는 형식만 맞춘다", subtitle: "path가 문자열이면 통과한다", takeaway: "**cart.py**는 유효한 문자열이지만 틀렸다", narration: "strict를 켜면 도구 호출로 끝난 응답의 입력 모양은 서버가 맞춘다. 하지만 없는 파일인 cart.py도 문자열이라 그대로 통과한다.", mentions: ["strict", "cart.py"] }),
    step(STRICT, 3, { label: "값", title: "값은 실행 직전에 내 앱이 본다", subtitle: "저장소 안인지, 있는 파일인지", takeaway: "**내 앱 검사**가 값을 막는다", narration: "내 앱 검사에서 경로가 저장소 안인지, 허용된 범위인지, 실제로 있는 파일인지를 확인한다.", mentions: ["내 앱 검사"] }),
    step(STRICT, 4, { label: "확인", title: "맞춘 결과를 받았는지도 본다", subtitle: "schema_enforcement_failed 같은 끝", takeaway: "**응답 확인**에서 불일치면 실행하지 않는다", narration: "호출이 기대보다 적게 담기거나 드물게 schema_enforcement_failed로 끝날 수 있다. 응답 확인에서 이런 응답은 버린다.", mentions: ["응답 확인"] }),
  ],
};

// ── 8절: 설명·응답 설계 ──
const DESC: readonly Box[] = [["설명", "언제 쓰고 안 쓰는지"], ["작업 단위", "도구를 묶는다"], ["짧은 응답", "206 대 72 token"], ["다음 행동", "오류에 적는다"]];
export const DESCRIPTION_SHORT: ShortExplainerSpec = {
  id: "tc-description",
  tag: "2장 · 도구 설계",
  question: "설명은 어떻게 쓸까?",
  scenes: [
    step(DESC, 2, { label: "묶기", title: "설명은 프롬프트, 도구는 작업 단위", subtitle: "동료에게 설명하듯 쓴다", takeaway: "**작업 단위**로 묶으면 왕복이 준다", narration: "설명에는 언제 쓰고 안 쓰는지를 적는다. 도구를 작업 단위로 묶으면 모델의 왕복과 실수가 준다.", mentions: ["설명", "작업 단위"] }, false),
    step(DESC, 3, { label: "응답", title: "돌려주는 글은 다음 입력이 된다", subtitle: "상세 206, 간결 72 token(제공사 값)", takeaway: "**짧은 응답**이 비용과 지연을 줄인다", narration: "도구가 돌려주는 글은 다음 요청의 입력이 된다. 제공사의 예에서 짧은 응답은 72 token, 상세는 206 token이었다.", mentions: ["짧은 응답"] }, false),
    step(DESC, 4, { label: "오류", title: "오류에도 다음 행동을 적는다", subtitle: "모델이 읽고 고쳐 부른다", takeaway: "**다음 행동**까지 적어야 고쳐 부른다", narration: "오류에는 무엇이 틀렸는지와 다음 행동을 함께 적는다.", mentions: ["다음 행동"] }, false),
  ],
};

// ── 9절: 정의의 입력 비용 ──
const COST: readonly Box[] = [["정의 넷", "150 × 4 = 600"], ["안내 354", "요청당 954 token"], ["요청 6번", "5,724 token"], ["설명 +40", "6번에 6,684"]];
export const COST_SHORT: ShortExplainerSpec = {
  id: "tc-context-cost",
  tag: "2장 · 입력 비용",
  question: "정의는 얼마를 쓸까?",
  scenes: [
    step(COST, 2, { label: "한 번", title: "요청 한 번에 954 token", subtitle: "150과 354는 가정·문서 표의 값", takeaway: "**정의 넷**과 안내를 더해 954 token이다", narration: "정의 넷이 600 token이고 도구를 쓰면 붙는 안내 354(문서의 한 모델 값)를 더해 요청 한 번에 954 token이다.", mentions: ["정의 넷", "안내 354"] }),
    step(COST, 3, { label: "여섯 번", title: "요청마다 다시 실린다", subtitle: "대화 이력·결과는 뺀 부분합", takeaway: "**요청 6번**이면 5,724 token이다", narration: "정의 넷과 안내 354토큰이 요청마다 함께 실린다. 요청 6번이면 954토큰씩 모두 5,724토큰이다.", mentions: ["요청 6번"] }),
    step(COST, 4, { label: "늘림", title: "설명을 늘리면 그만큼 더 든다", subtitle: "도구마다 40 token씩", takeaway: "**설명 +40**이면 6번에 960 token이 는다", narration: "설명 +40씩이면 요청당 1,114, 6번에 6,684 token이다. 틀린 호출을 줄이는 값과 견줘야 한다.", mentions: ["설명 +40"] }),
  ],
};
