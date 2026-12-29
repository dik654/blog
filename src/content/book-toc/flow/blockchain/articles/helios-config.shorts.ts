// 장면 1 overview, 장면 2 network-config, 장면 3 client-init, 장면 4 persistence, 장면 5 decision, 장면 6 self-check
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
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "5장 응답 확인"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc27",
  tag: "조회 설정",
  question: "포트가 열리면 준비됐을까?",
  scenes: [
    {
      label: "선택",
      title: "run-17의 포트를 한 값으로 정한다",
      subtitle: "[O] 헬리오스 0.12.0에서 같은 항목을 합칠 때",
      diagram: trace([["조회할 값", "요청한 주소"], ["기본 포트", "8,545"], ["설정 파일", "9,545"], ["명령줄", "10,545"], ["최종 포트", "10,545"], ["선택 출처", "CLI"]]),
      takeaway: "**10,545**가 남는다. 출처 기록은 운영 제안이다.",
      narration: "기본 포트 8,545를 설정 파일이 9,545로 바꾸고 명령줄이 10,545로 덮는다. 최종 포트와 선택 출처를 함께 남기자는 제안이다.",
      mentions: ["기본 포트", "8,545", "설정 파일", "9,545"],
    },
    {
      label: "점검",
      title: "합의와 실행에 쓸 두 주소를 나눈다",
      subtitle: "[A] 네트워크 설정에 맞춰 배포 전에 확인",
      diagram: trace([["조회할 값", "요청한 주소"], ["네트워크", "메인넷"], ["체인 ID", "1"], ["합의 주소", "최초 루트"], ["초기 자료", "합의 RPC"], ["실행 주소", "블록과 증명"], ["사전 점검", "두 곳 확인"]]),
      takeaway: "**두 곳** 모두 같은 체인의 필요한 기능을 제공해야 한다.",
      narration: "메인넷을 고르면 체인 ID는 1이다. 합의 주소에서는 최초 루트와 초기 자료를, 실행 주소에서는 블록과 증명을 확인한다.",
      mentions: ["메인넷", "체인 ID", "합의 주소", "최초 루트"],
    },
    {
      label: "준비",
      title: "포트가 먼저 열리면 어디서 기다릴까?",
      subtitle: "[O] 내부 상태와 [A] 배포 판정을 구분한다",
      diagram: trace([["조회할 값", "요청한 주소"], ["포트", "10,545"], ["소켓", "열림"], ["합의 상태", "동기화 중"], ["초기 블록", "확보"], ["대표 조회", "증명 확인"], ["준비 판정", "요청 허용"]]),
      takeaway: "**소켓**이 열려도 동기화가 끝났는지 확인한다.",
      narration: "소켓이 열렸는데 합의 상태는 동기화 중일 수 있다. 초기 블록을 받고 대표 조회까지 통과한 뒤 요청을 허용하는 것이 제안이다.",
      mentions: ["소켓", "합의 상태", "동기화 중", "초기 블록"],
    },
    {
      label: "복구",
      title: "파일에 12바이트만 남았다면?",
      subtitle: "[O] 직접 지정한 체크포인트가 없는 별도 예",
      diagram: trace([["조회할 값", "요청한 주소"], ["직접 지정", "없음"], ["파일 길이", "12바이트"], ["필요 길이", "32바이트"], ["읽은 결과", "길이 불일치"], ["네트워크", "기본값"]]),
      takeaway: "**12바이트**를 읽었다면 네트워크 기본값을 선택할 수 있다.",
      narration: "직접 지정한 값이 없고 파일 길이가 12바이트여서 필요 길이 32바이트에 못 미친다. 기본값을 써도 출처와 나이는 따로 확인한다.",
      mentions: ["직접 지정", "파일 길이", "12바이트", "필요 길이"],
    },
    {
      label: "판단",
      title: "후보의 체인이 다르면 이전 버전을 유지한다",
      subtitle: "[A] 운영에서 확인할 복구 사례",
      diagram: trace([["조회할 값", "요청한 주소"], ["배포 후보", "새 버전"], ["체인 검사", "불일치"], ["서비스 편입", "보류"], ["이전 버전", "유지"], ["백업", "복원"], ["다시 확인", "대표 요청"]]),
      takeaway: "**불일치**가 나오면 새 후보로 요청을 돌리지 않는다.",
      narration: "배포 후보가 체인 검사에서 불일치하면 서비스 편입을 보류한다. 이전 버전을 유지하고 백업을 복원한 뒤 대표 요청을 다시 확인한다.",
      mentions: ["배포 후보", "체인 검사", "불일치", "서비스 편입"],
    },
    {
      label: "기록",
      title: "어느 배포본이 응답했는지 남긴다",
      subtitle: "[A] run-17의 제안 기록",
      diagram: trace([["조회할 값", "요청한 주소"], ["실행 번호", "run-17"], ["선택한 포트", "10,545"], ["기준 루트", "C17"], ["대표 요청", "검사 성공"], ["서비스", "편입"], ["응답 출처", "같은 배포본"]]),
      takeaway: "**응답 출처**를 확인하려면 설정과 검사 기록을 함께 남긴다.",
      narration: "run-17의 선택한 포트와 기준 루트 C17을 기록한다. 같은 배포본에서 대표 요청을 확인하고 응답 출처를 남긴다.",
      mentions: ["run-17", "선택한 포트", "기준 루트", "C17"],
    },
  ],
};
