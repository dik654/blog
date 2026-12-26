import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: two-stages(인코더를 얼린다) → input-sequence(엇갈린 입력 열) → losses(손실 둘) → code-check(기울기가 가는 곳).
 * 숫자(100만 시간, 62시간 미만, 3억 매개변수, 손실 1.0과 2.0)는 ../../jepa-action-conditioned-planning.tsx 머리 주석과 같다.
 */
export const JEPA_AC_TRAIN_SHORT: ShortExplainerSpec = {
  id: "jepa-ac-train",
  tag: "행동 조건 예측기 · 학습",
  question: "영상으로 배운 인코더에 행동을 어떻게 붙이나?",
  scenes: [
    {
      label: "얼리기",
      title: "먼저 배운 인코더를 얼린다",
      subtitle: "사전학습은 행동 없이 영상만 본다",
      diagram: {
        nodes: [
          { id: "video", label: "인터넷 영상", role: "100만 시간 넘게", x: C[0], y: R[0], w: 284, tone: "base" },
          { id: "enc", label: "인코더", role: "얼려 둠", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "video", to: "enc", label: "가리고 맞히기" }],
        pulses: [{ from: "video", to: "enc", kind: "payload" }],
        highlight: ["enc"],
      },
      takeaway: "사전학습이 끝난 **인코더**는 행동 학습에서 값이 바뀌지 않는다",
      narration: "인터넷 영상 100만 시간 넘게로 가리고 맞히기를 마친 인코더를 얼려 둔다. 이 학습에는 행동이 한 번도 나오지 않는다.",
      mentions: ["인터넷 영상", "인코더"],
    },
    {
      label: "입력 열",
      title: "로봇 영상은 세 가지를 번갈아 늘어놓는다",
      subtitle: "행동, 손끝 상태, 프레임 표현 순서",
      diagram: {
        nodes: [
          { id: "robot", label: "로봇 영상", role: "62시간 미만", x: C[0], y: R[0], tone: "base" },
          { id: "enc", label: "인코더", role: "얼려 둠", x: C[1], y: R[0], tone: "muted" },
          { id: "seq", label: "입력 열", role: "행동 손끝 표현 순", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "robot", to: "enc", dir: "forward" }, { from: "enc", to: "seq" }],
        pulses: [{ from: "robot", to: "enc", kind: "payload" }, { from: "enc", to: "seq", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: 138, text: "프레임마다 a, s, z가 한 묶음", anchor: "middle" }],
        highlight: ["robot", "seq"],
      },
      takeaway: "프레임 표현 옆에 **행동**과 손끝 위치가 같이 들어간다",
      narration: "로봇 영상 62시간 미만을 얼린 인코더에 통과시켜 프레임 표현을 얻는다. 여기에 행동과 손끝 상태를 프레임 사이사이에 끼워 하나의 입력 열을 만든다.",
      mentions: ["로봇 영상", "입력 열", "행동"],
      textOnly: ["손끝"],
    },
    {
      label: "예측기",
      title: "예측기가 다음 프레임의 표현을 낸다",
      subtitle: "새로 배우는 것은 이 상자뿐",
      diagram: {
        nodes: [
          { id: "seq", label: "입력 열", role: "행동 손끝 표현 순", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "pred", label: "예측기", role: "3억 매개변수", x: C[0], y: R[1], tone: "accent" },
          { id: "next", label: "다음 표현", role: "맞힐 값", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "seq", to: "pred" }, { from: "pred", to: "next" }],
        pulses: [{ from: "seq", to: "pred", kind: "payload" }, { from: "pred", to: "next", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: 138, text: "지난 것만 보는 인과 어텐션", anchor: "middle" }],
        highlight: ["pred", "next"],
      },
      takeaway: "**예측기**는 지난 프레임·행동까지만 보고 다음 표현을 낸다",
      narration: "입력 열을 받은 예측기가 다음 프레임의 표현을 낸다. 한 시점은 같은 시점과 이전 시점의 것만 볼 수 있어서, 미래를 훔쳐보고 맞히는 일이 없다.",
      mentions: ["예측기", "다음 표현", "입력 열"],
    },
    {
      label: "손실 ①",
      title: "손실 하나는 정답을 넣고 한 스텝을 맞힌다",
      subtitle: "진짜 표현과의 L1 거리",
      diagram: {
        nodes: [
          { id: "pred", label: "예측기", role: "한 번 호출", x: C[0], y: R[0], tone: "muted" },
          { id: "truth", label: "진짜 표현", role: "인코더가 만든 값", x: C[1], y: R[0], tone: "store" },
          { id: "loss1", label: "손실 ①", role: "차이의 절댓값 합", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "pred", to: "loss1" }, { from: "truth", to: "loss1" }],
        pulses: [{ from: "pred", to: "loss1", kind: "payload" }, { from: "truth", to: "loss1", kind: "payload", delay: 0.4 }],
        marks: [{ x: 144, y: 138, text: "예: 0.5 + 1.5, 평균 1.0 (가정)", anchor: "middle" }],
        highlight: ["loss1"],
      },
      takeaway: "입력은 진짜 표현이라 **오차**가 쌓이지 않는다",
      narration: "예측기가 낸 값을 인코더가 만든 진짜 표현과 견주어 차이의 절댓값을 합한 것이 손실 ①이다. 매 스텝 입력이 진짜 표현이라 앞의 틀림이 다음 입력으로 번지지 않는다.",
      mentions: ["예측기", "진짜 표현", "손실 ①"],
    },
    {
      label: "굴리기",
      title: "손실 둘째는 자기 출력을 다시 먹는다",
      subtitle: "계획할 때 하는 일을 학습에서 미리 시킨다",
      diagram: {
        nodes: [
          { id: "pred", label: "예측기", role: "한 번 더 호출", x: C[0], y: R[0], tone: "base" },
          { id: "again", label: "자기 출력", role: "다시 입력", x: C[1], y: R[0], tone: "warn" },
          { id: "loss2", label: "손실 ②", role: "두 스텝 뒤 차이", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "pred", to: "again" }, { from: "again", to: "pred", dashed: true }, { from: "pred", to: "loss2" }],
        pulses: [{ from: "pred", to: "again", kind: "payload" }, { from: "pred", to: "loss2", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: 138, text: "예: 2 (가정), 첫 손실 1.0보다 큼", anchor: "middle" }],
        highlight: ["again", "loss2"],
      },
      takeaway: "굴린 뒤의 **오차**가 더 크다는 것을 학습이 직접 본다",
      narration: "예측기가 낸 값이 자기 출력이 되어 다시 입력으로 들어가고, 두 스텝 뒤의 값을 진짜와 견주는 것이 손실 ②다. 실제 학습은 두 스텝까지만 굴리고 한 번의 재귀만 미분한다.",
      mentions: ["예측기", "자기 출력", "손실 ②"],
    },
    {
      label: "갱신",
      title: "두 손실을 더해 예측기만 고친다",
      subtitle: "기울기는 인코더로 가지 않는다",
      diagram: {
        nodes: [
          { id: "sum", label: "손실 합", role: "① + ②", x: C[0], y: R[0], tone: "accent" },
          { id: "pred", label: "예측기", role: "여기만 갱신", x: C[1], y: R[0], tone: "store" },
          { id: "enc", label: "인코더", role: "값 그대로", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "sum", to: "pred" }, { from: "pred", to: "enc", dashed: true, dir: "none" }],
        pulses: [{ from: "sum", to: "pred", kind: "request" }],
        marks: [{ x: 144, y: 190, text: "인코더 쪽은 기울기 없음", anchor: "middle" }],
        highlight: ["pred"],
      },
      takeaway: "붕괴를 막을 장치가 필요 없는 대신 **인코더**를 못 고친다",
      narration: "두 손실을 더한 손실 합의 기울기는 예측기에만 닿고 인코더는 그대로다. 인코더가 무너질 일이 없는 대신, 표현이 이 과제에 안 맞아도 고칠 방법이 없다.",
      mentions: ["손실 합", "예측기", "인코더"],
    },
  ],
};
