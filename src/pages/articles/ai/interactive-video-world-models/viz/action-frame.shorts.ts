import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(보통의 영상 모델) → next-frame(키와 지난 프레임으로 다음 한 장) → drift(뭉개짐과 잡음 섞기)
 *   → latent-action(번호 8개) → forcing(세 학습 방식) → events(글 사건).
 * 사례: 사람이 방향키를 눌러 캐릭터를 움직이는 게임 화면. 숫자는 ../../interactive-video-world-models.tsx 머리 주석의 값.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const N = (id: string, label: string, x: number, y: number, role?: string, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const INTERACTIVE_VIDEO_SHORT: ShortExplainerSpec = {
  id: "interactive-video-world-models",
  tag: "조작할 수 있는 영상 모델",
  question: "방향키를 누르면 다음 화면은 어떻게 나올까?",
  scenes: [
    {
      label: "보통",
      title: "보통의 영상 모델은 조작을 기다려 주지 않습니다",
      subtitle: "한꺼번에, 수십 번, 행동 없이",
      diagram: {
        nodes: [N("text", "글 한 줄", C[0], R[0], "행동이 아님", "muted"), N("model", "영상 모델", C[1], R[0], "전체를 함께", "accent"), N("clip", "완성된 영상", C[1], R[2], "끝나야 보임", "warn")],
        edges: [{ from: "text", to: "model" }, { from: "model", to: "clip", label: "수십 번" }],
        pulses: [{ from: "text", to: "model", kind: "request" }, { from: "model", to: "clip", kind: "payload", delay: 0.8 }],
        highlight: ["model"],
      },
      takeaway: "**영상 전체**가 끝나야 첫 장면을 봅니다",
      narration: "보통의 영상 모델은 글 한 줄을 받아 영상 모델이 프레임 전체를 함께 만들고, 잡음 제거를 수십 번 합니다. 끝나야 완성된 영상이 보이고 중간에 키를 누를 자리도 없습니다.",
      mentions: ["영상 모델", "완성된 영상", "수십 번"],
    },
    {
      label: "키 입력",
      title: "누른 키를 받아 다음 한 장만 냅니다",
      subtitle: "앞만 보고, 몇 번만 잡음을 지웁니다",
      diagram: {
        nodes: [N("key", "누른 키", C[0], R[0], "오른쪽 화살표", "accent"), N("model", "모델", C[0], R[1], "한 장만 만듦", "accent"), N("next", "다음 프레임", C[1], R[1], "바로 표시")],
        edges: [{ from: "key", to: "model" }, { from: "model", to: "next", label: "4번" }],
        pulses: [{ from: "key", to: "model", kind: "request" }, { from: "model", to: "next", kind: "payload", delay: 0.8 }],
        highlight: ["key", "next"],
      },
      takeaway: "누른 **키**가 다음 프레임의 조건이 됩니다",
      narration: "조작형 모델은 방금 누른 키를 받아 다음 프레임 한 장만 만듭니다. 잡음 제거는 4번이라 한 장이 20분의 1초 안에 나옵니다.",
      mentions: ["누른 키", "다음 프레임", "4번"],
    },
    {
      label: "다음 한 장",
      title: "키와 지난 프레임을 받아 다음 한 장만 냅니다",
      subtitle: "앞만 보고, 몇 번만 잡음을 지웁니다",
      diagram: {
        nodes: [N("key", "누른 키", C[0], R[0], "오른쪽 화살표", "accent"), N("past", "지난 프레임", C[1], R[0], "최근 64장", "store"), N("model", "모델", C[0], R[1], "한 장만 만듦", "accent"), N("next", "다음 프레임", C[1], R[1], "바로 표시")],
        edges: [{ from: "key", to: "model" }, { from: "past", to: "model" }, { from: "model", to: "next", label: "4번" }],
        pulses: [{ from: "key", to: "model", kind: "request" }, { from: "past", to: "model", kind: "payload", delay: 0.4 }, { from: "model", to: "next", kind: "payload", delay: 1 }],
        highlight: ["key", "past", "next"],
      },
      takeaway: "**지난 프레임**이 키가 바꿀 장면을 알려 줍니다",
      narration: "키만으로는 무엇을 움직일지 모르므로 모델은 지난 프레임 몇십 장도 함께 받습니다. 지난 프레임이 지금 장면을 알려 주고 누른 키가 다음 프레임을 바꿀 방향을 정합니다.",
      mentions: ["누른 키", "지난 프레임", "다음 프레임"],
    },
    {
      label: "뭉개짐",
      title: "자기 출력을 먹다 보면 화면이 뭉개집니다",
      subtitle: "입력에 일부러 잡음을 섞고 세기를 알립니다",
      diagram: {
        nodes: [N("past", "지난 프레임", C[0], R[0], "자기가 만든 것", "store"), N("noise", "잡음 섞기", C[1], R[0], "세기도 알림", "accent"), N("model", "모델", C[0], R[1], "흠을 고침"), N("next", "다음 프레임", C[1], R[1], "다시 입력")],
        edges: [{ from: "past", to: "noise" }, { from: "noise", to: "model" }, { from: "model", to: "next" }, { from: "next", to: "past", dashed: true }],
        pulses: [{ from: "past", to: "noise", kind: "payload" }, { from: "noise", to: "model", kind: "request", delay: 0.6 }, { from: "model", to: "next", kind: "payload", delay: 1.2 }],
        highlight: ["noise"],
      },
      takeaway: "**잡음 섞기**가 쌓이는 오차를 눌러 줍니다",
      narration: "자기가 만든 지난 프레임을 다시 입력으로 쓰면 작은 오차가 쌓입니다. 학습 때 입력에 잡음 섞기를 하고 그 세기를 알려 주면 모델이 입력의 흠을 고치는 법을 배웁니다.",
      mentions: ["잡음 섞기", "지난 프레임", "모델"],
    },
    {
      label: "잠재 행동",
      title: "키 기록이 없으면 변화를 번호 하나로 설명하게 합니다",
      subtitle: "구멍을 8개로 좁히면 조작만 남습니다",
      diagram: {
        nodes: [N("a", "두 프레임", C[0], R[0], "t와 t+1", "store"), N("code", "번호 8개", C[1], R[0], "3비트 구멍", "accent"), N("dec", "복원기", C[1], R[1], "지난 화면 + 번호"), N("user", "사용자", C[0], R[1], "번호를 고름", "accent")],
        edges: [{ from: "a", to: "code" }, { from: "code", to: "dec" }, { from: "user", to: "dec", dashed: true }],
        pulses: [{ from: "a", to: "code", kind: "payload" }, { from: "code", to: "dec", kind: "request", delay: 0.8 }, { from: "user", to: "dec", kind: "request", delay: 1.4 }],
        highlight: ["code", "user"],
        zoom: { path: ["조작형 모델", "잠재 행동"], origin: { x: 144, y: 99 } },
      },
      takeaway: "좁은 **번호 8개**가 곧 행동이 됩니다",
      narration: "인터넷 영상에는 어떤 키를 눌렀는지 기록이 없습니다. 두 프레임의 차이를 번호 8개 중 하나로만 전하게 하면 배경은 복원기가 채우고 번호에는 조작이 담깁니다. 쓸 때는 사용자가 번호를 고릅니다.",
      mentions: ["번호 8개", "두 프레임", "복원기", "사용자"],
    },
    {
      label: "세 방식",
      title: "학습 때 본 과거와 쓸 때의 과거가 같아야 합니다",
      subtitle: "과거 프레임이 무엇이었는지로 가릅니다",
      diagram: {
        nodes: [N("clean", "깨끗한 과거", C[0], R[0], "교사 강제", "base"), N("clean2", "자기 프레임", C[1], R[0], "쓸 때 입력", "warn"), N("self", "자기가 만든 과거", C[0], R[1], "자기 강제", "accent"), N("self2", "자기 프레임", C[1], R[1], "쓸 때 입력", "accent")],
        edges: [{ from: "clean", to: "clean2", label: "다름" }, { from: "self", to: "self2", label: "같음" }],
        pulses: [{ from: "self", to: "self2", kind: "payload" }],
        highlight: ["self", "self2"],
      },
      takeaway: "**자기가 만든 과거**로 배우면 입력이 같아집니다",
      narration: "깨끗한 과거로만 배우면 쓸 때 입력이 달라집니다. 자기 강제는 학습 중에 실제로 자기가 만든 프레임을 이어 쓰므로 학습과 사용의 입력이 같아집니다. 프레임별 잡음은 그 중간입니다.",
      mentions: ["깨끗한 과거", "자기가 만든 과거"],
    },
    {
      label: "글 사건",
      title: "글로 넣는 사건은 이동 키와 다른 통로입니다",
      subtitle: "이동은 낮은 수준, 글은 장면 편집",
      diagram: {
        nodes: [N("text", "글 사건", C[0], R[0], "사슴 떼", "accent"), N("key", "이동 키", C[0], R[1], "앞으로 걷기"), N("model", "모델", C[1], R[1], "다음 프레임", "accent"), N("screen", "화면", C[1], R[2], "사슴이 보임")],
        edges: [{ from: "text", to: "model", label: "사건" }, { from: "key", to: "model" }, { from: "model", to: "screen" }],
        pulses: [{ from: "text", to: "model", kind: "request" }, { from: "key", to: "model", kind: "request", delay: 0.5 }, { from: "model", to: "screen", kind: "payload", delay: 1.2 }],
        highlight: ["text"],
        zoom: { path: ["조작형 모델", "글 사건"], origin: { x: 144, y: 99 } },
      },
      takeaway: "**글 사건**은 장면을 바꾸고 이동 키는 몸을 움직입니다",
      narration: "최근 세대는 이동 키와 별개로 글 사건을 넣을 수 있다고 발표했습니다. 같은 모델의 입력이지만 이동 키는 낮은 수준의 행동이고 글은 장면 편집입니다.",
      mentions: ["글 사건", "이동 키", "사건"],
    },
  ],
};
