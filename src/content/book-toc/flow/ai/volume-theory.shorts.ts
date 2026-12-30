import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(1권 이론) 흐름. 책 층 1권 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로 맨 위가 "1권 이론"이다.
 * 본문 대응: 책 목차 원장 1권의 여섯 부(theory-what → theory-why → theory-transformer → theory-training → theory-extend → theory-branches)와 부 요약.
 * 무대 틀: 문장은 책 층의 요청 하나와 같은 자리(C0·R0)와 같은 분홍 원 점이고, 부 상자는 같은 굽는 길(C1·R0, C1·R1, C0·R1, C0·R2)을 따라 C1·R2, C1·R3으로 이어진다.
 */
const ZOOM = { path: ["1권 이론"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "문장", role, x: C[0], y: R[0], tone });
const P1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p1", label: "하는 일", role: "토큰 하나 계산", x: C[1], y: R[0], tone });
const P2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p2", label: "왜 되나", role: "학습과 수학", x: C[1], y: R[1], tone });
const P3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p3", label: "트랜스포머", role: "어텐션과 블록", x: C[0], y: R[1], tone });
const P4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p4", label: "학습시키기", role: "사전학습·정렬", x: C[0], y: R[2], tone });
const P5 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p5", label: "늘리고 바꾸기", role: "형식·문맥·전문가", x: C[1], y: R[2], tone });
const P6 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p6", label: "골라 읽기", role: "순서 없는 주제", x: C[1], y: R[3], tone });

