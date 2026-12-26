import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 1장 절 머리 그림. 숫자는 ../../agent-loop-foundations.tsx 머리 주석의 공유 숫자(가정)다.
 * 상자가 넷 이하면 넓은 상자를 위에서 아래로, 더 많으면 두 칸에 ㄹ 모양으로 하나씩 늘린다.
 */
const PATH = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Text = Pick<ShortScene, "label" | "title" | "subtitle" | "takeaway" | "narration" | "mentions">;

/** 상자 count개까지 그린다. linked이면 차례대로 화살표를 잇고 점이 마지막 화살표를 지난다. */
function step(boxes: readonly Box[], count: number, text: Text, linked = true): ShortScene {
  const column = boxes.length <= 4;
  const nodes = boxes.slice(0, count).map(([label, role, tone], i): ShortNode => ({
    id: `n${i}`,
    label,
    role,
    ...(column ? { x: C[0], y: R[i], w: 284, h: count === 1 ? 100 : undefined } : { x: C[PATH[i][0]], y: R[PATH[i][1]] }),
    tone: tone ?? (i === count - 1 ? "accent" : "base"),
  }));
  const edges = linked ? nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })) : [];
  const last = edges[edges.length - 1];
  return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "payload" }] : [], highlight: [`n${count - 1}`] } };
}

// ── 2절: 한 번 호출과 루프 ──
const ONCE: readonly Box[] = [["요청 하나", "테스트 고쳐 줘"], ["모델", "한 번 답한다"], ["일반론", "확인할 길 없음", "warn"], ["run_tests", "결과가 근거"], ["다시 호출", "횟수는 미정"]];
export const ONCE_VS_LOOP_SHORT: ShortExplainerSpec = {
  id: "al-once-vs-loop",
  tag: "1장 · 한 번과 루프",
  question: "한 번 호출과 뭐가 다를까?",
  scenes: [
    step(ONCE, 3, { label: "한 번", title: "도구 없이 보내면 일반론이 온다", subtitle: "요청 하나에 응답 하나", takeaway: "한 번의 호출은 **일반론**에서 끝난다", narration: "요청 하나를 도구 없이 보내면 모델은 확인해 보라는 일반론을 돌려주고 끝난다. 테스트 결과를 본 적이 없기 때문이다.", mentions: ["요청 하나", "모델", "일반론"] }),
    step(ONCE, 4, { label: "도구", title: "도구를 붙이면 결과가 근거가 된다", subtitle: "모델이 먼저 돌려 보자고 요청한다", takeaway: "**run_tests** 결과가 다음 답의 근거다", narration: "run_tests를 붙이면 모델이 먼저 테스트를 돌려 달라고 요청할 수 있고, 돌아온 결과가 다음 답의 근거가 된다.", mentions: ["run_tests", "모델"] }),
    step(ONCE, 5, { label: "되풀이", title: "도구 요청이 오는 동안 다시 호출한다", subtitle: "몇 번 돌지 미리 알 수 없다", takeaway: "**다시 호출**하니 비용과 종료를 설계한다", narration: "내 코드가 도구를 실행하고 결과를 붙여 다시 호출하기를 되풀이한다. 이 사례는 모델 호출이 4번, 입력 합이 3,930토큰(가정)이다.", mentions: ["다시 호출"] }),
  ],
};

// ── 3절: 네 번의 응답 ──
const CALLS: readonly Box[] = [["호출 1", "전체 실행"], ["호출 2", "실패 하나만"], ["호출 3", "비슷한 4개"], ["호출 4", "글로 답함"]];
export const FOUR_CALLS_SHORT: ShortExplainerSpec = {
  id: "al-four-calls",
  tag: "1장 · 네 번",
  question: "네 번에 무슨 일이 있나?",
  scenes: [
    step(CALLS, 1, { label: "첫째", title: "먼저 전체 테스트를 돌린다", subtitle: "결과 200토큰(가정)", takeaway: "**11개 통과, 1개 실패**가 돌아온다", narration: "호출 1의 응답은 run_tests 전체 실행 요청이다. 결과로 11개 통과, 1개 실패(test_parse_date)가 돌아온다.", mentions: ["호출 1"] }),
    step(CALLS, 2, { label: "둘째", title: "실패한 하나만 자세히 본다", subtitle: "결과 400토큰(가정)", takeaway: "**날짜 형식 오류**와 줄 번호가 나온다", narration: "호출 2의 응답은 실패 하나만 자세히 돌리는 요청이다. 결과에 오류 메시지와 줄 번호가 들어온다.", mentions: ["호출 2"] }),
    step(CALLS, 3, { label: "셋째", title: "이름이 비슷한 테스트를 돌린다", subtitle: "결과 150토큰(가정)", takeaway: "**3개 통과, 1개 실패**로 범위가 좁혀진다", narration: "호출 3의 응답은 비슷한 이름의 테스트 4개를 돌리는 요청이다. 날짜를 슬래시로 쓸 때만 틀린다는 것이 확인된다.", mentions: ["호출 3"] }),
    step(CALLS, 4, { label: "넷째", title: "도구를 부르지 않고 글로 답한다", subtitle: "편집 도구가 없어 파일은 그대로다", takeaway: "원인과 **수정 제안 글**로 끝난다", narration: "호출 4는 형식 문자열의 월과 일 순서를 바꾸면 된다고 글로 답한다. 파일은 고치지 않았다.", mentions: ["호출 4"] }),
  ],
};

