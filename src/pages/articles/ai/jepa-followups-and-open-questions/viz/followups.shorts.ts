import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(논문 넷이 도착) → visible-loss(보이는 조각 손실) → frozen-features(고정 특징)
 *   → end-to-end(끝까지 학습) → horizon(범위 한계) → ledger(보인 것과 못 본 것).
 * 숫자(PushT 0.44 대 0.90, 범위 5~10스텝, 시연 길이 33, 10÷33)는 모두 원문에서 읽은 저자 보고값이고 본문 표와 같다.
 */
export const JEPA_FOLLOWUPS_SHORT: ShortExplainerSpec = {
  id: "jepa-followups",
  tag: "JEPA 후속 · 지도",
  question: "JEPA 후속 논문 셋과 한계 연구는 각각 무엇을 바꾸고, 무엇을 아직 못 보였을까?",
  scenes: [
    {
      label: "논문 넷",
      title: "후속 논문 넷이 한 주에 도착했다",
      subtitle: "같은 JEPA 계열, 서로 다른 질문",
      diagram: {
        nodes: [
          { id: "team", label: "로봇 팀", role: "표현 모델을 고르는 중", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "vis", label: "보이는 조각", role: "손실을 더함", x: C[0], y: R[1], tone: "base" },
          { id: "frozen", label: "고정 특징", role: "예측기만 배움", x: C[1], y: R[1], tone: "base" },
          { id: "e2e", label: "끝까지 학습", role: "인코더도 함께", x: C[0], y: R[2], tone: "base" },
          { id: "limit", label: "범위 한계", role: "얼마나 먼 목표까지", x: C[1], y: R[2], tone: "base" },
        ],
        edges: [
          { from: "team", to: "vis" },
          { from: "team", to: "frozen" },
        ],
        pulses: [
          { from: "team", to: "vis", kind: "request" },
          { from: "team", to: "frozen", kind: "request", delay: 0.4 },
        ],
        marks: [{ x: 144, y: R[3] + 14, text: "숫자마다 로봇과 설정이 다르다", anchor: "middle" }],
        highlight: ["vis", "frozen", "e2e", "limit"],
      },
      takeaway: "논문 넷은 **서로 다른 질문**에 답한다",
      narration: "로봇 팀 앞에 논문 넷이 놓였다. 보이는 조각, 고정 특징, 끝까지 학습, 범위 한계는 모두 JEPA 계열이지만 질문이 다르고, 숫자도 다른 조건에서 나왔다.",
      mentions: ["로봇 팀", "보이는 조각", "고정 특징", "끝까지 학습", "범위 한계"],
    },
    {
      label: "보이는 조각",
      title: "가린 곳뿐 아니라 보이는 곳에도 손실을 건다",
      subtitle: "V-JEPA 2.1의 맥락 손실",
      diagram: {
        nodes: [
          { id: "masked", label: "가린 조각", role: "원래 손실 자리", x: C[0], y: R[0], tone: "base" },
          { id: "vis", label: "보이는 조각", role: "손실을 더함", x: C[1], y: R[0], tone: "accent" },
          { id: "teacher", label: "교사 표현", role: "둘 다 L1로 비교", x: C[0], y: R[1], w: 284, tone: "store" },
          { id: "dist", label: "거리 가중", role: "가린 곳에 가까울수록 크게", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [
          { from: "masked", to: "teacher" },
          { from: "vis", to: "teacher" },
        ],
        pulses: [
          { from: "masked", to: "teacher", kind: "payload" },
          { from: "vis", to: "teacher", kind: "payload", delay: 0.5 },
        ],
        highlight: ["vis", "dist"],
        zoom: { path: ["논문 넷", "보이는 조각"], origin: { x: 72, y: 99 } },
      },
      takeaway: "손실이 **보이는 조각**까지 넓어진다",
      narration: "원래 손실은 가린 조각의 예측만 교사 표현과 비교했다. 2.1은 보이는 조각의 출력도 같은 교사 표현과 비교하되, 가린 곳에 가까운 조각에 거리 가중을 더 크게 준다.",
      mentions: ["가린 조각", "보이는 조각", "교사 표현", "거리 가중"],
    },
    {
      label: "고정 특징",
      title: "인코더를 얼리고 예측기만 배운다",
      subtitle: "DINO 특징 위의 월드 모델",
      diagram: {
        nodes: [
          { id: "enc", label: "고정 인코더", role: "배우지 않음", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "cls", label: "전체 한 벡터", role: "PushT 0.44", x: C[0], y: R[1], tone: "warn" },
          { id: "patch", label: "패치 격자", role: "PushT 0.90", x: C[1], y: R[1], tone: "accent" },
          { id: "pred", label: "예측기", role: "여기만 배움", x: C[0], y: R[2], w: 284, tone: "base" },
        ],
        edges: [
          { from: "enc", to: "cls" },
          { from: "enc", to: "patch" },
          { from: "patch", to: "pred" },
        ],
        pulses: [{ from: "enc", to: "patch", kind: "payload" }],
        highlight: ["cls", "patch"],
        zoom: { path: ["논문 넷", "고정 특징"], origin: { x: 216, y: 99 } },
      },
      takeaway: "같은 고정 인코더여도 **패치 격자**가 이겼다",
      narration: "DINO-WM은 인코더를 얼리고 예측기만 배운다. 같은 고정 인코더에서 전체 한 벡터를 쓰면 PushT 성공률이 0.44, 패치 격자를 쓰면 0.90이었다(저자 평가).",
      mentions: ["고정 인코더", "전체 한 벡터", "패치 격자", "예측기"],
    },
    {
      label: "끝까지",
      title: "픽셀에서 인코더까지 한꺼번에 배운다",
      subtitle: "LeWM의 손실 둘",
      diagram: {
        nodes: [
          { id: "pix", label: "픽셀 프레임", role: "입력", x: C[0], y: R[0], tone: "muted" },
          { id: "enc2", label: "작은 인코더", role: "함께 배움", x: C[1], y: R[0], tone: "base" },
          { id: "pred", label: "예측기", role: "다음 표현", x: C[0], y: R[1], tone: "base" },
          { id: "reg", label: "가우시안 규제", role: "붕괴를 막음", x: C[1], y: R[1], tone: "accent" },
          { id: "size", label: "약 1,500만", role: "GPU 한 장, 몇 시간", x: C[0], y: R[2], w: 284, tone: "store" },
        ],
        edges: [
          { from: "pix", to: "enc2" },
          { from: "enc2", to: "reg", label: "분포 제약" },
        ],
        pulses: [
          { from: "pix", to: "enc2", kind: "payload" },
          { from: "enc2", to: "reg", kind: "payload", delay: 0.5 },
        ],
        marks: [{ x: 144, y: R[3] + 14, text: "교사와 기울기 차단은 없다", anchor: "middle" }],
        highlight: ["reg", "size"],
        zoom: { path: ["논문 넷", "끝까지 학습"], origin: { x: 72, y: 175 } },
      },
      takeaway: "인코더까지 배우면 **규제 하나**가 붕괴를 맡는다",
      narration: "LeWM은 픽셀 프레임에서 작은 인코더와 예측기를 함께 배운다. 다음 표현 예측 손실에 가우시안 규제를 더해 붕괴를 막고, 약 1,500만 매개변수를 GPU 한 장에서 몇 시간 학습했다고 저자들이 보고했다.",
      mentions: ["픽셀 프레임", "작은 인코더", "가우시안 규제", "약 1,500만"],
    },
    {
      label: "범위",
      title: "믿을 수 있는 순위는 5~10스텝 앞까지다",
      subtitle: "한계 연구(독립 연구진, 시뮬레이션)",
      diagram: {
        nodes: [
          { id: "k5", label: "예측 5스텝", role: "굴린 길이", x: C[0], y: R[0], tone: "base" },
          { id: "range", label: "믿을 범위", role: "5~10스텝 앞", x: C[1], y: R[0], tone: "accent" },
          { id: "demo", label: "시연 길이", role: "16~53, 보통 33", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "k5", to: "range" }],
        pulses: [{ from: "k5", to: "range", kind: "payload" }],
        marks: [
          { x: 144, y: 134, text: "10 ÷ 33 ≈ 30%만 덮는다", anchor: "middle" },
          { x: 144, y: 164, text: "예측기를 81배 키워도 그대로", anchor: "middle" },
        ],
        highlight: ["range", "demo"],
        zoom: { path: ["논문 넷", "범위 한계"], origin: { x: 216, y: 175 } },
      },
      takeaway: "5스텝 모델은 **보통 시연의 30%**만 덮는다",
      narration: "예측 5스텝으로 학습한 모델의 믿을 범위는 목표가 5에서 10스텝 앞일 때까지였다. 시연 길이는 보통 33스텝이라 가장 긴 범위도 약 30%만 덮고, 예측기를 81배 키워도 범위는 그대로였다.",
      mentions: ["예측 5스텝", "믿을 범위", "시연 길이"],
    },
    {
      label: "장부",
      title: "숫자 옆에 누가 어떤 조건에서 쟀는지 붙인다",
      subtitle: "보인 것과 못 본 것",
      diagram: {
        nodes: [
          { id: "shown", label: "보인 것", role: "표에 숫자가 있음", x: C[0], y: R[0], tone: "store" },
          { id: "unseen", label: "못 본 것", role: "아직 시험 안 함", x: C[1], y: R[0], tone: "warn" },
          { id: "who", label: "누가 쟀나", role: "제안자인가 아닌가", x: C[0], y: R[1], w: 284, tone: "accent" },
          { id: "same", label: "같은 설정인가", role: "바뀐 줄을 끼웠는지", x: C[0], y: R[2], w: 284, tone: "base" },
        ],
        edges: [
          { from: "shown", to: "who" },
          { from: "unseen", to: "who" },
        ],
        pulses: [{ from: "shown", to: "who", kind: "request" }],
        highlight: ["who", "same"],
      },
      takeaway: "숫자마다 **누가, 어떤 조건에서**를 묻는다",
      narration: "각 주장을 보인 것과 못 본 것으로 나눠 적는다. 그 옆에 누가 쟀나와 같은 설정인가를 함께 묻는다.",
      mentions: ["보인 것", "못 본 것", "누가 쟀나", "같은 설정인가"],
    },
  ],
};
