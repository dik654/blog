import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, tone });

/** 본문 대응: fast-isolation. 해결 비율과 복구 배수는 ByteDance의 보고값이다. */
const check = (tone?: ShortTone) => row("check", "상시 점검 → 축출", "고장의 32.52% 해결", 0, tone);
const retry = (tone?: ShortTone) => row("retry", "같은 설정으로 재시도", "22.70% 해결", 1, tone);
const revert = (tone?: ShortTone) => row("revert", "코드 되돌리기", "9.20% 해결", 2, tone);
const repro = (tone?: ShortTone) => row("repro", "재현 시험", "1.23%만 여기까지", 3, tone);

export const ISOLATION_ORDER_SHORT: ShortExplainerSpec = {
  id: "gpu-isolate-order",
  tag: "격리 순서",
  question: "무엇부터 해 보는가?",
  scenes: [
    {
      label: "점검",
      title: "상시 점검에 걸리면 곧바로 뺀다",
      subtitle: "초 단위로 GPU·망·호스트를 조회",
      diagram: { nodes: [check("accent"), retry("muted"), revert("muted"), repro("muted")], highlight: ["check"] },
      takeaway: "**상시 점검**에 걸린 노드는 원인을 묻기 전에 뺀다",
      narration: "가장 값싼 방법은 상시 점검이다. ByteDance의 보고로는 여기서 걸려 즉시 축출한 것이 고장의 32.52%를 해결했다.",
      mentions: ["상시 점검", "32.52%"],
    },
    {
      label: "재시도",
      title: "안 걸리면 같은 설정으로 다시 시도한다",
      subtitle: "일시적 문제라면 여기서 끝난다",
      diagram: { nodes: [check("muted"), retry("accent"), revert("muted"), repro("muted")], edges: [{ from: "check", to: "retry" }], highlight: ["retry"] },
      takeaway: "**재시도**만으로 22.70%가 풀렸다",
      narration: "점검에 걸리지 않으면 같은 설정으로 재시도한다. 보고된 해결 비율은 22.70%다.",
      mentions: ["재시도", "22.70%"],
    },
    {
      label: "되돌리기",
      title: "그래도 안 되면 최근 코드를 되돌린다",
      subtitle: "세 번째 방법",
      diagram: { nodes: [check("muted"), retry("muted"), revert("accent"), repro("muted")], edges: [{ from: "check", to: "retry" }, { from: "retry", to: "revert" }], highlight: ["revert"] },
      takeaway: "**코드 되돌리기**는 9.20%를 해결했다",
      narration: "재시도로도 다시 죽으면 코드 되돌리기를 한다. 보고된 해결 비율은 9.20%다.",
      mentions: ["코드 되돌리기", "9.20%"],
    },
    {
      label: "재현 시험",
      title: "셋 다 실패하면 원인 모를 고장이다",
      subtitle: "가장 비싼 방법",
      diagram: {
        nodes: [check("muted"), retry("muted"), revert("muted"), repro("warn")],
        edges: [{ from: "check", to: "retry" }, { from: "retry", to: "revert" }, { from: "revert", to: "repro" }],
        highlight: ["repro"],
      },
      takeaway: "**재현 시험**까지 간 것은 1.23%뿐이다",
      narration: "앞의 셋이 모두 실패한 고장만 재현 시험으로 올라간다. 보고된 비율은 1.23%다.",
      mentions: ["재현 시험", "1.23%"],
    },
    {
      label: "복귀",
      title: "뺀 자리는 예비와 제자리 갱신으로 메운다",
      subtitle: "재스케줄보다 빠른 복구",
      diagram: {
        nodes: [row("spare", "예비 노드", "복구 10.87배 빠름", 0, "accent"), row("inplace", "제자리 갱신", "코드만 교체, 11.04배", 1, "accent")],
        highlight: ["spare", "inplace"],
      },
      takeaway: "**예비 노드**와 **제자리 갱신**이 복귀 시간을 줄인다",
      narration: "예비 노드는 미리 점검을 마치고 대기하며, 제자리 갱신은 노드를 바꾸지 않아도 되는 코드 수정에 쓴다. 두 배수는 재스케줄과 비교한 보고값이다.",
      mentions: ["예비 노드", "제자리 갱신"],
    },
    {
      label: "저장",
      title: "체크포인트는 매 스텝 비동기로 뜬다",
      subtitle: "사본은 다른 그룹에 둔다",
      diagram: {
        nodes: [row("spare", "예비 노드", "복구 10.87배 빠름", 0, "muted"), row("inplace", "제자리 갱신", "코드만 교체, 11.04배", 1, "muted"), row("ckpt", "비동기 체크포인트", "부담 0.9% 미만", 2, "store")],
        highlight: ["ckpt"],
      },
      takeaway: "**비동기 체크포인트**가 촘촘할수록 덜 날린다",
      narration: "비동기 체크포인트를 매 스텝 뜨고 사본을 함께 죽을 가능성이 낮은 다른 그룹에 둔다. 보고된 부담은 0.9% 미만이다.",
      mentions: ["비동기 체크포인트", "0.9%"],
    },
  ],
};
