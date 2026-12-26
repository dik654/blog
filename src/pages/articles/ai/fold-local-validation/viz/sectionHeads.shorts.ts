import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/fold-local-validation의 절 머리 흐름 그림. 절 안 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 숫자는 해당 절 본문의 가정 값이다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 장면마다 상자 하나가 더 붙는다. 첫 장면은 두 상자, 마지막 장면은 네 상자다. */
function chain(boxes: readonly Box[], steps: readonly Step[]) {
  return steps.map(([label, title, subtitle, takeaway, narration], k) => {
    const nodes: ShortNode[] = boxes.slice(0, k + 2).map(([name, role], i) => ({ ...SLOTS[i], label: name, role, tone: i === k + 1 ? "accent" : "base" }));
    const edges = nodes.slice(1).map((node, i) => ({ from: SLOTS[i].id, to: node.id }));
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [SLOTS[k + 1].id] },
      takeaway,
      narration,
      mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
    };
  });
}

export const FL_OVERVIEW: ShortExplainerSpec = {
  id: "flh-overview",
  tag: "1절 앞단 누수",
  question: "정답만 가리면 될까?",
  scenes: chain(
    [["평가 값", "[8,10]"], ["전체 평균", "앞단에서 계산"], ["특징 유입", "모델 앞에 들어감"], ["적용만", "학습 평균 사용"]],
    [
      ["계산", "평균을 구할 때 평가 값이 끼어든다", "정답을 가려도 남는 길", "**평가 값**이 **전체 평균**에 들어간다", "평가 값의 정답을 가려도 전체 평균을 구하면 평가 값이 계산에 쓰인다."],
      ["유입", "평가 자료의 특징이 앞단에 들어간다", "평균과 단어 목록", "**특징 유입**이 생기면 공정한 시험이 아니다", "전체 평균처럼 자료에서 만든 수에는 특징 유입이 따른다."],
      ["해법", "학습에서 배운 수는 적용만 한다", "평가에서 다시 계산하지 않음", "**적용만** 해야 특징 유입이 막힌다", "특징 유입을 막으려면 평가에는 학습에서 만든 평균을 적용만 한다."],
    ],
  ),
};

export const FL_CONTRACT: ShortExplainerSpec = {
  id: "flh-contract",
  tag: "2절 입출력",
  question: "배우고 나서 뭘 하나?",
  scenes: chain(
    [["행 나누기", "학습과 평가"], ["중심·크기", "학습에서 계산"], ["저장 상태", "그대로 보관"], ["평가 적용", "다시 안 배움"]],
    [
      ["계산", "행을 나눈 뒤 학습 값만 읽는다", "중심과 크기를 구한다", "**행 나누기** 뒤에 **중심·크기**를 구한다", "행 나누기를 먼저 하고, 학습 쪽 값에서만 중심·크기를 계산한다."],
      ["저장", "구한 수를 상태로 남긴다", "바꾸지 않는 값", "**저장 상태**는 학습에서만 나온다", "중심·크기를 저장 상태로 두어 뒤에서 그대로 쓴다."],
      ["적용", "평가 값에는 저장한 수만 쓴다", "경계를 지킨다", "**평가 적용**은 다시 계산하지 않는다", "저장 상태를 읽어 평가 적용만 한다. 다시 구하면 경계가 바뀐다."],
    ],
  ),
};

export const FL_INSIDE: ShortExplainerSpec = {
  id: "flh-inside",
  tag: "4절 상태 연결",
  question: "무엇을 남기나?",
  scenes: chain(
    [["뺀 행", "기록해 둠"], ["평균 3 크기 1", "학습에서 만듦"], ["양쪽 적용", "같은 상태"], ["출처 기록", "행 묶음·상태"]],
    [
      ["만들기", "뺀 행을 적고 상태를 만든다", "학습 행에서만", "**뺀 행** 밖에서 **평균 3 크기 1**을 만든다", "어느 행이 뺀 행인지 기록한 뒤 남은 학습 행에서 평균 3 크기 1을 만든다."],
      ["적용", "같은 상태를 양쪽에 댄다", "학습과 평가", "**양쪽 적용**은 같은 수를 쓴다", "평균 3 크기 1을 학습에도 평가에도 쓰는 것이 양쪽 적용이다."],
      ["남기기", "예측마다 어디서 나왔는지 남긴다", "다음 묶음은 새로 만듦", "**출처 기록**이 있어야 상태를 확인한다", "양쪽 적용을 마친 예측에는 행 묶음과 저장 상태를 적는 출처 기록을 남긴다."],
    ],
  ),
};

export const FL_WHY: ShortExplainerSpec = {
  id: "flh-why",
  tag: "5절 분포 유입",
  question: "정답 없이도 새나?",
  scenes: chain(
    [["네 값", "[2,4,8,10]"], ["평균 6", "중심이 이동"], ["표현 참여", "정답은 안 읽음"], ["앞단 계산", "결측값·단어"]],
    [
      ["이동", "전체 평균은 3이 아니라 6이다", "평가 값이 높아서", "**네 값**으로 구하면 **평균 6**이다", "네 값을 모두 쓰면 중심이 3에서 평균 6으로 옮겨 간다."],
      ["참여", "시험 자료가 표현을 만드는 데 낀다", "정답 열은 안 읽었다", "**표현 참여**는 정답 없이도 일어난다", "평균 6은 평가 값이 높다는 정보를 담으니 표현 참여다."],
      ["다른 곳", "평균 말고도 같은 문제가 있다", "결측값과 단어 목록", "**앞단 계산**도 학습 쪽에서 해야 한다", "표현 참여는 앞단 계산 전체에 해당한다. 결측값 평균이나 단어 목록도 마찬가지다."],
    ],
  ),
};