// ── 5절: 실행의 주인 ──
const OWNER: readonly Box[] = [["모델", "요청만 낸다"], ["내 코드", "인자 검사·승인"], ["샌드박스", "안에서만 실행"], ["결과", "실패도 알림"]];
export const WHO_RUNS_SHORT: ShortExplainerSpec = {
  id: "al-who-runs",
  tag: "1장 · 실행 주인",
  question: "누가 실제로 실행할까?",
  scenes: [
    step(OWNER, 2, { label: "요청", title: "모델은 호출 요청만 낸다", subtitle: "부를지는 내 코드가 정한다", takeaway: "실행 여부는 **내 코드**가 정한다", narration: "모델이 클라이언트 도구인 run_tests를 불러 달라고 해도 인자가 허용 범위인지, 승인이 필요한지는 내 코드가 확인한다.", mentions: ["모델", "내 코드"] }),
    step(OWNER, 3, { label: "실행", title: "실행은 내가 정한 울타리 안에서 한다", subtitle: "모델과 도구 사이의 틈이 안전 장치다", takeaway: "실행은 **샌드박스** 안에서만 한다", narration: "검사를 통과한 도구만 샌드박스 안에서 실행한다. 모델의 제안과 런타임의 강제가 여기서 갈린다.", mentions: ["샌드박스", "모델"] }),
    step(OWNER, 4, { label: "알림", title: "결과를 어떻게 적을지도 내 몫이다", subtitle: "실패는 실패라고 알려야 한다", takeaway: "**결과**를 정직하게 적어야 다음 요청이 고쳐진다", narration: "도구가 실패했거나 호출이 틀렸으면 결과에 그렇게 적는다. 그래야 모델이 다음 요청을 고칠 수 있다.", mentions: ["결과", "모델"] }),
  ],
};

// ── 6절: 에이전트의 정의와 스텝 ──
const DEFINE: readonly Box[] = [["모델이 선택", "에이전트"], ["코드가 선택", "워크플로"], ["한 스텝", "호출+실행"], ["호흡", "상한 6 중 4"]];
export const WHO_DECIDES_SHORT: ShortExplainerSpec = {
  id: "al-who-decides",
  tag: "1장 · 정의",
  question: "다음 행동은 누가 정할까?",
  scenes: [
    step(DEFINE, 2, { label: "기준", title: "순서를 정하는 쪽이 기준이다", subtitle: "단계마다 모델을 부르는 것과는 다르다", takeaway: "**모델이 선택**하면 에이전트, 코드면 워크플로다", narration: "이 사례는 결과를 볼 때마다 모델이 선택을 했다. 순서를 코드가 선택하면 워크플로다.", mentions: ["모델이 선택", "코드가 선택"] }, false),
    step(DEFINE, 3, { label: "스텝", title: "한 바퀴를 한 스텝으로 센다", subtitle: "사례는 스텝 3개, 호출 4번", takeaway: "**한 스텝**은 호출 한 번과 실행 한 번이다", narration: "모델 호출, 도구 실행, 결과 붙이기를 묶어 이 글은 한 스텝으로 세며, 세는 법은 제품마다 다르다. 사례는 스텝 3개를 돌고 네 번째 호출에서 끝난다.", mentions: ["한 스텝"] }, false),
    step(DEFINE, 4, { label: "호흡", title: "감당할 범위를 호흡이라 부른다", subtitle: "상한 6은 가정이다", takeaway: "**호흡**은 스텝·시간·예산의 범위다", narration: "한 작업이 감당해야 하는 스텝 수와 시간, 예산의 범위가 호흡이다. 상한 6턴(가정)이면 4턴을 쓰고 2턴이 남는다.", mentions: ["호흡"] }, false),
  ],
};

