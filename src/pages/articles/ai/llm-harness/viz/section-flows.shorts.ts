/** llm-harness 절 머리 흐름 그림. 값은 모두 본문의 PING 32개 사례와 설명용 가정이다. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const HARNESS_WHY: ShortExplainerSpec = {
  id: "hn-why",
  tag: "1장 하네스",
  question: "답만으로 충분할까?",
  scenes: [
    {
      label: "요청",
      title: "PING 32번이라는 간단한 요청",
      subtitle: "한 번 더 써도 실패",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING 32번", x: C[0], y: R[0], tone: "accent" },
          { id: "e", label: "형식 검사", role: "개수·설명", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "e" }],
        pulses: [{ from: "a", to: "e", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**요청 하나**도 형식이 어긋나면 실패다",
      narration: "요청 하나가 PING 32번이라면 한 번 더 쓰거나 설명을 덧붙여도 실패다.",
      mentions: ["요청 하나"],
    },
    {
      label: "복잡한 일",
      title: "대상을 틀리거나 하지 않고 말한다",
      subtitle: "더 복잡한 작업의 오류",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "더 큰 작업", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "잘못된 대상", role: "잘못 쓰기", x: C[1], y: R[0], tone: "warn" },
          { id: "c", label: "거짓 완료", role: "실행 안 함", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: [],
      },
      takeaway: "**거짓 완료**는 말만으로 가려지지 않는다",
      narration: "작업이 복잡해지면 잘못된 대상에 쓰는 일과 실행하지 않은 일을 끝났다고 하는 거짓 완료가 생긴다.",
      mentions: ["잘못된 대상", "거짓 완료"],
    },
    {
      label: "나누기",
      title: "판단과 규칙 처리를 나눈다",
      subtitle: "고칠 곳이 분명해진다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "더 큰 작업", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "모델 판단", role: "맡길 부분", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "규칙 처리", role: "정해진 부분", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "결과 확인", role: "권한·결과", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**결과 확인**까지가 실행 구조의 몫이다",
      narration: "모델 판단에 맡길 부분과 규칙 처리로 끝낼 부분을 나누고 결과 확인을 붙이면 무엇이 실패했는지 분명해진다.",
      mentions: ["모델 판단", "규칙 처리", "결과 확인"],
    },
  ],
};

export const HARNESS_PATH: ShortExplainerSpec = {
  id: "hn-path",
  tag: "1장 하네스",
  question: "한 요청이 거치는 길은?",
  scenes: [
    {
      label: "조건",
      title: "원하는 결과와 조건을 읽는다",
      subtitle: "자료를 찾는다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "조건 읽기", x: C[0], y: R[0], tone: "accent" },
          { id: "e", label: "필요한 자료", role: "찾아 온다", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "e" }],
        pulses: [{ from: "a", to: "e", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**요청 하나**에서 결과와 조건을 정한다",
      narration: "요청 하나를 읽어 원하는 결과와 조건을 정하고 필요한 자료를 찾는다.",
      mentions: ["요청 하나"],
    },
    {
      label: "실행",
      title: "제안은 모델, 실행은 담당자",
      subtitle: "권한과 대상을 확인",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "조건 읽기", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "행동 제안", role: "다음 행동", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "실행 담당", role: "권한·대상", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**실행 담당**이 권한을 확인하고 처리한다",
      narration: "행동 제안이 나오면 실행 담당이 권한과 대상을 확인해 처리한다.",
      mentions: ["행동 제안", "실행 담당"],
    },
    {
      label: "검사",
      title: "미완료는 다음 시도로",
      subtitle: "결과를 검사한다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "조건 읽기", x: C[0], y: R[0], tone: "base" },
          { id: "c", label: "실행 담당", role: "처리 결과", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "결과 검사", role: "미완료 확인", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "c" }, { from: "c", to: "d" }, { from: "d", to: "a", dashed: true }],
        pulses: [{ from: "d", to: "a", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**결과 검사**에 걸린 것은 다시 돈다",
      narration: "결과 검사에서 끝나지 않은 부분이 보이면 다음 시도에 돌려준다.",
      mentions: ["결과 검사"],
    },
  ],
};

export const HARNESS_SEATS: ShortExplainerSpec = {
  id: "hn-seats",
  tag: "1장 하네스",
  question: "누가 무엇을 맡나?",
  scenes: [
    {
      label: "판단",
      title: "정해진 요청인지 먼저 본다",
      subtitle: "문자열·횟수·구분자",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING 32번", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "판단 자리", role: "정해졌는가", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**판단 자리**가 정해진 정도를 본다",
      narration: "판단 자리는 문자열·횟수·구분자가 완전히 정해졌는지 본다. 정해지지 않은 부분은 자료와 함께 모델이 판단한다.",
      mentions: ["판단 자리"],
    },
    {
      label: "권한",
      title: "파일·외부 호출은 권한 검사",
      subtitle: "현재 주체와 대상",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "파일 변경", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "판단 자리", role: "정해졌는가", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "권한 검사", role: "주체·대상", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**권한 검사**가 실행 앞에 선다",
      narration: "파일 변경이나 외부 호출이 필요한 요청 하나에는 권한 검사가 추가된다.",
      mentions: ["권한 검사"],
    },
    {
      label: "기록",
      title: "실제 반환값을 남긴다",
      subtitle: "숫자·식별자는 그대로",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "파일 변경", x: C[0], y: R[0], tone: "base" },
          { id: "c", label: "권한 검사", role: "주체·대상", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "결과 기록", role: "작업·반환값", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**결과 기록**의 숫자는 끝까지 그대로다",
      narration: "결과 기록에는 실행한 작업과 실제 반환값이 남고, 마지막 문장을 쓸 때도 확인한 숫자와 식별자를 바꾸지 않는다.",
      mentions: ["결과 기록"],
    },
  ],
};

export const HARNESS_FACT: ShortExplainerSpec = {
  id: "hn-fact",
  tag: "1장 하네스",
  question: "계산이 맞으면 끝일까?",
  scenes: [
    {
      label: "정해진 값",
      title: "문자열과 32는 이미 확인했다",
      subtitle: "프로그램이 만든다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING, 32", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "고정 생성", role: "형태가 정확", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**고정 생성**은 정해진 형태를 만든다",
      narration: "반복할 문자열과 32를 이미 확인한 요청 하나라면 고정 생성으로 형태를 정확히 만든다.",
      mentions: ["고정 생성"],
    },
    {
      label: "무엇을",
      title: "32개를 골라야 한다면 다르다",
      subtitle: "개수만으로는 부족",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "사실 32개", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "개수 맞춤", role: "내용은 모름", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: [],
      },
      takeaway: "**개수 맞춤**만으로는 해결이 아니다",
      narration: "무엇을 32개 골라야 하는지 판단해야 하는 요청 하나는 개수 맞춤으로 끝나지 않는다.",
      mentions: ["개수 맞춤"],
    },
    {
      label: "네 구분",
      title: "관측·계산·설명·변경을 나눈다",
      subtitle: "보장하는 것이 다르다",
      diagram: {
        nodes: [
          { id: "a", label: "관측 사실", role: "읽은 값", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "계산 값", role: "더한 결과", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "생성 설명", role: "새로 쓴 글", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "상태 변경", role: "외부에 저장", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**상태 변경**에는 별도 확인이 필요하다",
      narration: "관측 사실, 계산 값, 생성 설명, 상태 변경은 각각 보장하는 것이 다르다.",
      mentions: ["관측 사실", "계산 값", "생성 설명", "상태 변경"],
    },
  ],
};

export const HARNESS_FIXED: ShortExplainerSpec = {
  id: "hn-fixed",
  tag: "1장 하네스",
  question: "언제 모델을 건너뛰나?",
  scenes: [
    {
      label: "해석",
      title: "PING, 32개, 공백으로 읽는다",
      subtitle: "(가정) 해석 방식",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING, 32", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "조건 확인", role: "요청 전체", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**조건 확인**은 요청 전체를 본다",
      narration: "(가정) 요청 하나를 literal=PING, 32개, 공백 구분으로 읽고 조건 확인에서 다른 요구가 없는지 본다.",
      mentions: ["조건 확인"],
    },
    {
      label: "맞으면",
      title: "PING 사이에 공백 31개",
      subtitle: "길이 159 검사",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING, 32", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "조건 확인", role: "요청 전체", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "고정 출력", role: "159글자", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**고정 출력**은 항목과 길이까지 검사한다",
      narration: "조건이 맞으면 고정 출력을 만들고 항목 수 32, 각 항목 PING, 전체 길이 159를 검사한다.",
      mentions: ["고정 출력"],
    },
    {
      label: "아니면",
      title: "일반 생성으로 돌아간다",
      subtitle: "요청의 뜻이 먼저",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "내용 판단", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "조건 확인", role: "맞지 않음", x: C[1], y: R[0], tone: "base" },
          { id: "d", label: "일반 생성", role: "근거 검사", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "d" }],
        pulses: [{ from: "b", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**일반 생성**에는 근거 검사가 따라간다",
      narration: "조건이 맞지 않으면 일반 생성 경로에서 모델과 근거 검사를 계속 쓴다.",
      mentions: ["일반 생성"],
    },
  ],
};

export const HARNESS_EVAL: ShortExplainerSpec = {
  id: "hn-eval",
  tag: "1장 하네스",
  question: "통과는 무엇을 말하나?",
  scenes: [
    {
      label: "갈림",
      title: "토큰 나누기에 따라 갈릴 수 있다",
      subtitle: "(가정) exact-32",
      diagram: {
        nodes: [
          { id: "a", label: "같은 검사", role: "exact-32", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "큰 모델", role: "통과", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "작은 모델", role: "실패", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: [],
      },
      takeaway: "**같은 검사**도 모델마다 갈릴 수 있다",
      narration: "(가정) 같은 검사에서 큰 모델은 통과하고 작은 모델은 실패할 수 있다.",
      mentions: ["같은 검사", "큰 모델", "작은 모델"],
    },
    {
      label: "옮기기",
      title: "고정 규칙이 담당을 바꾼다",
      subtitle: "측정 결과가 아니다",
      diagram: {
        nodes: [
          { id: "a", label: "같은 검사", role: "exact-32", x: C[0], y: R[0], tone: "base" },
          { id: "c", label: "작은 모델", role: "규칙 적용", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "고정 규칙", role: "모델 호출 0", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "d" }, { from: "d", to: "c" }],
        pulses: [{ from: "d", to: "c", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**고정 규칙**은 판단 없는 일만 옮긴다",
      narration: "고정 규칙으로 옮기면 작은 모델 구성도 같은 검사를 통과하지만 일반 추론 우위는 아니다.",
      mentions: ["고정 규칙", "작은 모델"],
    },
    {
      label: "제거 실험",
      title: "장치 하나만 빼고 비교한다",
      subtitle: "정확성·호출·시간",
      diagram: {
        nodes: [
          { id: "a", label: "같은 입력", role: "그대로", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "장치 하나", role: "빼 본다", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "새 실패", role: "함께 비교", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**장치 하나**씩만 바꿔야 원인이 보인다",
      narration: "같은 입력에서 장치 하나를 빼고 정확성·호출 수·시간·새 실패를 비교한다.",
      mentions: ["같은 입력", "장치 하나", "새 실패"],
    },
  ],
};
