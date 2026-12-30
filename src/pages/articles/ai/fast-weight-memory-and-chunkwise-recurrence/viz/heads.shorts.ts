import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: black-box, need, names, mechanism, source, limits. 숫자는 본문의 설명용 가정이다. */
export const FAST_WEIGHT_IO_SHORT = {
  id: "fw-io",
  ...chain({
    tag: "입출력", question: "무엇을 넣고 받나?",
    nodes: [["old", "이전 M", "고정 크기"], ["in", "새 입력", "주소·값·질의"], ["upd", "갱신", "쓰기·망각"], ["out", "출력", "새 M·읽은 값"]],
    scenes: [
      { label: "입력", title: "이전 기억과 새 입력을 받는다", subtitle: "계수도 함께 받는다", show: 3, on: ["old", "in"], takeaway: "**새 입력**은 **갱신**을 거쳐 기억에 들어간다", narration: "이전 M과 새 입력이 갱신 단계에 들어간다.", mentions: ["이전 M", "새 입력", "갱신"] },
      { label: "출력", title: "새 M과 읽은 값을 낸다", subtitle: "원문 배열은 쌓지 않는다", show: 4, on: ["out"], takeaway: "**출력**은 새 M과 읽은 값이다", narration: "출력은 갱신한 M과 질의 주소로 읽은 값이다.", mentions: ["출력"] },
      { label: "경계", title: "크기 고정이 정확한 저장은 아니다", subtitle: "계산은 계속 든다", show: 4, on: ["old"], set: { old: "크기만 고정" }, takeaway: "**이전 M**의 크기만 고정이다", narration: "이전 M의 크기는 고정되지만 갱신 계산은 계속 들고, 무한히 정확하게 저장하지는 않는다.", mentions: ["이전 M", "갱신"] },
    ],
  }),
};

export const FAST_WEIGHT_NEED_SHORT = {
  id: "fw-need",
  ...chain({
    tag: "덧셈의 문제", question: "더하기만 하면?",
    nodes: [["old", "옛 읽기", "(2, 1.8)"], ["new", "새 값", "(5, 0)"], ["sum", "그냥 덧셈", "(7, 1.8)"], ["sub", "읽고 빼기", "순서 의존"]],
    scenes: [
      { label: "덧셈", title: "새 값을 더하면 (7, 1.8)이 된다", subtitle: "원하는 값은 (5, 0)", show: 3, on: ["sum"], takeaway: "**그냥 덧셈**은 옛 값을 남긴다", narration: "옛 읽기 (2,1.8)에 새 값 (5,0)을 더하는 그냥 덧셈은 (7,1.8)을 만든다.", mentions: ["옛 읽기", "새 값", "그냥 덧셈"] },
      { label: "빼기", title: "먼저 읽고 빼야 한다", subtitle: "중복을 피하는 방법", show: 4, on: ["sub"], takeaway: "**읽고 빼기**는 정확하지만 순서가 생긴다", narration: "읽고 빼기를 하면 중복이 사라진다.", mentions: ["읽고 빼기"] },
      { label: "대가", title: "오차가 이전 M에 의존한다", subtitle: "병렬화가 어려워진다", show: 4, on: ["sub", "old"], set: { sub: "이전 M 필요" }, takeaway: "**읽고 빼기** 때문에 입력을 독립으로 못 합친다", narration: "읽고 빼기의 오차는 이전 M에 의존해서 조각별로 따로 만들어 합칠 수 없다.", mentions: ["읽고 빼기"] },
    ],
  }),
};

export const FAST_WEIGHT_NAMES_SHORT = {
  id: "fw-names",
  ...chain({
    tag: "이름 붙이기", question: "무엇이 바뀌나?",
    nodes: [["slow", "느린 값", "학습 뒤 고정"], ["kv", "key·value", "주소와 내용"], ["fast", "fast weight", "문맥 중 갱신"], ["rule", "delta rule", "차이를 쓴다"]],
    scenes: [
      { label: "만들기", title: "고정 parameter가 key와 value를 만든다", subtitle: "fast weight programmer", show: 3, on: ["kv"], takeaway: "**느린 값**이 **key·value**와 계수를 만든다", narration: "학습이 끝난 느린 값이 key·value와 계수를 만든다.", mentions: ["느린 값", "key·value"] },
      { label: "상태", title: "M은 forward 중 갱신된다", subtitle: "fast weight memory", show: 3, on: ["fast"], takeaway: "**fast weight**는 문맥마다 바뀌는 상태다", narration: "M은 fast weight memory라고 부르며 느린 parameter와 구별한다.", mentions: ["fast weight"] },
      { label: "규칙", title: "β는 고치는 양, α는 남기는 양", subtitle: "delta rule", show: 4, on: ["rule"], takeaway: "**delta rule**은 현재 읽기와 목표의 차이를 쓴다", narration: "delta rule에서 β는 수정 강도, α는 옛 기억을 남기는 비율이다.", mentions: ["delta rule"] },
    ],
  }),
};

