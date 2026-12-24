import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(마감) → workload(일의 양) → cache(끝난 프레임만) → context(굴러가는 캐시) → memory(자세로 찾기) → session(GPU 점유).
 * 숫자는 ../../realtime-world-model-serving.tsx 머리 주석의 공유 숫자(모두 설명용 가정)와 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const TOKEN_SERVER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "llm", label: "토큰 서버", role, x: C[0], y: R[0], tone });
const FRAME_SERVER = (role: string, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id: "frame", label: "프레임 서버", role, x: C[0], y, tone });

export const REALTIME_WORLD_MODEL_SERVING_SHORT: ShortExplainerSpec = {
  id: "realtime-world-model-serving",
  tag: "2권 · 월드 모델 서빙",
  question: "프레임 하나에 40ms 안에 답해야 하면 서버는 무엇이 달라질까?",
  scenes: [
    {
      label: "마감",
      title: "늦은 토큰은 느린 것, 늦은 프레임은 끊긴 것",
      subtitle: "초당 24장이면 한 장에 41.7ms",
      diagram: {
        nodes: [
          TOKEN_SERVER("늦으면 느릴 뿐"),
          { id: "chat", label: "채팅 창", role: "글자가 이어짐", x: C[1], y: R[0], tone: "base" },
          FRAME_SERVER("41.7ms마다 한 장", R[1]),
          { id: "player", label: "플레이어", role: "늦으면 끊김", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [
          { from: "llm", to: "chat" },
          { from: "frame", to: "player" },
        ],
        pulses: [
          { from: "llm", to: "chat", kind: "payload" },
          { from: "frame", to: "player", kind: "payload" },
        ],
        highlight: ["frame", "player"],
      },
      takeaway: "프레임에는 **마감**이 있습니다",
      narration: "채팅은 토큰이 늦으면 글이 느리게 나올 뿐입니다. 프레임 서버는 41.7ms마다 한 장을 내야 하고 늦으면 플레이어의 화면이 끊깁니다.",
      mentions: ["프레임 서버", "플레이어", "토큰"],
    },
    {
      label: "일의 양",
      title: "프레임 한 장은 순전파 1,024번입니다",
      subtitle: "256 토큰 × 잡음 제거 4번",
      diagram: {
        nodes: [
          TOKEN_SERVER("토큰당 1번", "muted"),
          FRAME_SERVER("256 토큰 한 묶음", R[1], "accent"),
          { id: "denoise", label: "잡음 제거", role: "같은 프레임을 4번", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "frame", to: "denoise", dir: "both", label: "× 4" }],
        pulses: [
          { from: "frame", to: "denoise", kind: "request" },
          { from: "denoise", to: "frame", kind: "payload", delay: 0.8 },
        ],
        marks: [{ x: 144, y: R[2] + 20, text: "256 × 4 = 1,024번", tone: "accent", anchor: "middle" }],
        highlight: ["denoise"],
      },
      takeaway: "토큰 하나는 1번, 프레임 하나는 **1,024번**",
      narration: "토큰 서버는 토큰 하나에 순전파 한 번이면 됩니다. 프레임 서버는 256 토큰짜리 프레임을 잡음 제거로 4번 고치므로 256 × 4 = 1,024번을 40ms 안에 끝내야 합니다.",
      mentions: ["잡음 제거", "프레임 서버", "토큰 서버", "256 × 4 = 1,024번"],
    },
    {
      label: "캐시",
      title: "캐시에는 끝난 프레임만 올라갑니다",
      subtitle: "지금 프레임은 매번 다시 계산",
      diagram: {
        nodes: [
          FRAME_SERVER("계산을 맡음", R[0], "muted"),
          { id: "bench", label: "작업대", role: "지금 프레임", x: C[1], y: R[1], tone: "accent" },
          { id: "shelf", label: "캐시 선반", role: "끝난 프레임만", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [
          { from: "frame", to: "bench" },
          { from: "bench", to: "shelf", dir: "both" },
        ],
        pulses: [
          { from: "bench", to: "shelf", kind: "request" },
          { from: "shelf", to: "bench", kind: "payload", delay: 0.8 },
        ],
        marks: [{ x: 144, y: R[2] + 20, text: "고칠 때마다 선반 읽기", tone: "accent", anchor: "middle" }],
        highlight: ["shelf", "bench"],
      },
      takeaway: "**끝난 프레임**만 쌓이고 지금 프레임은 매번 고칩니다",
      narration: "다 고쳐진 프레임은 캐시 선반에 올라가 다시 계산하지 않습니다. 작업대 위의 지금 프레임은 4번 고쳐지고, 고칠 때마다 선반 읽기가 따라옵니다.",
      mentions: ["캐시 선반", "작업대", "읽기"],
    },
    {
      label: "굴러감",
      title: "선반이 차면 맨 앞 프레임부터 버립니다",
      subtitle: "192장 × 20장/초면 9.6초",
      diagram: {
        nodes: [
          { id: "bench", label: "작업대", role: "지금 프레임", x: C[1], y: R[1], tone: "base" },
          { id: "shelf", label: "캐시 선반", role: "192장이 가득", x: C[0], y: R[1], tone: "store" },
          { id: "dropped", label: "버려진 프레임", role: "9.6초 전의 문", x: C[0], y: R[2], tone: "warn" },
          { id: "camera", label: "돌아온 카메라", role: "문을 다시 그림", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [
          { from: "shelf", to: "dropped" },
          { from: "camera", to: "bench" },
        ],
        pulses: [{ from: "shelf", to: "dropped", kind: "payload" }],
        highlight: ["dropped", "camera"],
      },
      takeaway: "버리는 순간이 **기억이 끊기는** 순간입니다",
      narration: "캐시 선반이 192장으로 차면 가장 오래된 프레임이 떨어져 버려진 프레임이 됩니다. 9.6초 전의 문이 사라졌으니 돌아온 카메라 앞에서 작업대는 문을 다른 모양으로 그립니다.",
      mentions: ["캐시 선반", "버려진 프레임", "돌아온 카메라"],
    },
    {
      label: "자세",
      title: "프레임에 카메라 자세를 붙여 창고에 둡니다",
      subtitle: "지금 자세와 가까운 몇 장만 선반으로",
      diagram: {
        nodes: [
          FRAME_SERVER("계산을 맡음", R[0], "muted"),
          { id: "bench", label: "작업대", role: "지금 프레임", x: C[1], y: R[1], tone: "base" },
          { id: "shelf", label: "캐시 선반", role: "가까운 몇 장만", x: C[0], y: R[1], tone: "store" },
          { id: "dropped", label: "버려진 프레임", role: "창고에는 남음", x: C[1], y: R[2], tone: "muted" },
          { id: "store", label: "자세 창고", role: "프레임 + 자세", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [
          { from: "dropped", to: "store", dir: "none" },
          { from: "store", to: "shelf", label: "자세로 찾기", dashed: true },
          { from: "shelf", to: "bench" },
        ],
        pulses: [{ from: "store", to: "shelf", kind: "payload" }],
        highlight: ["store"],
      },
      takeaway: "**자세**가 가까운 프레임만 다시 올립니다",
      narration: "버려진 프레임은 카메라 자세와 함께 자세 창고에 남습니다. 카메라가 돌아오면 자세로 찾기가 지금 자세와 가까운 몇 장만 캐시 선반으로 올려 작업대가 문을 다시 보게 합니다.",
      mentions: ["자세 창고", "캐시 선반", "자세로 찾기"],
    },
    {
      label: "점유",
      title: "사용자 한 명이 GPU를 세션 내내 쥡니다",
      subtitle: "토큰 서버는 여럿이 번갈아 씁니다",
      diagram: {
        nodes: [
          TOKEN_SERVER("여럿을 묶음으로", "muted"),
          FRAME_SERVER("한 명이 계속 앉음", R[1], "warn"),
          { id: "gpu", label: "GPU 한 장", role: "세션 고정", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "frame", to: "gpu" }],
        pulses: [{ from: "frame", to: "gpu", kind: "request" }],
        marks: [{ x: 144, y: R[2] + 20, text: "마감 때문에 묶기 어려움", tone: "warn", anchor: "middle" }],
        highlight: ["gpu"],
      },
      takeaway: "스트림은 **세션 고정**이고 묶기 어렵습니다",
      narration: "토큰 서버는 사용자 여럿의 요청을 묶음으로 처리해 GPU를 나눠 씁니다. 프레임 서버는 사용자 한 명의 캐시와 마감이 GPU 한 장에 붙은 세션 고정이라 묶을 여유가 작습니다.",
      mentions: ["토큰 서버", "프레임 서버", "GPU 한 장", "세션 고정"],
    },
  ],
};
