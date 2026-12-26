import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight });

export const SPEC_ORDER: ShortExplainerSpec = {
  id: "sdv-order",
  tag: "2절 생성 횟수",
  question: "왜 횟수가 줄까?",
  scenes: [
    {
      label: "차례",
      title: "뒤 실행은 앞 결과를 기다린다",
      subtitle: "세 번 실행",
      diagram: D([N("big", "큰 모델", "세 번 차례", 0, 0, "accent"), N("t", "세 토큰", "차례 생성", 0, 1, "base")], "big", "t", ["big", "t"]),
      takeaway: "**큰 모델** 실행이 세 번 이어진다",
      narration: "첫 결과가 둘째 입력이라 큰 모델 실행은 차례로만 된다.",
      mentions: ["큰 모델"],
    },
    {
      label: "미리 놓기",
      title: "후보 셋을 먼저 쓴다",
      subtitle: "값싼 부품",
      diagram: D([N("big", "큰 모델", "세 번 차례", 0, 0, "accent"), N("t", "세 토큰", "차례 생성", 0, 1, "base"), N("c", "후보 셋", "먼저 씀", 1, 0, "base")], "c", "big", ["c"]),
      takeaway: "**후보 셋**이 놓이면 함께 계산한다",
      narration: "값싼 부품이 후보 셋을 쓰면 세 위치를 한꺼번에 계산한다.",
      mentions: ["후보 셋"],
    },
    {
      label: "시간",
      title: "계산량은 늘어난다",
      subtitle: "전체 시간으로 판단",
      diagram: D([N("big", "큰 모델", "세 번 차례", 0, 0, "accent"), N("t", "세 토큰", "차례 생성", 0, 1, "base"), N("time", "전체 시간", "후보+검증", 1, 0, "warn")], "big", "time", ["time"]),
      takeaway: "**전체 시간**으로 이득을 본다",
      narration: "한 번의 검증은 한 위치보다 계산이 커서 전체 시간을 재야 한다.",
      mentions: ["전체 시간"],
    },
  ],
};

export const SPEC_WHY: ShortExplainerSpec = {
  id: "sdv-why",
  tag: "5절 바꿀 곳",
  question: "무엇을 바꿀 수 있나?",
  scenes: [
    {
      label: "출처",
      title: "후보를 만드는 곳을 고른다",
      subtitle: "작은 모델·앞층",
      diagram: D([N("src", "출처", "후보 만들기", 0, 0, "accent"), N("big", "큰 모델", "확인", 0, 1, "base")], "src", "big", ["src", "big"]),
      takeaway: "**출처**는 여러 가지다",
      narration: "작은 모델, 앞층, 예측 부품, 반복 구간이 출처가 된다.",
      mentions: ["출처"],
    },
    {
      label: "모양",
      title: "한 줄과 갈래",
      subtitle: "폭과 깊이",
      diagram: D([N("src", "출처", "후보 만들기", 0, 0, "accent"), N("big", "큰 모델", "확인", 0, 1, "base"), N("shape", "모양", "한 줄·갈래", 1, 1, "base")], "shape", "big", ["shape"]),
      takeaway: "**모양**이 검증 자리 수를 정한다",
      narration: "한 줄은 자리가 적고 갈래는 맞는 길을 담을 가능성이 크지만 비용도 큰 모양이다.",
      mentions: ["모양"],
    },
    {
      label: "남는 일",
      title: "확인과 기록 정리는 남는다",
      subtitle: "어느 방법이든",
      diagram: D([N("src", "출처", "후보 만들기", 0, 0, "accent"), N("big", "큰 모델", "확인", 0, 1, "base"), N("shape", "모양", "한 줄·갈래", 1, 1, "base"), N("kv", "승인 기록", "KV만 남김", 1, 2, "store")], "big", "kv", ["kv"]),
      takeaway: "**승인 기록**만 다음 회차에 넘긴다",
      narration: "큰 모델의 확인 뒤에는 승인 기록만 남긴다.",
      mentions: ["승인 기록", "큰 모델"],
    },
  ],
};

