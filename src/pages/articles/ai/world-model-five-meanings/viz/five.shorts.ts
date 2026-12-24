import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(같은 요청, 다섯 답) → common-form(받는 것은 같다) → action-input(행동 입력)
 *   → who-fixes(닫힌 고리와 열린 줄) → frames-vs-3d(방을 한 바퀴) → three-questions(물을 세 가지).
 * 숫자(보상 0.2, 오차 0.487과 2.292)는 ../../world-model-five-meanings.tsx 머리 주석의 설명용 가정과 같다.
 */

export const WORLD_MODEL_FIVE_SHORT: ShortExplainerSpec = {
  id: "world-model-five-meanings",
  tag: "월드 모델 · 말뜻",
  question: "같은 요청을 받은 월드 모델 다섯 개가 왜 서로 다른 것을 내놓을까?",
  scenes: [
    {
      label: "다섯 답",
      title: "같은 요청에 다섯 가지 답이 나옵니다",
      subtitle: "컵을 왼쪽으로 민다",
      diagram: {
        nodes: [
          { id: "req", label: "컵을 왼쪽으로 민다", role: "같은 요청", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "five", label: "월드 모델 다섯 개", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "req", to: "five" }],
        pulses: [{ from: "req", to: "five", kind: "request" }],
        marks: [
          { x: 6, y: 128, text: "① 다음 숫자 묶음과 보상 0.2", anchor: "start" },
          { x: 6, y: 152, text: "② 표현 벡터(그림이 아님)", anchor: "start" },
          { x: 6, y: 176, text: "③ 컵이 밀리는 영상", anchor: "start" },
          { x: 6, y: 200, text: "④ 방의 3D 점 구름", anchor: "start" },
          { x: 6, y: 224, text: "⑤ 문장 '컵이 움직입니다'", anchor: "start" },
        ],
        highlight: ["five"],
      },
      takeaway: "같은 요청도 **출력**은 다섯 가지입니다",
      narration: "컵을 왼쪽으로 민다는 같은 요청을 다섯 모델에 주면 숫자 묶음과 보상, 표현 벡터, 영상, 3D 점 구름, 문장이 각각 나옵니다. 모두 월드 모델이라 불립니다.",
      mentions: ["컵을 왼쪽으로 민다", "영상", "3D 점 구름", "문장"],
    },
    {
      label: "공통",
      title: "받는 것은 같고 내놓는 것만 다릅니다",
      subtitle: "본 것과 행동을 받아 아직 안 본 것을 낸다",
      diagram: {
        nodes: [
          { id: "req", label: "컵을 왼쪽으로 민다", role: "같은 요청", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "model", label: "모델", role: "갈래마다 다름", x: C[0], y: R[1], w: 284, tone: "accent" },
          { id: "out", label: "안 본 것", role: "무엇인지가 갈림", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "req", to: "model", label: "본 것 + 행동" }, { from: "model", to: "out" }],
        pulses: [
          { from: "req", to: "model", kind: "payload" },
          { from: "model", to: "out", kind: "payload", delay: 0.8 },
        ],
        marks: [{ x: 144, y: 232, text: "바뀌는 것은 모델과 출력", anchor: "middle" }],
        highlight: ["out"],
      },
      takeaway: "다섯 갈래는 **출력**이 무엇이냐로 갈립니다",
      narration: "위쪽의 본 것 + 행동은 다섯 갈래에서 같습니다. 가운데 모델과 아래쪽의 안 본 것이 무엇이냐가 갈래를 가릅니다.",
      mentions: ["본 것 + 행동", "모델", "안 본 것"],
    },
    {
      label: "행동",
      title: "행동 입력을 끄면 결과가 같아집니다",
      subtitle: "영상을 잘 만드는 것과는 다른 문제입니다",
      diagram: {
        nodes: [
          { id: "start", label: "같은 시작 장면", x: C[0], y: R[0], tone: "base" },
          { id: "act", label: "행동 입력", role: "켜짐", x: C[1], y: R[0], tone: "accent" },
          { id: "left", label: "왼쪽 결과", role: "컵이 왼쪽에", x: C[0], y: R[1], tone: "store" },
          { id: "right", label: "오른쪽 결과", role: "컵이 오른쪽에", x: C[1], y: R[1], tone: "store" },
          { id: "off", label: "행동 입력을 끄면", role: "두 결과가 같은 그림", x: C[0], y: R[2], w: 284, tone: "warn" },
        ],
        edges: [{ from: "start", to: "left" }, { from: "act", to: "right" }],
        pulses: [
          { from: "start", to: "left", kind: "payload" },
          { from: "act", to: "right", kind: "payload", delay: 0.6 },
        ],
        highlight: ["act", "off"],
        zoom: { path: ["월드 모델 다섯 개", "행동 입력"], origin: { x: 144, y: 99 } },
      },
      takeaway: "**행동**이 입력에 있어야 결과가 갈립니다",
      narration: "같은 시작 장면에서 행동 입력이 켜져 있으면 왼쪽 결과와 오른쪽 결과가 갈립니다. 행동 입력을 끄면 두 결과가 같은 그림이 됩니다.",
      mentions: ["행동 입력", "왼쪽 결과", "오른쪽 결과", "행동 입력을 끄면"],
    },
    {
      label: "고치기",
      title: "닫힌 고리는 고쳐지고 열린 줄은 쌓입니다",
      subtitle: "틀렸을 때 누가 고치느냐",
      diagram: {
        nodes: [
          { id: "pred", label: "예측", role: "닫힌 고리", x: C[0], y: R[0], tone: "base" },
          { id: "do", label: "실행", x: C[1], y: R[0], tone: "base" },
          { id: "obs", label: "다시 관측", role: "오차가 지워짐", x: C[0], y: R[1], tone: "accent" },
          { id: "p1", label: "예측 1", role: "열린 줄", x: C[0], y: R[2], tone: "base" },
          { id: "p2", label: "예측 2", x: C[1], y: R[2], tone: "base" },
          { id: "p3", label: "예측 3", role: "흐려짐", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [
          { from: "pred", to: "do" },
          { from: "do", to: "obs" },
          { from: "obs", to: "pred" },
          { from: "p1", to: "p2" },
          { from: "p2", to: "p3" },
        ],
        pulses: [
          { from: "do", to: "obs", kind: "payload" },
          { from: "p2", to: "p3", kind: "payload", delay: 0.8 },
        ],
        highlight: ["obs", "p3"],
      },
      takeaway: "재관측이 있으면 **오차**가 매번 지워집니다",
      narration: "위 닫힌 고리는 예측하고 실행한 뒤 다시 관측해 오차를 지웁니다. 아래 열린 줄은 자기 예측을 다음 입력으로 먹기만 해서 뒤로 갈수록 흐려짐이 커집니다.",
      mentions: ["닫힌 고리", "다시 관측", "열린 줄", "흐려짐"],
    },
    {
      label: "한 바퀴",
      title: "방을 한 바퀴 돌고 오면 둘이 갈립니다",
      subtitle: "프레임으로 만드는 세계와 저장한 세계",
      diagram: {
        nodes: [
          { id: "frame", label: "프레임 생성형", role: "방을 저장 안 함", x: C[0], y: R[0], tone: "base" },
          { id: "store", label: "3D 저장형", role: "방을 한 번 저장", x: C[1], y: R[0], tone: "store" },
          { id: "chair1", label: "의자가 바뀜", role: "돌아와 보니", x: C[0], y: R[1], tone: "warn" },
          { id: "chair2", label: "의자 그대로", role: "그러나 안 밀림", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "frame", to: "chair1" }, { from: "store", to: "chair2" }],
        pulses: [
          { from: "frame", to: "chair1", kind: "payload" },
          { from: "store", to: "chair2", kind: "payload", delay: 0.6 },
        ],
        marks: [{ x: 144, y: 190, text: "기억과 반응은 서로 다른 성질", anchor: "middle" }],
        highlight: ["chair1", "chair2"],
        zoom: { path: ["월드 모델 다섯 개", "방 한 바퀴"], origin: { x: 144, y: 99 } },
      },
      takeaway: "저장한 세계는 **같고** 생성한 세계는 반응합니다",
      narration: "프레임 생성형은 방을 저장하지 않아 돌아오면 의자가 바뀔 수 있습니다. 3D 저장형은 의자 그대로지만 밀어도 움직이지 않습니다.",
      mentions: ["프레임 생성형", "3D 저장형", "의자 그대로"],
    },
    {
      label: "세 질문",
      title: "월드 모델이 됐다는 말에는 질문 셋을 합니다",
      subtitle: "출력, 행동 입력, 고치는 쪽",
      diagram: {
        nodes: [
          { id: "claim", label: "월드 모델 됐다", role: "이 말을 들으면", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "q1", label: "누가 쓰나", role: "눈, 계획기, 학습", x: C[0], y: R[1], tone: "base" },
          { id: "q2", label: "행동 입력", role: "있나 없나", x: C[1], y: R[1], tone: "base" },
          { id: "q3", label: "누가 고치나", role: "재관측 또는 없음", x: C[0], y: R[2], w: 284, tone: "base" },
        ],
        edges: [{ from: "claim", to: "q1" }, { from: "claim", to: "q2" }],
        pulses: [{ from: "claim", to: "q1", kind: "request" }, { from: "claim", to: "q2", kind: "request", delay: 0.4 }],
        highlight: ["q1", "q2", "q3"],
      },
      takeaway: "세 질문이면 어느 **갈래**인지 가려집니다",
      narration: "월드 모델 됐다는 말을 들으면 출력을 누가 쓰나, 행동 입력이 있나, 틀렸을 때 누가 고치나를 묻습니다.",
      mentions: ["월드 모델 됐다", "누가 쓰나", "행동 입력", "누가 고치나"],
    },
  ],
};
