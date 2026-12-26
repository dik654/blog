/**
 * 절 머리 작은 흐름 그림: ai/architecture-decision-records. 본문 대응: #overview, #black-box, #small-case, #why-record, #drivers, #source-template, #decision-limits.
 * 장면은 상자를 한두 개씩 더한다. 숫자는 본문의 값(설명용 가정)만 쓴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, count: number, takeaway: string, narration: string, mentions: readonly string[]];

/** 모든 상자를 흐리게 깔고 앞에서부터 count개를 켜서 한 줄로 잇는다. */
function scenes(boxes: readonly Box[], steps: readonly Step[]): ShortExplainerSpec["scenes"] {
  return steps.map(([label, title, subtitle, count, takeaway, narration, mentions]) => {
    const nodes = boxes.map(([name, role], i) => ({ id: `n${i}`, label: name, role, ...SLOTS[i], tone: i === count - 1 ? ("accent" as const) : i < count ? ("base" as const) : ("muted" as const) }));
    const edges = nodes.slice(1, count).map((node, i) => ({ from: `n${i}`, to: node.id }));
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "request" as const }], highlight: [`n${count - 1}`] },
      takeaway,
      narration,
      mentions,
    };
  });
}

export const ADR_PURPOSE: ShortExplainerSpec = {
  id: "adr-purpose",
  tag: "ADR 배경",
  question: "왜 나눴을까?",
  scenes: scenes([["작은 파일", "여러 개"], ["새 담당자", "합치고 싶다"], ["사라진 이유", "코드엔 없음"], ["남긴 기록", "조건과 비용"], ["다시 판단", "조건 변화"]], [
    ["설정 파일", "같은 모양의 파일이 여러 개다", "코드만 보면", 2, "**새 담당자**는 작은 파일을 합치고 싶어진다", "새 담당자가 설정 파일을 열었더니 작은 파일이 여러 개다. 하나로 합치면 깔끔해 보인다.", ["새 담당자", "작은 파일"]],
    ["이유", "나눈 이유는 코드에 없다", "같은 문제의 반복", 3, "**사라진 이유**를 모르면 문제를 다시 만든다", "당시 무엇을 막으려 했는지는 코드만 봐서는 알기 어렵다. 이 사라진 이유를 모르면 같은 문제가 다시 생긴다.", ["사라진 이유"]],
    ["기록", "조건과 비용을 남겨 둔다", "나중의 재판단", 5, "**남긴 기록**이 있어야 다시 판단할 수 있다", "선택할 때의 조건, 대안, 비용을 남긴 기록이 있으면 조건이 바뀌었을 때 다시 판단할 수 있다.", ["남긴 기록", "다시 판단"]],
  ]),
};

export const ADR_FLOW: ShortExplainerSpec = {
  id: "adr-flow",
  tag: "ADR 순서",
  question: "기록은 어떻게 남나?",
  scenes: scenes([["문제·제약", "먼저 적는다"], ["대안 비교", "같은 기준"], ["선택", "하나를 고름"], ["후속 비용", "해야 할 일"], ["확인 상태", "채택≠이전"]], [
    ["조건", "문제와 조건에서 시작한다", "결론보다 먼저", 2, "**대안 비교**는 같은 기준으로 한다", "해결할 문제·제약을 먼저 적고, 가능한 대안을 같은 기준으로 견주는 대안 비교를 한다.", ["문제·제약", "대안 비교"]],
    ["선택", "선택에는 일이 따라붙는다", "고른 뒤의 몫", 4, "**선택**과 **후속 비용**을 함께 적는다", "하나를 선택하면 앞으로 해야 할 일이 생긴다. 선택 옆에 후속 비용을 붙여야 다음 담당자가 근거와 함께 읽는다.", ["선택", "후속 비용"]],
    ["상태", "채택과 이전은 다른 시점이다", "어디까지 확인했나", 5, "**확인 상태**를 기록에 남긴다", "결정을 채택한 시점과 실제 데이터를 옮긴 시점은 다르다. 어디까지 확인했는지를 확인 상태로 남긴다.", ["확인 상태"]],
  ]),
};

export const ADR_CASE: ShortExplainerSpec = {
  id: "adr-case",
  tag: "복구 사례",
  question: "A 하나만 되돌리려면?",
  scenes: scenes([["프로필 200", "파일 1개"], ["A만 손상", "잘못된 변경"], ["전체가 단위", "199개도 관련"], ["세 대안", "1·200·DB"], ["조건", "작업자 1개"]], [
    ["손상", "잘못 바뀐 것은 A 하나다", "파일은 하나", 2, "**A만 손상**됐는데 파일은 하나다", "프로필 200의 설정이 파일 하나에 있고, 그중 A만 손상됐다. 설명용 가정이다.", ["A만 손상", "프로필 200"]],
    ["단위", "복구 단위가 전체다", "A만 되돌리기 어렵다", 3, "**전체가 단위**라 A만 되돌리기가 복잡하다", "복구 파일의 단위가 전체라서 나머지 199개를 건드리지 않고 A만 되돌리는 절차가 복잡해진다. 전체가 단위라는 뜻이다.", ["전체가 단위", "199개"]],
    ["대안", "세 대안과 지금의 조건", "무엇을 고를까", 5, "**세 대안**을 **조건** 아래에서 검토한다", "파일 1개, 프로필별 파일 200개, 데이터베이스의 세 대안이 있다. 조건은 작업자 1개에 새 데이터베이스를 운영할 시간이 없다는 것이다.", ["세 대안", "조건", "작업자 1개"]],
  ]),
};

