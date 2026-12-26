import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: check-table. 표의 일곱 줄을 아래 구간부터 뱀 모양으로 쌓는다. 상자 역할은 확인 명령이다. */

export const CHECK_SHEET_SHORT: ShortExplainerSpec = {
  id: "devio-sheet",
  tag: "장치 I/O 경로 진단",
  question: "한 장으로 모으면?",
  scenes: [
    {
      label: "링크",
      title: "맨 아래 두 줄은 링크",
      subtitle: "폭과 오류를 따로 읽는다",
      diagram: {
        nodes: [
          { id: "w", label: "링크 폭", role: "lspci -vv", x: C[0], y: R[3], tone: "accent" },
          { id: "e", label: "링크 오류", role: "AER 카운터", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "w", to: "e", dir: "forward" }],
        pulses: [{ from: "w", to: "e", kind: "request" }],
        marks: [{ x: 144, y: 14, text: "아래에서 위로 읽는다", tone: "muted", anchor: "middle" }],
        highlight: ["w", "e"],
      },
      takeaway: "**링크 폭**과 링크 오류부터 읽는다",
      narration: "링크 폭은 lspci에서 LnkSta가 LnkCap과 같은지 보고, 링크 오류는 AER 카운터 합계가 늘지 않는지 본다.",
      mentions: ["링크 폭", "링크 오류"],
    },
    {
      label: "배치·문지기",
      title: "다음은 배치와 문지기",
      subtitle: "PIX·PXB, 그리고 Passthrough",
      diagram: {
        nodes: [
          { id: "w", label: "링크 폭", role: "lspci -vv", x: C[0], y: R[3], tone: "base" },
          { id: "e", label: "링크 오류", role: "AER 카운터", x: C[1], y: R[3], tone: "base" },
          { id: "p", label: "배치", role: "topo -m", x: C[1], y: R[2], tone: "accent" },
          { id: "g", label: "문지기", role: "dmesg·ACSCtl", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "e", to: "p", dir: "forward" }, { from: "p", to: "g", dir: "forward" }],
        pulses: [{ from: "p", to: "g", kind: "request" }],
        highlight: ["p", "g"],
      },
      takeaway: "**배치**는 PIX·PXB, 문지기는 Passthrough",
      narration: "배치는 짝 NIC가 PIX 또는 PXB인지 보고, 문지기는 Passthrough와 SrcValid-인지 본다.",
      mentions: ["배치", "문지기"],
    },
    {
      label: "GPU·NIC",
      title: "그 위는 GPU끼리, NIC와 GPU",
      subtitle: "OK와 호스트 쪽 비교",
      diagram: {
        nodes: [
          { id: "w", label: "링크 폭", role: "lspci -vv", x: C[0], y: R[3], tone: "base" },
          { id: "e", label: "링크 오류", role: "AER 카운터", x: C[1], y: R[3], tone: "base" },
          { id: "p", label: "배치", role: "topo -m", x: C[1], y: R[2], tone: "base" },
          { id: "g", label: "문지기", role: "dmesg·ACSCtl", x: C[0], y: R[2], tone: "base" },
          { id: "gg", label: "GPU 사이", role: "topo -p2p p", x: C[0], y: R[1], tone: "accent" },
          { id: "ng", label: "NIC와 GPU", role: "ib_write_bw", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "g", to: "gg", dir: "forward" }, { from: "gg", to: "ng", dir: "forward" }],
        pulses: [{ from: "gg", to: "ng", kind: "request" }],
        highlight: ["gg", "ng"],
      },
      takeaway: "**GPU 사이**와 NIC와 GPU는 직접 재 본다",
      narration: "GPU 사이는 OK와 Test passed를, NIC와 GPU는 호스트 쪽과 비슷한 대역폭을 정상으로 본다.",
      mentions: ["GPU 사이", "NIC와 GPU"],
    },
    {
      label: "라이브러리",
      title: "맨 위는 라이브러리의 선택",
      subtitle: "via NET/IB/…/GDRDMA",
      diagram: {
        nodes: [
          { id: "w", label: "링크 폭", role: "lspci -vv", x: C[0], y: R[3], tone: "base" },
          { id: "e", label: "링크 오류", role: "AER 카운터", x: C[1], y: R[3], tone: "base" },
          { id: "p", label: "배치", role: "topo -m", x: C[1], y: R[2], tone: "base" },
          { id: "g", label: "문지기", role: "dmesg·ACSCtl", x: C[0], y: R[2], tone: "base" },
          { id: "gg", label: "GPU 사이", role: "topo -p2p p", x: C[0], y: R[1], tone: "base" },
          { id: "ng", label: "NIC와 GPU", role: "ib_write_bw", x: C[1], y: R[1], tone: "base" },
          { id: "lib", label: "라이브러리", role: "IB·GDRDMA", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "ng", to: "lib", dir: "forward" }],
        pulses: [{ from: "ng", to: "lib", kind: "request" }],
        highlight: ["lib"],
      },
      takeaway: "**라이브러리**는 로그의 GDRDMA까지 본다",
      narration: "라이브러리의 정상은 로그가 via NET/IB/…/GDRDMA인 것이다. 소켓 전송이면 아래 확인이 맞아도 직접 길을 쓰지 않는다.",
      mentions: ["라이브러리", "GDRDMA"],
    },
  ],
};
