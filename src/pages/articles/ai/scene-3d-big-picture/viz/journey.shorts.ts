import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: four-moves(사진 묶음이 뷰어 화면이 되기까지).
 * 사진 120장은 설명용 가정이다. 734MB, 41분은 3D 가우시안 스플래팅 논문이 큰 장면 데이터셋(Mip-NeRF 360, 한 장 A6000)에서 보고한 값(저자 평가).
 */
export const SCENE_JOURNEY_SHORT: ShortExplainerSpec = {
  id: "reconstruction-journey",
  tag: "3D 복원 · 한 바퀴",
  question: "사진 묶음은 어떤 길을 거쳐 돌려 볼 수 있는 3D 장면이 되나?",
  scenes: [
    {
      label: "사진",
      title: "방을 한 바퀴 돌며 사진 120장을 찍었습니다",
      subtitle: "설명용 가정",
      diagram: {
        nodes: [
          { id: "photos", label: "사진 120장", role: "깊이가 없음", x: C[0], y: R[0], tone: "warn" },
          { id: "note", label: "알고 있는 것", role: "색과 픽셀 자리뿐", x: C[1], y: R[0], tone: "muted" },
          { id: "lack", label: "모르는 것", role: "카메라 자리와 거리", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "photos", to: "lack", dashed: true }],
        highlight: ["photos"],
      },
      takeaway: "사진에는 **깊이**가 없습니다",
      narration: "사진 120장에는 색과 픽셀 자리만 있고, 카메라가 어디에 있었는지와 각 점이 얼마나 먼지는 없습니다.",
      mentions: ["사진 120장", "깊이"],
      textOnly: ["깊이"],
    },
    {
      label: "대응점",
      title: "여러 장에 찍힌 같은 점을 짝지어 줍니다",
      subtitle: "특징점과 매칭",
      diagram: {
        nodes: [
          { id: "photos", label: "사진 120장", x: C[0], y: R[0], tone: "base" },
          { id: "match", label: "특징점·매칭", role: "같은 점끼리 짝", x: C[1], y: R[0], tone: "accent" },
          { id: "pairs", label: "대응점", role: "같은 점의 두 픽셀", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "photos", to: "match" }, { from: "match", to: "pairs" }],
        pulses: [{ from: "photos", to: "match", kind: "payload" }],
        highlight: ["match"],
      },
      takeaway: "먼저 사진 사이의 **대응점**을 찾습니다",
      narration: "사진 120장에서 눈에 띄는 점을 뽑아 다른 사진의 같은 점과 짝짓는 것이 특징점·매칭이고, 이 대응점이 이후 모든 계산의 재료가 됩니다.",
      mentions: ["사진 120장", "특징점·매칭", "대응점"],
    },
    {
      label: "카메라 자리",
      title: "대응점에서 카메라 자리와 성긴 점을 함께 풉니다",
      subtitle: "SfM(움직임에서 구조)",
      diagram: {
        nodes: [
          { id: "photos", label: "사진 120장", x: C[0], y: R[0], tone: "base" },
          { id: "match", label: "특징점·매칭", x: C[1], y: R[0], tone: "base" },
          { id: "sfm", label: "SfM", role: "기하로 풂", x: C[1], y: R[1], tone: "accent" },
          { id: "posepts", label: "포즈 + 성긴 점", role: "카메라 120개", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "photos", to: "match" }, { from: "match", to: "sfm" }, { from: "sfm", to: "posepts" }],
        pulses: [{ from: "sfm", to: "posepts", kind: "payload" }],
        highlight: ["sfm", "posepts"],
      },
      takeaway: "카메라 **포즈**와 성긴 점이 나옵니다",
      narration: "SfM은 사진 사이의 짝으로 카메라 포즈 120개와 장면의 성긴 점들을 한꺼번에 풀어 포즈 + 성긴 점을 냅니다. 아직 점은 듬성듬성해서 장면이라 부를 수 없습니다.",
      mentions: ["SfM", "포즈 + 성긴 점"],
      textOnly: ["포즈"],
    },
    {
      label: "학습",
      title: "포즈와 사진으로 장면 표현을 학습합니다",
      subtitle: "렌더해서 사진과 비교하는 반복",
      diagram: {
        nodes: [
          { id: "photos", label: "사진 120장", x: C[0], y: R[0], tone: "base" },
          { id: "match", label: "특징점·매칭", x: C[1], y: R[0], tone: "base" },
          { id: "sfm", label: "SfM", x: C[1], y: R[1], tone: "base" },
          { id: "posepts", label: "포즈 + 성긴 점", x: C[0], y: R[1], tone: "base" },
          { id: "train", label: "학습", role: "렌더 ↔ 사진 비교", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "photos", to: "match" }, { from: "match", to: "sfm" }, { from: "sfm", to: "posepts" }, { from: "posepts", to: "train" }],
        pulses: [{ from: "posepts", to: "train", kind: "payload" }],
        highlight: ["train"],
      },
      takeaway: "학습은 **장면마다** 한 번 합니다",
      narration: "포즈 + 성긴 점과 사진을 받아, 렌더한 그림이 사진과 같아지도록 장면 표현을 고칩니다. 한 논문은 큰 장면 하나에 41분이 걸렸다고 보고했습니다.",
      mentions: ["포즈 + 성긴 점", "학습"],
    },
    {
      label: "저장",
      title: "학습이 끝나면 장면은 파일 하나입니다",
      subtitle: "표현에 따라 5MB에서 수백 MB",
      diagram: {
        nodes: [
          { id: "photos", label: "사진 120장", x: C[0], y: R[0], tone: "base" },
          { id: "match", label: "특징점·매칭", x: C[1], y: R[0], tone: "base" },
          { id: "sfm", label: "SfM", x: C[1], y: R[1], tone: "base" },
          { id: "posepts", label: "포즈 + 성긴 점", x: C[0], y: R[1], tone: "base" },
          { id: "train", label: "학습", x: C[0], y: R[2], tone: "base" },
          { id: "gauss", label: "가우시안", role: "수백만 개·734MB", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "photos", to: "match" }, { from: "match", to: "sfm" }, { from: "sfm", to: "posepts" }, { from: "posepts", to: "train" }, { from: "train", to: "gauss" }],
        pulses: [{ from: "train", to: "gauss", kind: "payload" }],
        highlight: ["gauss"],
      },
      takeaway: "저장된 것이 **장면**입니다",
      narration: "학습이 끝나면 가우시안 수백만 개의 목록이 남고, 가우시안 방식의 논문은 큰 장면 하나가 734MB라고 보고했습니다.",
      mentions: ["학습", "가우시안"],
    },
    {
      label: "다시 그리기",
      title: "새 시점을 요청할 때마다 화면 한 장을 그립니다",
      subtitle: "렌더는 시점마다 한 번",
      diagram: {
        nodes: [
          { id: "gauss", label: "가우시안", x: C[1], y: R[2], tone: "base" },
          { id: "train", label: "학습", x: C[0], y: R[2], tone: "base" },
          { id: "posepts", label: "포즈 + 성긴 점", x: C[0], y: R[1], tone: "base" },
          { id: "render", label: "래스터화", role: "화면에 투영", x: C[1], y: R[3], tone: "accent" },
          { id: "screen", label: "화면 한 장", role: "새 시점", x: C[0], y: R[3], tone: "store" },
        ],
        edges: [{ from: "posepts", to: "train" }, { from: "train", to: "gauss" }, { from: "gauss", to: "render" }, { from: "render", to: "screen" }],
        pulses: [{ from: "gauss", to: "render", kind: "request" }, { from: "render", to: "screen", kind: "payload", delay: 0.7 }],
        highlight: ["render", "screen"],
      },
      takeaway: "학습은 장면마다 한 번, **렌더**는 시점마다 한 번입니다",
      narration: "새 시점을 요청하면 가우시안 수백만 개를 래스터화, 곧 화면에 투영해 화면 한 장을 만듭니다. 학습은 장면마다 한 번이고 이 렌더는 시점마다 한 번입니다.",
      mentions: ["가우시안", "래스터화", "화면 한 장"],
    },
  ],
};
