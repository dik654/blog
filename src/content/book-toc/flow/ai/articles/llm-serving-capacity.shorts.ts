// 장면 1 overview, 장면 2 log-judge, 장면 3 capacity
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-serving-capacity(2권 1부 1장 1.5절). 장 층(chapter:run-measure-size)의 "요청 수용량" 칸(C1·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 위 주석의 목록과 같다. 장 계약은 .ops-logs/flow_ch32_contract.md의 32.5.
 * 무대 틀: 주인공 "요청 하나"(분홍 원)는 장 층과 같은 자리(C0·R0)이고 "요청 수용량" 칸도 장 층의 자리(C1·R2)를 지킨다.
 * 숫자는 모두 글의 (가정) 값이다: KV 예산 80 GiB, 최대 65,536 token, 880 KiB/token → 95,325 token, 1.45×, 회수 13.84×.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "띄우고 재기"], origin: { x: 222, y: 173 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const request = N("req", "요청 하나", "최대 65,536토큰", C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-llm-capacity",
  tag: "1.5 수용량",
  question: "80 GiB는 최대 길이 요청 몇 개분일까?",
  scenes: [
    {
      label: "출발",
      title: "새 서버에서 KV에 쓸 수 있는 메모리를 80 GiB로 잡는다",
      subtitle: "최대 길이가 65,536토큰인 요청을 가정한다",
      diagram: {
        nodes: [request, N("mem", "남은 메모리", "80 GiB", C[1], R[0], "store"), N("cap", "요청 수용량", "최대 길이의 몇 배", C[1], R[2], "accent")],
        edges: [{ from: "mem", to: "cap" }],
        pulses: [{ from: "mem", to: "cap", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cap"],
      },
      takeaway: "**남은 메모리**에 최대 길이 요청이 몇 개분 들어갈까?",
      narration: "앞 글에서는 48 GiB 카드에 모델이 들어갈지 따졌다. 이번에는 다른 서버에서 가중치와 실행에 쓸 공간을 빼고 남은 메모리가 80 GiB라고 하자. 요청 수용량을 가늠하려고 요청 하나의 최대 길이인 65,536토큰을 기준으로 삼는다.",
      mentions: ["남은 메모리", "요청 수용량", "요청 하나"],
    },
    {
      label: "로그",
      title: "95,325토큰은 최대 길이 65,536토큰의 약 1.45배다",
      subtitle: "로그 두 줄에서 판단까지",
      diagram: {
        nodes: [request, N("mem", "남은 메모리", "80 GiB", C[1], R[0], "muted"), N("tok", "토큰 수", "약 95,325", C[1], R[1], "accent"), N("cap", "요청 수용량", "최대 길이의 1.45배", C[1], R[2], "accent")],
        edges: [{ from: "mem", to: "tok", label: "÷880 KiB", labelSide: "flip" }, { from: "tok", to: "cap" }],
        pulses: [{ from: "tok", to: "cap", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["tok", "cap"],
      },
      takeaway: "**최대 길이의 1.45배**는 저장할 수 있는 토큰 수를 비교한 값이다",
      narration: "모든 층에서 최대 길이만큼 공간을 잡으면 토큰당 880 KiB가 든다. 80 GiB에 들어가는 토큰 수는 약 95,325개다. 최대 길이 65,536토큰으로 나누면 1.45배다. 실제로 동시에 받을 수 있는 요청 수는 따로 확인한다.",
      mentions: ["토큰 수", "최대 길이의 1.45배"],
    },
    {
      label: "상한",
      title: "할당 방식을 확인하고 부하로 상한을 정한다",
      subtitle: "블록을 회수할 때와 유지할 때",
      diagram: {
        nodes: [request, N("tok", "토큰 수", "약 95,325", C[1], R[1], "muted"), N("cap", "요청 수용량", "최대 길이의 1.45배", C[1], R[2], "muted"), N("alt", "회수하면", "13.84×", C[0], R[2], "accent"), N("load", "부하 시험", "길이 분포 재생", C[1], R[3], "accent")],
        edges: [{ from: "alt", to: "cap", dir: "none", dashed: true }, { from: "cap", to: "load" }],
        pulses: [{ from: "cap", to: "load", kind: "request" }],
        zoom: ZOOM,
        highlight: ["alt", "load"],
      },
      takeaway: "**회수하면** 13.84×, 실제 상한은 **부하 시험**이 정한다",
      narration: "슬라이딩 윈도 층에서 오래된 블록을 회수하면 같은 80 GiB에 최대 길이의 13.84배를 저장할 수 있다. 할당 방식을 확인하고 실제 요청 길이 분포로 부하 시험을 한다. 지연 시간과 선점 횟수가 허용 범위에 드는지 보고 상한을 정한다.",
      mentions: ["회수하면", "부하 시험"],
    },
  ],
};
