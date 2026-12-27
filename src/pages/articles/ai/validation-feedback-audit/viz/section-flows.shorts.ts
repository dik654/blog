import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/validation-feedback-audit의 절 머리 흐름 그림. 숫자와 조건은 해당 절 본문의 값이다. */
type Step = readonly [box: string, role: string, title: string, takeaway: string, narration: string];

/** 구체물 아래로 상자가 놓이는 순서(지그재그). */
const SLOTS = [[C[1], R[1]], [C[0], R[2]], [C[1], R[3]], [C[0], R[3]]] as const;

/** 구체물 하나에서 시작해 장면마다 상자 하나를 잇는다. */
function scenes(subtitle: string, object: readonly [string, string], steps: readonly Step[]) {
  return steps.map(([box, , title, takeaway, narration], index) => {
    const nodes: ShortNode[] = [
      { id: "obj", label: object[0], role: object[1], x: C[0], y: R[0], tone: "store" },
      ...steps.slice(0, index + 1).map(([label, role], i): ShortNode => ({
        id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === index ? "accent" : "base",
      })),
    ];
    const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
    const last = edges[edges.length - 1];
    return {
      label: box,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [`n${index}`] },
      takeaway,
      narration,
      mentions: [box],
    };
  });
}

export const VFA_FLOW: ShortExplainerSpec = {
  id: "vfa-flow",
  tag: "2절 흐름",
  question: "무엇부터 맞추나?",
  scenes: scenes("2절 · 네 순서", ["후보 A~E", "두 점수표"], [
    ["후보 맞춤", "ID와 조건", "같은 후보부터 맞춘다", "**후보 맞춤**이 비교의 출발이다", "후보 맞춤은 두 평가에 같은 후보 ID가 있는지와 지표, 행 연결, 전처리 조건을 확인하는 일이다."],
    ["두 비교", "값과 방향", "점수와 선택 방향을 나눈다", "**두 비교**는 값과 방향을 섞지 않는다", "두 비교에서는 점수 차이와 후보끼리의 순서를 따로 본다."],
    ["변경 기록", "이유와 버전", "본 뒤 바꾼 것을 적는다", "**변경 기록**에 이유와 버전을 남긴다", "변경 기록은 결과를 보고 무엇을 바꿨는지를 남긴다."],
    ["새 자료", "바꿈에 안 씀", "마지막은 안 쓴 자료로", "**새 자료**로 마무리한다", "새 자료는 무언가를 바꾸는 데 쓰지 않은 마지막 확인 자료다."],
  ]),
};

export const VFA_INSIDE: ShortExplainerSpec = {
  id: "vfa-inside",
  tag: "4절 두 비교",
  question: "값과 방향, 뭐가 다른가?",
  scenes: scenes("4절 · 보관할 것", ["후보 A~E", "두 점수표"], [
    ["후보 기록", "점수·버전", "후보마다 조건을 붙인다", "**후보 기록**에 두 점수와 버전이 함께 있다", "후보 기록에는 내부·공개 점수, 실행 버전, 평가 조건이 붙는다."],
    ["값 차이", "A의 0.04", "한 후보의 두 평가 차이", "**값 차이**는 한 후보 안의 뺄셈이다", "값 차이는 A처럼 한 후보가 두 평가에서 받은 값의 차이다."],
    ["방향 대조", "B/C의 부호", "두 후보를 뺀 뒤 부호를 본다", "**방향 대조**는 쌍의 비교다", "방향 대조는 같은 평가 안에서 두 후보를 뺀 부호를 다른 평가와 맞춰 본다."],
    ["남은 가설", "분포 차이", "못 보는 것은 가설로 남긴다", "**남은 가설**은 증명한 것이 아니다", "남은 가설은 공개 평가 행을 볼 수 없어 직접 증명하지 못하는 분포 차이다."],
  ]),
};

export const VFA_PARITY: ShortExplainerSpec = {
  id: "vfa-parity",
  tag: "5절 행 대조",
  question: "분포 탓을 해도 되나?",
  scenes: scenes("5절 · 원인 순서", ["후보 A~E", "두 점수표"], [
    ["점수 차이", "내부·공개", "점수가 다르다는 관측에서 출발", "**점수 차이**만으로 원인을 못 정한다", "점수 차이는 출발점일 뿐 원인을 알려 주지 않는다."],
    ["행 대응", "ID와 순서", "먼저 구현을 확인한다", "**행 대응**이 어긋나면 구현부터 고친다", "행 대응과 지표 방향이 틀렸다면 분할보다 구현을 먼저 고친다."],
    ["조건 일치", "계산이 같음", "맞춰도 다를 수 있다", "**조건 일치** 뒤에도 점수는 다를 수 있다", "조건 일치를 확인한 뒤에도 점수는 다를 수 있다."],
    ["남는 원인", "구성·기간", "대상과 표본이 남는다", "**남는 원인**은 하나로 확정하지 않는다", "남는 원인은 평가 대상의 구성, 기간, 표본 흔들림이다."],
  ]),
};

