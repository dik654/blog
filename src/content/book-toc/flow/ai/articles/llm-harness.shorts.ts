// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-harness, 장면 5 why-harness, 장면 6 agent-scaffold, 장면 7 proposal-runtime, 장면 8 artifact-repair, 장면 9 model-change
/**
 * 글 머리 큰 그림: ai/llm-harness(3권 1장 사례). 장 흐름(chapter:agent-loop)의 '도구 루프'에서 이어진 곁가지다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 숫자는 모두 글에 있는 값이며 작은·큰 모델 비교는 글의 설명용 가정이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 루프", "갈라짐"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-llm-harness",
  tag: "1장 하네스",
  question: "일이 끝났는지 누가 보나?",
  scenes: [
    {
      label: "갈라짐",
      title: "PING 32번, 한 번만 더 써도 실패다",
      subtitle: "1장 도구 루프 칸에서 갈라짐",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING 32번", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "최종 답", role: "1장 칸", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "실행 구조", role: "결과를 확인", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**최종 답**만으로는 일이 끝났는지 모른다",
      narration: "1장 흐름의 도구 루프 칸에서 갈라진 글이다. PING을 32번 쓰라는 요청 하나는 한 번만 더 써도 실패하므로, 모델의 말과 별개로 결과를 확인하는 실행 구조가 필요하다.",
      mentions: ["최종 답", "요청 하나", "실행 구조"],
    },
    {
      label: "네 걸음",
      title: "읽고, 제안받고, 실행하고, 검사한다",
      subtitle: "실패하면 다음 시도로",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "원하는 조건", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "행동 제안", role: "판단할 일", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "권한 실행", role: "허용 범위", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "결과 검사", role: "미완료 확인", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**결과 검사**에서 남은 일은 다음 시도로 간다",
      narration: "요청 하나에서 조건을 읽고 행동 제안을 받은 뒤 허용된 범위에서 실행한다. 결과 검사에서 빠진 부분이 나오면 다음 시도에 돌려준다.",
      mentions: ["요청 하나", "행동 제안", "결과 검사"],
    },
    {
      label: "작은 사례",
      title: "PING 32개는 159글자다",
      subtitle: "문자열 128, 공백 31",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING 32번", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "PING 문자", role: "4×32=128", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "사이 공백", role: "31개", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "전체 길이", role: "159글자", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**159글자**가 요청한 형식 그대로다",
      narration: "PING 문자는 128글자이고 사이 공백이 31개라 전체 길이는 159글자다. 끝에 공백 하나만 붙여도 형식이 달라진다.",
      mentions: ["PING 문자", "사이 공백", "전체 길이", "159글자"],
    },
    {
      label: "네 자리",
      title: "판단과 권한과 기록은 자리가 다르다",
      subtitle: "확인한 값은 바꾸지 않는다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "문자열·횟수", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "판단 자리", role: "정해졌는가", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "권한 검사", role: "주체·대상", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "결과 기록", role: "실제 반환값", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**권한 검사**는 파일 변경·외부 호출에 붙는다",
      narration: "요청 하나가 문자열·횟수·구분자까지 정해졌는지 판단 자리에서 본다. 파일 변경이나 외부 호출이 있으면 권한 검사를 더하고, 결과 기록에는 실행한 작업과 실제 반환값을 남긴다.",
      mentions: ["판단 자리", "권한 검사", "결과 기록"],
    },
    {
      label: "계산과 사실",
      title: "덧셈이 맞아도 금액이 틀릴 수 있다",
      subtitle: "계산은 입력을 증명하지 않는다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "금액 합계", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "계산한 값", role: "덧셈은 맞음", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "입력 사실", role: "잘못된 문서", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "c", to: "b" }],
        pulses: [{ from: "c", to: "b", kind: "request" }],
        highlight: [], zoom: ZOOM,
      },
      takeaway: "**입력 사실**이 틀리면 맞는 덧셈도 틀린다",
      narration: "금액을 더하는 요청 하나에서 계산한 값이 맞아도 잘못된 문서에서 금액을 가져왔다면 결과는 틀린다. 입력 사실은 따로 확인해야 한다.",
      mentions: ["계산한 값", "입력 사실"],
    },
    {
      label: "하네스",
      title: "모델 밖에서 실행을 잇는다",
      subtitle: "이름은 역할 뒤에 붙인다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "입력 준비", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "제안 모델", role: "다음 행동", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "하네스", role: "도구·결과", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "관측", role: "성공·오류", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**하네스**는 도구 호출과 결과 처리를 잇는다",
      narration: "입력을 준비하고 도구 호출과 결과 처리를 이어 주는 실행 시스템을 하네스라고 부른다. 그 끝의 관측이 다음 판단에 들어간다.",
      mentions: ["하네스", "관측"],
    },
    {
      label: "고정 경로",
      title: "조건이 맞을 때만 모델 없이 만든다",
      subtitle: "(가정) literal=PING, 32개",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING, 32개", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "조건 확인", role: "다른 요구 없나", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "고정 출력", role: "모델 호출 없음", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "일반 생성", role: "근거 검사", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "b", to: "d", dashed: true }],
        pulses: [{ from: "b", to: "d", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**고정 출력**은 요청 전체가 맞을 때만 고른다",
      narration: "조건 확인에서 요청 전체가 반복만 요구하면 고정 출력으로 PING 32개와 공백 31개를 만든다. 내용 판단이 남아 있으면 일반 생성으로 돌아간다.",
      mentions: ["조건 확인", "고정 출력", "일반 생성"],
    },
    {
      label: "부분 수정",
      title: "31개면 한 개만 고친다",
      subtitle: "네 조건을 다시 본다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "PING 32번", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "31개 결과", role: "passes false", x: C[1], y: R[0], tone: "warn" },
          { id: "c", label: "부분 수정", role: "하나를 더함", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "다시 검사", role: "네 조건", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**다시 검사**를 통과해야 passes가 true다",
      narration: "31개 결과가 나오면 부분 수정으로 모자란 것만 더한 뒤 다시 검사한다. 네 조건이 모두 맞기 전까지 passes는 false다.",
      mentions: ["31개 결과", "부분 수정", "다시 검사"],
    },
    {
      label: "평가 범위",
      title: "통과 하나로 모델을 평가하지 않는다",
      subtitle: "(가정) 같은 exact-32 검사",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "exact-32", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "큰 모델", role: "모두 통과", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "작은 모델", role: "모두 실패", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "고정 규칙", role: "담당을 옮김", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**고정 규칙**의 통과는 추론 우위가 아니다",
      narration: "큰 모델은 모두 통과하고 작은 모델은 모두 실패했다고 가정하자. 출력을 고정 규칙으로 옮기면 작은 모델 구성도 통과하지만 일반 추론이 더 낫다는 뜻은 아니다.",
      mentions: ["큰 모델", "작은 모델", "고정 규칙"],
    },
  ],
};
