/**
 * 절 머리 흐름 그림(본문 대응: 각 export 이름의 절). 숫자는 본문에 있는 값만 쓴다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const CELLS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

/** 상자를 뱀 모양으로 놓고 앞에서부터 shown개를 잇는다. 아직 안 온 칸은 흐리다. hot은 이번 장면에서 켜는 상자다. */
function draw(items: readonly (readonly [string, string])[], shown: number, hot: number, role?: string) {
  const nodes = items.map(([label, base], i): ShortNode => ({
    id: `n${i}`,
    label,
    role: i === hot && role ? role : base,
    x: C[CELLS[i][0]],
    y: R[CELLS[i][1]],
    tone: i === hot ? "accent" : i < shown ? "base" : "muted",
  }));
  const edges: ShortEdge[] = nodes.slice(1, shown).map((node, i) => ({ from: `n${i}`, to: node.id }));
  const last = edges[hot - 1];
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [`n${hot}`] };
}

const GOLDEN_HEAD_SHORT_ITEMS = [["example", "입력과 기대"], ["golden set", "사람이 검수"], ["coverage", "범주별 분포"], ["빈 범주", "실패 안 보임"]] as const;

export const GOLDEN_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-golden",
  tag: "표본의 층",
  question: "golden set이란?",
  scenes: [
    {
      label: "단위",
      title: "입력과 기대 출력 한 쌍",
      subtitle: "test case",
      diagram: draw(GOLDEN_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**example**이 가장 작은 단위다",
      narration: "example 하나는 입력과 기대 출력 한 쌍이다.",
      mentions: ["example", "입력과 기대"],
    },
    {
      label: "검수",
      title: "사람이 정답을 확인한다",
      subtitle: "핵심 부분집합",
      diagram: draw(GOLDEN_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**golden set**은 검수한 부분이다",
      narration: "golden set은 평가 데이터 가운데 사람이 검수한 핵심이다.",
      mentions: ["golden set", "사람이 검수"],
    },
    {
      label: "분포",
      title: "범주마다 얼마나 담았나",
      subtitle: "coverage",
      diagram: draw(GOLDEN_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**coverage**를 따로 확인한다",
      narration: "coverage는 카테고리·언어·길이 같은 범주별 분포를 본다.",
      mentions: ["coverage", "범주별 분포"],
    },
    {
      label: "공백",
      title: "빠진 곳의 실패는 안 보인다",
      subtitle: "개수는 답이 아니다",
      diagram: draw(GOLDEN_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**빈 범주**는 개수로 메워지지 않는다",
      narration: "빈 범주가 있으면 표본을 200개 모아도 거기서는 실패 안 보임, 곧 실패가 드러나지 않는다.",
      mentions: ["빈 범주", "실패 안 보임"],
    },
  ],
};

const EDGE_HEAD_SHORT_ITEMS = [["평범 180개", "실패 6%"], ["edge 20개", "실패 40%"], ["OOD", "분포 밖"], ["비율", "10% 안팎"]] as const;

export const EDGE_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-edge",
  tag: "드문 입력",
  question: "무엇을 섞어 넣나?",
  scenes: [
    {
      label: "평범",
      title: "평범한 입력만으로는 6%다",
      subtitle: "가정한 표본",
      diagram: draw(EDGE_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**평범 180개**는 낙관적으로 보인다",
      narration: "평범 180개의 실패 6%는 설명용 가정이다.",
      mentions: ["평범 180개", "실패 6%"],
    },
    {
      label: "경계",
      title: "드문 입력은 실패가 몰린다",
      subtitle: "edge·adversarial",
      diagram: draw(EDGE_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**edge 20개**에서 실패가 드러난다",
      narration: "edge 20개의 실패 40%도 가정이다.",
      mentions: ["edge 20개", "실패 40%"],
    },
    {
      label: "분포 밖",
      title: "학습에 없던 분포도 넣는다",
      subtitle: "distribution shift",
      diagram: draw(EDGE_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**OOD**는 분포 차이를 잰다",
      narration: "OOD 평가는 학습과 golden set의 분포 밖 입력을 본다.",
      mentions: ["OOD", "분포 밖"],
    },
    {
      label: "상한",
      title: "너무 많으면 대표성을 잃는다",
      subtitle: "나머지는 대표 분포",
      diagram: draw(EDGE_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**비율**은 10% 안팎으로 둔다",
      narration: "비율을 10% 안팎으로 두고 나머지는 운영 분포를 따른다.",
      mentions: ["비율", "10% 안팎"],
    },
  ],
};

const SLICE_HEAD_SHORT_ITEMS = [["전체 평균", "90% 근처"], ["slice", "언어별"], ["실패 slice", "72%"], ["회귀 검사", "이전과 비교"]] as const;

export const SLICE_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-slice",
  tag: "조각 평가",
  question: "평균이 숨기는 것은?",
  scenes: [
    {
      label: "평균",
      title: "전체 평균은 좋아 보인다",
      subtitle: "한 줄의 숫자",
      diagram: draw(SLICE_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**전체 평균**만으로는 부족하다",
      narration: "전체 평균은 90% 근처다(가정).",
      mentions: ["전체 평균", "90% 근처"],
    },
    {
      label: "분해",
      title: "축으로 나눠 따로 잰다",
      subtitle: "slice-based",
      diagram: draw(SLICE_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**slice**로 나누면 편차가 보인다",
      narration: "slice는 언어별·길이별 조각이다.",
      mentions: ["slice", "언어별"],
    },
    {
      label: "실패",
      title: "유난히 나쁜 조각이 있다",
      subtitle: "failure slice",
      diagram: draw(SLICE_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**실패 slice**는 72%다",
      narration: "실패 slice는 자원이 적은 언어의 72%다.",
      mentions: ["실패 slice", "72%"],
    },
    {
      label: "재확인",
      title: "다음 버전에서 다시 잰다",
      subtitle: "regression test",
      diagram: draw(SLICE_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**회귀 검사**로 되돌아감을 막는다",
      narration: "회귀 검사는 같은 slice를 이전과 비교해 다시 잰다.",
      mentions: ["회귀 검사", "이전과 비교"],
    },
  ],
};

const PIPE_HEAD_SHORT_ITEMS = [["golden set", "고정 입력"], ["harness", "채점 코드"], ["CI", "변경마다"], ["두 단계", "부분·전체"]] as const;

export const PIPE_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-pipe",
  tag: "자동 채점",
  question: "채점을 누가 돌리나?",
  scenes: [
    {
      label: "입력",
      title: "고정한 표본에서 시작한다",
      subtitle: "golden set",
      diagram: draw(PIPE_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**golden set**이 채점 대상이다",
      narration: "golden set은 고정 입력이다.",
      mentions: ["golden set", "고정 입력"],
    },
    {
      label: "코드",
      title: "채점을 코드로 만든다",
      subtitle: "harness",
      diagram: draw(PIPE_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**harness**는 다시 쓰는 채점 코드다",
      narration: "harness는 golden set을 model에 넣고 지표를 뽑는 채점 코드다.",
      mentions: ["harness", "채점 코드"],
    },
    {
      label: "자동",
      title: "변경마다 저절로 돈다",
      subtitle: "continuous evaluation",
      diagram: draw(PIPE_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**CI**가 누락을 막는다",
      narration: "CI에서는 코드와 model의 변경마다 harness가 돈다.",
      mentions: ["CI", "변경마다"],
    },
    {
      label: "시간",
      title: "표본이 커지면 나눠 돌린다",
      subtitle: "빠른 피드백",
      diagram: draw(PIPE_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**두 단계**로 시간을 줄인다",
      narration: "두 단계는 매 커밋의 부분집합과 배포 전 전체 golden set이다(부분·전체).",
      mentions: ["두 단계", "부분·전체"],
    },
  ],
};

const DEPLOY_HEAD_SHORT_ITEMS = [["offline", "golden set"], ["shadow", "10% 관찰"], ["A/B", "50/50 분할"], ["되먹임", "실패 추가"]] as const;

export const DEPLOY_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-deploy",
  tag: "배포 순서",
  question: "offline 다음은?",
  scenes: [
    {
      label: "정적",
      title: "먼저 고정 표본에서 거른다",
      subtitle: "offline",
      diagram: draw(DEPLOY_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**offline**을 통과해도 끝이 아니다",
      narration: "offline은 golden set으로 배포 전에 잰다.",
      mentions: ["offline", "golden set"],
    },
    {
      label: "관찰",
      title: "응답은 버리고 지표만 본다",
      subtitle: "shadow",
      diagram: draw(DEPLOY_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**shadow**는 사용자 반응을 못 잰다",
      narration: "shadow는 트래픽 10% 관찰 단계라 사용자에게 가는 응답은 바꾸지 않는다.",
      mentions: ["shadow", "10% 관찰"],
    },
    {
      label: "실험",
      title: "사용자가 새 응답을 받는다",
      subtitle: "A/B testing",
      diagram: draw(DEPLOY_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**A/B**는 유의성 검정으로 판정한다",
      narration: "A/B는 50/50 분할로 목표 지표를 견준다.",
      mentions: ["A/B", "50/50 분할"],
    },
    {
      label: "순환",
      title: "찾은 실패를 표본에 더한다",
      subtitle: "feedback loop",
      diagram: draw(DEPLOY_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**되먹임**이 같은 실패의 반복을 막는다",
      narration: "되먹임은 online에서 찾은 실패를 golden set에 넣는 실패 추가 단계다.",
      mentions: ["되먹임", "실패 추가"],
    },
  ],
};

const BASIS_HEAD_SHORT_ITEMS = [["표본 구성", "HELM"], ["자동 채점", "OpenAI Evals"], ["실패 찾기", "CheckList"], ["분포·배포", "WILDS 등"]] as const;

export const BASIS_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-basis",
  tag: "근거 지도",
  question: "무엇을 근거로 삼았나?",
  scenes: [
    {
      label: "구성",
      title: "범주를 먼저 나누는 방식",
      subtitle: "coverage",
      diagram: draw(BASIS_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**표본 구성**은 HELM을 참고했다",
      narration: "표본 구성은 HELM의 scenario·group 구조를 참고했다.",
      mentions: ["표본 구성", "HELM"],
    },
    {
      label: "채점",
      title: "eval을 등록해 돌리는 방식",
      subtitle: "harness",
      diagram: draw(BASIS_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**자동 채점**은 OpenAI Evals를 참고했다",
      narration: "자동 채점은 OpenAI Evals의 등록 방식을 참고했다.",
      mentions: ["자동 채점", "OpenAI Evals"],
    },
    {
      label: "실패",
      title: "edge case를 체계적으로 만든다",
      subtitle: "behavioral test",
      diagram: draw(BASIS_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**실패 찾기**는 CheckList가 근거다",
      narration: "실패 찾기의 edge case 방법은 CheckList를 근거로 삼았다.",
      mentions: ["실패 찾기", "CheckList"],
    },
    {
      label: "배포",
      title: "분포 이동과 표본 수의 근거",
      subtitle: "ML Test Score·Kohavi",
      diagram: draw(BASIS_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**분포·배포**의 근거는 셋이다",
      narration: "분포·배포의 근거는 WILDS 등, 곧 WILDS와 ML Test Score, Kohavi 자료다.",
      mentions: ["분포·배포", "WILDS 등"],
    },
  ],
};