// ── 7절: 반복문 ──
const LOOPCODE: readonly Box[] = [["모델 호출", "messages 전송"], ["stop_reason", "값을 본다"], ["도구 실행", "tool_use일 때"], ["결과 붙임", "메시지 +2"], ["다시 처음", "1→3→5→7개"]];
export const LOOP_CODE_SHORT: ShortExplainerSpec = {
  id: "al-loop-code",
  tag: "1장 · 반복문",
  question: "루프는 어떤 코드일까?",
  scenes: [
    step(LOOPCODE, 3, { label: "실행", title: "멈춘 이유를 보고 도구를 실행한다", subtitle: "상한까지만 되풀이한다", takeaway: "갈림은 **stop_reason** 하나에서 난다", narration: "모델 호출 뒤 응답을 붙이고 stop_reason을 본다. tool_use이면 요청마다 도구 실행을 하고, 다른 값이면 반복을 멈춘다.", mentions: ["모델 호출", "stop_reason", "도구 실행"] }),
    step(LOOPCODE, 4, { label: "붙임", title: "결과를 한 메시지로 붙인다", subtitle: "응답은 바꾸지 않고 붙인다", takeaway: "**결과 붙임**으로 기록이 두 개 늘어난다", narration: "실행 결과는 user 메시지 하나에 모은다. 결과 붙임까지 하면 메시지 +2가 된다.", mentions: ["결과 붙임", "메시지 +2"] }),
    step(LOOPCODE, 5, { label: "반복", title: "다시 처음으로 돌아간다", subtitle: "마지막 응답이 붙으면 8개", takeaway: "**다시 처음**, 호출마다 1·3·5·7개를 보낸다", narration: "다시 처음으로 돌아가 호출한다. 사례의 messages는 호출마다 1→3→5→7개다.", mentions: ["다시 처음", "1→3→5→7개"] }),
  ],
};

// ── 8절: 결과의 구분 ──
const RESULTS: readonly Box[] = [["12 passed", "정상 결과"], ["0 tests matched", "빈 결과"], ["인자 틀림", "is_error", "warn"], ["시간 초과", "결과를 모름", "warn"]];
export const OBSERVATION_SHORT: ShortExplainerSpec = {
  id: "al-observation",
  tag: "1장 · 결과 적기",
  question: "실패는 어떻게 적을까?",
  scenes: [
    step(RESULTS, 2, { label: "빈 결과", title: "빈 결과는 오류가 아니다", subtitle: "실행은 했는데 맞는 것이 없다", takeaway: "**0 tests matched**는 필터를 바꾸라는 신호다", narration: "12 passed는 끝내거나 다른 확인을 하라는 근거이고, 0 tests matched는 필터를 바꿔 다시 요청하라는 근거다.", mentions: ["12 passed", "0 tests matched"] }, false),
    step(RESULTS, 3, { label: "오류", title: "틀린 인자는 오류라고 적는다", subtitle: "무엇이 틀렸고 어떻게 고칠지 함께", takeaway: "**인자 틀림**은 is_error를 켜서 알린다", narration: "인자 틀림이면 is_error를 true로 두고 틀린 필드와 고칠 방법을 적는다.", mentions: ["인자 틀림", "is_error"] }, false),
    step(RESULTS, 4, { label: "시간", title: "실행 못 한 것을 0건이라 쓰지 않는다", subtitle: "빈 결과와 다음 행동이 정반대다", takeaway: "**시간 초과**는 결과를 모른다고 적는다", narration: "시간 초과를 0건 실행으로 적으면 모델이 비어 있다고 오해한다. is_error를 켜고 결과를 모름이라고 적는다.", mentions: ["시간 초과", "결과를 모름"] }, false),
  ],
};

// ── 9절: 멈춘 이유 ──
const STOPS: readonly Box[] = [["tool_use", "실행하고 다시"], ["end_turn", "답하고 종료"], ["max_tokens", "한도↑·이어받기", "warn"], ["refusal", "대체 모델", "warn"], ["pause_turn", "그대로 재전송"], ["창 초과", "잘린 응답"]];
export const STOP_REASON_SHORT: ShortExplainerSpec = {
  id: "al-stop-reason",
  tag: "1장 · 멈춘 이유",
  question: "왜 멈췄고 뭘 할까?",
  scenes: [
    step(STOPS, 3, { label: "셋", title: "실행, 종료, 그리고 잘림", subtitle: "사례는 tool_use 3번, end_turn 1번", takeaway: "**tool_use**는 실행, **end_turn**은 종료다", narration: "tool_use이면 실행해 다시 호출하고 end_turn이면 반복을 끝낸다. 요청을 쓰다가 잘린 max_tokens는 인자가 끊겼을 수 있어 이 글은 한도를 올려 다시 받는다.", mentions: ["tool_use", "end_turn", "max_tokens"] }, false),
    step(STOPS, 4, { label: "거절", title: "거절도 정상 응답으로 온다", subtitle: "HTTP 200이라 내용을 가정하면 안 된다", takeaway: "**refusal**은 stop_details를 읽고 다룬다", narration: "refusal은 오류가 아니라 200 응답이다. stop_details를 읽고 대체 모델로 다시 시도한다.", mentions: ["refusal", "대체 모델"] }, false),
    step(STOPS, 6, { label: "그 밖", title: "서버 도구와 창 한도의 값도 있다", subtitle: "pause_turn은 서버 도구 루프에서만", takeaway: "**pause_turn**은 응답을 그대로 다시 보낸다", narration: "pause_turn은 서버 도구 루프가 반복 한도에서 멈춘 것이라 user 메시지 없이 응답만 붙여 다시 보낸다. 창 초과는 잘린 응답으로 다룬다.", mentions: ["pause_turn", "창 초과"] }, false),
  ],
};

