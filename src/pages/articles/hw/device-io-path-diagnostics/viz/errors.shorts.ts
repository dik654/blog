import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: link-errors. 수정 가능 오류 → 경고 로그 → 카운터 → Xid 79. */

export const LINK_ERRORS_SHORT: ShortExplainerSpec = {
  id: "devio-errors",
  tag: "장치 I/O 경로 진단",
  question: "조용한 재전송은?",
  scenes: [
    {
      label: "깨짐",
      title: "선이 나쁘면 패킷을 다시 보낸다",
      subtitle: "수정 가능한 오류는 하드웨어가 고친다",
      diagram: {
        nodes: [
          { id: "wire", label: "나쁜 선", role: "패킷이 깨짐", x: C[0], y: R[0], tone: "base" },
          { id: "again", label: "재전송", role: "다시 보냄", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "wire", to: "again", dir: "forward" }],
        pulses: [{ from: "wire", to: "again", kind: "payload" }],
        marks: [{ x: 144, y: 256, text: "커널 AER 문서의 수정 가능 오류", tone: "muted", anchor: "middle" }],
        highlight: ["again"],
      },
      takeaway: "**재전송**은 기능에는 영향이 없다고 적혀 있다",
      narration: "나쁜 선에서 깨진 패킷은 다시 보내진다. 커널 AER 문서는 수정 가능한 오류를 하드웨어가 스스로 고쳐 기능에는 영향이 없다고 적는다. 재전송과의 대응은 항목별로 확인하지 못했다.",
      mentions: ["나쁜 선", "재전송"],
    },
    {
      label: "로그",
      title: "로그에는 경고로만 남는다",
      subtitle: "5초에 10건까지만 찍힌다",
      diagram: {
        nodes: [
          { id: "wire", label: "나쁜 선", role: "패킷이 깨짐", x: C[0], y: R[0], tone: "base" },
          { id: "again", label: "재전송", role: "다시 보냄", x: C[1], y: R[0], tone: "base" },
          { id: "log", label: "경고 로그", role: "5초에 10건", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "again", to: "log", dir: "forward" }],
        pulses: [{ from: "again", to: "log", kind: "request" }],
        highlight: ["log"],
      },
      takeaway: "**경고 로그**는 실제보다 적게 보인다",
      narration: "경고 로그는 로그 수준을 걸러 두면 안 보이고, 같은 종류는 장치별로 5초에 10건까지만 찍힌다. 치명 오류는 제한이 없다.",
      mentions: ["경고 로그", "5초에 10건"],
    },
    {
      label: "카운터",
      title: "횟수는 카운터에서 읽는다",
      subtitle: "같은 부하 동안 두 번",
      diagram: {
        nodes: [
          { id: "wire", label: "나쁜 선", role: "패킷이 깨짐", x: C[0], y: R[0], tone: "base" },
          { id: "again", label: "재전송", role: "다시 보냄", x: C[1], y: R[0], tone: "base" },
          { id: "log", label: "경고 로그", role: "5초에 10건", x: C[1], y: R[1], tone: "base" },
          { id: "count", label: "카운터", role: "장치별 파일", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "log", to: "count", dir: "forward" }],
        pulses: [{ from: "log", to: "count", kind: "request" }],
        highlight: ["count"],
      },
      takeaway: "**카운터**를 두 번 읽어 늘어나는지 본다",
      narration: "횟수는 aer_dev_correctable 카운터에서 읽는다. 값 하나가 아니라 같은 부하 동안 두 번 읽어 늘어나는지를 본다.",
      mentions: ["카운터"],
    },
    {
      label: "위쪽",
      title: "연결 상대의 카운터만 오를 수도",
      subtitle: "루트 포트 쪽 파일도 본다",
      diagram: {
        nodes: [
          { id: "wire", label: "나쁜 선", role: "패킷이 깨짐", x: C[0], y: R[0], tone: "base" },
          { id: "again", label: "재전송", role: "다시 보냄", x: C[1], y: R[0], tone: "base" },
          { id: "log", label: "경고 로그", role: "5초에 10건", x: C[1], y: R[1], tone: "base" },
          { id: "count", label: "카운터", role: "장치별 파일", x: C[0], y: R[1], tone: "base" },
          { id: "peer", label: "위쪽 포트", role: "같이 본다", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "count", to: "peer", dir: "forward" }],
        pulses: [{ from: "count", to: "peer", kind: "request" }],
        highlight: ["peer"],
      },
      takeaway: "**위쪽 포트**의 파일도 함께 본다",
      narration: "문제의 장치가 아니라 연결 상대의 카운터만 오를 수 있다고 문서가 적는다. 그래서 위쪽 포트의 파일도 함께 본다.",
      mentions: ["위쪽 포트", "카운터"],
    },
    {
      label: "Xid 79",
      title: "끝내 못 버티면 GPU가 사라진다",
      subtitle: "NVIDIA의 Xid 79",
      diagram: {
        nodes: [
          { id: "wire", label: "나쁜 선", role: "패킷이 깨짐", x: C[0], y: R[0], tone: "base" },
          { id: "again", label: "재전송", role: "다시 보냄", x: C[1], y: R[0], tone: "base" },
          { id: "log", label: "경고 로그", role: "5초에 10건", x: C[1], y: R[1], tone: "base" },
          { id: "count", label: "카운터", role: "장치별 파일", x: C[0], y: R[1], tone: "base" },
          { id: "peer", label: "위쪽 포트", role: "같이 본다", x: C[0], y: R[2], tone: "base" },
          { id: "xid", label: "Xid 79", role: "GPU가 사라짐", x: C[0], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "peer", to: "xid", dir: "forward" }],
        pulses: [{ from: "peer", to: "xid", kind: "request" }],
        highlight: ["xid"],
      },
      takeaway: "**Xid 79**는 버스에서 GPU가 사라진 것",
      narration: "링크가 끝내 못 버티면 드라이버가 PCIe로 GPU에 닿지 못해 Xid 79가 남는다. 흔히 링크의 하드웨어 문제이고 안내된 조치는 지원 문의다.",
      mentions: ["Xid 79", "GPU"],
    },
  ],
};
