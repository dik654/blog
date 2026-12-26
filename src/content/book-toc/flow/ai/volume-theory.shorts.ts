import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(1권 이론) 흐름. 책 층 1권 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로 맨 위가 "1권 이론"이다.
 * 본문 대응: 책 목차 원장 1권의 여섯 부(theory-what → theory-why → theory-transformer → theory-training → theory-extend → theory-branches)와 부 요약.
 * 읽은 부는 1부뿐이다. 2~6부는 부 제목과 요약에서만 근거를 얻었으므로 칸의 말을 그 범위 안에서 쓴다.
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
  question: "문장 한 줄은 1권의 여섯 부를 어떤 순서로 지나갈까?",
  scenes: [
    {
      label: "문장",
      title: "책 그림의 요청 하나가 문장 한 줄로 1권에 들어온다",
      subtitle: "권의 흐름: 무엇을 하는지, 왜 되는지, 어떻게 만드는지",
      diagram: { nodes: [REQ("글자 그대로"), P1(), P2(), P3(), P4(), P5(), P6()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**문장** 한 줄이 여섯 부를 차례로 지나간다",
      narration: "책 그림에서 요청 하나는 1권에 문장 한 줄로 들어온다. 1권은 모델이 하는 일에서 시작해 왜 그렇게 계산되는지, 어떻게 학습시키는지로 넓어지고 끝에는 골라 읽기 부가 있다.",
      mentions: ["문장", "하는 일", "골라 읽기"],
    },
    {
      label: "1부",
      title: "문장이 번호가 되고 벡터가 되고 다음 토큰 하나가 뽑힌다",
      subtitle: "다음 층에서 확대: 1부의 두 장",
      diagram: {
        nodes: [REQ("토큰 번호로"), P1("accent"), P2(), P3(), P4(), P5(), P6()],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**하는 일**은 문장에서 토큰 하나가 나오기까지다",
      narration: "1부는 글자가 번호가 되고, 벡터가 되고, 다음 토큰 하나가 뽑히기까지를 한 번 따라간다. 이론을 쌓기 전에 모델이 하는 일을 먼저 보는 부다.",
      mentions: ["하는 일", "문장"],
    },
    {
      label: "2부",
      title: "그 계산이 왜 되는지 학습 한 바퀴와 최소한의 수학으로 채운다",
      subtitle: "다음 층에서 확대: 2부의 여섯 장",
      diagram: {
        nodes: [REQ("계산의 근거"), P1(), P2("accent"), P3(), P4(), P5(), P6()],
        edges: [{ from: "p1", to: "p2" }],
        pulses: [{ from: "p1", to: "p2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p2"],
      },
      takeaway: "**왜 되나**는 학습 한 바퀴와 수학·신경망·최적화를 채운다",
      narration: "1부에서 본 계산이 왜 되는지는 학습 한 바퀴를 먼저 보고, 거기에 필요한 최소한의 수학과 신경망, 최적화를 채워서 설명한다. 이 부는 부 제목과 요약만 읽고 쓴 칸이다.",
      mentions: ["왜 되나"],
    },
    {
      label: "3부",
      title: "어텐션 한 층에서 시작해 트랜스포머 블록의 부품을 하나씩 본다",
      subtitle: "다음 층에서 확대: 3부의 세 장",
      diagram: {
        nodes: [REQ("층을 지남"), P1(), P2(), P3("accent"), P4(), P5(), P6()],
        edges: [{ from: "p2", to: "p3" }],
        pulses: [{ from: "p2", to: "p3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p3"],
      },
      takeaway: "**트랜스포머**는 어텐션 한 층에서 블록 부품까지 간다",
      narration: "문장이 지나는 층의 안쪽을 뜯어 본다. 어텐션 한 층에서 시작해 블록을 이루는 부품을 하나씩 보고, 같은 블록을 문장 이해에 쓰는 인코더까지 이어진다. 요약 수준의 칸이다.",
      mentions: ["트랜스포머"],
    },
    {
      label: "4부",
      title: "사전학습에서 미세조정과 선호 정렬까지 어떻게 학습시키는지 본다",
      subtitle: "다음 층에서 확대: 4부의 두 장",
      diagram: {
        nodes: [REQ("학습으로 만든 모델"), P1(), P2(), P3(), P4("accent"), P5(), P6()],
        edges: [{ from: "p3", to: "p4" }],
        pulses: [{ from: "p3", to: "p4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p4"],
      },
      takeaway: "**학습시키기**는 사전학습에서 사람의 선호까지다",
      narration: "이 구조의 모델을 어떻게 학습시키는지는 사전학습에서 미세조정, 사람의 선호를 반영하는 정렬까지 단계로 나뉜다. 부 요약만 읽고 쓴 칸이다.",
      mentions: ["학습시키기"],
    },
    {
      label: "5부",
      title: "출력 형식, 긴 문맥, 전문가 분할로 기본 구조를 고쳐 쓴다",
      subtitle: "다음 층에서 확대: 5부의 여섯 장",
      diagram: {
        nodes: [REQ("구조를 고침"), P1(), P2(), P3(), P4(), P5("accent"), P6()],
        edges: [{ from: "p4", to: "p5" }],
        pulses: [{ from: "p4", to: "p5", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p5"],
      },
      takeaway: "**늘리고 바꾸기**는 기본 구조를 목적에 맞게 고친다",
      narration: "기본 구조를 그대로 두지 않고 출력 형식을 강제하고, 긴 문맥을 감당하게 하고, 전문가를 나누는 식으로 고쳐 쓴다. 부 요약만 읽고 쓴 칸이다.",
      mentions: ["늘리고 바꾸기"],
    },
    {
      label: "6부",
      title: "필요할 때 골라 읽는 주제가 순서 없이 놓여 있다",
      subtitle: "다음 층에서 확대: 6부의 열두 장",
      diagram: {
        nodes: [REQ("순서 밖의 주제", "muted"), P1(), P2(), P3(), P4(), P5(), P6("accent")],
        edges: [{ from: "p5", to: "p6", dashed: true }],
        zoom: ZOOM,
        highlight: ["p6"],
      },
      takeaway: "**골라 읽기**는 순서가 없어 필요할 때 펼친다",
      narration: "6부는 배경이 궁금하거나 다른 분야로 넓힐 때 골라 읽는 주제를 모았고 순서가 없다. 앞의 부와 달리 문장이 이 길을 따라 지나가지는 않으므로 점선으로 이었다.",
      mentions: ["골라 읽기"],
    },
  ],
};
