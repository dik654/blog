import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const TOKEN: ShortExplainerSpec = {
  id: "te10-stoken",
  tag: "토큰 요청",
  question: "누구에게 계산을 맡길까?",
  scenes: [
    {
      label: "준비",
      title: "클라이언트가 연결 정보를 준비한다",
      subtitle: "일반 영역의 급여 앱",
      diagram: trace([["급여 앱", "요청 준비"], ["컨텍스트", "연결 정보"], ["TA UUID", "대상 지정"]]),
      takeaway: "**TA UUID**는 요청을 보낼 신뢰 응용 프로그램을 가리킨다",
      narration: "급여 앱이 컨텍스트를 준비하고 TA UUID로 보안 영역의 대상 앱을 지정한다.",
      mentions: ["급여 앱", "컨텍스트", "TA UUID"],
    },
    {
      label: "접수",
      title: "보안 영역으로 요청을 보낸다",
      subtitle: "영역 전환에 성공한 경우",
      diagram: trace([["급여 앱", "세션 요청"], ["드라이버", "호출 전달"], ["SMC", "영역 전환"], ["보안 커널", "식별 정보 확인"]]),
      takeaway: "**드라이버**는 요청을 전달한다",
      narration: "급여 앱이 세션을 요청한다. 드라이버가 SMC로 요청을 보안 영역에 전달하고 보안 커널에서 식별 정보를 확인한다.",
      mentions: ["급여 앱", "드라이버", "SMC", "보안 커널"],
    },
    {
      label: "호출",
      title: "열린 세션으로 토큰 계산을 호출한다",
      subtitle: "세션과 명령은 따로 확인한다",
      diagram: trace([["세션", "호출 대상"], ["명령 ID", "토큰 계산"], ["작업 ID", "이번 요청"], ["결과 기록", "중복 확인"]]),
      takeaway: "**작업 ID**는 같은 요청을 이미 처리했는지 확인할 때 쓴다",
      narration: "세션을 열고 명령 ID로 토큰 계산을 요청한다. 작업 ID는 이번 요청을 가리킨다. 다시 요청이 오면 결과 기록을 대조한다.",
      mentions: ["세션", "명령 ID", "작업 ID", "결과 기록"],
    },
  ],
};

export const DECISION: ShortExplainerSpec = {
  id: "te10-sdecision",
  tag: "네 조건",
  question: "하나가 0이면 어떻게 될까?",
  scenes: [
    {
      label: "허용",
      title: "같은 세션과 명령에서 네 값을 구한다",
      subtitle: "모든 조건을 통과한 예",
      diagram: trace([["세션 S", "1"], ["명령 C", "1"], ["메모리 M", "1"], ["키 권한 K", "1"], ["결과 A", "1"]]),
      takeaway: "**결과 A**가 1이면 상태를 한 번 갱신한다",
      narration: "세션 S와 명령 C, 메모리 M과 키 권한 K가 모두 1이다. 결과 A가 1이므로 변경을 한 번 반영한다.",
      mentions: ["세션 S", "명령 C", "메모리 M", "키 권한 K", "결과 A"],
    },
    {
      label: "버퍼",
      title: "출력 전용 버퍼가 입력으로 표시됐다",
      subtitle: "메모리만 검사에 실패한 예",
      diagram: trace([["세션 S", "1"], ["명령 C", "1"], ["메모리 M", "0"], ["키 권한 K", "1"], ["결과 A", "0"]]),
      takeaway: "**메모리 M**의 검사에서 실패하면 상태를 바꾸지 않는다",
      narration: "세션 S와 명령 C가 맞고 키 권한 K도 있다. 하지만 메모리 M이 0이어서 결과 A도 0이다.",
      mentions: ["세션 S", "명령 C", "메모리 M", "키 권한 K", "결과 A"],
    },
    {
      label: "용도",
      title: "요청한 작업이 키의 허용 용도와 다르다",
      subtitle: "앞의 세 조건을 통과한 예",
      diagram: trace([["세션 S", "1"], ["명령 C", "1"], ["메모리 M", "1"], ["키 권한 K", "0"], ["결과 A", "0"]]),
      takeaway: "**키 권한 K**가 0인 경우도 반영하지 않는다",
      narration: "세션 S와 명령 C, 메모리 M이 1이다. 키 권한 K가 0이라 결과 A는 여전히 0이다.",
      mentions: ["세션 S", "명령 C", "메모리 M", "키 권한 K", "결과 A"],
    },
  ],
};

export const RETRY: ShortExplainerSpec = {
  id: "te10-sretry",
  tag: "저장과 복구",
  question: "같은 요청을 다시 해도 될까?",
  scenes: [
    {
      label: "만료",
      title: "예전에 쓴 세션으로 요청이 왔다",
      subtitle: "명령을 보내기 전 확인한다",
      diagram: trace([["세션", "만료"], ["호출", "거부"], ["상태 확정", "0회"]]),
      takeaway: "**세션**이 만료됐으면 명령을 실행하지 않는다",
      narration: "세션이 만료돼 호출을 거부했다. 이 요청을 반영하지 않았으므로 상태 확정은 0회다.",
      mentions: ["세션", "호출", "상태 확정"],
    },
    {
      label: "중단",
      title: "이번에는 유효한 요청을 쓰다 멈췄다",
      subtitle: "전원이 꺼진 뒤 저장소를 확인한다",
      diagram: trace([["이전 객체", "저장돼 있음"], ["새 객체", "쓰기 중"], ["재시작", "저장소 대조"], ["허용 결과", "온전한 하나"]]),
      takeaway: "**허용 결과**는 두 객체 중 하나가 온전히 보이는 경우다",
      narration: "이전 객체가 있는 자리에 새 객체를 쓰다 전원이 꺼졌다. 재시작 뒤 둘이 섞이면 실패다. 허용 결과는 어느 한쪽만 온전히 보이는 경우다.",
      mentions: ["이전 객체", "새 객체", "재시작", "허용 결과"],
    },
    {
      label: "재요청",
      title: "응답이 늦어 같은 명령이 다시 왔다",
      subtitle: "처리 완료 기록이 남은 예",
      diagram: trace([["작업 ID", "같은 요청"], ["완료 기록", "저장 확인"], ["추가 처리", "0회"]]),
      takeaway: "**완료 기록**을 대조해 같은 작업을 두 번 적용하지 않는다",
      narration: "작업 ID로 같은 요청임을 확인한다. 완료 기록에 저장이 끝났다고 남아 있으므로 추가 처리는 0회다.",
      mentions: ["작업 ID", "완료 기록", "추가 처리"],
    },
  ],
};
