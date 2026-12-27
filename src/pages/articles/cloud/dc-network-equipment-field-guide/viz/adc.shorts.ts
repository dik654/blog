import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: adc. 한 공급자 rSeries r4000→r10000의 배수(L4 3.8배, TLS 4.4배, 테넌트 9배). */
const NODES: readonly ShortNode[] = [
  { id: "vip", label: "가상 주소", role: "연결을 받는다", x: C[0], y: R[0] },
  { id: "adc", label: "ADC", role: "TLS를 끝낸다", x: C[0], y: R[1], tone: "accent" },
  { id: "srv", label: "뒤쪽 서버", role: "나눠 받는다", x: C[0], y: R[2] },
  { id: "bw", label: "L4 처리량", role: "약 3.8배", x: C[1], y: R[0] },
  { id: "tls", label: "TLS 초당", role: "약 4.4배", x: C[1], y: R[1], tone: "store" },
  { id: "ten", label: "테넌트 수", role: "9배", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "vip", to: "adc" },
  { from: "adc", to: "srv" },
];

export const ADC_SHORT: ShortExplainerSpec = {
  id: "dcnet-adc-grade",
  tag: "ADC · 등급을 가르는 열",
  question: "큰 모델은 무엇이 다를까?",
  scenes: [
    {
      label: "입구",
      title: "연결을 받는 한 주소",
      subtitle: "TLS를 대신 끝낸다",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "vip", to: "adc", kind: "request" }] }),
      takeaway: "**ADC**는 가상 주소로 받아 TLS를 끝낸다",
      narration: "ADC는 가상 주소 하나로 연결을 받고 TLS를 대신 끝내 주는 장비다.",
      mentions: ["ADC", "가상 주소"],
    },
    {
      label: "분산",
      title: "뒤쪽 서버로 나눈다",
      subtitle: "부하 분산",
      diagram: grow(NODES, EDGES, 3, { pulses: [{ from: "adc", to: "srv", kind: "payload" }] }),
      takeaway: "받은 연결을 **뒤쪽 서버**에 나눈다",
      narration: "ADC가 받은 연결은 뒤쪽 서버 여러 대로 나뉘어 간다.",
      mentions: ["ADC", "뒤쪽 서버"],
    },
    {
      label: "대역",
      title: "처리량은 3.8배",
      subtitle: "50에서 190 Gbps",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "**L4 처리량**은 세 모델에서 약 3.8배다",
      narration: "한 공급자 세 모델에서 L4 처리량은 50에서 190 Gbps로 약 3.8배 늘어난다.",
      mentions: ["L4 처리량", "약 3.8배"],
    },
    {
      label: "TLS",
      title: "암호 연산은 4.4배",
      subtitle: "4만 5천에서 20만",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**TLS 초당** 처리는 약 4.4배 늘어난다",
      narration: "TLS 초당 처리는 RSA 2K 기준 4만 5천에서 20만으로 약 4.4배 늘어난다.",
      mentions: ["TLS 초당", "약 4.4배"],
    },
    {
      label: "분리",
      title: "테넌트 수는 9배",
      subtitle: "4에서 36",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "**테넌트 수**가 9배로 가장 크게 벌어진다",
      narration: "분리된 가상 장비를 뜻하는 테넌트 수는 4에서 36으로 9배라, 대역보다 분리가 큰 모델을 사는 이유일 때가 많다.",
      mentions: ["테넌트 수", "9배"],
    },
  ],
};
