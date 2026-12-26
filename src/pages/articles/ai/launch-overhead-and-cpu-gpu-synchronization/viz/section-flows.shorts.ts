// 절 머리 작은 흐름 그림. 절 안 기존 Viz가 절 전체를 보이지 못하는 절에만 둔다. 숫자는 모두 본문 값이다.
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 상자 하나: [id, 이름, 역할, 칸, 줄] */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2];
interface Step {
  label: string;
  title: string;
  boxes: readonly Box[];
  links?: readonly (readonly [string, string])[];
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

function toScenes(tag: string, steps: readonly Step[]): ShortScene[] {
  let seen = new Set<string>();
  return steps.map((step) => {
    const fresh = step.boxes.map((box) => box[0]).filter((key) => !seen.has(key));
    seen = new Set(step.boxes.map((box) => box[0]));
    const edges = (step.links ?? []).map(([from, to]) => ({ from, to }));
    return {
      label: step.label,
      title: step.title,
      subtitle: tag,
      diagram: {
        nodes: step.boxes.map(([key, label, role, col, row]): ShortNode => ({ id: key, label, role, x: C[col], y: R[row], tone: fresh.includes(key) ? "accent" : "base" })),
        edges,
        pulses: edges.length ? [{ ...edges[edges.length - 1], kind: "request" as const }] : [],
        highlight: fresh,
      },
      takeaway: step.takeaway,
      narration: step.narration,
      mentions: step.mentions,
    };
  });
}

export const PICTURE_FLOW: ShortExplainerSpec = {
  id: "launch-picture",
  tag: "4절 · 빈 구간",
  question: "기다림은 어디에 있나?",
  scenes: toScenes("4절 · 빈 구간", [
  { label: "하나씩", title: "지시를 미리 보내면 26 μs에 끝난다", boxes: [["a", "미리 전달", "10·18·26 μs", 0, 0], ["g", "GPU 계산 합", "12 μs", 0, 1]], takeaway: "**미리 전달**하면 마지막 답이 26 μs다", narration: "지시를 하나씩 보내되 답을 기다리지 않는 미리 전달이면 회별 답은 10·18·26 μs에 나온다.", mentions: ["미리 전달"] },
  { label: "매회 확인", title: "답을 확인한 뒤 준비하면 4 μs 늦다", boxes: [["a", "미리 전달", "10·18·26 μs", 0, 0], ["g", "GPU 계산 합", "12 μs", 0, 1], ["b", "매회 확인", "10·20·30 μs", 1, 0]], takeaway: "**매회 확인**은 연산이 같아도 30 μs다", narration: "매회 확인하면 다음 준비가 10 μs, 20 μs부터 시작해 10·20·30 μs가 된다. 미리 전달보다 4 μs 늦다.", mentions: ["매회 확인", "미리 전달"] },
  { label: "목록", title: "두 지시를 목록 하나로 1 μs에 보낸다", boxes: [["a", "미리 전달", "10·18·26 μs", 0, 0], ["g", "GPU 계산 합", "12 μs", 0, 1], ["b", "매회 확인", "10·20·30 μs", 1, 0], ["c", "목록 미리", "7·11·15 μs", 1, 1]], takeaway: "**목록 미리** 전달은 15 μs에 끝난다", narration: "목록 전달 비용을 1 μs로 가정한다. 목록 미리 보내기는 7·11·15 μs에 끝난다. 계산 두 개는 그대로 두 번 실행된다.", mentions: ["목록 미리"] },
  { label: "두 조건", title: "기다림과 전달 방식은 따로 바꾸는 조건이다", boxes: [["a", "미리 전달", "10·18·26 μs", 0, 0], ["g", "GPU 계산 합", "12 μs", 0, 1], ["b", "매회 확인", "10·20·30 μs", 1, 0], ["c", "목록 미리", "7·11·15 μs", 1, 1], ["d", "목록 확인", "7·14·21 μs", 0, 2]], takeaway: "**목록 확인** 21 μs는 30 μs보다 빠르다", narration: "목록 확인처럼 매회 기다려도 7·14·21 μs다. 기다림 유무와 전달 방식을 따로 바꿔야 어느 비용을 줄였는지 보인다.", mentions: ["목록 확인"] },
  ]),
};

export const NAMES_FLOW: ShortExplainerSpec = {
  id: "launch-names",
  tag: "6절 · 역할에 이름",
  question: "누가 무엇을 하나?",
  scenes: toScenes("6절 · 역할에 이름", [
  { label: "CPU", title: "준비하고 지시를 전달하는 쪽이 CPU다", boxes: [["cpu", "CPU", "준비와 전달", 0, 0], ["gpu", "GPU", "연산 실행", 1, 1]], takeaway: "일을 정해 보내는 쪽이 **CPU**다", narration: "이 사례에서 CPU는 다음 일을 준비하고 지시를 전달하며, 실제 연산은 GPU가 실행한다.", mentions: ["CPU", "GPU"] },
  { label: "kernel", title: "GPU에 넘기는 실행 단위가 kernel이다", boxes: [["cpu", "CPU", "준비와 전달", 0, 0], ["k", "kernel", "실행 단위", 1, 0], ["gpu", "GPU", "연산 실행", 1, 1]], links: [["cpu", "k"], ["k", "gpu"]], takeaway: "**GPU**는 넘겨받은 **kernel**을 실행한다", narration: "CPU가 보낸 kernel을 GPU가 실행한다. +1과 ×2가 각각 kernel 하나다.", mentions: ["CPU", "GPU", "kernel"] },
  { label: "두 사건", title: "호출이 돌아온 것과 끝난 것은 별개다", boxes: [["cpu", "CPU", "호출이 돌아옴", 0, 0], ["k", "kernel", "실행 단위", 1, 0], ["gpu", "GPU", "아직 계산 중", 1, 1]], links: [["cpu", "k"], ["k", "gpu"]], takeaway: "**CPU** 반환은 **GPU** 완료가 아니다", narration: "CPU에서 호출이 돌아왔어도 GPU의 kernel은 아직 끝나지 않았을 수 있다.", mentions: ["CPU", "GPU", "kernel"] },
  ]),
};

export const ASYNC_FLOW: ShortExplainerSpec = {
  id: "launch-async",
  tag: "7절 · 같은 세 회",
  question: "CPU와 GPU는 언제?",
  scenes: toScenes("7절 · 같은 세 회", [
  { label: "첫 회", title: "첫 회는 8 μs에 전달, 10 μs에 답 8", boxes: [["c1", "CPU 첫 회", "0–8 μs", 0, 0], ["g1", "GPU 첫 회", "답 8, 10 μs", 0, 1]], links: [["c1", "g1"]], takeaway: "**CPU 첫 회**는 8 μs에 끝나고 답은 10 μs다", narration: "CPU 첫 회는 준비 0–2, launch 2–5·5–8 μs다. GPU 첫 회는 5–7에 4, 8–10에 8을 만든다.", mentions: ["CPU 첫 회", "GPU 첫 회"] },
  { label: "둘째 회", title: "CPU는 값 8을 가져오지 않고 다음을 보낸다", boxes: [["c1", "CPU 첫 회", "0–8 μs", 0, 0], ["g1", "GPU 첫 회", "답 8, 10 μs", 0, 1], ["c2", "CPU 둘째", "8–16 μs", 1, 0], ["g2", "GPU 둘째", "답 18, 18 μs", 1, 1]], links: [["c1", "g1"], ["c2", "g2"]], takeaway: "**CPU 둘째** 준비는 앞 계산과 겹친다", narration: "CPU 둘째 준비는 8–10 μs, launch는 10–13·13–16 μs다. GPU 둘째는 13–15에 9, 16–18에 18을 만든다.", mentions: ["CPU 둘째", "GPU 둘째"] },
  { label: "셋째 회", title: "셋째 답 38은 26 μs에 나온다", boxes: [["c1", "CPU 첫 회", "0–8 μs", 0, 0], ["g1", "GPU 첫 회", "답 8, 10 μs", 0, 1], ["c2", "CPU 둘째", "8–16 μs", 1, 0], ["g2", "GPU 둘째", "답 18, 18 μs", 1, 1], ["c3", "CPU 셋째", "16–24 μs", 0, 2], ["g3", "GPU 셋째", "답 38, 26 μs", 1, 2]], links: [["c1", "g1"], ["c2", "g2"], ["c3", "g3"]], takeaway: "**GPU 셋째** 회가 26 μs에 38을 낸다", narration: "CPU 셋째는 16–24 μs에 준비와 launch를 마친다. GPU 셋째는 21–23에 19, 24–26에 38을 만든다. 완료 간격은 8 μs다.", mentions: ["CPU 셋째", "GPU 셋째"] },
  ]),
};

export const WAITING_FLOW: ShortExplainerSpec = {
  id: "launch-waiting",
  tag: "8절 · 읽는 위치",
  question: "읽으면 무엇이 밀려?",
  scenes: toScenes("8절 · 읽는 위치", [
  { label: "대기", title: "첫 답을 읽는 CPU는 10 μs까지 멈춘다", boxes: [["r", "답 읽기", "10 μs까지", 0, 0], ["k", "첫 계산", "8–10 μs", 0, 1]], takeaway: "**답 읽기**가 계산 완료를 기다린다", narration: "첫 회 뒤 답 읽기를 넣으면 복사와 호출 비용을 0으로 두어도 10 μs까지 기다린다.", mentions: ["답 읽기"] },
  { label: "밀림", title: "준비와 제출이 통째로 뒤로 간다", boxes: [["r", "답 읽기", "10 μs까지", 0, 0], ["k", "첫 계산", "8–10 μs", 0, 1], ["p", "다음 준비", "10–12 μs", 1, 0], ["g", "다음 계산", "15–20 μs", 1, 1]], links: [["r", "p"], ["p", "g"]], takeaway: "**다음 계산**은 15 μs에야 시작한다", narration: "답 읽기 뒤 다음 준비는 10–12 μs, launch는 12–15·15–18 μs다. 다음 계산은 15–17·18–20 μs에 실행된다.", mentions: ["답 읽기", "다음 준비", "다음 계산"] },
  { label: "결과", title: "두 번째 답까지 읽으면 30 μs가 된다", boxes: [["r", "답 읽기", "10 μs까지", 0, 0], ["k", "첫 계산", "8–10 μs", 0, 1], ["p", "다음 준비", "10–12 μs", 1, 0], ["g", "다음 계산", "15–20 μs", 1, 1], ["end", "마지막 결과", "30 μs", 1, 2]], links: [["r", "p"], ["p", "g"], ["g", "end"]], takeaway: "**마지막 결과**는 30 μs다", narration: "두 번째 답을 읽은 뒤 세 번째를 준비하면 마지막 결과가 30 μs에 나온다. 계산 시간이 없어진 것이 아니라 겹침이 사라진 것이다.", mentions: ["마지막 결과"] },
  ]),
};

export const GRAPH_FLOW: ShortExplainerSpec = {
  id: "launch-graph",
  tag: "9절 · 묶음 제출",
  question: "묶으면 무엇이 남나?",
  scenes: toScenes("9절 · 묶음 제출", [
  { label: "묶음", title: "두 kernel을 한 번에 1 μs로 제출한다", boxes: [["s", "제출 1번", "2–3 μs", 0, 0], ["g", "GPU 계산", "3–5·5–7 μs", 0, 1]], links: [["s", "g"]], takeaway: "**제출 1번** 뒤 **GPU 계산** 두 개가 이어진다", narration: "첫 준비 0–2 μs와 제출 1번 2–3 μs 뒤에 GPU 계산은 3–5·5–7 μs에 이어진다.", mentions: ["제출 1번", "GPU 계산"] },
  { label: "끝", title: "제출은 9 μs에 끝나도 계산은 15 μs다", boxes: [["s", "제출 1번", "2–3 μs", 0, 0], ["g", "GPU 계산", "3–5·5–7 μs", 0, 1], ["c", "제출 종료", "9 μs", 1, 0], ["d", "전체 완료", "15 μs", 1, 1]], links: [["s", "g"], ["c", "d"]], takeaway: "**제출 종료**를 **전체 완료**로 적으면 안 된다", narration: "세 번째 기록은 8–9 μs에 제출되고 GPU는 11–15 μs에 계산한다. 제출 종료 9 μs와 전체 완료 15 μs는 다른 값이다.", mentions: ["제출 종료", "전체 완료"] },
  { label: "동기화", title: "매회 기다려도 21 μs로 eager 30보다 짧다", boxes: [["s", "제출 1번", "2–3 μs", 0, 0], ["g", "GPU 계산", "3–5·5–7 μs", 0, 1], ["c", "제출 종료", "9 μs", 1, 0], ["d", "전체 완료", "15 μs", 1, 1], ["w", "매회 대기", "21 μs", 0, 2], ["e", "eager 대기", "30 μs", 1, 2]], links: [["s", "g"], ["c", "d"]], takeaway: "**매회 대기**의 21 μs는 **eager 대기**보다 짧다", narration: "매회 대기하는 graph는 7·14·21 μs에 끝나 eager 대기의 30 μs보다 빠르다. 다만 미리 제출의 15 μs까지 줄이지는 못한다.", mentions: ["매회 대기", "eager 대기"] },
  ]),
};

export const FINITE_FLOW: ShortExplainerSpec = {
  id: "launch-finite",
  tag: "10절 · 두 식",
  question: "첫 결과와 간격은?",
  scenes: toScenes("10절 · 두 식", [
  { label: "첫 완료", title: "빈 실행열의 첫 회는 10 μs에 끝난다", boxes: [["f", "첫 완료", "2+3+2+3=10", 0, 0], ["h", "가정값", "S2 · L3 · E2", 0, 1]], takeaway: "**첫 완료**는 제출과 계산을 거친 10 μs다", narration: "S=2, L=3, E=2, N=2이면 첫 완료는 2+3+2+3=10 μs다.", mentions: ["첫 완료"] },
  { label: "간격", title: "이어지는 회는 긴 쪽 8 μs마다 끝난다", boxes: [["f", "첫 완료", "2+3+2+3=10", 0, 0], ["h", "가정값", "S2 · L3 · E2", 0, 1], ["c", "CPU 한 회", "S+NL=8", 1, 0], ["g", "GPU 한 회", "NE=4", 1, 1]], takeaway: "**CPU 한 회**가 길어 간격은 8 μs다", narration: "CPU 한 회 제출 8 μs와 GPU 한 회 실행 4 μs 중 긴 쪽이 장기 평균 완료 간격이다. 첫 완료와 다른 식이다.", mentions: ["CPU 한 회", "GPU 한 회", "첫 완료"] },
  { label: "묶음", title: "제출이 3 μs로 줄면 GPU 4 μs가 간격이다", boxes: [["f", "첫 완료", "graph 7 μs", 0, 0], ["h", "가정값", "G = 1 μs", 0, 1], ["c", "CPU 한 회", "S+G=3", 1, 0], ["g", "GPU 한 회", "NE=4", 1, 1]], takeaway: "**GPU 한 회** 4 μs가 새 간격이다", narration: "G=1이면 CPU 한 회는 3 μs라서 GPU 한 회 4 μs가 간격이 된다. graph 첫 완료는 7 μs이고 세 회 완료는 7·11·15 μs다.", mentions: ["CPU 한 회", "GPU 한 회", "첫 완료"] },
  ]),
};

export const NUMPY_FLOW: ShortExplainerSpec = {
  id: "launch-numpy",
  tag: "15절 · .numpy()",
  question: "값을 CPU로 옮기나?",
  scenes: toScenes("15절 · .numpy()", [
  { label: "검사", title: "기본 force=False는 CPU tensor만 받는다", boxes: [["t", "CUDA tensor", "GPU 값 38", 0, 0], ["f", "기본 변환", "CPU인지 검사", 0, 1]], links: [["t", "f"]], takeaway: "**기본 변환**은 자동으로 값을 가져오지 않는다", narration: "CUDA tensor에 기본 변환을 부르면 tensor가 CPU에 있는지부터 검사한다.", mentions: ["CUDA tensor", "기본 변환"] },
  { label: "오류", title: "CUDA tensor라면 여기서 오류가 난다", boxes: [["t", "CUDA tensor", "GPU 값 38", 0, 0], ["f", "기본 변환", "CPU인지 검사", 0, 1], ["e", "오류", "동기화 아님", 1, 1]], links: [["t", "f"], ["f", "e"]], takeaway: "기본 경로는 **오류**로 끝난다", narration: "CUDA tensor이면 기본 변환이 오류를 낸다. 이를 암묵적 동기화 호출 목록에 넣으면 동작을 잘못 설명한다.", mentions: ["CUDA tensor", "기본 변환", "오류"] },
  { label: "force", title: "force=True는 CPU로 옮기는 길을 간다", boxes: [["t", "CUDA tensor", "GPU 값 38", 0, 0], ["f", "force=True", "검사 건너뜀", 0, 1], ["m", "CPU 복사", "detach().cpu()", 1, 1], ["n", "NumPy 배열", "38을 읽음", 1, 0]], links: [["t", "f"], ["f", "m"], ["m", "n"]], takeaway: "**force=True**는 **CPU 복사**를 거친다", narration: "force=True는 detach().cpu() 뒤에 conjugate와 negative를 푼다. CPU 복사를 거친 NumPy 배열이 원래 CUDA 저장 공간을 늘 공유하지는 않는다.", mentions: ["force=True", "CPU 복사", "NumPy 배열"] },
  ]),
};

export const OBSERVATION_FLOW: ShortExplainerSpec = {
  id: "launch-observe",
  tag: "17절 · 호출 관찰",
  question: "원문은 어디로 가나?",
  scenes: toScenes("17절 · 호출 관찰", [
  { label: "원문", title: "class 전체를 바꾸지 않고 실행한다", boxes: [["s", "원문 class", "streams.py", 0, 0], ["f", "대체 객체", "호출만 기록", 0, 1]], links: [["s", "f"]], takeaway: "**대체 객체**는 GPU 대신 호출을 적는다", narration: "streams.py의 Stream과 Event 원문 class를 그대로 실행하고 CUDA를 부르는 native base는 대체 객체로 바꿨다.", mentions: ["원문 class", "대체 객체"] },
  { label: "순서", title: "wait_stream은 record 다음에 wait를 부른다", boxes: [["s", "원문 class", "A.wait_stream(B)", 0, 0], ["f", "대체 객체", "호출만 기록", 0, 1], ["a", "B record", "먼저", 1, 0], ["b", "A wait", "다음", 1, 1]], links: [["s", "f"], ["a", "b"]], takeaway: "**B record** 뒤에 **A wait**가 남았다", narration: "A.wait_stream(B)를 부르니 B record, A wait 순서로 기록이 남았다.", mentions: ["B record", "A wait"] },
  { label: "한계", title: "기록은 완료 시각을 재지 않는다", boxes: [["s", "원문 class", "Event 호출", 0, 0], ["f", "대체 객체", "호출만 기록", 0, 1], ["l", "GPU 시각", "확인 안 됨", 1, 1]], links: [["s", "f"]], takeaway: "**GPU 시각**은 이 관찰로 확인하지 못한다", narration: "대체 객체는 GPU 대기를 구현하지 않으므로 GPU 시각은 확인하지 못한다. 26·50 μs는 측정 결과가 아니다.", mentions: ["대체 객체", "GPU 시각"] },
  ]),
};

export const EOS_FLOW: ShortExplainerSpec = {
  id: "launch-eos",
  tag: "19절 · 늦은 종료 판정",
  question: "늦게 끝내면 어떨까?",
  scenes: toScenes("19절 · 늦은 종료 판정", [
  { label: "판정", title: "두 번째 답 18을 보면 끝내야 한다", boxes: [["a", "답 18", "여기서 종료", 0, 0], ["p", "답 8", "첫 회 결과", 0, 1]], takeaway: "**답 18**이 마지막 유효 결과다", narration: "(가정) 요청은 첫 회의 답 8을 지나 답 18을 보면 끝내야 한다.", mentions: ["답 8", "답 18"] },
  { label: "선제출", title: "셋째 회가 이미 제출돼 있었다", boxes: [["a", "답 18", "여기서 종료", 0, 0], ["p", "답 8", "첫 회 결과", 0, 1], ["b", "셋째 제출", "이미 보냄", 1, 0], ["c", "계산 38", "실행됨", 1, 1]], links: [["a", "b"], ["b", "c"]], takeaway: "**계산 38**은 일어나지만 내보내면 안 된다", narration: "셋째 제출이 끝난 뒤라면 계산 38은 실행된다. 답 18 뒤의 38은 응답에 넣지 않는다.", mentions: ["답 18", "셋째 제출", "계산 38"] },
  { label: "부작용", title: "숨겨도 계산의 영향은 남는다", boxes: [["a", "답 18", "여기서 종료", 0, 0], ["p", "답 8", "첫 회 결과", 0, 1], ["b", "셋째 제출", "이미 보냄", 1, 0], ["c", "계산 38", "출력에서 뺌", 1, 1], ["d", "부작용", "상태·메모리", 0, 2]], links: [["a", "b"], ["b", "c"], ["c", "d"]], takeaway: "**부작용**까지 통제해야 해결책이다", narration: "계산 38이 공유 상태를 갱신하거나 난수를 소비하거나 메모리를 잡는 부작용은 출력에서 빼도 남는다.", mentions: ["계산 38", "부작용"] },
  ]),
};

export const LIMITS_FLOW: ShortExplainerSpec = {
  id: "launch-limits",
  tag: "21절 · 원인과 비용",
  question: "빈 시간은 왜 생길까?",
  scenes: toScenes("21절 · 원인과 비용", [
  { label: "빈 구간", title: "GPU가 비는 까닭은 제출만이 아니다", boxes: [["g", "빈 구간", "GPU 대기", 0, 0], ["c", "CPU 제출", "원인 하나", 1, 0], ["d", "다른 원인", "의존·통신", 1, 1]], links: [["c", "g"], ["d", "g"]], takeaway: "**빈 구간**만 보고 제출 탓을 하지 않는다", narration: "빈 구간은 CPU 제출 말고도 데이터 의존성, 통신, 메모리 준비, 자원 경쟁 같은 다른 원인에서 생길 수 있다.", mentions: ["빈 구간", "CPU 제출", "다른 원인"] },
  { label: "경계", title: "launch 시간은 잰 범위를 함께 적는다", boxes: [["h", "host 호출", "어디까지?", 0, 0], ["w", "warmup", "첫 비용 분리", 0, 1]], takeaway: "**host 호출**의 범위를 적지 않으면 비교가 안 된다", narration: "host 호출을 잴 때 Python 인수 준비와 dispatcher를 포함했는지 적는다. warmup의 첫 비용은 반복과 나눠 남긴다.", mentions: ["host 호출", "warmup"] },
  { label: "두 질문", title: "값이 필요한지와 누구를 기다리는지 묻는다", boxes: [["h", "host 호출", "어디까지?", 0, 0], ["w", "warmup", "첫 비용 분리", 0, 1], ["v", "앞 값", "CPU가 필요?", 1, 0], ["s", "실행열", "무엇을 대기?", 1, 1]], takeaway: "**앞 값**과 **실행열**부터 확인한다", narration: "다음 지시에 앞 값을 CPU로 가져와야 하는지, 어느 실행열의 완료를 기다리는지 묻는다.", mentions: ["앞 값", "실행열"] },
  { label: "보존", title: "결과와 부작용이 보존돼야 비용을 비교한다", boxes: [["h", "host 호출", "어디까지?", 0, 0], ["w", "warmup", "첫 비용 분리", 0, 1], ["v", "앞 값", "CPU가 필요?", 1, 0], ["s", "실행열", "무엇을 대기?", 1, 1], ["r", "결과", "보존되는가?", 0, 2]], takeaway: "**결과**가 보존될 때만 최적화를 적용한다", narration: "마지막으로 결과와 부작용이 보존되는지 확인한 뒤에야 줄일 비용과 추가된 비용을 비교한다.", mentions: ["결과"] },
  ]),
};

export const REVIEW_FLOW: ShortExplainerSpec = {
  id: "launch-review",
  tag: "22절 · 예측",
  question: "답을 먼저 짐작하면?",
  scenes: toScenes("22절 · 예측", [
  { label: "첫째", title: "묶어 제출하면 30이 21 μs로 줄어드는 까닭", boxes: [["a", "매회 읽기", "30 → 21 μs", 0, 0], ["q", "먼저 짐작", "답 보기 전", 0, 1]], takeaway: "**매회 읽기**에서도 제출 비용은 줄일 수 있다", narration: "첫 물음은 매회 읽기를 해도 두 작업을 묶으면 30에서 21 μs가 되는 이유다.", mentions: ["매회 읽기"] },
  { label: "둘째", title: "A를 기다리는 것과 장치를 기다리는 것", boxes: [["a", "매회 읽기", "30 → 21 μs", 0, 0], ["q", "먼저 짐작", "답 보기 전", 0, 1], ["b", "대기 범위", "26 대 50 μs", 1, 0]], takeaway: "**대기 범위**가 언제 갈리는지 말해 본다", narration: "둘째 물음은 A가 26 μs, 독립 B가 50 μs일 때 대기 범위가 언제 갈리는지다.", mentions: ["대기 범위"] },
  { label: "셋째", title: "완료가 같아도 fallback을 확정할 수 있을까", boxes: [["a", "매회 읽기", "30 → 21 μs", 0, 0], ["q", "먼저 짐작", "답 보기 전", 0, 1], ["b", "대기 범위", "26 대 50 μs", 1, 0], ["c", "같은 완료", "21 μs", 1, 1]], takeaway: "**같은 완료**만으로는 경로를 알 수 없다", narration: "셋째 물음은 CPU 제출을 줄여도 같은 완료 21 μs가 나오는 이유와 그것으로 graph fallback을 확정할 수 있는지다.", mentions: ["같은 완료"] },
  ]),
};