export const FAST_WEIGHT_MECHANISM_SHORT = {
  id: "fw-mech",
  ...chain({
    tag: "병렬화", question: "순서를 어떻게 묶나?",
    nodes: [["dec", "감쇠", "α 적용"], ["u1", "u₁", "(2, 0)"], ["u2", "u₂", "(−1.2, 3)"], ["solve", "삼각 풀이", "(I+L)U"]],
    scenes: [
      { label: "감쇠", title: "감쇠를 적용한 뒤 오차를 잰다", subtitle: "순서를 바꾸면 다른 식", show: 3, on: ["dec"], takeaway: "**감쇠**를 먼저 적용하고 **u₁**부터 구한다", narration: "먼저 기억에 감쇠 계수를 곱한 뒤 오차를 잰다. 여기서는 기억이 비어 있고 감쇠가 없으며 β₁=β₂=1이다. 첫 보정량 u₁은 첫 목표와 같은 (2, 0)이다.", mentions: ["감쇠", "u₁"] },
      { label: "의존", title: "u₂는 u₁이 정해져야 나온다", subtitle: "두 주소의 내적은 0.6이다", show: 3, on: ["u2"], takeaway: "이 예에서는 **u₁**의 0.6배를 둘째 목표에서 빼면 **u₂**가 나온다", narration: "두 주소의 내적이 0.6이면 u₂=β₂v₂−β₂×0.6×u₁이다. 여기서는 β₂=1이므로 (0, 3)에서 (1.2, 0)을 뺀 (−1.2, 3)이 된다.", mentions: ["u₂", "u₁"] },
      { label: "풀이", title: "하삼각 연립식 하나로 적는다", subtitle: "앞 행부터 대입", show: 4, on: ["solve"], takeaway: "**삼각 풀이**로 묶음 안 correction을 구한다", narration: "(I+L)U=diag(β)V를 삼각 풀이로 위에서부터 푼다. 상태는 묶음 사이에서 넘긴다.", mentions: ["삼각 풀이"] },
    ],
  }),
};

export const FAST_WEIGHT_SOURCE_SHORT = {
  id: "fw-source",
  ...chain({
    tag: "공식 kernel", question: "코드는 뭘 빼나?",
    nodes: [["decay", "decay 곱", "상태 b_h"], ["erase", "지울 읽기", "(2, 1.8)"], ["corr", "correction", "(3, −1.8)"], ["add", "외적 더하기", "새 상태"]],
    scenes: [
      { label: "읽기", title: "decay를 곱하고 옛 값을 읽는다", subtitle: "GDN2 218–235행", show: 3, on: ["erase"], takeaway: "**지울 읽기**를 먼저 구한다", narration: "decay 곱을 한 상태에서 지울 읽기를 만든다.", mentions: ["decay 곱", "지울 읽기"] },
      { label: "빼기", title: "새 값에서 그 읽기를 뺀다", subtitle: "erase=write=1", show: 3, on: ["corr"], takeaway: "**correction**은 (5,0)에서 (2,1.8)을 뺀 값이다", narration: "새 값에서 읽기를 빼면 correction이 (3,−1.8)이 된다.", mentions: ["correction"] },
      { label: "쓰기", title: "외적을 상태에 더한다", subtitle: "233–243행", show: 4, on: ["add"], takeaway: "**외적 더하기**로 새 상태를 만든다", narration: "마지막에 외적 더하기를 한다. 지우는 항이 없으면 교체가 아니라 덧셈이 된다.", mentions: ["외적 더하기"] },
    ],
  }),
};

export const FAST_WEIGHT_LIMITS_SHORT = {
  id: "fw-limits",
  ...chain({
    tag: "한계", question: "언제까지 맞나?",
    nodes: [["size", "고정 크기", "M은 안 커짐"], ["overlap", "key 겹침", "회상 손실"], ["cond", "대체 조건", "단위·같은 key"], ["cost", "실행 시간", "따로 잰다"]],
    scenes: [
      { label: "겹침", title: "key가 많이 겹치면 정보가 손실된다", subtitle: "크기가 고정이어도", show: 3, on: ["overlap"], takeaway: "**key 겹침**은 **고정 크기**의 대가다", narration: "고정 크기 M에 key 겹침이 늘면 회상 정보가 손실된다.", mentions: ["고정 크기", "key 겹침"] },
      { label: "조건", title: "정확한 대체에는 조건이 있다", subtitle: "다른 조건은 다시 계산", show: 3, on: ["cond"], takeaway: "**대체 조건**을 벗어나면 다시 계산한다", narration: "β=1의 정확한 대체는 단위 key로 쓰고 같은 key로 읽는 대체 조건에서만 성립한다.", mentions: ["대체 조건"] },
      { label: "시간", title: "scan 6단계로 시간은 못 맞힌다", subtitle: "64개 합의 up/down sweep", show: 4, on: ["cost"], takeaway: "**실행 시간**은 GPU에서 따로 잰다", narration: "delta kernel의 실행 시간은 state update와 삼각 풀이를 실제로 재야 안다.", mentions: ["실행 시간"] },
    ],
  }),
};
