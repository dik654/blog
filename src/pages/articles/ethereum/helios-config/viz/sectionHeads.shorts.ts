import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells2 = [["조회할 값", "요청한 주소"], ["네트워크", "메인넷"], ["체인 ID", "1"], ["합의 주소", "최초 루트"], ["초기 자료", "합의 RPC"], ["실행 주소", "블록과 증명"], ["사전 점검", "두 곳 확인"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc27-s2",
  tag: "점검",
  question: "어느 서버에서 확인할까?",
  scenes: [
    {
      label: "합의 주소",
      title: "메인넷 설정을 읽는다",
      subtitle: "[A] 네트워크 설정에 맞춰 배포 전에 확인",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**체인 ID**와 최초 루트가 함께 맞아야 한다.",
      narration: "메인넷의 체인 ID는 1이다. 합의 주소에서 최초 루트를 확인한다.",
      mentions: ["메인넷", "체인 ID", "합의 주소", "최초 루트"],
    },
    {
      label: "실행 주소",
      title: "조회 역할을 나눈다",
      subtitle: "[A] 네트워크 설정에 맞춰 배포 전에 확인",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**합의 RPC**와 실행 RPC에서 받는 자료가 다르다.",
      narration: "합의 RPC에서 초기 자료를 받고 실행 주소에서는 블록과 증명을 확인한다.",
      mentions: ["초기 자료", "합의 RPC", "실행 주소", "블록과 증명"],
    },
    {
      label: "사전 점검",
      title: "두 접속점을 대조한다",
      subtitle: "[A] 네트워크 설정에 맞춰 배포 전에 확인",
      diagram: trace(cells2),
      takeaway: "**사전 점검**은 운영 제안이다.",
      narration: "사전 점검에서 두 곳의 체인과 기능을 각각 확인한다. 한 곳만 응답해도 다른 곳의 역할이 남는다.",
      mentions: ["사전 점검"],
    },
  ],
};

const cells5 = [["조회할 값", "요청한 주소"], ["배포 후보", "새 버전"], ["체인 검사", "불일치"], ["서비스 편입", "보류"], ["이전 버전", "유지"], ["백업", "복원"], ["다시 확인", "대표 요청"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc27-s5",
  tag: "판단",
  question: "불일치하면 어떻게 할까?",
  scenes: [
    {
      label: "서비스 편입",
      title: "새 버전의 체인을 확인한다",
      subtitle: "[A] 운영에서 확인할 복구 사례",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "체인이 다르면 **보류**한다.",
      narration: "배포 후보가 체인 검사에서 불일치하면 서비스 편입을 보류한다.",
      mentions: ["배포 후보", "체인 검사", "불일치", "서비스 편입"],
    },
    {
      label: "백업",
      title: "이전 버전으로 되돌린다",
      subtitle: "[A] 운영에서 확인할 복구 사례",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**백업**에는 이전 실행 파일과 설정, 체크포인트가 필요하다.",
      narration: "이전 버전을 유지하고 검증해 둔 백업을 복원한다.",
      mentions: ["이전 버전", "유지", "백업", "복원"],
    },
    {
      label: "다시 확인",
      title: "같은 점검을 다시 한다",
      subtitle: "[A] 운영에서 확인할 복구 사례",
      diagram: trace(cells5),
      takeaway: "**대표 요청**을 다시 확인한다.",
      narration: "복원한 뒤 대표 요청을 다시 확인한다. 모든 실패 사례의 결과가 같아야 시작 시간도 비교한다.",
      mentions: ["복원", "다시 확인", "대표 요청"],
    },
  ],
};

const cells6 = [["조회할 값", "요청한 주소"], ["실행 번호", "run-17"], ["선택한 포트", "10,545"], ["기준 루트", "C17"], ["대표 요청", "검사 성공"], ["서비스", "편입"], ["응답 출처", "같은 배포본"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc27-s6",
  tag: "기록",
  question: "무엇을 기록할까?",
  scenes: [
    {
      label: "기준 루트",
      title: "선택한 설정을 적는다",
      subtitle: "[A] run-17의 제안 기록",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**run-17**의 포트와 출처를 남긴다.",
      narration: "실행 번호 run-17에 선택한 포트 10,545와 기준 루트 C17을 적는다.",
      mentions: ["실행 번호", "run-17", "선택한 포트", "10,545"],
    },
    {
      label: "서비스",
      title: "준비 여부를 기록한다",
      subtitle: "[A] run-17의 제안 기록",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**대표 요청**의 검사 결과도 남긴다.",
      narration: "대표 요청의 검사 성공과 서비스 편입 시각을 같은 실행 기록에 적는다.",
      mentions: ["대표 요청", "검사 성공", "서비스", "편입"],
    },
    {
      label: "응답 출처",
      title: "응답을 어디서 받았는지 본다",
      subtitle: "[A] run-17의 제안 기록",
      diagram: trace(cells6),
      takeaway: "**응답 출처**는 실행 기록으로 구분한다.",
      narration: "응답 출처가 같은 배포본인지 판단하려면 설정과 검사 결과가 연결돼야 한다.",
      mentions: ["응답 출처", "같은 배포본"],
    },
  ],
};
