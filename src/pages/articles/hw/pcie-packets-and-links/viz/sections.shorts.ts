import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: overview, layers, read, routing, rate-table, diagnose. 숫자는 모두 해당 절 본문의 값이다. */

const node = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/* overview */
const H_GPU = node("gpu", "GPU", "4세대 x16 슬롯", 0, 0);
const H_SPEED = node("speed", "복사 속도", "기대의 절반쯤", 1, 1, "warn");
const H_LINK = node("link", "링크 상태", "폭 x8로 협상", 0, 1, "accent");
const H_NET = node("net", "패킷 망", "길과 폭이 문제", 0, 2, "store");

export const PCIE_HALF_SPEED_SHORT: ShortExplainerSpec = {
  id: "pcie-half-speed",
  tag: "느린 링크",
  question: "왜 절반 속도로 돌까?",
  scenes: [
    {
      label: "장면", title: "x16 슬롯에 꽂았는데 복사가 느리다", subtitle: "설명용 가정 장면",
      diagram: { nodes: [H_GPU, H_SPEED], edges: [{ from: "gpu", to: "speed", dir: "none" }], highlight: ["speed"] },
      takeaway: "**GPU**의 복사 속도가 기대의 절반쯤이다",
      narration: "4세대 x16 슬롯에 GPU를 꽂았는데 복사 속도가 기대의 절반쯤밖에 안 나온다. 설명용 가정이다.",
      mentions: ["GPU", "복사 속도"],
    },
    {
      label: "x8", title: "오류 로그는 조용한데 폭이 x8이다", subtitle: "장치는 정상으로 잡힌다",
      diagram: { nodes: [H_GPU, H_SPEED, H_LINK], edges: [{ from: "gpu", to: "speed", dir: "none" }, { from: "speed", to: "link", dir: "none" }], highlight: ["link"] },
      takeaway: "**링크 상태**를 읽으면 폭이 x8로 협상돼 있다",
      narration: "오류 로그는 조용하고 장치도 정상으로 잡힌다. 그런데 링크 상태를 읽어 보면 폭이 x8로 협상되어 있다.",
      mentions: ["링크 상태", "x8"],
    },
    {
      label: "패킷 망", title: "PCIe는 선 다발이 아니라 패킷이 오가는 망이다", subtitle: "폭과 길을 함께 본다",
      diagram: { nodes: [H_GPU, H_SPEED, H_LINK, H_NET], edges: [{ from: "gpu", to: "speed", dir: "none" }, { from: "speed", to: "link", dir: "none" }, { from: "link", to: "net" }], pulses: [{ from: "link", to: "net", kind: "request" }], highlight: ["net"] },
      takeaway: "**패킷 망**을 알아야 폭이 반일 때 무엇이 반인지 읽힌다",
      narration: "PCIe는 작은 패킷 망이다. 폭이 반으로 줄면 무엇이 반이 되고 패킷이 어느 길로 가는지를 이 글에서 따라간다.",
      mentions: ["패킷 망"],
    },
  ],
};

/* layers */
const L_ASK = node("ask", "요청", "읽기·쓰기", 0, 0, "muted");
const L_TX = node("tx", "트랜잭션 층", "요청을 TLP로", 1, 1, "accent");
const L_DL = node("dl", "데이터 링크", "CRC·재전송", 1, 2);
const L_PHY = node("phy", "물리 층", "폭·속도 협상", 1, 3, "store");
const L_SPAN = node("span", "구간 셋", "스위치 둘이면", 0, 2, "warn");

