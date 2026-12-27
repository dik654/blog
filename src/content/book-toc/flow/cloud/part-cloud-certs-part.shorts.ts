import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(4권 2부 자격으로 빈칸 확인) 흐름. 권 층 2부 장면(C1·R1)의 확대다.
 * 본문 대응: 목차 원장의 두 장(cert-aws → cert-azure).
 */
const ZOOM = { path: ["Cloud", "운영과 자격", "자격 확인"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone });
const C1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "AWS 범위", role: "네 시험", x: C[1], y: R[0], tone });
const C2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "Azure 범위", role: "다섯 시험", x: C[1], y: R[1], tone });

export const CLOUD_PART_CERTS_PART_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-part-certs",
  tag: "2부 자격 확인",
  question: "설명 못 하는 칸은?",
  scenes: [
    {
      label: "문제",
      title: "서비스 이름은 아는데 403에서 말이 막힌다",
      subtitle: "2부의 흐름: 범위에 대 보기",
      diagram: {
        nodes: [REQ("설명이 막힘"), C1(), C2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**를 끝까지 설명할 수 있는지 본다",
      narration: "(가정) 자격증 두 개를 따고도 403의 원인을 어디부터 볼지 답하지 못한다. 변경 하나가 지난 길을 설명해 보면 그런 빈칸이 드러난다.",
      mentions: ["변경 하나", "설명"],
    },
    {
      label: "AWS",
      title: "AWS 시험 범위를 그 길에 겹쳐 본다",
      subtitle: "다음 층에서 확대: AWS 세 글",
      diagram: {
        nodes: [REQ("AWS 길로 설명"), C1("accent"), C2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**AWS 범위**의 빈칸은 직무에서 거꾸로 채운다",
      narration: "AWS 범위는 CLF-C02, SAA-C03, DVA-C03, SOA-C03 네 시험이다. 변경이 지나는 책임, 설계, 개발, 운영 가운데 답하지 못하는 칸을 골라 읽는다.",
      mentions: ["AWS 범위", "네 시험", "변경"],
    },
    {
      label: "Azure",
      title: "같은 길을 Azure 이름으로 다시 설명한다",
      subtitle: "다음 층에서 확대: Azure 네 글",
      diagram: {
        nodes: [REQ("Azure 길로 설명"), C1(), C2("accent")],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**Azure 범위**도 목표로 정한 시험만 읽으면 된다",
      narration: "Azure 범위는 AZ-900, AZ-104, AI-200, AZ-305, AZ-400 다섯 시험이다. 같은 변경을 구독, 신원, 복구, 배포의 말로 설명해 보고 막히는 칸을 채운다.",
      mentions: ["Azure 범위", "다섯 시험", "변경"],
    },
  ],
};