export const THEORY_VOLUME_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-theory-vol",
  tag: "1권 이론",
  question: "모델은 다음 토큰을 어떻게 고르고 그 계산을 어떻게 배울까?",
  scenes: [
    {
      label: "문장",
      title: "문장 한 줄로 다음 토큰을 예측하는 데서 시작한다",
      subtitle: "첫 예측, 학습, 모델 구조와 응용",
      diagram: { nodes: [REQ("글자 그대로"), P1(), P2(), P3(), P4(), P5(), P6()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**문장**을 읽고 다음 토큰을 고르는 원리를 살펴본다",
      narration: "1권에서는 문장 한 줄을 예로 들어 모델이 하는 일을 먼저 본다. 학습 원리는 두 수를 곱하는 예로 익히고, 다시 문장으로 돌아가 토큰 사이의 관계를 계산한다. 마지막은 궁금한 주제를 골라 읽기 위한 안내다.",
      mentions: ["문장", "하는 일", "골라 읽기"],
    },
    {
      label: "1부",
      title: "문장이 번호가 되고 벡터가 되고 다음 토큰 하나가 뽑힌다",
      subtitle: "1부 · 다음 토큰을 고르고 단어 벡터를 읽는 두 장",
      diagram: {
        nodes: [REQ("토큰 번호로"), P1("accent"), P2(), P3(), P4(), P5(), P6()],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**하는 일**은 문장에서 토큰 하나가 나오기까지다",
      narration: "문장을 토큰 번호로 바꾸고, 번호마다 벡터를 읽고, 다음 토큰 하나를 고르는 과정이 모델이 하는 일이다. 이어서 단어 번호로 벡터를 찾는 과정을 따로 본다.",
      mentions: ["하는 일", "문장"],
    },
    {
      label: "2부",
      title: "예측이 빗나갔을 때 고칠 수와 방향을 찾는다",
      subtitle: "2부 · 두 문제로 시작하는 학습과 수학 여섯 장",
      diagram: {
        nodes: [REQ("학습 원리 보기"), P1(), { ...P2("accent"), role: "1 → 2, 2 → 4" }, P3(), P4(), P5(), P6()],
        zoom: ZOOM,
        highlight: ["p2"],
      },
      takeaway: "‘**왜 되나**’에서는 틀린 예측으로 학습 원리를 익힌다",
      narration: "이번에는 두 문제를 푼다. 1을 넣으면 2가, 2를 넣으면 4가 나와야 한다. 처음에 두 입력에 1을 곱하면 두 예측 모두 정답보다 작다. 학습 한 바퀴를 따라가며 오차를 재고, 벡터와 행렬, 기울기와 확률로 신경망의 매개변수를 어떻게 고칠지 알아본다.",
      mentions: ["왜 되나"],
    },
    {
      label: "3부",
      title: "토큰마다 다른 토큰을 얼마나 참고할지 계산한다",
      subtitle: "3부 · 어텐션, 블록의 부품, 인코더를 다루는 세 장",
      diagram: {
        nodes: [REQ("토큰별 벡터"), P1(), P2(), P3("accent"), P4(), P5(), P6()],
        edges: [{ from: "req", to: "p3" }],
        pulses: [{ from: "req", to: "p3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p3"],
      },
      takeaway: "**트랜스포머**는 어텐션 한 층에서 블록 부품까지 간다",
      narration: "다시 문장으로 돌아간다. 트랜스포머는 토큰마다 벡터를 받아 어텐션으로 여러 위치의 값을 섞는다. 블록의 부품을 하나씩 살핀 뒤 앞뒤 문맥을 함께 읽는 인코더를 본다.",
      mentions: ["트랜스포머"],
    },
    {
      label: "4부",
      title: "사전학습에서 미세조정과 선호 정렬까지 어떻게 학습시키는지 본다",
      subtitle: "4부 · 학습 단계와 선호 정렬을 다루는 두 장",
      diagram: {
        nodes: [REQ("코딩 요청"), P1(), P2(), P3(), P4("accent"), P5(), P6()],
        edges: [{ from: "p3", to: "p4" }],
        pulses: [{ from: "p3", to: "p4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p4"],
      },
      takeaway: "**학습시키기**는 사전학습에서 사람의 선호까지다",
      narration: "코딩 요청에 답할 모델을 어떻게 학습시킬까? 말뭉치로 다음 토큰 예측을 배우고 시범 답안으로 미세조정한다. 두 답 중 사람이 더 낫다고 고른 쪽을 학습에 반영하는 방법도 본다.",
      mentions: ["학습시키기"],
    },
    {
      label: "5부",
      title: "출력 형식을 지키고 긴 문맥과 계산 비용을 다룬다",
      subtitle: "5부 · 출력 조건과 모델 설계를 살피는 여섯 장",
      diagram: {
        nodes: [REQ("형식·길이 조건"), P1(), P2(), P3(), P4(), P5("accent"), P6()],
        edges: [{ from: "p4", to: "p5" }],
        pulses: [{ from: "p4", to: "p5", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p5"],
      },
      takeaway: "**늘리고 바꾸기**에서는 요구 조건에 맞는 방법을 고른다",
      narration: "출력 형식을 지키려면 다음 토큰의 후보를 좁힌다. 긴 문맥에서 읽는 기록을 줄이거나 토큰마다 일부 전문가만 계산하는 방법도 있다. 계산 비용과 작은 모델의 예산을 따져 보고 실제 모델이 어떤 부품을 조합했는지 읽는다.",
      mentions: ["늘리고 바꾸기"],
    },
    {
      label: "6부",
      title: "필요할 때 골라 읽는 주제가 순서 없이 놓여 있다",
      subtitle: "6부 · 순환 신경망에서 시계열까지 열두 장",
      diagram: {
        nodes: [REQ("순서 밖의 주제", "muted"), P1(), P2(), P3(), P4(), P5(), P6("accent")],
        edges: [{ from: "p5", to: "p6", dashed: true }],
        zoom: ZOOM,
        highlight: ["p6"],
      },
      takeaway: "**골라 읽기**는 순서가 없어 필요할 때 펼친다",
      narration: "6부는 궁금한 주제를 골라 읽기 위한 모음이다. 순서가 있는 자료나 이미지 생성, 공간과 행동처럼 관심 있는 주제에서 시작할 수 있다.",
      mentions: ["골라 읽기"],
    },
  ],
};