export const VFA_TERMS: ShortExplainerSpec = {
  id: "vfa-terms",
  tag: "6절 이름",
  question: "세 가지의 이름은?",
  scenes: scenes("6절 · 세 이름", ["후보 A~E", "두 점수표"], [
    ["offset", "값의 차이", "같은 후보의 값 차이", "**offset**은 score offset이다", "offset은 같은 후보가 두 평가에서 받은 값의 차이, 곧 score offset이다."],
    ["agreement", "방향 일치", "후보 쌍의 방향 일치 정도", "**agreement**는 rank agreement다", "agreement는 후보 쌍의 방향이 일치하는 정도다."],
    ["adaptation", "보고 바꿈", "결과를 보고 바꾸는 일", "**adaptation**은 protocol adaptation이다", "adaptation은 외부 결과를 보고 평가 규칙이나 후보를 바꾸는 일이다."],
    ["holdout", "안 쓴 자료", "선택에 한 번도 안 쓴 자료", "**holdout**은 고치면 역할이 달라진다", "frozen holdout은 선택과 규칙 변경에 한 번도 쓰지 않은 평가 자료다."],
  ]),
};

export const VFA_ADAPT: ShortExplainerSpec = {
  id: "vfa-adapt",
  tag: "9절 적응 기록",
  question: "고친 뒤 무엇을 적나?",
  scenes: scenes("9절 · 버그를 고쳤다면", ["후보 A~E", "공개 점수"], [
    ["본 점수", "어느 제출", "무엇을 봤는지 적는다", "**본 점수**가 수정의 계기였다", "본 점수와 제출을 먼저 적는다."],
    ["의심", "행 연결", "무엇을 의심했는지", "**의심**한 것을 함께 남긴다", "의심은 B/C 방향이 뒤집힌 뒤 살펴본 행 연결 버그다."],
    ["버전 변화", "분할·지표", "무엇이 어떤 버전으로", "**버전 변화**를 전후로 잇는다", "버전 변화에는 분할·전처리·지표의 전후 버전이 들어간다."],
    ["유지 결정", "그대로·종료", "안 바꾼 결정도 남는다", "**유지 결정**도 점수의 영향을 받는다", "유지 결정이나 종료 시점에도 점수가 영향을 줄 수 있다."],
  ]),
};

export const VFA_LIMIT: ShortExplainerSpec = {
  id: "vfa-limit",
  tag: "10절 한계",
  question: "0.8이면 충분한가?",
  scenes: scenes("10절 · 보장 범위", ["후보 A~E", "0.8 일치"], [
    ["일치율 0.8", "이번 비교", "이번 다섯 후보의 값이다", "**일치율 0.8**은 기술적인 비교다", "일치율 0.8은 이번 후보와 두 평가 사이의 비교다."],
    ["보장 없음", "새 후보·기간", "다른 조건은 보장하지 않는다", "**보장 없음**: private 순서도 모른다", "보장 없음: 새 후보나 다른 기간에서 같은 값이 나온다고 할 수 없다."],
    ["규칙 고정", "점검 뒤", "점검하고 평가 규칙을 고정", "**규칙 고정** 뒤에 끝맺는 평가를 한다", "규칙 고정은 계산 오류, 행 연결, 전처리, 분포를 점검한 뒤에 한다."],
    ["마지막 평가", "안 쓴 자료", "안 쓴 기간·장소에서 잰다", "**마지막 평가**를 보고 바꾸면 또 새 자료다", "마지막 평가는 이 과정에 쓰지 않은 기간이나 장소의 자료로 한다."],
  ]),
};

export const VFA_REVIEW: ShortExplainerSpec = {
  id: "vfa-review",
  tag: "11절 확인",
  question: "드러낸 것을 답하나?",
  scenes: scenes("11절 · 확인 질문", ["후보 A~E", "두 점수표"], [
    ["일치율", "7절", "열 쌍 중 두 쌍이 뒤집히면", "**일치율**을 직접 계산해 본다", "일치율은 열 쌍 중 뒤집힌 두 쌍을 빼고 센다."],
    ["동점 쌍", "7절", "0.0005 차이는 셀까", "**동점 쌍**의 처리를 답해 본다", "동점 쌍은 허용폭 0.001 안의 쌍이다."],
    ["수정 이력", "9절", "무엇을 남겨야 하나", "**수정 이력**을 떠올려 본다", "수정 이력은 공개 점수를 보고 고친 버그에 붙인다."],
  ]),
};
