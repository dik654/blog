import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/pcie-packets-and-links. 장 흐름 flow/ai/chapter-device-memory-path의 "PCIe 패킷" 칸 확대(zoom.origin (222, 99)).
 * 장면 i ↔ 절 id: 장면 1 overview, 장면 2 tree, 장면 3 layers, 장면 4 write-packet, 장면 5 read, 장면 6 routing,
 * 장면 7 rate-table, 장면 8 overhead, 장면 9 diagnose. (sources·prediction-questions는 공통 끝 절)
 * 주인공은 "버퍼 하나"(C0·R0, accent). 숫자는 본문 값이며 x8 장면, 덧붙임 24바이트, 왕복 1µs·512바이트는 설명용 가정이다.
 */
const ZOOM = { path: ["GPU 여러 장", "장치 길", "PCIe 패킷"], origin: { x: 222, y: 99 } } as const;

const node = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const buf = (role: string) => node("req", "버퍼 하나", role, 0, 0, "accent");

type Edge = NonNullable<ShortScene["diagram"]["edges"]>[number];
function diagram(nodes: ShortNode[], edges: Edge[], highlight: string[], pulse?: [string, string]): ShortScene["diagram"] {
  return { nodes, edges, highlight, zoom: ZOOM, ...(pulse ? { pulses: [{ from: pulse[0], to: pulse[1], kind: "request" as const }] } : {}) };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pcie-packet",
  tag: "38.2 PCIe 패킷",
  question: "버퍼는 어떻게 건너갈까?",
  scenes: [
    {
      label: "절반", title: "x16 슬롯인데 버퍼 복사가 절반 속도다", subtitle: "설명용 가정 장면",
      diagram: diagram([buf("PCIe를 건넌다"), node("link", "x16 링크", "x8로 협상", 1, 1, "warn")], [{ from: "req", to: "link" }], ["link"], ["req", "link"]),
      takeaway: "**x16 링크**가 x8로 붙어도 오류 로그는 조용하다",
      narration: "4세대 x16 슬롯에서 버퍼 하나를 옮기는데 속도가 기대의 절반쯤이다. x16 링크가 x8로 협상된 장면을 읽으려면 PCIe가 무엇인지부터 알아야 한다.",
      mentions: ["버퍼 하나", "x16 링크", "x8"],
    },
    {
      label: "나무", title: "버퍼는 나무 모양의 길을 탄다", subtitle: "루트, 스위치, 장치",
      diagram: diagram([buf("NIC가 보낸다"), node("sw", "스위치", "위 하나, 아래 여럿", 1, 1), node("gpu", "GPU", "도착할 곳", 1, 2, "store")], [{ from: "req", to: "sw" }, { from: "sw", to: "gpu" }], ["sw", "gpu"], ["req", "sw"]),
      takeaway: "**스위치** 아래 장치끼리는 위쪽까지 오르지 않는다",
      narration: "PCIe는 일대일 링크를 스위치로 모은 나무다. 버퍼 하나를 보내는 NIC와 받는 GPU가 같은 스위치 아래면 길이 짧다.",
      mentions: ["버퍼 하나", "스위치", "GPU"],
    },
    {
      label: "세 층", title: "링크 위의 일은 세 층이 나눠 맡는다", subtitle: "요청, 확인, 레인",
      diagram: diagram([buf("NIC가 보낸다"), node("lay", "세 층", "TLP·CRC·레인", 0, 1), node("sw", "스위치", "위 하나, 아래 여럿", 1, 1), node("gpu", "GPU", "도착할 곳", 1, 2, "store")], [{ from: "req", to: "lay" }, { from: "lay", to: "sw" }, { from: "sw", to: "gpu" }], ["lay"], ["req", "lay"]),
      takeaway: "**세 층**이 버퍼를 패킷으로 만들어 확인하며 싣는다",
      narration: "트랜잭션 층이 TLP를 만들고, 데이터 링크 층이 CRC와 확인을 붙이고, 물리 층이 레인에 나눠 싣는 세 층이 차례로 일한다.",
      mentions: ["세 층", "TLP", "CRC"],
    },
    {
      label: "패킷", title: "4바이트를 쓰는 패킷에 주소가 적힌다", subtitle: "NIC 3B:00.0, 설명용 값",
      diagram: diagram([buf("4바이트 쓰기"), node("pkt", "쓰기 TLP", "0xFDAFF040", 0, 1, "accent"), node("val", "값 4바이트", "0xDEADBEEF", 0, 2, "store"), node("sw", "스위치", "위 하나, 아래 여럿", 1, 1), node("gpu", "GPU", "도착할 곳", 1, 2, "store")], [{ from: "req", to: "pkt" }, { from: "pkt", to: "val", dir: "none" }, { from: "pkt", to: "sw" }, { from: "sw", to: "gpu" }], ["pkt", "val"], ["pkt", "sw"]),
      takeaway: "**쓰기 TLP**는 주소와 값을 싣고 답은 받지 않는다",
      narration: "버퍼 하나에서 4바이트를 쓰는 쓰기 TLP에는 종류, 길이, 보낸 이, 바이트 유효, 주소 0xFDAFF040이 적히고 값 4바이트가 뒤따른다. 답 패킷은 없다.",
      mentions: ["버퍼 하나", "쓰기 TLP", "0xFDAFF040", "값 4바이트"],
    },
    {
      label: "읽기", title: "읽기는 갔다가 돌아와야 끝난다", subtitle: "512B·1µs는 가정",
      diagram: diagram([buf("읽어 온다"), node("pkt", "읽기 요청", "동시 32개", 0, 1, "accent"), node("cpl", "완료 패킷", "값이 실림", 0, 2, "store"), node("sw", "스위치", "위 하나, 아래 여럿", 1, 1), node("gpu", "GPU", "답을 보낸다", 1, 2, "store")], [{ from: "req", to: "pkt" }, { from: "pkt", to: "sw" }, { from: "sw", to: "gpu" }, { from: "gpu", to: "cpl" }], ["cpl"], ["gpu", "cpl"]),
      takeaway: "**읽기 요청** 32개가 1µs면 약 16.4GB/s다",
      narration: "버퍼 하나를 읽으면 읽기 요청이 갔다가 완료 패킷이 돌아온다. 512바이트 32개가 왕복 1µs면 약 16.4GB/s라는 것은 가정 위의 계산이다.",
      mentions: ["버퍼 하나", "읽기 요청", "완료 패킷"],
    },
    {
      label: "길 찾기", title: "주소로 갔다가 번호로 돌아온다", subtitle: "스위치가 주소를 본다",
      diagram: diagram([buf("NIC가 보낸다"), node("root", "루트", "안 거침", 1, 0, "muted"), node("pkt", "쓰기 TLP", "주소로 간다", 0, 1, "accent"), node("sw", "스위치", "주소 보고 꺾음", 1, 1, "accent"), node("gpu", "GPU", "메모리 창", 1, 2, "store")], [{ from: "req", to: "pkt" }, { from: "pkt", to: "sw" }, { from: "sw", to: "gpu" }, { from: "root", to: "sw", dir: "none", dashed: true }], ["sw", "root"], ["sw", "gpu"]),
      takeaway: "**스위치**가 주소를 보고 꺾으면 **루트**를 안 거친다",
      narration: "버퍼 하나를 실은 쓰기 TLP는 주소로 가고 완료는 번호로 돌아온다. 스위치가 GPU 창 주소를 보고 꺾는다는 것은 일반적 설명이며, 그러면 루트를 거치지 않는다.",
      mentions: ["버퍼 하나", "스위치", "루트", "쓰기 TLP"],
    },
    {
      label: "천장", title: "세대와 폭이 링크의 천장을 정한다", subtitle: "4세대, 한 방향",
      diagram: diagram([buf("링크를 건넌다"), node("x16", "x16 천장", "31.5GB/s", 1, 0, "accent"), node("x8", "x8 천장", "15.75GB/s", 1, 1, "warn")], [{ from: "req", to: "x16" }, { from: "x16", to: "x8", dir: "none" }], ["x16", "x8"], ["req", "x16"]),
      takeaway: "4세대 **x16 천장** 31.5GB/s가 x8이면 반이 된다",
      narration: "버퍼 하나가 건너는 4세대 링크에서 x16 천장은 31.5GB/s이고 x8 천장은 15.75GB/s다. 헤더를 빼기 전의 값이다.",
      mentions: ["버퍼 하나", "x16 천장", "x8 천장", "31.5GB/s"],
    },
    {
      label: "헤더", title: "패킷마다 붙는 덧붙임이 몫을 깎는다", subtitle: "덧붙임 24바이트는 가정",
      diagram: diagram([buf("잘게 나뉜다"), node("x16", "x16 천장", "31.5GB/s", 1, 0), node("head", "덧붙임", "값 256에 24B", 0, 1, "warn"), node("net", "전송 상한", "약 28.8GB/s", 1, 1, "accent")], [{ from: "req", to: "head" }, { from: "x16", to: "net" }, { from: "head", to: "net" }], ["head", "net"], ["head", "net"]),
      takeaway: "31.5GB/s에서 **덧붙임**을 빼면 **전송 상한**은 약 28.8GB/s다",
      narration: "버퍼 하나를 256바이트씩 나누고 덧붙임을 패킷당 24바이트로 가정하면 데이터 몫은 약 91%다. 이때 4세대 x16의 한 방향 전송 상한은 약 28.8GB/s다. 200Gb/s에 필요한 25GB/s보다 크고 400Gb/s에 필요한 50GB/s보다 작다.",
      mentions: ["버퍼 하나", "덧붙임", "전송 상한", "28.8"],
    },
    {
      label: "진단", title: "LnkCap과 LnkSta를 견줘 낮게 붙었는지 본다", subtitle: "처음 장면으로 돌아온다",
      diagram: diagram([buf("느리게 건넌다"), node("cap", "LnkCap", "x16 낼 수 있음", 1, 0), node("sta", "LnkSta", "x8로 붙음", 1, 1, "warn")], [{ from: "req", to: "cap" }, { from: "cap", to: "sta", dir: "none" }], ["cap", "sta"]),
      takeaway: "**LnkSta**가 x8이면 천장이 15.75GB/s로 준다",
      narration: "버퍼 하나가 느리면 lspci의 LnkCap과 LnkSta를 견준다. 둘이 다르면 낮게 붙은 링크이고, 수정 가능 오류가 쌓이는지는 오류 로그에서 따로 본다.",
      mentions: ["버퍼 하나", "LnkCap", "LnkSta"],
    },
  ],
};
