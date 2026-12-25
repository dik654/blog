import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: mtls(인증서에 묶으면 연결을 맺을 때 한 번 증명). 숫자는 ../../sender-bound-tokens-dpop-mtls.tsx 머리 주석의 공유 숫자
 * (연결 하나에 요청 100건: DPoP는 서명 검증 100번, 인증서에 묶은 토큰은 연결 때 1번(해석)). 모두 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

export const MTLS_BOUND_SHORT: ShortExplainerSpec = {
  id: "sender-bound-mtls",
  tag: "인증서에 묶은 토큰",
  question: "인증서에 묶은 토큰은 요청마다 서명하지 않고 어떻게 보낸 사람을 확인할까?",
  scenes: [
    {
      label: "발급",
      title: "인증서의 지문을 토큰 안에 넣어 발급합니다",
      subtitle: "상호 TLS로 접속해 토큰을 받을 때",
      diagram: {
        nodes: [N("client", "클라이언트", "인증서와 개인키", 0, 0), N("as", "인가 서버", "지문을 토큰에 넣음", 1, 0, "accent"), N("tok", "토큰", "지문이 들어 있음", 1, 1, "store")],
        edges: [{ from: "client", to: "as" }, { from: "as", to: "tok", label: "발급" }],
        pulses: [{ from: "client", to: "as", kind: "request" }, { from: "as", to: "tok", kind: "payload", delay: 0.8 }],
        highlight: ["tok"],
      },
      takeaway: "**인가 서버**가 인증서 지문을 넣은 토큰을 발급합니다",
      narration: "클라이언트가 자기 인증서로 상호 TLS 접속을 하면, 인가 서버가 그 인증서의 SHA-256 지문을 넣은 토큰을 발급합니다.",
      mentions: ["클라이언트", "인가 서버", "토큰"],
      textOnly: ["SHA-256"],
    },
    {
      label: "연결",
      title: "연결을 맺을 때 핸드셰이크 한 번으로 증명합니다",
      subtitle: "개인키를 가졌다는 서명이 이 안에 있습니다",
      diagram: {
        nodes: [N("client", "클라이언트", "인증서와 개인키", 0, 0), N("as", "인가 서버", "지문을 토큰에 넣음", 1, 0, "muted"), N("rs", "자원 서버", "인증서 지문을 대조", 0, 1, "accent"), N("tok", "토큰", "지문이 들어 있음", 1, 1, "muted")],
        edges: [{ from: "client", to: "rs", label: "핸드셰이크" }],
        pulses: [{ from: "client", to: "rs", kind: "request" }],
        highlight: ["rs"],
      },
      takeaway: "**자원 서버**가 연결 때 받은 인증서를 토큰의 지문과 맞춥니다",
      narration: "클라이언트가 자원 서버에 연결할 때 핸드셰이크가 인증서와 개인키 소유를 증명하고, 자원 서버는 그 인증서 지문을 토큰 안의 지문과 대조합니다.",
      mentions: ["클라이언트", "자원 서버", "핸드셰이크"],
    },
    {
      label: "요청 100건",
      title: "같은 연결의 요청에는 서명을 다시 붙이지 않습니다",
      subtitle: "연결이 유지되는 동안 같은 증명을 재사용",
      diagram: {
        nodes: [N("client", "클라이언트", "요청마다 서명 없음", 0, 0), N("as", "인가 서버", "지문을 토큰에 넣음", 1, 0, "muted"), N("rs", "자원 서버", "연결 때 확인 1번", 0, 1, "accent"), N("tok", "토큰", "지문이 들어 있음", 1, 1, "muted")],
        edges: [{ from: "client", to: "rs", label: "요청 ×100" }],
        pulses: [{ from: "client", to: "rs", kind: "payload" }],
        marks: [
          { x: 144, y: 176, text: "서명 검증 1번", tone: "accent", anchor: "middle" },
          { x: 144, y: 202, text: "(DPoP는 100번)", tone: "muted", anchor: "middle" },
        ],
        highlight: ["rs"],
      },
      takeaway: "요청 100건의 확인이 **연결 때 한 번**으로 줄어듭니다",
      narration: "같은 연결로 요청 100건을 보내도 클라이언트는 요청마다 서명하지 않고, 자원 서버는 연결 때의 확인 한 번을 씁니다. 요청마다 증명을 붙이는 DPoP는 100번 검증합니다.",
      mentions: ["클라이언트", "자원 서버"],
      textOnly: ["DPoP"],
    },
    {
      label: "토큰만",
      title: "토큰만 훔친 공격자는 인증서가 없어 거부됩니다",
      subtitle: "지문이 맞는 인증서로 연결해야 합니다",
      diagram: {
        nodes: [N("client", "클라이언트", "요청마다 서명 없음", 0, 0, "muted"), N("as", "인가 서버", "지문을 토큰에 넣음", 1, 0, "muted"), N("rs", "자원 서버", "지문 불일치, 거부", 0, 1, "warn"), N("att", "공격자", "토큰만 가짐", 0, 2, "accent"), N("tok", "토큰", "지문이 들어 있음", 1, 1, "muted")],
        edges: [{ from: "att", to: "rs", label: "토큰만" }],
        pulses: [{ from: "att", to: "rs", kind: "payload" }],
        highlight: ["att"],
      },
      takeaway: "**공격자**의 인증서는 토큰의 지문과 다릅니다",
      narration: "공격자가 토큰을 훔쳐 다른 인증서로 연결하면 자원 서버가 보는 인증서 지문이 토큰 안의 지문과 달라 요청을 거부합니다.",
      mentions: ["공격자", "자원 서버"],
    },
    {
      label: "앞단 장비",
      title: "앞단 장비가 TLS를 끝내면 인증서가 사라집니다",
      subtitle: "표준이 정하지 않은 구간입니다",
      diagram: {
        nodes: [N("client", "클라이언트", "인증서로 연결", 0, 0), N("front", "앞단 장비", "TLS를 여기서 끝냄", 1, 0, "warn"), N("rs", "자원 서버", "인증서를 못 봄", 0, 1, "warn")],
        edges: [{ from: "client", to: "front" }, { from: "front", to: "rs", dashed: true }],
        pulses: [{ from: "client", to: "front", kind: "payload" }],
        highlight: ["front"],
      },
      takeaway: "**앞단 장비**가 인증서를 어떻게 전할지는 따로 설계합니다",
      narration: "앞단 장비가 TLS를 끝내면 자원 서버는 클라이언트 인증서를 직접 볼 수 없어, 장비가 그 정보를 안전하게 전하는 방법을 따로 정해야 합니다.",
      mentions: ["앞단 장비", "자원 서버", "클라이언트"],
    },
  ],
};
