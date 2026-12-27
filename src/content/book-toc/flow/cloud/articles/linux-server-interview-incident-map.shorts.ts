// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 interview, 10 limits, 11 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-server-interview-incident-map(2장 첫 글). 장 흐름의 "첫 60초" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 "요청 하나"이고, 그 신고가 load 30이라는 숫자를 거쳐 자원 하나로 좁혀진다.
 * 숫자(30.02·26.43·19.02, CPU 32·16개, r 30·8, b 0·22, 0.63, 8 CPU, 12.0·11.8·4.1, r 3·b 9)는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["Cloud", "장애 좁히기", "첫 60초"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent", label = "요청 하나") => N("req", label, role, 0, 0, tone);
const UP = (role: string, tone: Tone = "base", label = "uptime") => N("up", label, role, 1, 0, tone);
const FIVE = (role: string, tone: Tone = "base", label = "다섯 자원") => N("five", label, role, 0, 1, tone);
const FIRST = (role: string, tone: Tone = "base", label = "첫 60초") => N("first", label, role, 1, 1, tone);
const CPU = (role: string, tone: Tone = "base", label = "CPU 줄") => N("cpu", label, role, 0, 2, tone);
const D = (role: string, tone: Tone = "base", label = "D 줄") => N("d", label, role, 1, 2, tone);
const LEFT = (label: string, role: string, tone: Tone = "base") => N("left", label, role, 0, 3, tone);
const RIGHT = (label: string, role: string, tone: Tone = "base") => N("right", label, role, 1, 3, tone);

const go = (from: string, to: string): ShortEdge => ({ from, to });
const TOP: readonly ShortEdge[] = [go("req", "up"), go("up", "five"), go("five", "first"), go("first", "cpu"), go("first", "d")];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-linux-map",
  tag: "2.1 첫 60초",
  question: "load 30은 어느 자원인가?",
  scenes: [
    {
      label: "신고",
      title: "느리다는 신고에 load 30이 찍힌다",
      subtitle: "1절 · 첫 명령",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("load 30.02", "warn"), FIVE("무엇을 칠까", "base", "다음 명령")],
        edges: [go("req", "up"), go("up", "five")],
        pulses: [ask("req", "up")],
        zoom: ZOOM,
        highlight: ["up"],
      },
      takeaway: "**load 30.02**만으로는 다음에 볼 자원이 정해지지 않는다",
      narration: "요청 하나가 느리다는 신고를 받고 접속해 uptime을 치면 load 30.02가 나온다. 이 숫자가 무엇을 뜻하고 다음에 어떤 명령을 칠지가 이 글의 질문이다.",
      mentions: ["요청 하나", "uptime", "load 30.02"],
    },
    {
      label: "다섯",
      title: "공개 자료의 질문은 다섯 자원으로 모인다",
      subtitle: "2절 · 자료 다섯 곳",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("load 30.02"), FIVE("어디가 막혔나", "accent")],
        edges: [go("req", "up"), go("up", "five")],
        pulses: [ask("up", "five")],
        zoom: ZOOM,
        highlight: ["five"],
      },
      takeaway: "CPU·메모리·디스크·프로세스·네트워크, **다섯 자원** 중 하나를 고른다",
      narration: "직접 연 자료 다섯 곳의 질문은 겉모양이 달라도 다섯 자원 중 어디가 막혔는지를 고르는 문제로 모인다.",
      mentions: ["다섯 자원"],
    },
    {
      label: "두 줄",
      title: "같은 30도 CPU 수와 두 줄에 따라 뜻이 다르다",
      subtitle: "3절 · 32개와 16개",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("CPU 32·16개"), FIVE("어디가 막혔나"), CPU("r 30 또는 8", "accent"), D("b 0 또는 22", "accent")],
        edges: [go("req", "up"), go("up", "five"), go("five", "cpu"), go("five", "d")],
        zoom: ZOOM,
        highlight: ["cpu", "d"],
      },
      takeaway: "**CPU 줄**이 넘치는지 **D 줄**이 쌓였는지 갈라야 30을 읽는다",
      narration: "CPU 32개에서 30은 포화 직전이다. 16개라면(가정) CPU 줄이 30이어서 모자란 것일 수도 있고, CPU 줄은 8인데 D 줄 22개가 디스크를 기다리는 것일 수도 있다.",
      mentions: ["CPU 줄", "D 줄"],
    },
    {
      label: "60초",
      title: "첫 60초는 오류와 포화를 먼저 본다",
      subtitle: "4절 · 열 명령",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("CPU 32개"), FIVE("어디가 막혔나"), FIRST("오류→포화", "accent"), CPU("r 32~34"), D("b 0")],
        edges: TOP,
        pulses: [ask("five", "first"), { ...ask("first", "cpu"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["first"],
      },
      takeaway: "**첫 60초**에 열 명령으로 다섯 자원을 지워 CPU만 남긴다",
      narration: "첫 60초에는 해석이 쉬운 오류와 포화를 먼저 보고 사용률은 나중에 본다. Gregg의 서버에서는 r이 32~34, b가 0이라 CPU 줄이 원인으로 남았다.",
      mentions: ["첫 60초", "CPU 줄"],
    },
    {
      label: "역사",
      title: "리눅스는 디스크를 기다리는 task도 센다",
      subtitle: "5절 · 1993년",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("CPU+D 수요"), FIVE("어디가 막혔나"), FIRST("오류→포화"), CPU("옛 방식도 셈"), D("1993년 추가", "accent")],
        edges: TOP,
        zoom: ZOOM,
        highlight: ["d"],
      },
      takeaway: "1993년부터 **D 줄**까지 더해 load는 시스템 전체의 수요가 됐다",
      narration: "느린 swap 디스크로 바꾸면 서버는 힘들어지는데 옛 숫자는 내려갔다. 그래서 1993년에 D 줄을 더했고, load는 CPU 부하만이 아니게 됐다.",
      mentions: ["D 줄"],
    },
    {
      label: "이름",
      title: "두 줄과 세 숫자에 표준 이름이 있다",
      subtitle: "6절 · 용어",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("1·5·15분", "accent", "부하 평균"), FIVE("어디가 막혔나"), FIRST("USE Method"), CPU("run queue", "accent"), D("D state", "accent")],
        edges: TOP,
        zoom: ZOOM,
        highlight: ["up", "cpu", "d"],
      },
      takeaway: "세 값은 **부하 평균**, CPU 줄은 run queue, 끊김 없는 잠은 D state다",
      narration: "uptime의 세 숫자가 부하 평균이다. CPU를 쓰거나 기다리는 줄은 run queue, 디스크 응답 등을 끊김 없이 기다리는 상태는 D state라고 부른다.",
      mentions: ["부하 평균", "run queue", "D state"],
      textOnly: ["uptime"],
    },
    {
      label: "감쇠",
      title: "1분 값은 60초 뒤에도 0.63에 머문다",
      subtitle: "7절 · 5초 표본",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("1·5·15분", "base", "부하 평균"), FIVE("어디가 막혔나"), FIRST("USE Method"), CPU("run queue"), D("D state"), LEFT("5초 표본", "12번 뒤 0.63", "accent")],
        edges: [...TOP, go("cpu", "left")],
        pulses: [ask("cpu", "left")],
        zoom: ZOOM,
        highlight: ["left"],
      },
      takeaway: "**5초 표본**으로 조금씩 섞기 때문에 수요 1도 1분 뒤 **0.63**이다",
      narration: "커널은 5초 표본마다 이전 값을 줄이고 지금 수를 섞는다. 스레드 하나가 1분을 돌아도 1분 값은 0.63까지만 오른다.",
      mentions: ["5초 표본", "0.63"],
    },
    {
      label: "커널",
      title: "커널은 잠드는 순간 load에 넣을지 정한다",
      subtitle: "8절 · v6.12",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("1·5·15분", "base", "부하 평균"), FIVE("어디가 막혔나"), FIRST("USE Method"), CPU("run queue"), D("D state"), LEFT("5초 표본", "12번 뒤 0.63"), RIGHT("NOLOAD", "load에서 뺌", "accent")],
        edges: [...TOP, go("cpu", "left"), go("d", "right")],
        pulses: [ask("d", "right")],
        zoom: ZOOM,
        highlight: ["right"],
      },
      takeaway: "D state라도 **NOLOAD** 표시가 붙은 잠은 load에 넣지 않는다",
      narration: "커널은 끊김 없는 잠 가운데 NOLOAD도 FROZEN도 아닌 것만 D 줄에 올린다. TASK_IDLE로 자는 task는 신호로 깨지 않아도 load에서 빠진다.",
      mentions: ["NOLOAD"],
    },
    {
      label: "답하기",
      title: "질문에서 조치까지 정해진 순서로 푼다",
      subtitle: "9절 · 말로 설명",
      diagram: {
        nodes: [REQ("언제·누가?", "accent", "확인 질문"), UP("무엇을 칠까", "base", "첫 명령"), FIVE("자원 하나", "base", "가설"), FIRST("실패 지점만", "accent", "단기 조치"), CPU("감시·점진배포", "accent", "장기 조치")],
        edges: [go("req", "up"), go("up", "five"), go("five", "first"), go("first", "cpu")],
        pulses: [ask("req", "up")],
        zoom: ZOOM,
        highlight: ["first", "cpu"],
      },
      takeaway: "**확인 질문**, **첫 명령**, **가설**, **단기 조치**와 **장기 조치** 순서다",
      narration: "SSH 불가, 지연 증가, 배포 뒤 오류 모두 같은 틀로 푼다(가정). 확인 질문 뒤에 첫 명령을 치고 가설을 세운 다음 단기 조치와 장기 조치를 나눈다.",
      mentions: ["확인 질문", "첫 명령", "가설", "단기 조치", "장기 조치"],
    },
    {
      label: "한계",
      title: "load는 방향만 알려 주고 원인은 다음 글이 닫는다",
      subtitle: "10절 · 다섯 글",
      diagram: {
        nodes: [REQ("느리다는 신고"), UP("추세 지표", "warn", "load 값"), FIVE("어디가 막혔나"), FIRST("자원 고르기까지"), CPU("profile로"), D("iostat으로"), LEFT("container", "host 값일 수", "warn"), RIGHT("다섯 글", "원인까지", "accent")],
        edges: [...TOP, go("d", "right")],
        pulses: [ask("d", "right")],
        zoom: ZOOM,
        highlight: ["left", "right"],
      },
      takeaway: "**container** 안의 load는 host 값일 수 있어 추세로만 읽는다",
      narration: "load는 CPU와 디스크 대기를 섞고 늦게 반응하며, container 안에서는 host 전체 값이 보일 수 있다. 자원 안의 원인은 이어지는 다섯 글에서 내려가 본다.",
      mentions: ["container", "load", "다섯 글"],
    },
    {
      label: "연습",
      title: "다른 숫자로 다음 판단을 예상해 본다",
      subtitle: "11절 · 세 문제",
      diagram: {
        nodes: [REQ("8 CPU 서버"), UP("12.0·11.8·4.1", "accent"), CPU("r 3"), D("b 9", "warn"), LEFT("스레드 2개", "첫 표본 값?"), RIGHT("KILLABLE", "load에 들까?")],
        edges: [go("req", "up"), go("up", "cpu"), go("up", "d")],
        zoom: ZOOM,
        highlight: ["left", "right"],
      },
      takeaway: "**r 3**과 **b 9**, **스레드 2개**, **KILLABLE** 잠을 직접 판정한다",
      narration: "8 CPU 서버의 r 3, b 9에서 무엇을 칠지 고른다. 스레드 2개를 띄운 첫 표본 값과 TASK_KILLABLE 잠이 load에 들어가는지도 계산해 본다.",
      mentions: ["r 3", "b 9", "스레드 2개", "KILLABLE"],
    },
  ],
};