export const FL_PIPE: ShortExplainerSpec = {
  id: "flh-pipeline",
  tag: "7절 계산 추적",
  question: "값이 어떻게 바뀌나?",
  scenes: chain(
    [["학습 [2,4]", "평균 3 크기 1"], ["평가 [8,10]", "빼고 나눔"], ["결과 [5,7]", "올바른 값"], ["전체 fit", "0.63과 1.26"]],
    [
      ["대입", "저장한 수를 평가 값에 대입한다", "(x−3)/1", "**학습 [2,4]**의 수를 **평가 [8,10]**에 쓴다", "학습 [2,4]에서 얻은 평균과 크기를 평가 [8,10]에 대입한다."],
      ["결과", "5와 7이 나온다", "(8−3)/1, (10−3)/1", "**결과 [5,7]**이 올바른 변환이다", "평가 [8,10]에서 3을 빼고 1로 나누면 결과 [5,7]이다."],
      ["잘못", "전체로 fit하면 숫자가 작아진다", "성능 향상이 아니다", "**전체 fit**의 작은 값은 누수의 흔적이다", "결과 [5,7]과 달리 전체 fit은 약 0.63과 1.26을 낸다. 좋아진 것이 아니다."],
    ],
  ),
};

export const FL_PAPER: ShortExplainerSpec = {
  id: "flh-paper",
  tag: "8절 공식 예제",
  question: "호출은 어떻게 다른가?",
  scenes: chain(
    [["fit_transform", "학습 [2,4]"], ["transform", "평가 [8,10]"], ["ddof=0", "크기 1"], ["Pipeline", "CV 안에서"]],
    [
      ["호출", "학습에는 fit, 평가에는 적용만", "scikit-learn 1.7.2", "**fit_transform**과 **transform**은 다르다", "학습에는 fit_transform을, 평가에는 transform만 부른다."],
      ["크기", "표본 수로 나누는 규칙을 쓴다", "√2가 아니다", "**ddof=0**이라 크기가 1이다", "transform 값 [5,7]은 ddof=0 규칙의 크기 1에서 나온다."],
      ["범위", "안에 넣은 단계만 학습 묶음에서 fit", "밖의 단어장은 못 고침", "**Pipeline** 밖의 계산은 고쳐지지 않는다", "ddof=0 규칙을 따르는 fit을 Pipeline이 묶음마다 실행한다. 밖의 단계는 고쳐 주지 않는다."],
    ],
  ),
};

export const FL_MANIFEST: ShortExplainerSpec = {
  id: "flh-manifest",
  tag: "9절 배정 기록",
  question: "어떻게 확인하나?",
  scenes: chain(
    [["평가 예측", "[8,10] 결과"], ["행·fold ID", "붙여 둠"], ["상태 검사값", "checksum"], ["배정표", "대조"]],
    [
      ["이름", "예측마다 행과 묶음 번호를 붙인다", "누구의 결과인지", "**평가 예측**에 **행·fold ID**를 붙인다", "평가 예측 하나마다 행·fold ID를 함께 적는다."],
      ["상태", "어떤 상태를 썼는지 값으로 남긴다", "학습 목록·버전", "**상태 검사값**으로 [2,4]의 상태인지 본다", "행·fold ID 옆에 상태 검사값을 두면 쓴 상태를 확인할 수 있다."],
      ["대조", "seed 대신 실제 배정을 남긴다", "순서가 바뀔 수 있다", "**배정표**로 직접 대조한다", "상태 검사값과 함께 배정표를 남기면 어느 행이 어느 학습에 갔는지 본다."],
    ],
  ),
};

export const FL_BOUNDARY: ShortExplainerSpec = {
  id: "flh-boundary",
  tag: "10절 재학습",
  question: "전체를 써도 될 때는?",
  scenes: chain(
    [["선택 끝", "최종 평가 닫힘"], ["전체 refit", "[2,4,8,10]"], ["평균 6", "정당한 상태"], ["이전 예측", "이름 바꾸지 않음"]],
    [
      ["조건", "후보를 고른 뒤에만 다시 배운다", "최종 자료는 닫아 둔다", "**선택 끝** 뒤에 **전체 refit**을 할 수 있다", "선택 끝이 되고 최종 평가 자료가 닫혀 있으면 전체 refit이 가능하다."],
      ["상태", "이때의 6은 정당하게 배운 값이다", "목적이 달라졌다", "**평균 6**은 배포용 상태다", "전체 refit의 평균 6은 학습 자료에서 정당하게 얻은 상태다."],
      ["구별", "예전 예측을 새 상태의 성능이라 부르지 않는다", "평가 단계는 따로", "**이전 예측**의 점수는 그대로 옛 상태의 것이다", "평균 6으로 바꾼 뒤에도 이전 예측은 평균 3 상태에서 나온 것이다."],
    ],
  ),
};
