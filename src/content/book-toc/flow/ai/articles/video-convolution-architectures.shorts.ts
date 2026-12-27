// 장면 1 overview, 장면 2 receptive-span, 장면 3 i3d, 장면 4 r2plus1d, 장면 5 slowfast, 장면 6 return-map
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/video-convolution-architectures. 4권 9장 곁가지(더 읽기)로 "백본 선택" 칸에서 점선으로 갈라진다. 구체물은 영상 글들이 함께 쓰는 ‘영상 하나’(30fps 원본)다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "백본 선택", "영상 Conv"], origin: { x: 222, y: 250 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-video-conv",
  tag: "9장 더 읽기",
  question: "시간을 어떻게 섞나?",
  scenes: [
    {
      label: "입력",
      title: "같은 시각의 영상을 세 구조가 읽는다",
      subtitle: "source index 0·2·4·6·8",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "accent")], edges: [{ from: "parent", to: "v", dashed: true }], pulses: [], zoom: ZOOM, highlight: ["v"] },
      takeaway: "**영상 하나**의 시각부터 고정한다",
      narration: "영상 하나를 두 칸마다 읽어 입력 시각을 고정한다. 그래야 sampling 차이를 모델 구조의 차이로 잘못 읽지 않는다.",
      mentions: ["영상 하나"],
    },
    {
      label: "시간 범위",
      title: "두 layer 뒤의 output은 다섯 칸을 본다",
      subtitle: "r=5, j=2",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("span", "시간 범위", "8/30초", C[0], R[1], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "span" }], pulses: [{ from: "v", to: "span", kind: "payload" }], zoom: ZOOM, highlight: ["span"] },
      takeaway: "**시간 범위**는 8/30초다",
      narration: "kernel 3인 layer 두 개를 지나면 output 하나가 input 다섯 개에 닿는다. 시간 범위는 8/30초, 약 0.267초다.",
      mentions: ["시간 범위"],
    },
    {
      label: "I3D",
      title: "2D weight를 셋으로 나눠 옮긴다",
      subtitle: "boring-video fixed point",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("span", "시간 범위", "8/30초", C[0], R[1], "base"), N("i3d", "I3D", "6÷3=2", C[0], R[2], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "span" }, { from: "span", to: "i3d" }], pulses: [{ from: "span", to: "i3d", kind: "payload" }], zoom: ZOOM, highlight: ["i3d"] },
      takeaway: "**I3D**는 초기값을 옮기는 규칙이다",
      narration: "I3D는 2D weight를 시간축 세 slice에 복제하고 3으로 나눠 반복 정지 영상의 응답 6을 지킨다. motion 학습은 그 뒤의 일이다.",
      mentions: ["I3D"],
    },
    {
      label: "R(2+1)D",
      title: "한 연산을 공간과 시간 둘로 나눈다",
      subtitle: "432 = 324+108",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("span", "시간 범위", "8/30초", C[0], R[1], "base"), N("i3d", "I3D", "6÷3=2", C[0], R[2], "base"), N("r21", "R(2+1)D", "324+108", C[1], R[2], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "span" }, { from: "span", to: "i3d" }, { from: "i3d", to: "r21" }], pulses: [{ from: "i3d", to: "r21", kind: "payload" }], zoom: ZOOM, highlight: ["r21"] },
      takeaway: "**R(2+1)D**는 block 안의 순서를 바꾼다",
      narration: "R(2+1)D는 3D filter를 spatial convolution, ReLU, temporal convolution으로 나눈다. parameter 수는 324와 108을 더해 432로 같다.",
      mentions: ["R(2+1)D"],
    },
    {
      label: "SlowFast",
      title: "두 경로가 다른 간격으로 읽는다",
      subtitle: "4×64와 32×8",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("span", "시간 범위", "8/30초", C[0], R[1], "base"), N("i3d", "I3D", "6÷3=2", C[0], R[2], "base"), N("r21", "R(2+1)D", "324+108", C[1], R[2], "base"), N("sf", "SlowFast", "4장과 32장", C[1], R[3], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "span" }, { from: "span", to: "i3d" }, { from: "i3d", to: "r21" }, { from: "r21", to: "sf" }], pulses: [{ from: "r21", to: "sf", kind: "payload" }], zoom: ZOOM, highlight: ["sf"] },
      takeaway: "**SlowFast**는 network 전체의 배분을 바꾼다",
      narration: "SlowFast의 논문 구성 예는 64-frame clip에서 Slow가 4장, Fast가 32장을 읽고 lateral connection으로 합친다.",
      mentions: ["SlowFast"],
    },
    {
      label: "세 축",
      title: "세 구조는 바꾸는 자리가 서로 다르다",
      subtitle: "속도와 motion은 보장 밖",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("span", "시간 범위", "8/30초", C[0], R[1], "base"), N("i3d", "I3D", "6÷3=2", C[0], R[2], "muted"), N("r21", "R(2+1)D", "324+108", C[1], R[2], "muted"), N("sf", "SlowFast", "4장과 32장", C[1], R[3], "muted"), N("ax", "바꾸는 축", "초기화·block·경로", C[0], R[3], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "span" }, { from: "span", to: "i3d" }, { from: "i3d", to: "r21" }, { from: "r21", to: "sf" }, { from: "sf", to: "ax" }], pulses: [{ from: "sf", to: "ax", kind: "payload" }], zoom: ZOOM, highlight: ["ax"] },
      takeaway: "**바꾸는 축**부터 확인하고 비교한다",
      narration: "바꾸는 축은 초기화, block 연산, pathway 배분으로 갈린다. 어느 것도 motion 지식이나 runtime 속도를 저절로 보장하지 않는다.",
      mentions: ["바꾸는 축"],
    },
  ],
};