export const PCIE_LAYERS_SHORT: ShortExplainerSpec = {
  id: "pcie-layers",
  tag: "세 층",
  question: "패킷은 누가 나를까?",
  scenes: [
    {
      label: "요청", title: "맨 위 층이 요청을 패킷으로 만든다", subtitle: "트랜잭션 층과 TLP",
      diagram: { nodes: [L_ASK, L_TX], edges: [{ from: "ask", to: "tx" }], pulses: [{ from: "ask", to: "tx", kind: "request" }], highlight: ["tx"] },
      takeaway: "**트랜잭션 층**이 요청을 TLP 패킷으로 만든다",
      narration: "트랜잭션 층은 이 주소에 이 값을 써라 같은 요청을 TLP라는 패킷으로 만들고, 받은 패킷은 풀어 준다.",
      mentions: ["트랜잭션 층", "TLP"],
    },
    {
      label: "확인", title: "가운데 층이 깨짐과 분실을 막는다", subtitle: "링크 CRC, 확인, 재전송",
      diagram: { nodes: [L_ASK, L_TX, L_DL], edges: [{ from: "ask", to: "tx" }, { from: "tx", to: "dl" }], pulses: [{ from: "tx", to: "dl", kind: "payload" }], highlight: ["dl"] },
      takeaway: "**데이터 링크** 층이 CRC·재전송과 흐름 제어를 맡는다",
      narration: "그 밑의 데이터 링크 층은 패킷마다 자기 헤더와 링크 CRC를 씌운다. 확인과 재전송, 흐름 제어도 여기서 한다.",
      mentions: ["데이터 링크", "CRC", "재전송"],
    },
    {
      label: "레인", title: "맨 아래 층이 레인에 바이트를 나눠 싣는다", subtitle: "협상이 낮으면 그 값으로 돈다",
      diagram: { nodes: [L_ASK, L_TX, L_DL, L_PHY], edges: [{ from: "ask", to: "tx" }, { from: "tx", to: "dl" }, { from: "dl", to: "phy" }], pulses: [{ from: "dl", to: "phy", kind: "payload" }], highlight: ["phy"] },
      takeaway: "**물리 층**이 협상한 폭과 속도가 x8 장면을 만든다",
      narration: "물리 층은 레인 여러 줄에 바이트를 나눠 싣고 폭과 속도를 협상한다. 서두의 x8과 이어진다는 것은 해석이며 규격으로 확인하지 못했다.",
      mentions: ["물리 층"],
    },
    {
      label: "구간", title: "확인은 링크 한 구간마다 일어난다", subtitle: "답의 짝은 끝에서 끝까지",
      diagram: { nodes: [L_ASK, L_TX, L_DL, L_PHY, L_SPAN], edges: [{ from: "ask", to: "tx" }, { from: "tx", to: "dl" }, { from: "dl", to: "phy" }, { from: "dl", to: "span", dir: "none" }], highlight: ["span"] },
      takeaway: "스위치 둘을 지나면 확인하는 **구간 셋**이다",
      narration: "확인과 재전송은 링크 한 구간 단위라고 알려져 있어서 스위치를 둘 지나면 구간 셋이다. 구간 단위라는 점은 규격으로 확인하지 못했다.",
      mentions: ["구간 셋"],
    },
  ],
};

/* read */
const T_REQ = node("req", "읽기 요청", "태그를 붙임", 0, 0, "accent");
const T_PEER = node("peer", "상대 장치", "태그를 복사", 1, 1);
const T_CPL = node("cpl", "완료 패킷", "값이 실림", 0, 1, "store");
const T_TAG = node("tag", "태그 대조", "어느 요청의 답", 0, 2);
const T_MANY = node("many", "동시 32개", "기본 5비트", 1, 2);
const T_RATE = node("rate", "16.4GB/s", "왕복 1µs일 때", 1, 3, "accent");
const T_SLOW = node("slow", "8.2GB/s", "왕복 2µs일 때", 0, 3, "warn");
const T_EDGES = [{ from: "req", to: "peer" }, { from: "peer", to: "cpl" }, { from: "cpl", to: "tag" }] as const;

