// 장면 1 overview, 장면 2 tubelets, 장면 3 attention-cost, 장면 4 masked-pretraining, 장면 5 return-map
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/video-transformers. 4권 9장 곁가지(더 읽기)로 "백본 선택" 칸에서 점선으로 갈라진다. 구체물은 영상 글들이 함께 쓰는 ‘영상 하나’(30fps 원본)다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "백본 선택", "영상 ViT"], origin: { x: 222, y: 250 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-video-vit",
  tag: "9장 더 읽기",
  question: "16장을 어떻게 읽나?",
  scenes: [
    {
      label: "입력",
      title: "16장을 token으로 바꿔 읽는다",
      subtitle: "source index 0…30",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "accent")], edges: [{ from: "parent", to: "v", dashed: true }], pulses: [], zoom: ZOOM, highlight: ["v"] },
      takeaway: "**영상 하나**의 16장이 출발이다",
      narration: "영상 하나를 두 칸마다 읽어 16장을 만든다. 첫 장과 마지막 장 사이는 1초다.",
      mentions: ["영상 하나"],
    },
    {
      label: "tubelet",
      title: "두 장의 같은 자리를 token으로 묶는다",
      subtitle: "8×14×14",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("tub", "tubelet", "1,568개", C[0], R[1], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "tub" }], pulses: [{ from: "v", to: "tub", kind: "payload" }], zoom: ZOOM, highlight: ["tub"] },
      takeaway: "**tubelet** 1,568개가 sequence가 된다",
      narration: "sampled frame 두 장과 16×16 공간을 tubelet 하나로 묶으면 시간 8, 공간 196이라 token은 1,568개다.",
      mentions: ["tubelet"],
    },
    {
      label: "연결",
      title: "시간을 먼저, 공간을 나중에 잇는다",
      subtitle: "joint는 2,458,624",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("tub", "tubelet", "1,568개", C[0], R[1], "base"), N("att", "attention", "319,872 pair", C[0], R[2], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "tub" }, { from: "tub", to: "att" }], pulses: [{ from: "tub", to: "att", kind: "payload" }], zoom: ZOOM, highlight: ["att"] },
      takeaway: "divided **attention**은 pair가 319,872개다",
      narration: "attention을 joint로 하면 pair가 2,458,624개, 시간 다음 공간으로 나누면 319,872개다. 이 수는 latency가 아니다.",
      mentions: ["attention"],
    },
    {
      label: "가리기",
      title: "encoder에는 160개만 들어간다",
      subtitle: "공간 176개를 가림",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("tub", "tubelet", "1,568개", C[0], R[1], "base"), N("att", "attention", "319,872 pair", C[0], R[2], "base"), N("msk", "tube mask", "160개만 입력", C[1], R[2], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "tub" }, { from: "tub", to: "att" }, { from: "att", to: "msk" }], pulses: [{ from: "att", to: "msk", kind: "payload" }], zoom: ZOOM, highlight: ["msk"] },
      takeaway: "**tube mask**는 입력 token을 줄인다",
      narration: "VideoMAE의 tube mask는 공간 196개 중 176개를 가려 8개 시간 위치에 반복한다. encoder는 160개만 읽는다.",
      mentions: ["tube mask"],
    },
    {
      label: "기록",
      title: "네 가지 선택을 차례로 남긴다",
      subtitle: "시각·묶음·연결·mask",
      diagram: { nodes: [N("parent", "백본 선택", "9.6 본편", C[0], R[0], "muted"), N("v", "영상 하나", "30fps 원본", C[1], R[1], "base"), N("tub", "tubelet", "1,568개", C[0], R[1], "base"), N("att", "attention", "319,872 pair", C[0], R[2], "base"), N("msk", "tube mask", "160개만 입력", C[1], R[2], "base"), N("rec", "남길 기록", "네 가지 선택", C[1], R[3], "accent")], edges: [{ from: "parent", to: "v", dashed: true }, { from: "v", to: "tub" }, { from: "tub", to: "att" }, { from: "att", to: "msk" }, { from: "msk", to: "rec" }], pulses: [{ from: "msk", to: "rec", kind: "payload" }], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**남길 기록**이 계산을 다시 세운다",
      narration: "남길 기록은 source timestamp, tubelet 묶음, attention을 계산하는 token 쌍, encoder에서 뺀 token이다.",
      mentions: ["남길 기록"],
    },
  ],
};