export const SPEC_NAMES: ShortExplainerSpec = {
  id: "sdv-names",
  tag: "6절 이름",
  question: "누가 무엇을 맡나?",
  scenes: [
    {
      label: "만들기",
      title: "싸게 내는 쪽이 초안이다",
      subtitle: "draft",
      diagram: D([N("d", "초안", "draft", 0, 0, "accent"), N("t", "대상 모델", "target", 0, 1, "base")], "d", "t", ["d", "t"]),
      takeaway: "**초안**과 대상 모델이 갈린다",
      narration: "싸게 후보를 만드는 초안(draft)을 대상 모델(target)이 확인한다.",
      mentions: ["초안", "대상 모델"],
    },
    {
      label: "통과",
      title: "수락한 것만 확정한다",
      subtitle: "acceptance",
      diagram: D([N("d", "초안", "draft", 0, 0, "accent"), N("t", "대상 모델", "target", 0, 1, "base"), N("a", "수락", "연속 통과", 1, 1, "base")], "t", "a", ["a"]),
      takeaway: "**수락**은 연속으로만 센다",
      narration: "대상 모델의 선택 규칙을 통과하면 수락(acceptance)이다.",
      mentions: ["수락", "대상 모델"],
    },
    {
      label: "갈래",
      title: "한 자리에 후보 여러 개",
      subtitle: "tree",
      diagram: D([N("d", "초안", "draft", 0, 0, "accent"), N("t", "대상 모델", "target", 0, 1, "base"), N("a", "수락", "연속 통과", 1, 1, "base"), N("tree", "후보 트리", "부모·자식", 1, 0, "base"), N("mask", "읽기 표", "조상만", 1, 2, "store")], "tree", "t", ["tree", "mask"]),
      takeaway: "**후보 트리**는 조상만 읽는다",
      narration: "갈래를 후보 트리라 하고 읽기 허용 표로 자기 조상만 보게 한다.",
      mentions: ["후보 트리"],
    },
  ],
};

export const SPEC_TRACE: ShortExplainerSpec = {
  id: "sdv-trace",
  tag: "7절 RAY 추적",
  question: "KV는 어디로 가나?",
  scenes: [
    {
      label: "입력",
      title: "일곱 후보를 한 번에 넣는다",
      subtitle: "R,A,B,X,Y,X,Y",
      diagram: D([N("in", "일곱 후보", "한 번 계산", 0, 0, "accent"), N("mask", "읽기 표", "조상만", 0, 1, "base")], "in", "mask", ["in", "mask"]),
      takeaway: "**일곱 후보**를 한 번 계산한다",
      narration: "일곱 후보를 저장 순서로 놓고 각 자리가 조상만 보게 한다.",
      mentions: ["일곱 후보"],
    },
    {
      label: "선택",
      title: "RAY의 저장 번호는 0·1·4다",
      subtitle: "첫 실패 뒤 버림",
      diagram: D([N("in", "일곱 후보", "한 번 계산", 0, 0, "accent"), N("mask", "읽기 표", "조상만", 0, 1, "base"), N("path", "RAY 경로", "번호 0·1·4", 1, 1, "base")], "mask", "path", ["path"]),
      takeaway: "**RAY 경로**만 남긴다",
      narration: "비교값을 앞에서부터 곱해 RAY 경로를 고른다. 나머지 갈래는 버린다.",
      mentions: ["RAY 경로"],
    },
    {
      label: "모으기",
      title: "KV [4,5,8]을 [4,5,6]에 복사한다",
      subtitle: "길이 7",
      diagram: D([N("in", "일곱 후보", "한 번 계산", 0, 0, "accent"), N("mask", "읽기 표", "조상만", 0, 1, "base"), N("path", "RAY 경로", "번호 0·1·4", 1, 1, "base"), N("kv", "KV 모음", "4·5·6", 1, 2, "store")], "path", "kv", ["kv"]),
      takeaway: "**KV 모음**으로 길이가 7이 된다",
      narration: "떨어진 기록을 KV 모음으로 [4,5,6]에 옮기면 글과 기록이 7자리다.",
      mentions: ["KV 모음"],
    },
  ],
};