export const PCIE_READ_TRIP_SHORT: ShortExplainerSpec = {
  id: "pcie-read-trip",
  tag: "읽기의 왕복",
  question: "읽기는 왜 더 무거울까?",
  scenes: [
    {
      label: "요청", title: "읽기는 요청 패킷부터 보낸다", subtitle: "값은 아직 오지 않았다",
      diagram: { nodes: [T_REQ, T_PEER], edges: [T_EDGES[0]], pulses: [{ from: "req", to: "peer", kind: "request" }], highlight: ["req"] },
      takeaway: "**읽기 요청**에는 추적 번호인 태그가 붙는다",
      narration: "읽기는 먼저 읽기 요청을 상대 장치에 보낸다. 요청에는 태그라는 추적 번호가 붙는다.",
      mentions: ["읽기 요청", "상대 장치", "태그"],
    },
    {
      label: "완료", title: "값이 실린 완료가 돌아와야 끝난다", subtitle: "태그를 그대로 복사해 보낸다",
      diagram: { nodes: [T_REQ, T_PEER, T_CPL, T_TAG], edges: [...T_EDGES], pulses: [{ from: "peer", to: "cpl", kind: "payload" }, { from: "cpl", to: "tag", kind: "payload", delay: 0.8 }], highlight: ["cpl", "tag"] },
      takeaway: "**완료 패킷**의 태그로 어느 요청의 답인지 맞춘다",
      narration: "상대 장치는 태그를 그대로 복사해 값이 실린 완료 패킷을 돌려보낸다. 요청한 쪽은 태그 대조로 어느 요청의 답인지 안다.",
      mentions: ["완료 패킷", "태그 대조"],
    },
    {
      label: "동시", title: "기다리는 요청은 기본 32개까지다", subtitle: "확장 기능이 있으면 더 늘어난다",
      diagram: { nodes: [T_REQ, T_PEER, T_CPL, T_TAG, T_MANY], edges: [...T_EDGES, { from: "tag", to: "many", dir: "none" }], highlight: ["many"] },
      takeaway: "태그가 5비트면 **동시 32개**까지 기다린다",
      narration: "태그는 기본으로 5비트만 써서 동시 32개까지 띄울 수 있다. 확장 기능으로 더 늘어난다.",
      mentions: ["동시 32개", "5비트"],
    },
    {
      label: "1µs", title: "512바이트 32개가 1µs에 한 바퀴 돈다", subtitle: "512B와 1µs는 가정",
      diagram: { nodes: [T_REQ, T_PEER, T_CPL, T_TAG, T_MANY, T_RATE], edges: [...T_EDGES, { from: "tag", to: "many", dir: "none" }, { from: "many", to: "rate" }], highlight: ["rate"] },
      takeaway: "32 × 512B ÷ 1µs는 약 **16.4GB/s**다",
      narration: "요청 하나가 512바이트를 읽고 왕복이 1µs라고 가정하면 동시 32개로 초당 약 16.4GB/s를 읽는다.",
      mentions: ["16.4GB/s"],
    },
    {
      label: "2µs", title: "왕복이 두 배면 처리량은 절반이다", subtitle: "링크 폭과 무관한 병목",
      diagram: { nodes: [T_REQ, T_PEER, T_CPL, T_TAG, T_MANY, T_RATE, T_SLOW], edges: [...T_EDGES, { from: "tag", to: "many", dir: "none" }, { from: "many", to: "rate" }, { from: "rate", to: "slow" }], highlight: ["slow"] },
      takeaway: "같은 32개로 왕복이 2µs면 **8.2GB/s**다",
      narration: "요청 수는 그대로인데 왕복이 2µs로 늘면 8.2GB/s가 된다. 스위치를 하나 더 지나거나 상대가 느리게 답할 때 이렇게 나타난다.",
      mentions: ["8.2GB/s"],
    },
  ],
};

/* routing */
const G_MEM = node("mem", "메모리 요청", "주소로 간다", 0, 0, "accent");
const G_SW = node("sw", "스위치", "주소를 본다", 1, 1);
const G_WIN = node("win", "GPU 창", "범위 안이면 꺾음", 1, 2, "store");
const G_UP = node("up", "위로 올림", "어느 범위도 아님", 1, 0, "muted");
const G_CPL = node("cpl", "완료", "번호로 간다", 0, 2, "accent");
const G_WHO = node("who", "보낸 이", "0x3B00 번호", 0, 3, "base");

