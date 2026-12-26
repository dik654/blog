// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 interconnect, 장면 10 field-lab
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/gpu-interconnects(2권 2부 37장 6.1). 장 층(chapter:inside-server)의 "GPU 사이 길" 칸(C1·R0)을 확대한 그림이다.
 * 무대 틀: 주인공 "요청 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 그 요청의 버퍼가 길을 따라 확인·측정까지 간다.
 * 숫자는 모두 글에 있는 값이다((가정) 20µs·100µs, 63.0 GB/s, 50 GB/s, 17.0·21.5 ms).
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "서버 안"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-link",
  tag: "37장 GPU 사이 길",
  question: "버퍼는 어느 길로 갈까?",
  scenes: [
    {
      label: "느린 쌍",
      title: "한 쌍만 다섯 배 느렸다",
      subtitle: "1절 · (가정) 8-GPU 노드",
      diagram: {
        nodes: [N("req", "요청 하나", "GPU 8장에 걸침", C[0], R[0], "accent"), N("path", "GPU 사이 길", "4·5만 5배", C[1], R[0], "warn"), N("host", "host 경계", "더 먼 길", C[1], R[1])],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "host" }],
        pulses: [{ from: "path", to: "host", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["path", "host"],
      },
      takeaway: "**GPU 사이 길**은 실제로 돌아갈 수 있다",
      narration: "요청 하나가 쓰는 GPU 8장 가운데 4와 5 사이만 다섯 배 느리다(가정). 직접 연결됐다고 믿은 GPU 사이 길이 실제로는 host 경계를 돌고 있었다.",
      mentions: ["요청 하나", "GPU 8장", "GPU 사이 길", "host 경계"],
    },
    {
      label: "경계",
      title: "지나는 경계가 늘면 길이 달라진다",
      subtitle: "2절 · 이름 없는 경로",
      diagram: {
        nodes: [N("req", "요청 하나", "buffer 하나", C[0], R[0], "accent"), N("path", "GPU 사이 길", "같은 묶음 안", C[1], R[0]), N("host", "host 경계", "확장 통로", C[1], R[1]), N("net", "NIC·fabric", "다른 node면", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "host" }, { from: "host", to: "net" }],
        pulses: [{ from: "host", to: "net", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["net"],
      },
      takeaway: "**host 경계**와 **NIC·fabric**이 길에 더해진다",
      narration: "buffer 하나가 같은 묶음 안에서 움직일 때와 host 경계를 지날 때는 길이 다르다. 상대가 다른 node면 NIC·fabric 경로가 더해진다.",
      mentions: ["buffer 하나", "같은 묶음", "host 경계", "NIC·fabric"],
    },
    {
      label: "숫자",
      title: "느린 한 쌍이 단계의 끝을 정한다",
      subtitle: "3절 · 20µs와 100µs",
      diagram: {
        nodes: [N("req", "요청 하나", "GPU 8장에 걸침", C[0], R[0], "accent"), N("path", "GPU 사이 길", "일곱 쌍 20µs", C[1], R[0]), N("slow", "느린 쌍", "100µs", C[1], R[1], "warn"), N("done", "단계 완료", "100µs 이상", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "slow" }, { from: "slow", to: "done" }],
        pulses: [{ from: "slow", to: "done", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["slow", "done"],
      },
      takeaway: "**단계 완료**는 **느린 쌍**보다 빠를 수 없다",
      narration: "동시에 끝나야 하는 전송 가운데 일곱 쌍은 20µs이고 느린 쌍 하나가 100µs라면 단계 완료는 약 100µs보다 빨라질 수 없다(가정).",
      mentions: ["일곱 쌍", "느린 쌍", "단계 완료", "100µs"],
    },
    {
      label: "관문",
      title: "버퍼는 세 관문을 차례로 통과한다",
      subtitle: "4절 · 읽기, 경계, 완료",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼를 보냄", C[0], R[0], "accent"), N("path", "GPU 사이 길", "1 장치에서 읽기", C[1], R[0]), N("edge", "경계 건넘", "2 switch·root", C[1], R[1]), N("ack", "완료 알림", "3 상대 장치", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "edge" }, { from: "edge", to: "ack" }],
        pulses: [{ from: "edge", to: "ack", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["edge", "ack"],
      },
      takeaway: "**경계 건넘** 뒤 **완료 알림**까지가 한 작업이다",
      narration: "요청 하나의 버퍼는 출발 장치에서 읽히고 경계 건넘을 거쳐 상대 장치의 완료 알림으로 끝난다.",
      mentions: ["요청 하나", "경계 건넘", "완료 알림"],
    },
    {
      label: "왜",
      title: "앞이 성공해도 뒤는 실패할 수 있다",
      subtitle: "5절 · pair마다 다른 경계",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼를 보냄", C[0], R[0], "accent"), N("path", "GPU 사이 길", "1 장치에서 읽기", C[1], R[0]), N("edge", "경계 건넘", "pair마다 다름", C[1], R[1]), N("mat", "전체 matrix", "평균 대신", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "edge" }, { from: "edge", to: "mat" }],
        pulses: [{ from: "edge", to: "mat", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["mat"],
      },
      takeaway: "**전체 matrix**로 pair를 모두 본다",
      narration: "같은 node에 있어도 경계 건넘의 횟수는 pair마다 다르다. 평균이나 최고값 대신 전체 matrix를 본다.",
      mentions: ["경계 건넘", "전체 matrix"],
    },
    {
      label: "이름",
      title: "세 역할에 표준 이름을 붙인다",
      subtitle: "6절 · 역할과 이름",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼를 보냄", C[0], R[0], "accent"), N("path", "GPU 사이 길", "NVLink 직결", C[1], R[0]), N("pcie", "PCIe 계층", "host 통로", C[1], R[1], "accent"), N("loc", "GPU–NIC", "물리적 거리", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "pcie" }, { from: "pcie", to: "loc" }],
        pulses: [{ from: "pcie", to: "loc", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["pcie", "loc"],
      },
      takeaway: "**PCIe 계층**, **NVLink**, **GPU–NIC** 거리를 가른다",
      narration: "GPU 사이 길의 직결은 NVLink이고 host 통로는 PCIe 계층이다. network adapter와의 가까움은 GPU–NIC locality라 부른다.",
      mentions: ["GPU 사이 길", "NVLink", "PCIe 계층", "GPU–NIC"],
    },
    {
      label: "내부",
      title: "표와 실제 전송을 대조하며 내려간다",
      subtitle: "7절 · 내부 열기",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼를 보냄", C[0], R[0], "accent"), N("path", "GPU 사이 길", "후보 경로", C[1], R[0]), N("mat2", "topology 표", "matrix", C[1], R[1], "accent"), N("pair", "pair 전송", "실제 측정", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "mat2" }, { from: "mat2", to: "pair" }],
        pulses: [{ from: "mat2", to: "pair", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["mat2", "pair"],
      },
      takeaway: "**topology 표**와 **pair 전송**을 대조한다",
      narration: "GPU 사이 길의 후보를 topology 표로 적고 pair 전송 결과와 대조한 다음, rank 배치와 node 밖 결과까지 잇는다.",
      mentions: ["GPU 사이 길", "topology 표", "pair 전송"],
    },
    {
      label: "경로",
      title: "버퍼는 memory에서 나와 경계를 건넌다",
      subtitle: "8절 · 실제 device path",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼 1 GiB", C[0], R[0], "accent"), N("path", "GPU 사이 길", "GPU memory 출발", C[1], R[0]), N("edge", "switch·root", "NUMA 경계", C[1], R[1], "accent"), N("peer", "GPU·HCA", "도착하는 상대", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "edge" }, { from: "edge", to: "peer" }],
        pulses: [{ from: "edge", to: "peer", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["edge", "peer"],
      },
      takeaway: "**switch·root**를 지나 **GPU·HCA**에 닿는다",
      narration: "버퍼 1 GiB가 GPU memory를 떠나 같은 node의 peer GPU나 HCA에 닿으려면 switch·root complex와 NUMA 경계를 지난다. 어떤 길인지는 장치 쌍마다 다르다.",
      mentions: ["버퍼 1 GiB", "switch·root", "GPU·HCA"],
    },
    {
      label: "실측",
      title: "좁은 구간의 하한을 구하고 실제로 잰다",
      subtitle: "9절 · 장치 밖 경로",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼 1 GiB", C[0], R[0], "accent"), N("path", "GPU 사이 길", "GPU memory 출발", C[1], R[0], "muted"), N("edge", "switch·root", "NUMA 경계", C[1], R[1], "muted"), N("peer", "GPU·HCA", "도착하는 상대", C[0], R[1]), N("floor", "raw 하한", "21.5 ms", C[0], R[2], "store"), N("run", "실제 전송", "지연·대역폭", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "edge" }, { from: "edge", to: "peer" }, { from: "peer", to: "floor" }, { from: "floor", to: "run" }],
        pulses: [{ from: "floor", to: "run", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["floor", "run"],
      },
      takeaway: "**raw 하한** 다음에 **실제 전송**을 쌍마다 잰다",
      narration: "원격 GPU라면 400 Gb/s network의 50 GB/s가 PCIe 63.0 GB/s보다 좁아 raw 하한은 21.5 ms다. 이 값은 실측이 아니므로 연결과 허용을 확인한 뒤 실제 전송을 잰다.",
      mentions: ["raw 하한", "실제 전송"],
    },
    {
      label: "드릴",
      title: "명령 출력에서 한 쌍의 길을 가린다",
      subtitle: "10절 · 정상과 실패",
      diagram: {
        nodes: [N("req", "요청 하나", "버퍼를 보냄", C[0], R[0], "accent"), N("ok", "NV18", "설계한 직결", C[1], R[0], "base"), N("bad", "SYS", "지연 5배", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "ok" }, { from: "ok", to: "bad" }],
        pulses: [{ from: "ok", to: "bad", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ok", "bad"],
      },
      takeaway: "**NV18**을 기대한 쌍에 **SYS**가 나오면 그 쌍을 확인한다",
      footnote: "예시 출력이며 실측이 아니다",
      narration: "요청 하나가 쓰는 GPU 쌍을 명령으로 읽는다. 정상 예시는 NV18이고, 실패 예시는 SYS에 지연 5배다.",
      mentions: ["요청 하나", "NV18", "SYS", "지연 5배"],
    },
  ],
};
