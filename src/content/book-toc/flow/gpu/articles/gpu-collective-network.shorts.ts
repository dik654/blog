// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 infiniband, 장면 10 field-lab
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/gpu-collective-network. 8장(between-servers) 흐름의 "집합 통신" 칸(C0·R2)을 확대한 그림이다.
 * 주인공 "메시지 하나"(속이 빈 분홍 원)는 장 그림과 같은 자리(C0·R0)다. 사례는 (가정) 16 rank all-reduce, rank 13이 2.2초.
 * 숫자는 모두 글에 있는 값이다: 16개, 0.2초, 2.2초, 400GB/s→750GB/s.
 */
const ZOOM = { path: ["2권 추론", "서버 사이", "집합 통신"], origin: { x: 66, y: 173 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-coll",
  tag: "집합 통신",
  question: "왜 모두가 기다릴까?",
  scenes: [
    {
      label: "사건",
      title: "rank 하나가 달라 모두가 멈췄다",
      subtitle: "(가정) 16개 rank",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("odd", "rank 하나", "크기·순서 다름", C[1], R[0], "warn"), N("to", "timeout", "15개 대기", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "odd" }, { from: "odd", to: "to" }],
        pulses: [{ from: "odd", to: "to", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["odd", "to"],
      },
      takeaway: "**rank 하나**가 다른 순서로 호출하면 **timeout**이 날 수 있다",
      narration: "16개 rank가 메시지 하나씩을 내서 합치려 한다. rank 하나만 버퍼 크기나 호출 순서가 달라 나머지 참여자들이 결과를 기다리다 timeout을 만났다(가정).",
      mentions: ["메시지 하나", "16개 rank", "rank 하나", "timeout"],
    },
    {
      label: "경로",
      title: "조각이 합쳐진 뒤 모두에게 돌아간다",
      subtitle: "이름 없는 경로",
      diagram: {
        nodes: [N("req", "메시지 하나", "각자의 조각", C[0], R[0], "accent"), N("ring", "이웃과 합침", "부분 결과", C[1], R[0]), N("done", "모두 완료", "최종 결과", C[1], R[2])],
        edges: [{ from: "req", to: "ring" }, { from: "ring", to: "done" }],
        pulses: [{ from: "ring", to: "done", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ring", "done"],
      },
      takeaway: "**이웃과 합침**을 되풀이해 **모두 완료**가 된다",
      narration: "이 예에서는 각 참여자가 메시지 하나를 조각으로 나누고 이웃과 부분 결과를 주고받으며 합친다. 마지막에 모든 참여자가 같은 결과를 받는다.",
      mentions: ["메시지 하나", "이웃과 합침", "모두 완료"],
    },
    {
      label: "숫자",
      title: "한 rank가 늦으면 나머지 15개 rank가 기다린다",
      subtitle: "(가정) rank 13만 2.2초",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("slow", "rank 13", "2.2초", C[1], R[0], "warn"), N("rest", "나머지 15", "0.2초 준비", C[0], R[1]), N("done", "모두 완료", "2.2초 이후", C[1], R[2])],
        edges: [{ from: "req", to: "slow" }, { from: "req", to: "rest" }, { from: "slow", to: "done" }, { from: "rest", to: "done" }],
        pulses: [{ from: "rest", to: "done", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["slow", "rest"],
      },
      takeaway: "**모두 완료**는 가장 늦은 rank가 정한다",
      narration: "나머지 15개가 0.2초에 준비를 마치고 rank 13만 2.2초에 준비를 마친다. 마지막 참여자를 2초 동안 기다리므로 2.2초가 되기 전에 연산을 끝낼 수 없다(가정).",
      mentions: ["나머지 15", "rank 13", "2.2초", "모두 완료"],
    },
    {
      label: "관문",
      title: "한 작업이 세 관문을 차례로 지난다",
      subtitle: "계약, 합침, 반환",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("deal", "같은 계약", "1 관문", C[1], R[0]), N("ring", "조각 합치기", "2 관문", C[1], R[1]), N("done", "모두 완료", "3 관문", C[1], R[2])],
        edges: [{ from: "req", to: "deal" }, { from: "deal", to: "ring" }, { from: "ring", to: "done" }],
        pulses: [{ from: "deal", to: "ring", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["deal", "ring"],
      },
      takeaway: "**같은 계약**, **조각 합치기**, **모두 완료** 순서다",
      narration: "메시지 하나는 같은 계약으로 들어와 조각 합치기를 거치고, 결과가 돌아와야 모두 완료다.",
      mentions: ["메시지 하나", "같은 계약", "조각 합치기", "모두 완료"],
    },
    {
      label: "왜",
      title: "앞 관문이 통과해도 뒤는 장담 못 한다",
      subtitle: "계약과 algorithm",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("deal", "같은 계약", "하나만 틀려도", C[1], R[0], "warn"), N("ring", "조각 합치기", "길이 바뀜", C[1], R[1]), N("done", "모두 완료", "3 관문", C[1], R[2]), N("wire", "link 사용량", "따로 읽음", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "deal" }, { from: "deal", to: "ring" }, { from: "ring", to: "done" }, { from: "ring", to: "wire" }],
        pulses: [{ from: "ring", to: "wire", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["wire"],
      },
      takeaway: "**link 사용량**은 application 값과 다르다",
      narration: "같은 계약이 어긋나면 전체가 멈춘다. 조각 합치기의 algorithm이 바뀌면 payload가 link를 지나는 횟수가 달라져 link 사용량은 따로 읽는다.",
      mentions: ["같은 계약", "조각 합치기", "link 사용량"],
    },
    {
      label: "이름",
      title: "역할에 표준 이름을 붙인다",
      subtitle: "역할과 이름",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("deal", "Rank 번호", "communicator", C[1], R[0]), N("ring", "All-reduce", "합쳐 돌려줌", C[1], R[1]), N("nccl", "NCCL", "실행 library", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "deal" }, { from: "deal", to: "ring" }, { from: "ring", to: "nccl" }],
        pulses: [{ from: "ring", to: "nccl", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["nccl"],
      },
      takeaway: "**Rank**, **All-reduce**, **NCCL**을 구분한다",
      narration: "메시지 하나에 참여하는 번호가 Rank, 합쳐 모두에게 돌려주는 연산이 All-reduce, 이를 실행하는 library가 NCCL이다.",
      mentions: ["메시지 하나", "Rank", "All-reduce", "NCCL"],
    },
    {
      label: "내부",
      title: "규모를 넓혀 가며 함께 승인한다",
      subtitle: "내부 열기",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("ring", "All-reduce", "같은 연산", C[1], R[1]), N("grow", "1→2→4", "전체 node로", C[1], R[0], "accent"), N("done", "함께 승인", "정확성·counter", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "grow" }, { from: "grow", to: "ring" }, { from: "ring", to: "done" }],
        pulses: [{ from: "ring", to: "done", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["grow", "done"],
      },
      takeaway: "**1→2→4** 다음 전체로 넓히며 **함께 승인**한다",
      narration: "같은 All-reduce를 1→2→4→전체 node로 넓혀 가며 정확성과 transport, rank별 시간, wire counter를 함께 승인한다.",
      mentions: ["All-reduce", "1→2→4", "함께 승인"],
    },
    {
      label: "노드 경로",
      title: "같은 계약으로 들어와 노드 안팎을 지난다",
      subtitle: "rank 계약과 경로",
      diagram: {
        nodes: [N("req", "메시지 하나", "조각을 냄", C[0], R[0], "accent"), N("local", "노드 안", "NVLink·PCIe", C[0], R[1]), N("fab", "노드 밖", "HCA·fabric", C[1], R[1]), N("done", "모두 완료", "합이 모임", C[1], R[2])],
        edges: [{ from: "req", to: "local" }, { from: "local", to: "fab" }, { from: "fab", to: "done" }],
        pulses: [{ from: "local", to: "fab", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["local", "fab"],
      },
      takeaway: "**노드 안**과 **노드 밖**을 모두 지나야 끝난다",
      narration: "각 rank가 메시지 하나씩을 낸다. 모든 rank가 연산과 원소 수, 자료형, 호출 순서를 맞춘다. 조각은 노드 안의 NVLink·PCIe와 노드 밖의 HCA·fabric을 거쳐 합쳐진다.",
      mentions: ["메시지 하나", "노드 안", "노드 밖", "NVLink·PCIe", "HCA·fabric"],
    },
    {
      label: "측정",
      title: "완료 시간의 지표와 link 부하를 가른다",
      subtitle: "algbw·busbw·NVLS",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("local", "노드 안", "NVLink·PCIe", C[0], R[1]), N("fab", "노드 밖", "HCA·fabric", C[1], R[1]), N("done", "모두 완료", "합이 모임", C[1], R[2]), N("alg", "algbw", "400GB/s", C[0], R[2]), N("bus", "busbw", "750GB/s", C[0], R[3], "accent")],
        edges: [{ from: "req", to: "local" }, { from: "local", to: "fab" }, { from: "fab", to: "done" }, { from: "done", to: "alg" }, { from: "alg", to: "bus" }],
        pulses: [{ from: "alg", to: "bus", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["alg", "bus"],
      },
      takeaway: "**busbw**는 wire counter가 아니라 비교용 값이다",
      narration: "모두 완료까지 걸린 시간에서 algbw를 낸다. 16개 rank에서 algbw 400GB/s는 환산한 busbw 750GB/s가 되지만, 실제 link 부하는 counter로 따로 확인한다.",
      mentions: ["모두 완료", "algbw", "400GB/s", "busbw", "750GB/s", "16개 rank"],
    },
    {
      label: "드릴",
      title: "log에서 어느 transport로 합쳤는지 읽는다",
      subtitle: "정상과 실패",
      diagram: {
        nodes: [N("req", "메시지 하나", "16개 rank", C[0], R[0], "accent"), N("ok", "NET/IB", "값 오류 0", C[1], R[0], "base"), N("bad", "NET/Socket", "rank 13 대기", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "ok" }, { from: "ok", to: "bad" }],
        pulses: [{ from: "ok", to: "bad", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ok", "bad"],
      },
      takeaway: "**NET/IB**가 아니라 **NET/Socket**이면 host부터 본다",
      footnote: "예시 출력이며 실측이 아니다",
      narration: "메시지 하나를 합친 길을 실행 log에서 읽는다. 정상 예시는 NET/IB와 값 오류 0이고, 실패 예시는 NET/Socket과 rank 13 대기다.",
      mentions: ["메시지 하나", "NET/IB", "값 오류 0", "NET/Socket", "rank 13 대기"],
    },
  ],
};