export const PCIE_ROUTING_SHORT: ShortExplainerSpec = {
  id: "pcie-routing",
  tag: "길 찾기",
  question: "패킷은 길을 어찌 알까?",
  scenes: [
    {
      label: "주소", title: "메모리 요청은 주소로 길을 찾는다", subtitle: "4절의 쓰기가 대표다",
      diagram: { nodes: [G_MEM, G_SW], edges: [{ from: "mem", to: "sw" }], pulses: [{ from: "mem", to: "sw", kind: "payload" }], highlight: ["mem"] },
      takeaway: "**메모리 요청**은 주소를 싣고 스위치에 닿는다",
      narration: "메모리 요청과 I/O 요청은 주소로 간다. 스위치는 그 주소를 보고 아래 어느 포트로 보낼지 정한다.",
      mentions: ["메모리 요청", "스위치"],
    },
    {
      label: "꺾기", title: "범위 안이면 아래 포트로 꺾는다", subtitle: "일반적으로 알려진 설명",
      diagram: { nodes: [G_MEM, G_SW, G_WIN], edges: [{ from: "mem", to: "sw" }, { from: "sw", to: "win" }], pulses: [{ from: "sw", to: "win", kind: "payload" }], highlight: ["win"] },
      takeaway: "주소가 **GPU 창** 범위면 스위치가 꺾는다",
      narration: "주소가 GPU 창의 범위에 들면 스위치는 그 아래 포트로 꺾는다. NIC와 GPU가 직접 주고받는 P2P의 근거이며 규격으로는 확인하지 못했다.",
      mentions: ["GPU 창", "스위치"],
    },
    {
      label: "위로", title: "어느 범위에도 안 들면 위로 올린다", subtitle: "루트 쪽으로",
      diagram: { nodes: [G_MEM, G_SW, G_WIN, G_UP], edges: [{ from: "mem", to: "sw" }, { from: "sw", to: "win", dashed: true }, { from: "sw", to: "up", dir: "none" }], highlight: ["up"] },
      takeaway: "범위를 벗어난 주소는 **위로 올림**이다",
      narration: "들어온 주소가 아래쪽 포트 어느 범위에도 안 들면 위로 올림이 된다고 알려져 있다.",
      mentions: ["위로 올림"],
    },
    {
      label: "번호", title: "완료는 보낸 이 번호를 보고 돌아간다", subtitle: "5절의 완료가 대표다",
      diagram: { nodes: [G_MEM, G_SW, G_WIN, G_UP, G_CPL, G_WHO], edges: [{ from: "mem", to: "sw" }, { from: "sw", to: "win", dashed: true }, { from: "cpl", to: "who" }], pulses: [{ from: "cpl", to: "who", kind: "payload" }], highlight: ["cpl"] },
      takeaway: "**완료**는 주소 대신 **보낸 이** 번호로 간다",
      narration: "완료를 비롯한 나머지 대부분은 보낸 이 번호로 간다. 일부 메시지만 묵시적으로 간다.",
      mentions: ["완료", "보낸 이"],
    },
  ],
};

/* rate-table */
const M_LANE = node("lane", "레인 하나", "4세대 16GT/s", 0, 0, "accent");
const M_GEN = node("gen", "세대", "속도를 정함", 1, 1);
const M_CODE = node("code", "부호화", "128/130", 0, 1);
const M_PER = node("per", "레인당", "1.969GB/s", 0, 2, "store");
const M_X16 = node("x16", "x16", "31.51GB/s", 1, 2, "accent");
const M_FLIT = node("flit", "6세대 FLIT", "256 중 242", 0, 3);
const M_SIX = node("six", "6세대 레인", "7.563GB/s", 1, 3, "store");
const M_EDGES = [{ from: "lane", to: "code" }, { from: "code", to: "per" }, { from: "per", to: "x16" }] as const;
const M_LINK = { from: "lane", to: "gen", dir: "none" } as const;