// ── 10절: 종료 상태 ──
const EXITS: readonly Box[] = [["답함", "end_turn"], ["확인됨", "테스트 재실행"], ["턴 상한", "6 (가정)", "warn"], ["예산 초과", "20,000 (가정)", "warn"]];
export const EXIT_STATE_SHORT: ShortExplainerSpec = {
  id: "al-exit-states",
  tag: "1장 · 종료 상태",
  question: "언제 끝났다고 할까?",
  scenes: [
    step(EXITS, 2, { label: "구분", title: "답함과 확인됨은 다르다", subtitle: "이 사례는 편집 도구가 없어 확인됨이 없다", takeaway: "**답함**은 완료가 아니다", narration: "답함은 모델이 말을 마쳤다는 뜻이다. 확인됨이 되려면 내 코드의 테스트 재실행이 통과해야 한다.", mentions: ["답함", "확인됨", "테스트 재실행"] }, false),
    step(EXITS, 3, { label: "상한", title: "호출 요청이 이어지면 상한이 끊는다", subtitle: "6번째까지 입력 합 7,440(가정)", takeaway: "**턴 상한**이 루프를 대신 멈춘다", narration: "넷째 응답도 도구 요청이고 결과가 150토큰이었다면 5번째 1,650, 6번째 1,860토큰으로 커진다. 턴 상한이 없으면 계속 비싸진다.", mentions: ["턴 상한"] }, false),
    step(EXITS, 4, { label: "예산", title: "토큰·시간·비용의 합도 막는다", subtitle: "사례의 입력 합은 3,930", takeaway: "**예산 초과**도 따로 두는 종료 상태다", narration: "토큰이나 시간, 비용의 합이 한도를 넘으면 예산 초과로 끝낸다. 사례는 20,000(가정) 안이라 여유가 있다.", mentions: ["예산 초과"] }, false),
  ],
};

// ── 11절: 워크플로 ──
const FLOW: readonly Box[] = [["정해진 순서", "실행→수정→실행"], ["워크플로", "호출 수 고정"], ["모르는 순서", "결과 보고 결정"], ["에이전트", "루프가 값함"]];
export const WORKFLOW_SHORT: ShortExplainerSpec = {
  id: "al-workflow",
  tag: "1장 · 워크플로",
  question: "루프가 꼭 필요할까?",
  scenes: [
    step(FLOW, 2, { label: "정해짐", title: "순서가 정해지면 코드에 적는다", subtitle: "테스트 실행, 오류 읽기, 수정, 재실행", takeaway: "정해진 일은 **워크플로**가 낫다", narration: "정해진 순서라면 워크플로가 낫다. 호출 횟수가 정해져 상한과 비용 걱정이 줄고 틀린 곳을 찾기 쉽다.", mentions: ["정해진 순서", "워크플로"] }),
    step(FLOW, 3, { label: "모름", title: "결과를 봐야 다음을 알 수 있는 일", subtitle: "어느 파일을 열지 매번 달라진다", takeaway: "**모르는 순서**는 미리 적을 수 없다", narration: "오류가 어느 파일에서 났고 무엇을 더 열어야 할지 매번 다른 일은 모르는 순서다.", mentions: ["모르는 순서"] }),
    step(FLOW, 4, { label: "에이전트", title: "그때 에이전트가 값을 한다", subtitle: "가장 단순한 해법부터 고른다", takeaway: "**에이전트**는 필요할 때만 쓴다", narration: "결과를 보고 다음을 정해야 할 때 에이전트를 쓴다. 그렇지 않으면 더 단순한 해법이 답일 수 있다.", mentions: ["에이전트"] }),
  ],
};
