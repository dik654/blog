import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: write-packet. 3DW 헤더 메모리 쓰기 하나(32비트 주소). 필드 값은 한 공개 튜토리얼의 예(첫 DW 0x40000001, 둘째 DW 끝 nibble 0xf)와 같은 배치로
 * 만든 설명용 예이고, Fmt/Type 비트 분해는 규격 원문을 열지 못해 쓰지 않았다.
 * 값: 첫 DW 0x40000001, 둘째 DW 0x3B00000F(보낸 이 0x3B00, 바이트 유효 0xF), 셋째 DW 주소 0xFDAFF040, 데이터 0xDEADBEEF(가정).
 */

const KIND: ShortNode = { id: "kind", label: "종류", role: "0x40 메모리 쓰기", x: C[0], y: R[0], tone: "accent" };
const LEN: ShortNode = { id: "len", label: "길이", role: "1 DW = 4바이트", x: C[1], y: R[0], tone: "base" };
const WHO: ShortNode = { id: "who", label: "보낸 이", role: "0x3B00", x: C[0], y: R[1], tone: "base" };
const BE: ShortNode = { id: "be", label: "바이트 유효", role: "1111 = 4개 다", x: C[1], y: R[1], tone: "base" };
const ADDR: ShortNode = { id: "addr", label: "주소", role: "0xFDAFF040", x: C[0], y: R[2], tone: "store" };
const DATA: ShortNode = { id: "data", label: "데이터", role: "0xDEADBEEF", x: C[1], y: R[2], tone: "store" };

export const PCIE_WRITE_PACKET_SHORT: ShortExplainerSpec = {
  id: "pcie-write-packet",
  tag: "메모리 쓰기 패킷",
  question: "4바이트를 쓰는 패킷에는 무엇이 들어 있을까?",
  scenes: [
    {
      label: "종류",
      title: "첫 칸이 이 패킷의 종류를 정합니다",
      subtitle: "메모리 쓰기 요청입니다",
      diagram: { nodes: [KIND], marks: [{ x: 144, y: 74, text: "첫 DW의 윗부분", tone: "muted", anchor: "middle" }], highlight: ["kind"] },
      takeaway: "첫 칸이 **종류**와 형식을 정합니다",
      narration: "패킷 맨 앞의 종류 칸이 이것이 메모리 쓰기 요청이라고 알립니다. 이 칸이 헤더가 몇 DW인지와 값이 붙는지도 함께 정합니다.",
      mentions: ["종류"],
    },
    {
      label: "길이",
      title: "길이 칸은 데이터가 몇 DW인지 적습니다",
      subtitle: "DW는 4바이트입니다",
      diagram: { nodes: [KIND, LEN], edges: [{ from: "kind", to: "len", dir: "none" }], marks: [{ x: 144, y: 100, text: "DW = 4바이트 한 덩이", tone: "muted", anchor: "middle" }], highlight: ["len"] },
      takeaway: "**길이**는 1 DW, 곧 4바이트입니다",
      narration: "길이 칸에는 실리는 값이 몇 DW인지 적습니다. 여기서는 1이라서 4바이트입니다.",
      mentions: ["길이"],
    },
    {
      label: "보낸 이",
      title: "보낸 이 칸에는 버스 번호가 들어 있습니다",
      subtitle: "버스 0x3B, 장치 0, 기능 0",
      diagram: { nodes: [KIND, LEN, WHO], edges: [{ from: "kind", to: "len", dir: "none" }, { from: "len", to: "who", dir: "none" }], highlight: ["who"] },
      takeaway: "**보낸 이**는 버스·장치·기능 번호입니다",
      narration: "보낸 이 칸에는 이 패킷을 낸 기능의 번호가 들어갑니다. 쓰기는 답이 오지 않아서 이 번호는 실제로는 쓰이지 않지만 칸은 반드시 채웁니다.",
      mentions: ["보낸 이"],
    },
    {
      label: "유효",
      title: "바이트 유효 칸이 네 바이트 모두 쓰라고 합니다",
      subtitle: "1111은 네 바이트 모두입니다",
      diagram: { nodes: [KIND, LEN, WHO, BE], edges: [{ from: "kind", to: "len", dir: "none" }, { from: "who", to: "be", dir: "none" }], highlight: ["be"] },
      takeaway: "**바이트 유효** 1111은 네 바이트 다 쓰라는 뜻입니다",
      narration: "바이트 유효 칸은 DW의 네 바이트 중 어느 것을 실제로 쓸지 고릅니다. 1111이면 네 바이트 모두이고, 값이 1 DW뿐일 때 마지막 DW용 칸은 0이어야 합니다.",
      mentions: ["바이트 유효"],
    },
    {
      label: "주소",
      title: "주소 칸이 어디에 쓸지 정합니다",
      subtitle: "끝 두 비트는 비워 둡니다",
      diagram: { nodes: [KIND, LEN, WHO, BE, ADDR], edges: [{ from: "kind", to: "len", dir: "none" }, { from: "who", to: "be", dir: "none" }, { from: "be", to: "addr", dir: "none" }], highlight: ["addr"] },
      takeaway: "**주소**가 패킷이 갈 곳을 정합니다",
      narration: "주소 칸이 어디에 쓸지를 정하고, 스위치들이 이 주소를 보고 길을 고릅니다. 4바이트 단위라서 주소의 끝 두 비트는 따로 싣지 않습니다.",
      mentions: ["주소"],
    },
    {
      label: "데이터",
      title: "마지막에 데이터가 실리고 답은 오지 않습니다",
      subtitle: "쓰기는 보내면 끝입니다",
      diagram: {
        nodes: [KIND, LEN, WHO, BE, ADDR, DATA],
        edges: [{ from: "kind", to: "len", dir: "none" }, { from: "who", to: "be", dir: "none" }, { from: "addr", to: "data", dir: "none" }],
        pulses: [{ from: "addr", to: "data", kind: "payload" }],
        highlight: ["data"],
      },
      takeaway: "**데이터**를 싣고, 쓰기에는 답이 없습니다",
      narration: "헤더 뒤에 데이터 4바이트가 실립니다. 메모리 쓰기는 보내면 끝이라 받았다는 답 패킷이 돌아오지 않습니다.",
      mentions: ["데이터"],
    },
  ],
};