export const PCIE_LANE_MATH_SHORT: ShortExplainerSpec = {
  id: "pcie-lane-math",
  tag: "처리량 곱셈",
  question: "x16 31.51은 어디서 올까?",
  scenes: [
    {
      label: "레인", title: "세대가 레인 하나의 전송 속도를 정한다", subtitle: "4세대는 16GT/s",
      diagram: { nodes: [M_LANE, M_GEN], edges: [M_LINK], marks: [{ x: 210, y: 25, text: "x16 = 16줄", tone: "muted", anchor: "middle" }], highlight: ["lane"] },
      takeaway: "폭 x16은 **레인 하나**가 16줄이라는 뜻이다",
      narration: "링크 폭 x16은 레인이 16줄이라는 뜻이고, 레인 하나의 전송 속도는 세대가 정한다. 4세대는 16GT/s다.",
      mentions: ["레인 하나", "세대", "x16"],
    },
    {
      label: "부호화", title: "전송 비트 일부는 신호 균형에 쓴다", subtitle: "약 98.5%만 데이터",
      diagram: { nodes: [M_LANE, M_GEN, M_CODE], edges: [M_LINK, M_EDGES[0]], highlight: ["code"] },
      takeaway: "**부호화** 128/130은 약 98.5%만 데이터다",
      narration: "3~5세대의 128b/130b 부호화는 전송 비트 130개 중 128개만 데이터다. 1·2세대의 8b/10b는 80%다.",
      mentions: ["부호화"],
    },
    {
      label: "레인당", title: "8로 나누면 레인당 GB/s가 된다", subtitle: "16 × 128/130 ÷ 8",
      diagram: { nodes: [M_LANE, M_GEN, M_CODE, M_PER], edges: [M_LINK, M_EDGES[0], M_EDGES[1]], highlight: ["per"] },
      takeaway: "4세대 **레인당** 1.969GB/s다",
      narration: "레인당 처리량은 전송률 × 부호화 비율 ÷ 8이다. 4세대라면 1.969GB/s다.",
      mentions: ["레인당", "1.969GB/s"],
    },
    {
      label: "x16", title: "16줄을 곱하면 31.51이다", subtitle: "한 방향, 헤더 빼기 전",
      diagram: { nodes: [M_LANE, M_GEN, M_CODE, M_PER, M_X16], edges: [M_LINK, ...M_EDGES], highlight: ["x16"] },
      takeaway: "1.969 × 16 = **31.51GB/s**, 한 방향 천장이다",
      narration: "레인당 1.969에 16을 곱하면 x16은 31.51GB/s다. 패킷 헤더와 확인 패킷을 빼기 전의 값이다.",
      mentions: ["x16", "31.51GB/s"],
    },
    {
      label: "6세대", title: "6세대는 256바이트 덩어리를 쓴다", subtitle: "8 × 242/256",
      diagram: { nodes: [M_LANE, M_GEN, M_CODE, M_PER, M_X16, M_FLIT, M_SIX], edges: [M_LINK, ...M_EDGES, { from: "flit", to: "six" }], highlight: ["flit", "six"] },
      takeaway: "**6세대 FLIT**에서는 레인당 7.563GB/s다",
      narration: "6세대 FLIT는 256바이트 중 242바이트가 데이터와 TLP·DLLP 몫이라 6세대 레인은 7.563GB/s다. 헤더가 이미 안에 있다.",
      mentions: ["6세대 FLIT", "6세대 레인", "7.563GB/s"],
    },
  ],
};

/* diagnose */
const D_CAP = node("cap", "LnkCap", "낼 수 있는 최대", 0, 0);
const D_STA = node("sta", "LnkSta", "지금 붙은 값", 1, 1, "accent");
const D_FS = node("fs", "sysfs", "current·max", 0, 1, "store");
const D_WIRE = node("wire", "배선·케이블", "낮게 협상", 0, 2);
const D_SHARE = node("share", "나눠 씀", "위쪽 링크 하나", 1, 2);
const D_AER = node("aer", "AER 로그", "오류 세 등급", 1, 3, "warn");
const D_EDGE = { from: "cap", to: "sta", dir: "none" } as const;

