// 장면 1 overview, 장면 2 checkpoint-sources, 장면 3 weak-subjectivity, 장면 4 fetch-checkpoint, 장면 5 bootstrap-response, 장면 6 committee-branch, 장면 7 store-init, 장면 8 first-update, 장면 9 error-cases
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
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "4장 시작점"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc21",
  tag: "처음 시작",
  question: "첫 상태는 언제 생길까?",
  scenes: [
    {
      label: "첫 시도",
      title: "체크포인트 C로 초기화를 시작한다",
      subtitle: "b-17은 한 번의 초기화 시도를 가리킨다.",
      diagram: trace([["기준 블록", "시작 기준점"], ["승인한 C", "메인넷"], ["요청 b-17", "C로 조회"], ["초기 응답", "H와 K와 B"], ["헤더 대조", "C가 기준"], ["위원회 대조", "상태 루트"], ["첫 저장 상태", "S1"]]),
      takeaway: "**같은 응답**의 헤더와 위원회를 함께 쓴다.",
      narration: "요청 b-17에서 받은 초기 응답은 헤더 대조와 위원회 대조를 통과해야 첫 저장 상태 S1이 된다.",
      mentions: ["요청 b-17", "초기 응답", "헤더 대조", "위원회 대조"],
    },
    {
      label: "기준 출처",
      title: "직접 지정한 값이 없다면 어디를 볼까?",
      subtitle: "저장된 값도 없다고 가정한다.",
      diagram: trace([["기준 블록", "메인넷"], ["직접 지정", "값 없음"], ["로컬 저장", "기록 없음"], ["기본값", "출처 확인"], ["루트 C", "승인 기록"], ["응답 지연", "접속점 변경"], ["기준 유지", "C로 재시도"]]),
      takeaway: "**접속점**을 바꿔도 기준은 유지한다.",
      narration: "직접 지정한 값과 로컬 저장 기록이 없으면 기본값을 확인한다. 루트 C를 승인한 뒤에는 접속점 변경만으로 기준을 바꾸지 않는다.",
      mentions: ["직접 지정", "로컬 저장", "기본값", "루트 C"],
    },
    {
      label: "경과 일수",
      title: "86,400슬롯이 지나면 며칠일까?",
      subtitle: "한 슬롯이 12초인 네트워크의 예다.",
      diagram: trace([["기준 블록", "지난 슬롯"], ["86,400개", "12초씩"], ["경과 시간", "1036800초"], ["일수 환산", "하루 86400초"], ["12일", "14일 미만"], ["출처 확인", "별도 판단"]]),
      takeaway: "**12일**은 위원회 교체 횟수와 다르다.",
      narration: "경과 시간을 하루 86400초로 나누면 12일이다. 14일 미만이어도 출처 확인이 남는다.",
      mentions: ["경과 시간", "하루 86400초", "12일", "14일 미만"],
    },
    {
      label: "재요청",
      title: "접속점 A가 제때 응답하지 않으면 B에 같은 값을 묻는다",
      subtitle: "네트워크와 루트가 요청 기준이다.",
      diagram: trace([["기준 블록", "시도 b-17"], ["접속점 A", "C로 요청"], ["시간 초과", "응답 없음"], ["접속점 B", "다시 요청"], ["기준 C", "그대로 유지"], ["자료 수신", "형식 확인"], ["증명 검사", "이제 시작"]]),
      takeaway: "다시 요청해도 **기준 C**는 같다.",
      narration: "접속점 A에서 시간 초과가 나면 접속점 B에 기준 C로 다시 요청한다. 형식 확인을 마쳐야 증명 검사를 시작한다.",
      mentions: ["접속점 A", "시간 초과", "접속점 B", "다시 요청"],
    },
    {
      label: "세 항목",
      title: "응답에서 헤더와 위원회, 경로를 나눠 읽는다",
      subtitle: "체크포인트 파일에는 루트만 남길 수도 있다.",
      diagram: trace([["기준 블록", "응답 한 건"], ["헤더 H", "상태 루트 R"], ["위원회 K", "공개 키"], ["확인 경로 B", "이웃 값"], ["세 항목", "함께 검사"], ["실행 상태", "진행 기록"], ["메모리", "따로 측정"]]),
      takeaway: "루트 **32바이트**만으로 메모리 사용량을 알 수 없다.",
      narration: "헤더 H와 위원회 K, 확인 경로 B를 같은 응답에서 읽는다. 세 항목 외에 진행 기록도 있어 메모리는 따로 측정한다.",
      mentions: ["헤더 H", "위원회 K", "확인 경로 B", "세 항목"],
    },
    {
      label: "경로 대조",
      title: "한 응답에 두 대조 기준을 적용한다",
      subtitle: "C는 승인한 루트이고 R은 헤더의 상태 루트다.",
      diagram: trace([["기준 블록", "응답 H와 K"], ["위원회 K", "경로 B 대조"], ["상태 루트 R", "결과 기록"], ["헤더 H", "C와 대조"], ["결과 확인", "헤더부터"], ["두 조건", "모두 통과"]]),
      takeaway: "**C와 R**의 역할을 구분한다.",
      narration: "위원회 K의 경로로 상태 루트 R을 확인하고 헤더 H를 C와 대조한다. 결과 확인은 헤더부터 한다.",
      mentions: ["위원회 K", "상태 루트 R", "헤더 H", "C와 대조"],
    },
    {
      label: "저장 교체",
      title: "저장소의 첫 두 헤더는 모두 H다",
      subtitle: "다음 위원회는 아직 확정하지 않는다.",
      diagram: trace([["기준 블록", "검증 통과"], ["확정 헤더", "H로 설정"], ["잠정 헤더", "같은 H"], ["현재 위원회", "K로 설정"], ["다음 위원회", "미정"], ["보조 항목", "초기화"], ["메모리", "한 번에 교체"]]),
      takeaway: "**한 번에 교체**하는 대상은 메모리의 상태다.",
      narration: "잠정 헤더와 확정 헤더는 같은 H다. 현재 위원회는 K로 설정하고 보조 항목까지 채운 뒤 메모리에 S1을 쓴다.",
      mentions: ["확정 헤더", "잠정 헤더", "같은 H", "현재 위원회"],
    },
    {
      label: "첫 갱신",
      title: "새 슬롯을 받아도 모든 항목이 바뀌지는 않는다",
      subtitle: "첫 갱신은 S1에 저장한 위원회 K로 확인한다.",
      diagram: trace([["기준 블록", "첫 상태 S1"], ["위원회 K", "검증 기준"], ["서명 기간", "범위 확인"], ["다음 위원회", "증거 확인"], ["참여 수", "조건 대조"], ["확정 경로", "별도 확인"], ["항목별 갱신", "조건을 충족"]]),
      takeaway: "**슬롯 번호**만으로 확정 여부를 판단하지 않는다.",
      narration: "첫 상태 S1의 위원회 K로 서명 기간을 확인한다. 참여 수와 확정 경로를 각각 살펴 항목별 갱신을 결정한다.",
      mentions: ["첫 상태 S1", "위원회 K", "서명 기간", "참여 수"],
    },
    {
      label: "중단 사유",
      title: "헤더가 맞아도 위원회 경로가 다르면 멈춘다",
      subtitle: "기존 상태가 있는 경우를 가정한다.",
      diagram: trace([["기준 블록", "초기 응답"], ["경로 결과", "불일치"], ["헤더 결과", "C와 일치"], ["오류 확인", "경로 불일치"], ["검증 중단", "적용 안 함"], ["새 상태", "만들지 않음"], ["기존 상태", "그대로 유지"]]),
      takeaway: "**기존 상태**에 일부 값만 섞이지 않는다.",
      narration: "헤더 결과는 C와 일치해도 경로 불일치로 검증 중단이 필요하다. 새 상태를 만들지 않고 기존 상태를 유지한다.",
      mentions: ["불일치", "헤더 결과", "C와 일치", "경로 불일치"],
    },
  ],
};
