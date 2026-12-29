import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(4권 2부 4장, cert-azure). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(222, 99)다.
 * 장면 i ↔ 본문 절: azure-az900-fast-study, azure-az104-fast-study, azure-ai200-fast-study, azure-architect-devops-paths (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_cert-azure_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["운영과 자격", "자격 확인", "Azure 범위"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "AZ-900 기초", role: "범위와 규칙", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "AZ-104 운영", role: "구성과 진단", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "AI-200 개발", role: "AI 백엔드", x: C[0], y: R[1], tone });
const S4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s4", label: "305·400 경로", role: "설계와 전달", x: C[0], y: R[2], tone });

export const CLOUD_CHAPTER_CERT_AZURE_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-cert-azure",
  tag: "4권 2부 4장",
  question: "Azure 시험은 무엇을 묻나?",
  scenes: [
    {
      label: "출발",
      title: "같은 일을 Azure 시험 범위에 대 본다",
      subtitle: "장의 흐름: 빈칸 찾기",
      diagram: {
        nodes: [REQ("빈칸 확인"), S1(), S2(), S3(), S4()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**를 네 갈래 시험 범위에 대 본다",
      narration: "변경 하나를 Azure의 말로 다시 본다. AZ-900 기초, AZ-104 운영, AI-200 개발, 305·400 경로 순서다.",
      mentions: ["변경 하나", "AZ-900 기초", "AZ-104 운영", "AI-200 개발", "305·400 경로"],
    },
    {
      label: "기초",
      title: "자원이 놓이는 계층과 통제를 먼저 본다",
      subtitle: "AZ-900",
      diagram: {
        nodes: [REQ("자원 20개"), S1("accent"), S2(), S3(), S4()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**AZ-900 기초**는 권고·강제·보호를 가른다",
      narration: "AZ-900 기초의 가정 사례는 두 팀의 자원 20개와 월 예산 100만원이다. 구독과 리소스 그룹에 놓고 Policy, 잠금, 태그, 비용 도구가 무엇을 하는지 가른다.",
      mentions: ["AZ-900 기초", "자원 20개"],
    },
    {
      label: "관리",
      title: "VM은 도는데 저장소에 닿지 않는다",
      subtitle: "AZ-104",
      diagram: {
        nodes: [REQ("접속 실패"), S1(), S2("accent"), S3(), S4()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**AZ-104 운영**은 첫 실패 관문을 고친다",
      narration: "AZ-104 운영은 접속 실패 한 건을 권한, 사설 끝점, DNS, NSG 차례로 좁힌다. 가정 사례의 규모는 자원 12개이고 복구 연습 목표는 30분이다.",
      mentions: ["AZ-104 운영", "접속 실패"],
    },
    {
      label: "AI 개발",
      title: "AI 요청 100건을 네 부품에 나눈다",
      subtitle: "AI-200",
      diagram: {
        nodes: [REQ("분당 100건"), S1(), S2(), S3("accent"), S4()],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**AI-200 개발**은 요청의 막힌 칸을 찾는다",
      narration: "AI-200 개발의 가정 사례는 분당 100건이다. 60건은 캐시가 답하고 40건은 벡터 검색으로 가며 느린 갱신 5건은 큐에 넘긴 뒤, 첫 실패를 추적 기록으로 찾는다.",
      mentions: ["AI-200 개발", "분당 100건"],
    },
    {
      label: "상위",
      title: "무엇을 만들지와 어떻게 내보낼지 나눈다",
      subtitle: "AZ-305와 AZ-400",
      diagram: {
        nodes: [REQ("10% 먼저"), S1(), S2(), S3(), S4("accent")],
        edges: [{ from: "s3", to: "s4" }],
        pulses: [{ from: "s3", to: "s4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s4"],
      },
      takeaway: "**305·400 경로**는 설계와 전달로 갈린다",
      narration: "305·400 경로의 가정 사례는 30분 복구와 하루 20번 배포다. 구조를 추천하는 일은 AZ-305, 10% 먼저 내보내고 지표를 본 뒤 넓히는 흐름을 짜는 일은 AZ-400이다.",
      mentions: ["305·400 경로", "10% 먼저"],
    },
  ],
};