export const PCIE_LINK_CHECK_SHORT: ShortExplainerSpec = {
  id: "pcie-link-check",
  tag: "링크 읽기",
  question: "낮게 붙은 걸 어찌 알까?",
  scenes: [
    {
      label: "두 줄", title: "낼 수 있는 값과 지금 값을 견준다", subtitle: "lspci -vv의 두 줄",
      diagram: { nodes: [D_CAP, D_STA], edges: [D_EDGE], highlight: ["cap", "sta"] },
      takeaway: "**LnkCap**과 **LnkSta**가 다르면 낮게 붙은 링크다",
      narration: "lspci -vv에서 LnkCap은 낼 수 있는 최대 속도와 폭이고 LnkSta는 지금 붙은 값이다.",
      mentions: ["LnkCap", "LnkSta"],
    },
    {
      label: "파일", title: "같은 값을 파일로도 읽는다", subtitle: "커널 소스에서 확인",
      diagram: { nodes: [D_CAP, D_STA, D_FS], edges: [D_EDGE, { from: "cap", to: "fs", dir: "none" }], highlight: ["fs"] },
      takeaway: "**sysfs**의 current와 max 파일로도 비교한다",
      narration: "sysfs에는 max_link_width와 current_link_width 같은 파일이 있다. 폭 파일은 숫자 하나를 돌려준다.",
      mentions: ["sysfs"],
    },
    {
      label: "배선", title: "배선이나 케이블이 모자라 낮게 붙는다", subtitle: "숫자로 바로 보인다",
      diagram: { nodes: [D_CAP, D_STA, D_FS, D_WIRE], edges: [D_EDGE, { from: "cap", to: "fs", dir: "none" }, { from: "fs", to: "wire", dir: "none" }], highlight: ["wire"] },
      takeaway: "**배선·케이블** 문제는 폭과 세대 값에 드러난다",
      narration: "슬롯은 x16 모양인데 배선이 x8이거나, 배선·케이블이 나빠 폭이나 세대가 낮게 협상된다.",
      mentions: ["배선·케이블"],
    },
    {
      label: "공유", title: "아래 장치들이 위쪽 링크를 나눠 쓴다", subtitle: "2절의 나무를 그려야 보인다",
      diagram: { nodes: [D_CAP, D_STA, D_FS, D_WIRE, D_SHARE], edges: [D_EDGE, { from: "cap", to: "fs", dir: "none" }, { from: "fs", to: "wire", dir: "none" }, { from: "wire", to: "share", dir: "none" }], highlight: ["share"] },
      takeaway: "**나눠 씀**은 링크 값만 보면 놓친다",
      narration: "스위치 아래 장치가 많으면 위쪽 링크 하나를 나눠 씀 때문에 느리다. 2절의 나무를 그려 봐야 보인다.",
      mentions: ["나눠 씀"],
    },
    {
      label: "오류", title: "수정 가능 오류는 조용히 느리게 만든다", subtitle: "오류 로그에서 찾는다",
      diagram: { nodes: [D_CAP, D_STA, D_FS, D_WIRE, D_SHARE, D_AER], edges: [D_EDGE, { from: "cap", to: "fs", dir: "none" }, { from: "fs", to: "wire", dir: "none" }, { from: "wire", to: "share", dir: "none" }], highlight: ["aer"] },
      takeaway: "**AER 로그**의 수정 가능 오류는 경고 수준에 남는다",
      narration: "AER 로그는 수정 가능, 비치명, 치명의 세 등급을 나눈다. 재전송에 가려 느려진다는 연결은 추론이며 정량 관계는 확인하지 못했다.",
      mentions: ["AER 로그"],
    },
  ],
};