export const ADR_WHY: ShortExplainerSpec = {
  id: "adr-why",
  tag: "결론만 남기면",
  question: "한 줄로 충분할까?",
  scenes: scenes([["결론 한 줄", "프로필별 파일"], ["빠진 조건", "작업자 1개"], ["작업자 증가", "같은 프로필"], ["다른 잣대", "편의·유행"], ["같은 기준", "근거를 남김"]], [
    ["한 줄", "한 줄에는 조건이 없다", "결론만 남으면", 2, "**결론 한 줄**에는 **빠진 조건**이 있다", "“프로필별 파일 사용”이라는 결론 한 줄에는 작업자 1개라는 빠진 조건이 보이지 않는다.", ["결론 한 줄", "빠진 조건"]],
    ["변화", "작업자가 늘면 다시 볼 일", "조건이 바뀌면", 3, "**작업자 증가** 뒤에는 다시 판단해야 한다", "나중에 여러 작업자가 같은 프로필을 고치는 작업자 증가가 오면 처음의 선택을 그대로 둬도 되는지 따져야 한다.", ["작업자 증가"]],
    ["잣대", "잣대가 다르면 설명이 안 된다", "비교의 조건", 5, "**같은 기준**이 있어야 선택을 설명한다", "한쪽은 편의, 다른 쪽은 유행만 보는 다른 잣대로는 선택을 설명할 수 없다. 같은 기준과 근거를 남겨야 한다.", ["다른 잣대", "같은 기준"]],
  ]),
};

export const ADR_DRIVERS: ShortExplainerSpec = {
  id: "adr-drivers",
  tag: "ADR-005",
  question: "무엇으로 비교할까?",
  scenes: scenes([["네 질문", "모두에게 같이"], ["전체 파일", "병합 필요"], ["분리 파일", "A만 대상"], ["데이터베이스", "설계에 달림"], ["ADR-005", "분리 채택"], ["남는 과제", "원자성"]], [
    ["질문", "세 대안에 같은 것을 묻는다", "복구·쓰기·이전·운영", 3, "**네 질문**을 **전체 파일**과 **분리 파일**에 묻는다", "네 질문은 복구, 쓰기 조정, 이전, 운영이다. 전체 파일은 병합이 필요하고 분리 파일은 A만 대상으로 삼지만 파일이 늘어난다.", ["네 질문", "전체 파일", "분리 파일"]],
    ["DB", "데이터베이스는 설계에 달렸다", "설치만으론 부족", 4, "**데이터베이스**는 설치만으로 요구를 채우지 않는다", "데이터베이스는 제품과 설계에 따라 갱신·복구를 줄 수 있다. 설치했다는 사실만으로는 요구가 채워지지 않아 운영·이전 절차를 견준다.", ["데이터베이스"]],
    ["채택", "분리 파일을 고르고 남긴다", "작업자 1개, 운영 제약", 6, "**ADR-005**에는 **남는 과제**도 적는다", "작업자 1개와 운영 시간을 근거로 ADR-005는 분리 파일을 채택한다. 여러 프로필 동시 변경의 원자성은 남는 과제다.", ["ADR-005", "남는 과제", "분리 파일"]],
  ]),
};

export const ADR_FIELDS: ShortExplainerSpec = {
  id: "adr-fields",
  tag: "원문 다섯 필드",
  question: "어느 칸에 무엇을?",
  scenes: scenes([["Title", "ADR-005"], ["Context", "200개·1명"], ["Decision", "분리 파일"], ["Status", "accepted"], ["Consequences", "비용과 과제"], ["Options", "이 글의 확장"]], [
    ["앞 칸", "이름과 배경을 먼저 채운다", "Title과 Context", 2, "**Title** 다음에 **Context**를 채운다", "Title은 ADR-005 프로필별 저장이고, Context에는 200개 설정, A만 복구, 작업자 1개, 운영 제약을 넣는다.", ["Title", "Context", "ADR-005"]],
    ["선택", "선택과 상태를 따로 적는다", "Decision과 Status", 4, "**Decision**과 **Status**는 다른 칸이다", "Decision에는 선택한 분리 파일을, Status에는 accepted를 적는다.", ["Decision", "Status"]],
    ["비용", "다섯 번째 칸은 비용이다", "비교 절은 확장", 6, "**Consequences**까지가 원문의 다섯 필드다", "Consequences에는 파일 수 증가와 복구·이전·쓰기 조정 과제를 넣는다. Options 절은 원문이 아니라 이 글의 확장이다.", ["Consequences", "Options"]],
  ]),
};

export const ADR_LIMITS: ShortExplainerSpec = {
  id: "adr-limits",
  tag: "채택과 확인",
  question: "합의면 끝일까?",
  scenes: scenes([["합의", "accepted"], ["이전 확인", "개수와 내용"], ["A 복구", "결과 확인"], ["중단 상태", "파일 확인"], ["증거 연결", "실행·위치"]], [
    ["합의", "합의는 데이터를 옮기지 않는다", "확인은 별도", 2, "**합의** 뒤에도 **이전 확인**이 남는다", "결정에 합의해도 데이터 200개가 안전하게 옮겨진 것은 아니다. 이전 확인으로 개수와 내용을 따로 본다.", ["합의", "이전 확인"]],
    ["복구", "복구와 중단도 확인한다", "세 가지 점검", 4, "**A 복구**와 **중단 상태**를 확인한다", "A만 복구한 결과를 보는 A 복구 확인과, 저장이 중단됐을 때의 중단 상태 확인이 따로 있다.", ["A 복구", "중단 상태"]],
    ["연결", "확인한 실행을 기록에 건다", "추정은 표시", 5, "**증거 연결**로 검증을 남긴다", "검증한 실행과 배포 위치를 기록에 잇는 증거 연결을 남긴다. 과거를 복원할 때는 사실과 추정을 나눈다.", ["증거 연결"]],
  ]),
};
