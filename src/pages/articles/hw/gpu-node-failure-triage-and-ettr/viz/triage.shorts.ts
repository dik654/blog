import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). 폭이 넓어 이름·역할 글이 15px·14px로 들어간다. */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: failure-classes, fast-isolation. 고장 하나가 감시기 → 스케줄러 → 예비 노드 → 재시작으로 이어지는 흐름.
 * 요청·제어는 분홍 원, 데이터(로그·체크포인트)는 하늘색 네모. 노드 수는 설명용 가정이다.
 */
export const TRIAGE_LADDER_SHORT: ShortExplainerSpec = {
  id: "gpu-failure-triage-ladder",
  tag: "GPU 고장 · 자동 격리",
  question: "GPU 한 장이 사라지면 사람이 오기 전에 무엇이 일어날까?",
  scenes: [
    {
      label: "신호",
      title: "드라이버가 Xid 79를 남깁니다",
      subtitle: "GPU가 버스에서 떨어졌다는 번호",
      diagram: {
        nodes: [row("node", "7번 노드", "드라이버가 Xid 79를 기록", 0, "warn"), row("mon", "감시기", "초 단위로 상태를 조회", 1, "accent"), row("rule", "규칙표", "Xid 번호별 조치", 2, "store")],
        edges: [{ from: "node", to: "mon", label: "상태" }, { from: "mon", to: "rule", label: "조회", dir: "both" }],
        pulses: [{ from: "node", to: "mon", kind: "payload" }],
        highlight: ["node", "mon"],
      },
      takeaway: "감시기가 **Xid 79**를 읽습니다",
      narration: "7번 노드의 드라이버가 Xid 79를 남깁니다. 초 단위로 상태를 조회하던 감시기가 규칙표에서 이 번호의 조치를 찾습니다.",
      mentions: ["7번 노드", "감시기", "Xid 79", "규칙표"],
    },
    {
      label: "격리",
      title: "규칙표대로 노드를 바로 뺍니다",
      subtitle: "원인은 나중에 봅니다",
      diagram: {
        nodes: [row("node", "7번 노드", "스케줄에서 제외", 0, "muted"), row("mon", "감시기", "Xid 79는 노드를 비움", 1, "base"), row("sch", "스케줄러", "노드를 격리", 2, "accent")],
        edges: [{ from: "mon", to: "sch", label: "격리 요청" }],
        pulses: [{ from: "mon", to: "sch", kind: "request" }],
        highlight: ["sch"],
      },
      takeaway: "원인보다 **격리 요청**이 먼저입니다",
      narration: "감시기는 Xid 79가 노드를 비우라는 행이라는 것을 확인하고 스케줄러에 격리 요청을 보냅니다. 원인은 격리한 뒤에 따집니다.",
      mentions: ["스케줄러", "감시기", "격리 요청"],
    },
    {
      label: "교체",
      title: "자가 점검을 마친 예비 노드가 들어옵니다",
      subtitle: "새 노드를 처음부터 준비하지 않습니다",
      diagram: {
        nodes: [row("sch", "스케줄러", "예비 노드를 배정", 0, "base"), row("spare", "예비 노드", "점검이 끝난 상태로 대기", 1, "accent"), row("job", "학습 작업", "아직 멈춰 있음", 2, "muted")],
        edges: [{ from: "sch", to: "spare", label: "배정" }, { from: "spare", to: "job" }],
        pulses: [{ from: "sch", to: "spare", kind: "request" }],
        highlight: ["spare"],
      },
      takeaway: "**예비 노드**가 빈자리를 바로 채웁니다",
      narration: "스케줄러가 미리 점검을 마친 예비 노드를 배정합니다. 학습 작업은 아직 멈춰 있지만 환경을 새로 구성하지 않아 교체가 빠릅니다.",
      mentions: ["예비 노드", "스케줄러", "학습 작업"],
    },
    {
      label: "재개",
      title: "마지막 체크포인트에서 이어 갑니다",
      subtitle: "그 뒤의 계산만 다시 합니다",
      diagram: {
        nodes: [row("ckpt", "체크포인트", "마지막 저장본", 0, "store"), row("spare", "예비 노드", "저장본을 읽음", 1, "base"), row("job", "학습 작업", "128 GPU로 재개", 2, "accent")],
        edges: [{ from: "ckpt", to: "spare", label: "읽기" }, { from: "spare", to: "job" }],
        pulses: [{ from: "ckpt", to: "spare", kind: "payload" }],
        highlight: ["job"],
      },
      takeaway: "**체크포인트**에서 읽어 작업이 재개됩니다",
      narration: "예비 노드가 마지막 체크포인트를 읽어 오고 학습 작업이 128 GPU로 다시 돕니다. 저장 이후의 계산만 다시 합니다.",
      mentions: ["체크포인트", "학습 작업", "예비 노드"],
    },
    {
      label: "조용한 것",
      title: "오류가 없는 고장은 이 흐름에 걸리지 않습니다",
      subtitle: "멈춤과 값 오염은 따로 찾아야 합니다",
      diagram: {
        nodes: [row("mon", "감시기", "규칙표에 없는 상태", 0, "muted"), row("job", "학습 작업", "GPU 사용률 0 또는 NaN", 1, "warn"), row("diag", "별도 진단", "스택 묶기, 재현 시험", 2, "accent")],
        edges: [{ from: "mon", to: "job", label: "신호 없음", dashed: true }, { from: "job", to: "diag", label: "따로" }],
        highlight: ["diag"],
      },
      takeaway: "**신호 없음**이면 별도 진단으로 갑니다",
      narration: "멈춤이나 NaN은 Xid가 남지 않아 감시기의 규칙표에 걸리지 않습니다. 신호 없음 상태는 스택 묶기 같은 별도 진단이 맡습니다.",
      mentions: ["감시기", "신호 없음", "별도 진단"],
    },
  ],
};
