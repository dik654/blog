// 장면 1 overview, 장면 2 trust-gate, 장면 3 observation, 장면 4 prompt-delivery, 장면 5 release-gate
/**
 * 글 머리 큰 그림: ai/claw-worker-boot(3권 곁가지). 장 흐름(chapter:approval-sandbox)의 '승인·격리' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이고 이 글에서는 worker w-17에 맡길 작업 auth-401-17이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const req = (role: string): ShortNode => ({ id: "a", label: "요청 하나", role, x: C[0], y: R[0], tone: "base" });
const node = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-worker-boot",
  tag: "12장 부트",
  question: "언제 일을 맡길까?",
  scenes: [
    {
      label: "갈라짐",
      title: "PID가 생겼다고 바로 작업을 보내지 않는다",
      subtitle: "12장 승인·격리 칸에서 갈라짐",
      diagram: {
        nodes: [req("auth-401-17"), node("b", "승인·격리", "12장 칸", C[1], R[0], "muted"), node("c", "w-17", "PID만 있음", C[1], R[1], "accent")],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
        zoom: ZOOM,
      },
      takeaway: "**요청 하나**는 **w-17**이 준비될 때까지 기다린다",
      narration: "12장 승인·격리 칸에서 갈라지는 글이다. 요청 하나를 worker w-17에 맡기려 하지만 process만 떠 있고 작업을 받을 준비는 확인되지 않았다.",
      mentions: ["요청 하나", "승인·격리", "w-17"],
    },
    {
      label: "신뢰 확인",
      title: "trust 질문은 경로 목록으로 갈라진다",
      subtitle: "자동 해제와 수동 승인",
      diagram: {
        nodes: [req("아직 대기"), node("c", "w-17", "trust 질문", C[1], R[0]), node("g", "허용 경로", "맞으면 자동", C[1], R[1], "accent")],
        edges: [{ from: "c", to: "g" }],
        pulses: [{ from: "c", to: "g", kind: "request" }],
        highlight: ["g"],
        zoom: ZOOM,
      },
      takeaway: "**허용 경로**에 안 맞으면 수동 승인을 기다린다",
      narration: "w-17 화면에 trust 질문이 뜨면, cwd가 허용 경로에 맞는 worker는 자동으로 gate를 풀고 아니면 수동 승인을 기다린다. 경로가 같다고 같은 code라는 뜻은 아니다.",
      mentions: ["w-17", "허용 경로"],
    },
    {
      label: "화면 관찰",
      title: "화면 문구는 상태의 완전한 증명이 아니다",
      subtitle: "cue와 timeout 근거",
      diagram: {
        nodes: [req("아직 대기"), node("s", "화면 문구", "ready cue", C[1], R[0], "warn"), node("e", "근거 묶음", "시각·gate", C[1], R[1], "store")],
        edges: [{ from: "s", to: "e" }],
        pulses: [{ from: "s", to: "e", kind: "payload" }],
        highlight: ["s", "e"],
        zoom: ZOOM,
      },
      takeaway: "**화면 문구**는 틀릴 수 있어 **근거 묶음**을 남긴다",
      narration: "요청 하나를 보낼지 정할 때 화면 문구는 추정일 뿐이다. 시간이 초과되면 마지막 state와 gate 관찰을 근거 묶음으로 남긴다.",
      mentions: ["요청 하나", "화면 문구", "근거 묶음"],
    },
    {
      label: "전달",
      title: "Ready에서만 보내도 중복은 남을 수 있다",
      subtitle: "replay 전에 effect 조회",
      diagram: {
        nodes: [req("prompt 전송"), node("c", "w-17", "Running", C[1], R[0]), node("r", "이전 effect", "모름", C[1], R[1], "warn")],
        edges: [{ from: "a", to: "c" }, { from: "c", to: "r" }],
        pulses: [{ from: "a", to: "c", kind: "payload" }],
        highlight: ["r"],
        zoom: ZOOM,
      },
      takeaway: "잘못 전달되면 **이전 effect**부터 확인한다",
      narration: "w-17에 요청 하나를 보낸 뒤 잘못 전달된 것이 보여도, 첫 전송이 무엇을 남겼는지는 알 수 없다. 다시 보내기 전에 이전 effect를 조회한다.",
      mentions: ["요청 하나", "w-17", "이전 effect"],
    },
    {
      label: "배포 검사",
      title: "실패를 일부러 넣고 무단 전송이 없는지 본다",
      subtitle: "base와 candidate 비교",
      diagram: {
        nodes: [req("같은 작업"), node("f", "실패 주입", "gate·timeout", C[1], R[0], "warn"), node("v", "판정", "무단 전송 0건", C[1], R[1], "accent")],
        edges: [{ from: "f", to: "v" }],
        pulses: [{ from: "f", to: "v", kind: "request" }],
        highlight: ["v"],
        zoom: ZOOM,
      },
      takeaway: "**판정**은 **실패 주입** 뒤에 내린다",
      narration: "요청 하나를 고정해 두 빌드에 실패 주입을 하고, unauthorized send가 0건인지 등을 판정해야 배포한다.",
      mentions: ["요청 하나", "실패 주입", "판정"],
    },
  ],
};