export const SPEC_VARIANTS: ShortExplainerSpec = {
  id: "sdv-variants",
  tag: "8절 변형",
  question: "어느 비용을 줄이나?",
  scenes: [
    {
      label: "기준",
      title: "작은 모델 두 벌의 부담",
      subtitle: "가중치·운영",
      diagram: D([N("d", "초안 모델", "두 벌 부담", 0, 0, "accent"), N("t", "대상 모델", "검증", 0, 1, "base")], "d", "t", ["d", "t"]),
      takeaway: "**초안 모델**은 두 벌 부담이 있다",
      narration: "기본 방식은 별도 초안 모델이라 가중치를 두 벌 올린다.",
      mentions: ["초안 모델"],
    },
    {
      label: "앞층·MTP",
      title: "같은 모델 안에서 만든다",
      subtitle: "LayerSkip·MTP",
      diagram: D([N("d", "초안 모델", "두 벌 부담", 0, 0, "accent"), N("t", "대상 모델", "검증", 0, 1, "base"), N("in", "내부 부품", "앞층·MTP", 1, 0, "base")], "in", "t", ["in"]),
      takeaway: "**내부 부품**은 가중치 부담을 줄인다",
      narration: "LayerSkip은 앞층, MTP는 미래 예측 내부 부품을 쓴다.",
      mentions: ["내부 부품"],
    },
    {
      label: "검색",
      title: "모델 없이 과거 글에서 찾는다",
      subtitle: "SuffixDecoding",
      diagram: D([N("d", "초안 모델", "두 벌 부담", 0, 0, "accent"), N("t", "대상 모델", "검증", 0, 1, "base"), N("in", "내부 부품", "앞층·MTP", 1, 0, "base"), N("s", "과거 검색", "반복 구간", 1, 2, "store")], "s", "t", ["s"]),
      takeaway: "**과거 검색**은 실패 비용을 본다",
      narration: "과거 검색은 반복 구간이 없으면 조회 시간만 남는다.",
      mentions: ["과거 검색"],
    },
  ],
};

export const SPEC_SUFFIX: ShortExplainerSpec = {
  id: "sdv-suffix",
  tag: "11절 검색 후보",
  question: "과거 글을 어떻게 쓰나?",
  scenes: [
    {
      label: "저장",
      title: "과거 글 8개를 모은다",
      subtitle: "RAY 5·RAX 1·RBY 2",
      diagram: D([N("p", "과거 글", "8개", 0, 0, "accent"), N("tree", "묶은 트리", "앞부분 공유", 0, 1, "store")], "p", "tree", ["p", "tree"]),
      takeaway: "**과거 글**을 같은 앞부분으로 묶는다",
      narration: "저장한 과거 글 8개를 앞부분별로 묶어 센다.",
      mentions: ["과거 글"],
    },
    {
      label: "꺼내기",
      title: "비중 큰 후보 넷을 꺼낸다",
      subtitle: ".75·.625·.25·.25",
      diagram: D([N("p", "과거 글", "8개", 0, 0, "accent"), N("tree", "묶은 트리", "앞부분 공유", 0, 1, "store"), N("c", "후보 넷", "A·Y·B·Y", 1, 1, "base")], "tree", "c", ["c"]),
      takeaway: "**후보 넷**이 순서대로 나온다",
      narration: "묶은 트리에서 경로 비중이 큰 후보 넷을 꺼낸다. 점수는 수락 수가 아니다.",
      mentions: ["후보 넷", "묶은 트리"],
    },
    {
      label: "검증",
      title: "대상 모델이 다시 확인한다",
      subtitle: "조회 비용",
      diagram: D([N("p", "과거 글", "8개", 0, 0, "accent"), N("tree", "묶은 트리", "앞부분 공유", 0, 1, "store"), N("c", "후보 넷", "A·Y·B·Y", 1, 1, "base"), N("t", "대상 모델", "최종 확인", 1, 2, "base")], "c", "t", ["t"]),
      takeaway: "**대상 모델**의 검증은 남는다",
      narration: "후보를 못 찾아도 조회 시간은 쓰고, 찾으면 대상 모델이 확인한다.",
      mentions: ["대상 모델"],
    },
  ],
};

