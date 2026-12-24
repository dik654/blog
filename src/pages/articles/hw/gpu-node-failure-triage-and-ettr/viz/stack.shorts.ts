import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). 폭이 넓어 이름·역할 글이 15px·14px로 들어간다. */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: fast-isolation(멈춤은 스택을 모아 소수를 찾는다). 프로세스 128개 중 127개가 같은 스택이라는 가정의 예.
 */
export const STACK_OUTLIER_SHORT: ShortExplainerSpec = {
  id: "gpu-hang-stack-outlier",
  tag: "GPU 고장 · 멈춤 진단",
  question: "오류가 없는 멈춤에서 범인 노드를 어떻게 찾을까?",
  scenes: [
    {
      label: "멈춤",
      title: "모두가 멈췄는데 오류는 없습니다",
      subtitle: "GPU 사용률만 0입니다",
      diagram: {
        nodes: [row("all", "프로세스 128개", "모두 진도가 멈춤", 0, "warn"), row("log", "로그", "오류 메시지 없음", 1, "muted"), row("who", "범인", "어느 노드인지 모름", 2, "muted")],
        edges: [{ from: "all", to: "log", dir: "none", dashed: true }, { from: "log", to: "who", dir: "none", dashed: true }],
        highlight: ["all"],
      },
      takeaway: "**로그**에는 범인의 단서가 없습니다",
      narration: "프로세스 128개가 모두 진도를 멈췄지만 로그에는 오류가 없습니다. 어느 노드가 범인인지 알 수 없는 상태입니다.",
      mentions: ["프로세스 128개", "로그", "범인"],
    },
    {
      label: "수집",
      title: "모든 프로세스의 호출 스택을 모읍니다",
      subtitle: "지금 어느 함수에 서 있는지 적습니다",
      diagram: {
        nodes: [row("all", "프로세스 128개", "지금의 호출 스택", 0, "muted"), row("agg", "수집기", "스택을 문자열로 묶음", 1, "accent"), row("who", "범인", "아직 모름", 2, "muted")],
        edges: [{ from: "all", to: "agg", label: "스택" }, { from: "agg", to: "who", dir: "none", dashed: true }],
        pulses: [{ from: "all", to: "agg", kind: "payload" }],
        highlight: ["agg"],
      },
      takeaway: "**호출 스택**을 한곳에 모읍니다",
      narration: "수집기가 프로세스 128개에서 지금 서 있는 호출 스택을 받아 문자열로 묶습니다.",
      mentions: ["수집기", "호출 스택", "프로세스 128개"],
      textOnly: ["호출 스택"],
    },
    {
      label: "묶음",
      title: "같은 스택끼리 묶으면 두 묶음입니다",
      subtitle: "127개 대 1개",
      diagram: {
        nodes: [row("agg", "수집기", "스택이 같은 것끼리 묶음", 0, "muted"), row("big", "큰 묶음 127개", "all-reduce 완료를 대기", 1, "base"), row("small", "작은 묶음 1개", "데이터 읽기에서 멈춤", 2, "warn")],
        edges: [{ from: "agg", to: "big" }, { from: "big", to: "small", dir: "none", dashed: true }],
        highlight: ["small"],
      },
      takeaway: "**큰 묶음 127개**는 정상, 소수가 의심입니다",
      narration: "수집기가 묶으니 큰 묶음 127개는 집합 통신의 완료를 기다리고 있고, 작은 묶음 1개만 데이터 읽기에서 멈춰 있습니다. 건강한 노드 대부분은 같은 자리에서 기다린다는 전제입니다.",
      mentions: ["큰 묶음 127개", "작은 묶음 1개", "수집기"],
    },
    {
      label: "격리",
      title: "소수가 속한 병렬 그룹을 뺍니다",
      subtitle: "한 개가 아니라 그룹 전체를 넉넉히 뺍니다",
      diagram: {
        nodes: [row("small", "작은 묶음 1개", "속한 병렬 그룹을 찾음", 0, "warn"), row("sch", "스케줄러", "그룹의 노드를 격리", 1, "accent"), row("spare", "예비 노드", "빈자리를 채움", 2, "base")],
        edges: [{ from: "small", to: "sch", label: "격리 요청" }, { from: "sch", to: "spare", label: "배정" }],
        pulses: [{ from: "small", to: "sch", kind: "request" }],
        highlight: ["sch"],
      },
      takeaway: "멀쩡해도 **병렬 그룹**째 뺍니다",
      narration: "작은 묶음 1개가 속한 병렬 그룹의 노드를 스케줄러가 한꺼번에 격리하고 예비 노드로 채웁니다. 정확한 원인보다 빠른 격리가 우선인 과잉 축출입니다.",
      mentions: ["작은 묶음 1개", "스케줄러", "예비 노드", "병렬 그룹"],
      textOnly: ["병렬 그룹"],
    },
    {
      label: "한계",
      title: "64 대 64로 갈리면 다수가 없습니다",
      subtitle: "이 방법의 전제가 깨집니다",
      diagram: {
        nodes: [row("a", "묶음 64개 둘", "어느 쪽이 정상인지 모름", 0, "warn"), row("next", "재현 시험", "다음 방법으로 올림", 1, "accent")],
        edges: [{ from: "a", to: "next", label: "올림" }],
        marks: [{ x: 144, y: 150, text: "스택 묶기는 판정 실패", tone: "muted", anchor: "middle" }],
        highlight: ["next"],
      },
      takeaway: "통하지 않으면 **재현 시험**으로 올립니다",
      narration: "스택 묶기는 64개씩 반반으로 갈리면 어느 쪽이 정상인지 정할 수 없습니다. 값싼 첫 판단이 실패한 것이니 재현 시험으로 올라갑니다.",
      mentions: ["재현 시험", "스택 묶기"],
    },
  ],
};
