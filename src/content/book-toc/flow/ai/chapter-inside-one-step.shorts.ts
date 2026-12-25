import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 1부 2장 한 스텝 안에서 일어나는 일) 흐름. 부 층 2장 장면(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로가 "2권 추론 › 서버 한 대 › 한 스텝"이다.
 * 장면 i ↔ 본문 절: 2.1 vllm-scheduler, 2.2 continuous-batching-step-anatomy, 2.3 prefill-decode-phase-dynamics (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글의 설명용 가정 값이다. 세 절의 사례 숫자가 서로 다르므로 요청 하나의 입력 길이도 절마다 그 글의 값을 쓴다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "요청 하나", role, C[0], R[0], tone);

export const INSIDE_ONE_STEP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-inside-step",
  tag: "2장 한 스텝 안",
  question: "한 번의 계산에 묶인 요청 하나는 무엇을 받고 어떻게 갈릴까?",
  scenes: [
    {
      label: "묶임",
      title: "긴 입력 하나가 답을 쓰는 중인 요청들과 한 번에 계산된다",
      subtitle: "장의 흐름: 한 스텝에서 몫을 나누고 입력 처리와 생성이 갈린다",
      diagram: {
        nodes: [REQ("새로 온 긴 입력"), N("run", "진행 중 요청", "답을 쓰는 중", C[1], R[0], "muted"), N("step", "한 스텝", "한 번의 계산", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "step" }, { from: "run", to: "step" }],
        pulses: [{ from: "req", to: "step", kind: "request" }],
        zoom: ZOOM,
        highlight: ["step"],
      },
      takeaway: "**요청 하나**가 **진행 중 요청**과 **한 스텝**을 나눠 쓴다",
      narration: "답을 쓰는 중인 요청들 사이에 새 요청 하나가 긴 입력을 들고 온다. 둘 다 같은 한 스텝에 들어가므로, 이 장은 그 안에서 누가 얼마를 받고 일이 어떻게 갈리는지 본다.",
      mentions: ["요청 하나", "진행 중 요청", "한 스텝"],
    },
    {
      label: "몫",
      title: "5조각 한도에서 진행 중인 요청이 먼저 가져가면 새 요청에는 3조각이 남는다",
      subtitle: "2.1절 · vLLM Scheduler",
      diagram: {
        nodes: [REQ("입력 12조각"), N("run", "R1·R2", "각 1조각", C[1], R[0], "muted"), N("step", "한 스텝", "한도 5조각", C[0], R[1]), N("share", "요청의 몫", "3조각만", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "step" }, { from: "run", to: "step" }, { from: "step", to: "share" }],
        pulses: [{ from: "step", to: "share", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["share"],
      },
      takeaway: "**R1·R2**가 1조각씩 가져가면 **요청의 몫**은 3조각이다",
      narration: "진행 중인 R1·R2는 다음 조각을 1개씩 처리해야 한다. 한 스텝의 한도가 5조각이면 입력 12조각을 가진 요청 하나에는 5에서 1과 1을 뺀 3조각이 남고, 실제 계산이 끝나야 읽은 위치가 0에서 3으로 바뀐다.",
      mentions: ["R1·R2", "한 스텝", "요청의 몫"],
    },
    {
      label: "세 조건",
      title: "토큰 잔액·요청 자리·저장 공간을 모두 통과해야 배정된다",
      subtitle: "2.2절 · Scheduling step 해부",
      diagram: {
        nodes: [REQ("입력 10토큰"), N("tok", "토큰 잔액", "8 → 7 → 6", C[1], R[0]), N("slot", "요청 자리", "진행 요청 상한", C[1], R[1]), N("mem", "저장 공간", "없으면 못 받음", C[1], R[2]), N("give", "배정", "min(10,6)=6", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "tok" }, { from: "tok", to: "slot" }, { from: "slot", to: "mem" }, { from: "mem", to: "give" }],
        pulses: [{ from: "req", to: "tok", kind: "request" }],
        zoom: ZOOM,
        highlight: ["give"],
      },
      takeaway: "한 줄만 막혀도 **배정**은 성공하지 못한다",
      narration: "한 번에 8토큰을 계산할 수 있고 A와 B가 1토큰씩 쓰면 토큰 잔액은 6이 된다. 입력 10토큰인 요청 하나는 그 6을 배정받지만, 요청 자리나 저장 공간이 막히면 토큰이 남아도 들어오지 못한다.",
      mentions: ["토큰 잔액", "요청 자리", "저장 공간", "배정"],
    },
    {
      label: "갈림",
      title: "긴 입력은 다섯 번에 걸쳐 읽히고 그 뒤에야 첫 출력이 나온다",
      subtitle: "2.3절 · Prefill과 decode의 간섭",
      diagram: {
        nodes: [REQ("입력 20위치"), N("step", "한 스텝", "한도 6위치", C[1], R[0]), N("dec", "답 이어 쓰기", "decode, A·B 1씩", C[0], R[1], "muted"), N("pre", "입력 읽기", "prefill, 4위치", C[1], R[1], "accent"), N("first", "첫 출력", "다섯 번째 뒤", C[1], R[2], "store")],
        edges: [{ from: "req", to: "step" }, { from: "step", to: "dec" }, { from: "step", to: "pre" }, { from: "pre", to: "first" }],
        pulses: [{ from: "step", to: "pre", kind: "request" }],
        zoom: ZOOM,
        highlight: ["pre", "first"],
      },
      takeaway: "**입력 읽기**가 4→8→12→16→20위치로 다섯 번 걸린다",
      narration: "한도가 6위치이고 A와 B가 1위치씩 쓰면 입력 20위치인 요청 하나는 매번 4위치만 읽는다. 4→8→12→16→20위치로 다섯 번째 한 스텝에서 입력이 끝나야 첫 출력을 고를 수 있다. 숫자는 설명용 가정이다.",
      mentions: ["입력 읽기", "한 스텝", "첫 출력"],
    },
  ],
};
