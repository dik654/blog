import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { learningDiagrams } from "../../../../../content/book-toc/flow/ai/learning-diagrams.ts";

const { trace, combine, compare } = learningDiagrams({ path: ["20장", "시간 역전파"] });
const end = ["셋째 시점", "+3"] as const;
const middle = ["둘째 시점", "−1"] as const;
const first = ["첫째 시점", "+2"] as const;
const cut = ["구간 경계", "h₁₂₈"] as const;

export const SHARED_STEPS: ShortExplainerSpec = {
  id: "bptt-shared", tag: "공유 가중치",
  question: "세 번 쓴 가중치를 한 번 고치려면 무엇을 더할까?",
  scenes: [
    {
      label: "앞으로", title: "세 시점에서 같은 W를 읽는다", subtitle: "가중치 하나를 공유한 경우",
      diagram: trace(["첫째 시점", "W 사용"], ["둘째 시점", "W 사용"], ["셋째 시점", "W 사용"]),
      takeaway: "상태가 바뀌어도 **W**는 같다",
      narration: "첫째 시점에 쓴 W를 둘째 시점과 셋째 시점에서도 읽는다. 다음 시점으로 넘어갈 때 바뀌는 값은 상태다.",
      mentions: ["첫째 시점", "둘째 시점", "셋째 시점", "W"],
    },
    {
      label: "거꾸로", title: "끝에서 두 기여분을 먼저 더한다", subtitle: "기울기 기여분을 가정한 예",
      diagram: combine(end, middle, ["두 값의 합", "3 − 1"], ["누계", "2"]),
      takeaway: "3에 −1을 더하면 **누계**는 2다",
      narration: "셋째 시점의 기여분이 3, 둘째 시점의 기여분이 −1이라고 하자. 두 값의 합은 2다. 아직 한 시점이 남았다.",
      mentions: ["셋째 시점", "둘째 시점", "두 값의 합", "누계"],
    },
    {
      label: "한 번", title: "처음에 쓴 W의 기여분도 더한다", subtitle: "세 기여분을 모은 뒤 한 번 갱신",
      diagram: combine(["누계", "2"], first, ["전체 기울기", "2 + 2 = 4"], ["공유한 W", "한 번 갱신"]),
      takeaway: "**전체 기울기** 4로 갱신할 값은 하나다",
      narration: "누계 2에 첫째 시점의 기여분 2를 더한다. 전체 기울기는 4다. 공유한 W를 이 값으로 한 번 갱신한다.",
      mentions: ["누계", "첫째 시점", "전체 기울기", "공유한 W"],
    },
  ],
};
export const TRUNCATION_STEPS: ShortExplainerSpec = {
  id: "bptt-cut", tag: "구간 경계",
  question: "상태를 넘겨도 미분은 멈출 수 있을까?",
  scenes: [
    {
      label: "읽기", title: "토큰 128개를 읽은 상태를 남긴다", subtitle: "한 구간을 128개로 정한 예",
      diagram: trace(["첫 구간", "입력 128개"], cut, ["다음 구간", "초기 상태"]),
      takeaway: "**구간 경계**에서 h₁₂₈을 넘긴다",
      narration: "첫 구간의 입력 128개를 읽으면 구간 경계에 h₁₂₈이 남는다. 다음 구간의 초기 상태로 이 값을 쓴다.",
      mentions: ["첫 구간", "구간 경계", "다음 구간", "초기 상태"],
    },
    {
      label: "분리", title: "detach로 값과 미분 경로를 분리한다", subtitle: "같은 입력을 이어서 읽을 때",
      diagram: compare([["상태 값", "h₁₂₈"], ["다음 구간", "그대로 전달"]], [["미분 경로", "detach"], ["앞 구간", "경계에서 멈춤"]]),
      takeaway: "**상태 값**은 같고 **미분 경로**는 끊긴다",
      narration: "상태 값은 다음 구간으로 그대로 전달한다. detach를 쓰면 앞 구간으로 돌아가는 미분 경로가 끊긴다.",
      mentions: ["상태 값", "다음 구간", "미분 경로", "앞 구간", "detach"],
    },
    {
      label: "비교", title: "읽은 길이와 미분한 길이를 따로 잰다", subtitle: "여덟 구간을 연달아 읽은 예",
      diagram: compare([["순방향", "128 × 8"], ["읽은 토큰", "1,024개"]], [["역방향", "한 구간"], ["미분 범위", "최대 128개"]]),
      takeaway: "읽은 토큰 1,024개가 전부 **미분 범위**에 들지는 않는다",
      narration: "순방향으로 읽은 토큰은 1,024개다. 구간마다 경로를 끊으면 마지막 손실에서 역방향으로 따라갈 미분 범위는 최대 128개다.",
      mentions: ["순방향", "읽은 토큰", "역방향", "미분 범위"],
    },
  ],
};