export const SPEC_CORRECT: ShortExplainerSpec = {
  id: "sdv-correct",
  tag: "13절 정확성",
  question: "빨라도 같은 답인가?",
  scenes: [
    {
      label: "greedy",
      title: "최고 점수를 따라가면 된다",
      subtitle: "조건 고정",
      diagram: D([N("g", "greedy", "최고 점수", 0, 0, "base"), N("t", "대상 분포", "A .7 B .3", 0, 1, "base")], "g", "t", ["g", "t"]),
      takeaway: "**greedy**는 ID 일치를 본다",
      narration: "greedy 방식은 같은 조건의 최고 점수 글자를 따라간다.",
      mentions: ["greedy"],
    },
    {
      label: "문턱",
      title: ".2 넘으면 받으면 B만 나온다",
      subtitle: "반례",
      diagram: D([N("g", "greedy", "최고 점수", 0, 0, "base"), N("t", "대상 분포", "A .7 B .3", 0, 1, "base"), N("b", "문턱 수락", "B만 출력", 1, 1, "warn")], "t", "b", ["b"]),
      takeaway: "**문턱 수락**은 분포를 바꾼다",
      narration: "항상 B를 내면 문턱 수락은 B를 매번 받아 .3의 비중이 깨진다.",
      mentions: ["문턱 수락"],
    },
    {
      label: "잔여",
      title: "거부분을 다시 정규화한다",
      subtitle: "SpecInfer",
      diagram: D([N("g", "greedy", "최고 점수", 0, 0, "base"), N("t", "대상 분포", "A .7 B .3", 0, 1, "base"), N("b", "문턱 수락", "B만 출력", 1, 1, "warn"), N("r", "잔여 분포", "(1, 0)", 1, 2, "store")], "t", "r", ["r"]),
      takeaway: "**잔여 분포**를 갱신해 잇는다",
      narration: "거부한 제안을 빼고 다시 정규화한 잔여 분포 (1,0)으로 다음 형제를 확인한다.",
      mentions: ["잔여 분포"],
    },
  ],
};

export const SPEC_BOUND: ShortExplainerSpec = {
  id: "sdv-bound",
  tag: "14절 결론",
  question: "무엇을 보고 고르나?",
  scenes: [
    {
      label: "줄일 것",
      title: "큰 모델의 차례 실행",
      subtitle: "목표",
      diagram: D([N("n", "순차 실행", "줄일 대상", 0, 0, "accent"), N("m", "변형", "출처와 모양", 0, 1, "base")], "m", "n", ["n", "m"]),
      takeaway: "**순차 실행** 횟수를 줄인다",
      narration: "작은 모델이 답을 대신 쓰는 것이 아니라 큰 모델의 순차 실행을 줄인다.",
      mentions: ["순차 실행"],
    },
    {
      label: "세 수",
      title: "확정 수·전체 시간·단독 시간",
      subtitle: "비가 1 초과",
      diagram: D([N("n", "순차 실행", "줄일 대상", 0, 0, "accent"), N("m", "변형", "출처와 모양", 0, 1, "base"), N("s", "속도 비", "확정÷시간", 1, 1, "base")], "n", "s", ["s"]),
      takeaway: "**속도 비**가 1보다 커야 한다",
      narration: "확정 수, 전체 시간, 단독 토큰 시간으로 속도 비를 구한다.",
      mentions: ["속도 비"],
    },
    {
      label: "기록",
      title: "입력과 기록을 함께 센다",
      subtitle: "RAY",
      diagram: D([N("n", "순차 실행", "줄일 대상", 0, 0, "accent"), N("m", "변형", "출처와 모양", 0, 1, "base"), N("s", "속도 비", "확정÷시간", 1, 1, "base"), N("kv", "KV 기록", "추가분", 1, 2, "store")], "s", "kv", ["kv"]),
      takeaway: "**KV 기록**까지 확인한다",
      narration: "같은 RAY를 만들며 어느 입력과 KV 기록을 더했는지 센다.",
      mentions: ["KV 기록"],
    },
  ],
};
