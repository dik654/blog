// 장면 1 도입(target null), 장면 2 overview, 장면 3 capacity
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-serving-capacity(2권 1부 32장 32.5절). 장 층(chapter:run-measure-size)의 "요청 수용량" 칸(C1·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 위 주석의 목록과 같다. 장 계약은 .ops-logs/flow_ch32_contract.md의 32.5.
 * 무대 틀: 주인공 "요청 하나"(분홍 원)는 장 층과 같은 자리(C0·R0)이고 "요청 수용량" 칸도 장 층의 자리(C1·R2)를 지킨다.
 * 숫자는 모두 글의 (가정) 값이다: KV 예산 80 GiB, 최대 65,536 token, 880 KiB/token → 95,325 token, 1.45×, 회수 13.84×.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "띄우고 재기"], origin: { x: 222, y: 173 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const request = N("req", "요청 하나", "최대 65,536", C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-llm-capacity",
  tag: "32.5 수용량",
  question: "몇 명까지 받을까?",
  scenes: [
    {
      label: "출발",
      title: "남은 80 GiB에 요청이 몇 개 들어갈까",
      subtitle: "(가정) KV에 쓸 남은 메모리",
      diagram: {
        nodes: [request, N("mem", "남은 메모리", "80 GiB", C[1], R[0], "store"), N("cap", "요청 수용량", "몇 명까지", C[1], R[2], "accent")],
        edges: [{ from: "mem", to: "cap" }],
        pulses: [{ from: "mem", to: "cap", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cap"],
      },
      takeaway: "**남은 메모리**를 **요청 수용량**으로 바꾼다",
      narration: "가중치와 실행 여유를 빼고 남은 메모리가 80 GiB라고 가정하자. 최대 65,536 token을 쓰는 요청 하나를 몇 개 받을 수 있는지가 요청 수용량의 문제다.",
      mentions: ["남은 메모리", "요청 수용량", "요청 하나"],
    },
    {
      label: "로그",
      title: "95,325 token은 최대 요청 1.45개분이다",
      subtitle: "로그 두 줄에서 판단까지",
      diagram: {
        nodes: [request, N("mem", "남은 메모리", "80 GiB", C[1], R[0], "muted"), N("tok", "token 칸", "약 95,325", C[1], R[1], "accent"), N("cap", "요청 수용량", "배수 1.45×", C[1], R[2], "accent")],
        edges: [{ from: "mem", to: "tok", label: "÷880 KiB", labelSide: "flip" }, { from: "tok", to: "cap" }],
        pulses: [{ from: "tok", to: "cap", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["tok", "cap"],
      },
      takeaway: "**token 칸**을 요청 길이로 나눠 **배수 1.45×**를 얻는다",
      narration: "서버 로그의 token 수는 80 GiB를 token 하나의 880 KiB로 나눈 token 칸 약 95,325개다. 이것을 65,536으로 나누면 배수 1.45×인데, 저장 공간의 상한일 뿐 받을 인원은 아니다.",
      mentions: ["token 칸", "배수 1.45×"],
    },
    {
      label: "상한",
      title: "할당 방식을 확인하고 부하로 상한을 정한다",
      subtitle: "KV byte에서 admission까지",
      diagram: {
        nodes: [request, N("tok", "token 칸", "약 95,325", C[1], R[1], "muted"), N("cap", "요청 수용량", "배수 1.45×", C[1], R[2], "muted"), N("alt", "회수하면", "13.84×", C[0], R[2], "accent"), N("load", "부하 시험", "길이 분포 재생", C[1], R[3], "accent")],
        edges: [{ from: "alt", to: "cap", dir: "none", dashed: true }, { from: "cap", to: "load" }],
        pulses: [{ from: "cap", to: "load", kind: "request" }],
        zoom: ZOOM,
        highlight: ["alt", "load"],
      },
      takeaway: "**회수하면** 13.84×, 실제 상한은 **부하 시험**이 정한다",
      narration: "sliding 층의 block을 회수하면 같은 80 GiB가 13.84×가 된다. 어느 쪽인지 확인한 뒤에도 실제 요청 길이 분포로 부하 시험을 해 latency와 preemption이 버티는 곳을 상한으로 삼는다.",
      mentions: ["회수하면", "부하 시험"],
    },
  ],
};
