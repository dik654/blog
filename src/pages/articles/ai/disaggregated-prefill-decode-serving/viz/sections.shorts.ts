import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/disaggregated-prefill-decode-serving의 절 머리 흐름 그림. 숫자는 해당 절 본문의 값만 쓴다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* names */
export const PD_NAMES: ShortExplainerSpec = {
  id: "pdd-names",
  tag: "6절 이름",
  question: "P와 D는 무엇?",
  scenes: [
    {
      label: "읽기",
      title: "입력을 읽어 KV를 만드는 쪽이 P다",
      subtitle: "prefill",
      diagram: { nodes: [N("in", "입력", "네 자리", C[0], R[0], "accent"), N("p", "prefill P", "KV 생성", C[0], R[1]), N("kv", "K와 V", "128B", C[1], R[1], "store")], edges: [{ from: "in", to: "p" }], pulses: [{ from: "in", to: "p", kind: "payload" }], highlight: ["p", "kv"] },
      takeaway: "**prefill P**가 **K와 V**를 만든다",
      narration: "입력 네 자리를 prefill P가 읽어 K와 V라는 중간 기록 128B를 만든다.",
      mentions: ["prefill P", "K와 V"],
    },
    {
      label: "생성",
      title: "그 기록으로 다음 출력을 잇는 쪽이 D다",
      subtitle: "decode",
      diagram: { nodes: [N("in", "입력", "네 자리", C[0], R[0], "accent"), N("p", "prefill P", "KV 생성", C[0], R[1]), N("kv", "K와 V", "128B", C[1], R[1], "store"), N("d", "decode D", "출력 생성", C[0], R[2], "accent"), N("w", "가중치", "양쪽 보유", C[1], R[2])], edges: [{ from: "kv", to: "d" }], pulses: [{ from: "kv", to: "d", kind: "payload" }], highlight: ["d", "w"] },
      takeaway: "**decode D**도 모델 **가중치**를 따로 둔다",
      narration: "decode D는 K와 V를 참고해 다음 출력을 만든다. 두 복사본은 각자 가중치를 유지한다.",
      mentions: ["decode D", "K와 V", "가중치"],
    },
    {
      label: "시계",
      title: "시간 지표는 시작과 끝을 정해야 한다",
      subtitle: "TTFT와 ITL",
      diagram: { nodes: [N("in", "입력", "네 자리", C[0], R[0], "accent"), N("p", "prefill P", "KV 생성", C[0], R[1]), N("kv", "K와 V", "128B", C[1], R[1], "store"), N("d", "decode D", "출력 생성", C[0], R[2], "accent"), N("w", "가중치", "양쪽 보유", C[1], R[2]), N("t", "TTFT", "첫 출력까지", C[0], R[3], "accent"), N("i", "ITL", "출력 간격", C[1], R[3])], edges: [{ from: "t", to: "i" }], pulses: [{ from: "t", to: "i", kind: "payload" }], highlight: ["t", "i"] },
      takeaway: "**TTFT**는 첫 출력까지, **ITL**은 간격이다",
      narration: "TTFT는 첫 출력까지, ITL은 그 뒤 출력 사이의 시간이다. 어느 쪽 출력이 첫 출력인지는 프록시 규칙에 따라 다르다.",
      mentions: ["TTFT", "ITL"],
    },
  ],
};

/* request-trace */
export const PD_TRACE: ShortExplainerSpec = {
  id: "pdd-trace",
  tag: "7절 요청 추적",
  question: "8 ms는 어디서 오나?",
  scenes: [
    {
      label: "4 ms",
      title: "P가 기록을 만들지만 출력은 안 보낸다",
      subtitle: "P의 계산 끝",
      diagram: { nodes: [N("r", "요청 R", "네 자리", C[0], R[0], "accent"), N("p", "P", "4 ms 완료", C[0], R[1]), N("o", "시험 출력", "안 보냄", C[1], R[1], "muted")], edges: [{ from: "r", to: "p" }], pulses: [{ from: "r", to: "p", kind: "payload" }], highlight: ["p"] },
      takeaway: "**P**가 만든 **시험 출력**은 나가지 않는다",
      narration: "요청 R이 P에 닿아 4 ms에 KV와 시험 출력을 만들지만 프록시는 이것을 내보내지 않는다.",
      mentions: ["P", "시험 출력", "요청 R"],
    },
    {
      label: "6 ms",
      title: "D가 128B를 읽어 온다",
      subtitle: "복사 완료",
      diagram: { nodes: [N("r", "요청 R", "네 자리", C[0], R[0], "accent"), N("p", "P", "4 ms 완료", C[0], R[1]), N("o", "시험 출력", "안 보냄", C[1], R[1], "muted"), N("d", "D", "6 ms 수신", C[0], R[2], "accent")], edges: [{ from: "p", to: "d" }], pulses: [{ from: "p", to: "d", kind: "payload" }], highlight: ["d"] },
      takeaway: "**D**는 128B를 6 ms에 다 받는다",
      narration: "D는 자리를 잡고 64B/ms로 128B를 읽는다. 끝날 때까지 P는 원본을 보관한다.",
      mentions: ["D", "P"],
    },
    {
      label: "8 ms",
      title: "마지막 입력을 다시 계산해 답한다",
      subtitle: "첫 출력",
      diagram: { nodes: [N("r", "요청 R", "네 자리", C[0], R[0], "accent"), N("p", "P", "4 ms 완료", C[0], R[1]), N("o", "시험 출력", "안 보냄", C[1], R[1], "muted"), N("d", "D", "6 ms 수신", C[0], R[2], "accent"), N("u", "첫 출력", "8 ms", C[1], R[2], "store")], edges: [{ from: "d", to: "u" }], pulses: [{ from: "d", to: "u", kind: "payload" }], highlight: ["u"] },
      takeaway: "**첫 출력**은 재계산 2 ms 뒤 8 ms에 나온다",
      narration: "D는 완료 위치를 4에서 3으로 낮춰 마지막 입력을 재계산하고 8 ms에 첫 출력을 낸다.",
      mentions: ["첫 출력", "D"],
    },
  ],
};

/* proxy-output */
export const PD_OUTPUT: ShortExplainerSpec = {
  id: "pdd-output",
  tag: "9절 출력 주인",
  question: "누구 바이트가 가나?",
  scenes: [
    {
      label: "받음",
      title: "P의 응답에는 출력과 전달 정보가 있다",
      subtitle: "_handle_completions",
      diagram: { nodes: [N("res", "P 응답", "JSON", C[0], R[0], "accent"), N("k", "전달 정보", "블록·접속", C[0], R[1]), N("o", "P 출력", "yield 안 함", C[1], R[1], "muted")], edges: [{ from: "res", to: "k" }], pulses: [{ from: "res", to: "k", kind: "payload" }], highlight: ["k", "o"] },
      takeaway: "**전달 정보**만 쓰고 **P 출력**은 버린다",
      narration: "P 응답에서 kv_transfer_params인 전달 정보를 꺼내고 P 출력 문자열은 내보내지 않는다.",
      mentions: ["전달 정보", "P 출력", "P 응답"],
    },
    {
      label: "합류",
      title: "원래 요청에 붙여 D에 보낸다",
      subtitle: "stream_service_response",
      diagram: { nodes: [N("res", "P 응답", "JSON", C[0], R[0], "accent"), N("k", "전달 정보", "블록·접속", C[0], R[1]), N("o", "P 출력", "yield 안 함", C[1], R[1], "muted"), N("d", "D", "원래 요청", C[0], R[2], "accent")], edges: [{ from: "k", to: "d" }], pulses: [{ from: "k", to: "d", kind: "payload" }], highlight: ["d"] },
      takeaway: "**D**가 **전달 정보**가 붙은 원래 요청을 받는다",
      narration: "원래 요청 객체에 전달 정보를 붙여 D로 보낸다. 복사본이 아니라 원래 요청이다.",
      mentions: ["D", "전달 정보"],
    },
    {
      label: "내보냄",
      title: "밖으로는 D의 바이트만 나간다",
      subtitle: "StreamingResponse",
      diagram: { nodes: [N("res", "P 응답", "JSON", C[0], R[0], "accent"), N("k", "전달 정보", "블록·접속", C[0], R[1]), N("o", "P 출력", "yield 안 함", C[1], R[1], "muted"), N("d", "D", "원래 요청", C[0], R[2], "accent"), N("u", "사용자", "D 바이트만", C[1], R[2], "store")], edges: [{ from: "d", to: "u" }], pulses: [{ from: "d", to: "u", kind: "payload" }], highlight: ["u"] },
      takeaway: "**사용자**가 받는 것은 D의 바이트뿐이다",
      narration: "이후 D가 낸 바이트만 사용자에게 간다. P가 4 ms에 만든 결과는 여기 없다.",
      mentions: ["사용자", "D", "P"],
    },
  ],
};

/* cache-reuse */
export const PD_REUSE: ShortExplainerSpec = {
  id: "pdd-reuse",
  tag: "12절 재사용",
  question: "다시 옮겨야 하나?",
  scenes: [
    {
      label: "확인",
      title: "D에 기록이 다 있는지 센다",
      subtitle: "로컬 블록 목록",
      diagram: { nodes: [N("r", "요청 R", "128B 필요", C[0], R[0], "accent"), N("d", "D 캐시", "모두 있음", C[0], R[1]), N("p", "P 원본", "보관 중", C[1], R[1])], edges: [{ from: "r", to: "d" }], pulses: [{ from: "r", to: "d", kind: "payload" }], highlight: ["d"] },
      takeaway: "**D 캐시**에 있으면 다시 읽지 않는다",
      narration: "요청 R에 필요한 128B가 D 캐시에 모두 있으면 P에서 다시 읽을 필요가 없다.",
      mentions: ["D 캐시", "요청 R"],
    },
    {
      label: "알림",
      title: "데이터 없이 완료만 알린다",
      subtitle: "보관 끝내기",
      diagram: { nodes: [N("r", "요청 R", "128B 필요", C[0], R[0], "accent"), N("d", "D 캐시", "모두 있음", C[0], R[1]), N("p", "P 원본", "보관 중", C[1], R[1]), N("n", "완료 알림", "데이터 0B", C[0], R[2], "accent")], edges: [{ from: "d", to: "n" }], pulses: [{ from: "d", to: "n", kind: "payload" }], highlight: ["n", "p"] },
      takeaway: "**완료 알림**으로 P의 보관이 끝난다",
      narration: "pull worker는 데이터 대신 완료 알림을 P에 보내 불필요한 보관을 끝낸다.",
      mentions: ["완료 알림"],
    },
    {
      label: "층별",
      title: "비동기가 층별 전송은 아니다",
      subtitle: "hook은 비어 있다",
      diagram: { nodes: [N("r", "요청 R", "128B 필요", C[0], R[0], "accent"), N("d", "D 캐시", "모두 있음", C[0], R[1]), N("p", "P 원본", "보관 중", C[1], R[1]), N("n", "완료 알림", "데이터 0B", C[0], R[2], "accent"), N("h", "layer hook", "pass", C[1], R[2], "warn"), N("s", "층별 전송", "별도 설계", C[0], R[3], "muted")], edges: [{ from: "h", to: "s" }], pulses: [{ from: "h", to: "s", kind: "payload" }], highlight: ["h", "s"] },
      takeaway: "**layer hook**이 비어 있어 **층별 전송**은 없다",
      narration: "이 버전의 pull 구현은 layer hook이 pass라서 층별 전송을 하지 않는다.",
      mentions: ["layer hook", "층별 전송"],
    },
  ],
};

/* transfer-bytes */
export const PD_BYTES: ShortExplainerSpec = {
  id: "pdd-bytes",
  tag: "15절 바이트 셈",
  question: "몇 바이트를 옮기나?",
  scenes: [
    {
      label: "한 자리",
      title: "한 자리의 KV는 32B다",
      subtitle: "곱셈 다섯 번",
      diagram: { nodes: [N("a", "2층·K·V", "head 2", C[0], R[0], "accent"), N("b", "한 자리", "32B", C[0], R[1]), N("c", "숫자 2B", "폭 2", C[1], R[1])], edges: [{ from: "a", to: "b" }], pulses: [{ from: "a", to: "b", kind: "payload" }], highlight: ["b"] },
      takeaway: "**한 자리** 기록은 **32B**다",
      narration: "두 종류, 두 층, 두 head, 폭 2에 숫자 2B를 곱하면 한 자리는 32B다.",
      mentions: ["한 자리", "32B"],
    },
    {
      label: "네 자리",
      title: "작은 예는 네 자리라 128B다",
      subtitle: "논리 payload",
      diagram: { nodes: [N("a", "2층·K·V", "head 2", C[0], R[0], "accent"), N("b", "한 자리", "32B", C[0], R[1]), N("c", "숫자 2B", "폭 2", C[1], R[1]), N("n", "네 자리", "128B", C[0], R[2], "store")], edges: [{ from: "b", to: "n" }], pulses: [{ from: "b", to: "n", kind: "payload" }], highlight: ["n"] },
      takeaway: "**네 자리**면 128B가 된다",
      narration: "한 자리 32B가 네 자리면 128B다. 이 값은 논리 크기다.",
      mentions: ["네 자리", "한 자리"],
    },
    {
      label: "큰 가정",
      title: "같은 식에 큰 값을 넣는다",
      subtitle: "32층·입력 4096",
      diagram: { nodes: [N("a", "2층·K·V", "head 2", C[0], R[0], "accent"), N("b", "한 자리", "32B", C[0], R[1]), N("c", "숫자 2B", "폭 2", C[1], R[1]), N("n", "네 자리", "128B", C[0], R[2], "store"), N("m", "512 MiB", "4096 위치", C[1], R[2], "store"), N("x", "제외", "여백·헤더", C[0], R[3], "muted")], edges: [{ from: "n", to: "m" }], pulses: [{ from: "n", to: "m", kind: "payload" }], highlight: ["m", "x"] },
      takeaway: "큰 가정에서는 **512 MiB**가 된다",
      narration: "32층, KV head 8, 폭 128, 2B, 입력 4096이면 512 MiB다. 여백과 헤더는 제외한 값이다.",
      mentions: ["512 MiB", "여백", "헤더"],
    },
  ],
};

/* paper-distserve */
export const PD_DISTSERVE: ShortExplainerSpec = {
  id: "pdd-distserve",
  tag: "19절 DistServe",
  question: "복사본 몇 개?",
  scenes: [
    {
      label: "후보",
      title: "병렬 구성 후보를 먼저 세운다",
      subtitle: "Algorithm 1",
      diagram: { nodes: [N("c", "후보 구성", "병렬 방식", C[0], R[0], "accent"), N("g", "goodput", "지연 목표 안", C[0], R[1]), N("l", "링크·메모리", "함께 검사", C[1], R[1])], edges: [{ from: "c", to: "g" }], pulses: [{ from: "c", to: "g", kind: "payload" }], highlight: ["g"] },
      takeaway: "**goodput**으로 **후보 구성**을 견준다",
      narration: "후보 구성마다 지연 목표를 지키는 처리 능력인 goodput을 구하고 링크와 메모리도 본다.",
      mentions: ["goodput", "후보 구성", "링크", "메모리"],
    },
    {
      label: "목표",
      title: "목표 요청률을 넣는다",
      subtitle: "10 요청/s 예",
      diagram: { nodes: [N("c", "후보 구성", "병렬 방식", C[0], R[0], "accent"), N("g", "goodput", "지연 목표 안", C[0], R[1]), N("l", "링크·메모리", "함께 검사", C[1], R[1]), N("t", "목표 10", "요청/s", C[0], R[2], "accent")], edges: [{ from: "g", to: "t" }], pulses: [{ from: "g", to: "t", kind: "payload" }], highlight: ["t"] },
      takeaway: "**목표 10**에 맞춰 복사본 수를 올림한다",
      narration: "예의 목표는 10요청/s다. 복사본 하나의 goodput으로 나눠 올림한다.",
      mentions: ["목표 10", "goodput"],
    },
    {
      label: "올림",
      title: "P는 2개, D는 3개가 된다",
      subtitle: "가정한 값",
      diagram: { nodes: [N("c", "후보 구성", "병렬 방식", C[0], R[0], "accent"), N("g", "goodput", "지연 목표 안", C[0], R[1]), N("l", "링크·메모리", "함께 검사", C[1], R[1]), N("t", "목표 10", "요청/s", C[0], R[2], "accent"), N("p", "P 5/s", "복사본 2", C[1], R[2], "store"), N("d", "D 4/s", "복사본 3", C[0], R[3], "store")], edges: [{ from: "t", to: "d" }], pulses: [{ from: "t", to: "d", kind: "payload" }], highlight: ["p", "d"] },
      takeaway: "**P 5/s**는 2개, **D 4/s**는 3개다",
      narration: "P가 복사본당 5, D가 4요청/s면 10요청/s에는 2와 3이 된다. 가정한 값이다.",
      mentions: ["P 5/s", "D 4/s"],
    },
  ],
};

/* paper-mooncake */
export const PD_MOONCAKE: ShortExplainerSpec = {
  id: "pdd-mooncake",
  tag: "20절 Mooncake",
  question: "어디에 저장하나?",
  scenes: [
    {
      label: "가져오기",
      title: "앞부분을 CPU 저장소에서 가져온다",
      subtitle: "분산 저장",
      diagram: { nodes: [N("s", "CPU 저장소", "prefix", C[0], R[0], "store"), N("p", "prefill", "앞부분 수신", C[0], R[1], "accent"), N("n", "새 KV", "층별 저장", C[1], R[1])], edges: [{ from: "s", to: "p" }], pulses: [{ from: "s", to: "p", kind: "payload" }], highlight: ["p"] },
      takeaway: "**prefill**은 **CPU 저장소**에서 앞부분을 가져온다",
      narration: "prefill은 CPU 저장소에서 앞부분을 받고, 새 KV는 층별로 저장해 옮긴다.",
      mentions: ["prefill", "CPU 저장소", "새 KV"],
    },
    {
      label: "평가 판",
      title: "출판본의 실험 조건을 확인한다",
      subtitle: "FAST2025",
      diagram: { nodes: [N("s", "CPU 저장소", "prefix", C[0], R[0], "store"), N("p", "prefill", "앞부분 수신", C[0], R[1], "accent"), N("n", "새 KV", "층별 저장", C[1], R[1]), N("a", "FAST판", "LLaMA3", C[0], R[2], "accent")], edges: [{ from: "p", to: "a" }], pulses: [{ from: "p", to: "a", kind: "payload" }], highlight: ["a"] },
      takeaway: "**FAST판**은 LLaMA3 구조의 dummy 모델이다",
      narration: "FAST판은 LLaMA3-70B 구조의 dummy 모델과 vLLM 0.5.1 비교를 쓴다.",
      mentions: ["FAST판"],
    },
    {
      label: "섞지 않기",
      title: "판마다 숫자가 다르다",
      subtitle: "arXiv v4",
      diagram: { nodes: [N("s", "CPU 저장소", "prefix", C[0], R[0], "store"), N("p", "prefill", "앞부분 수신", C[0], R[1], "accent"), N("n", "새 KV", "층별 저장", C[1], R[1]), N("a", "FAST판", "LLaMA3", C[0], R[2], "accent"), N("v", "arXiv v4", "525%·75%", C[1], R[2], "muted"), N("o", "운영 보고", "115%·107%", C[0], R[3])], edges: [{ from: "a", to: "v" }], pulses: [{ from: "a", to: "v", kind: "payload" }], highlight: ["v", "o"] },
      takeaway: "**arXiv v4**와 **운영 보고**는 따로 읽는다",
      narration: "arXiv v4의 525%·75%는 FAST판 실험이나 운영 보고와 섞지 않는다.",
      mentions: ["arXiv v4", "운영 보고", "FAST판"],
    },
  ],
};

/* heterogeneous */
export const PD_HETERO: ShortExplainerSpec = {
  id: "pdd-hetero",
  tag: "21절 이종 배치",
  question: "다른 GPU면?",
  scenes: [
    {
      label: "병목",
      title: "무엇에 막히는지 재 본다",
      subtitle: "프로파일",
      diagram: { nodes: [N("p", "P", "계산 위주?", C[0], R[0], "accent"), N("q", "프로파일", "실제 측정", C[0], R[1]), N("d", "D", "메모리 위주?", C[1], R[1])], edges: [{ from: "p", to: "q" }], pulses: [{ from: "p", to: "q", kind: "payload" }], highlight: ["q"] },
      takeaway: "**프로파일**로 병목을 확인한다",
      narration: "P와 D가 계산·메모리·통신 중 무엇에 막히는지는 프로파일로 확인한다.",
      mentions: ["프로파일", "P", "D"],
    },
    {
      label: "두 장",
      title: "두 장뿐이어도 두 안이 있다",
      subtitle: "P1·D1과 혼합",
      diagram: { nodes: [N("p", "P", "계산 위주?", C[0], R[0], "accent"), N("q", "프로파일", "실제 측정", C[0], R[1]), N("d", "D", "메모리 위주?", C[1], R[1]), N("s", "P1·D1", "분리", C[0], R[2], "accent"), N("m", "혼합 2", "조각 조절", C[1], R[2])], edges: [{ from: "s", to: "m" }], pulses: [{ from: "s", to: "m", kind: "payload" }], highlight: ["s", "m"] },
      takeaway: "두 장이면 **P1·D1**과 **혼합 2**를 견준다",
      narration: "GPU 두 장이면 P1·D1 분리와 혼합 복제본 2개가 후보다.",
      mentions: ["P1·D1", "혼합 2"],
    },
    {
      label: "같은 부하",
      title: "같은 요청 흐름에서 잰다",
      subtitle: "지연과 유휴",
      diagram: { nodes: [N("p", "P", "계산 위주?", C[0], R[0], "accent"), N("q", "프로파일", "실제 측정", C[0], R[1]), N("d", "D", "메모리 위주?", C[1], R[1]), N("s", "P1·D1", "분리", C[0], R[2], "accent"), N("m", "혼합 2", "조각 조절", C[1], R[2]), N("same", "같은 부하", "지연·유휴", C[0], R[3], "store")], edges: [{ from: "s", to: "same" }], pulses: [{ from: "s", to: "same", kind: "payload" }], highlight: ["same"] },
      takeaway: "**같은 부하**에서 첫 출력과 간격을 함께 잰다",
      narration: "같은 부하에서 첫 출력과 간격을 재고, 분리 쪽은 링크와 유휴 시간까지 넣는다.",
      mentions: ["같은 부하"],
    },
  ],
};

/* failures */
export const PD_FAIL: ShortExplainerSpec = {
  id: "pdd-fail",
  tag: "22절 실패 처리",
  question: "실패하면 어디로?",
  scenes: [
    {
      label: "표시",
      title: "일부만 온 블록은 실패로 표시한다",
      subtitle: "잘못된 성공 금지",
      diagram: { nodes: [N("k", "128B", "일부 도착", C[0], R[0], "warn"), N("f", "실패 표시", "블록 범위", C[0], R[1], "accent"), N("r", "재계산", "선택", C[1], R[1], "store")], edges: [{ from: "k", to: "f" }], pulses: [{ from: "k", to: "f", kind: "payload" }], highlight: ["f"] },
      takeaway: "**실패 표시** 뒤 **재계산**하거나 실패시킨다",
      narration: "128B가 일부만 오면 성공으로 치지 않는다. 실패 표시를 하고 재계산하거나 요청을 실패시킨다.",
      mentions: ["실패 표시", "재계산", "128B"],
    },
    {
      label: "기본값",
      title: "로드 실패의 기본은 fail이다",
      subtitle: "NIXL 문서",
      diagram: { nodes: [N("k", "128B", "일부 도착", C[0], R[0], "warn"), N("f", "실패 표시", "블록 범위", C[0], R[1], "accent"), N("r", "재계산", "선택", C[1], R[1], "store"), N("def", "fail 기본", "recompute 선택", C[0], R[2])], edges: [{ from: "f", to: "def" }], pulses: [{ from: "f", to: "def", kind: "payload" }], highlight: ["def"] },
      takeaway: "**fail 기본**에서 재계산은 따로 고른다",
      narration: "고정한 문서는 KV 로드 실패의 fail 기본과 선택적 recompute를 구분한다.",
      mentions: ["fail 기본"],
    },
    {
      label: "정리",
      title: "취소된 요청의 원본도 풀어 준다",
      subtitle: "보관의 끝",
      diagram: { nodes: [N("k", "128B", "일부 도착", C[0], R[0], "warn"), N("f", "실패 표시", "블록 범위", C[0], R[1], "accent"), N("r", "재계산", "선택", C[1], R[1], "store"), N("def", "fail 기본", "recompute 선택", C[0], R[2]), N("p", "P 보관", "끝내기", C[1], R[2], "accent"), N("m", "읽는 메모리", "재사용 금지", C[0], R[3], "muted")], edges: [{ from: "def", to: "p" }], pulses: [{ from: "def", to: "p", kind: "payload" }], highlight: ["p", "m"] },
      takeaway: "**P 보관**은 끝내되 **읽는 메모리**는 둔다",
      narration: "취소나 미수신에도 P 보관은 끝나야 하고, 아직 읽는 메모리는 다시 쓰지 않는다.",
      mentions: ["P 보관", "읽는 메모리"],
    },
  ],
};

/* boundary */
export const PD_BOUNDARY: ShortExplainerSpec = {
  id: "pdd-boundary",
  tag: "23절 확인 범위",
  question: "어디까지 확인했나?",
  scenes: [
    {
      label: "읽은 것",
      title: "고정 원문의 분기를 따라갔다",
      subtitle: "vLLM·SGLang",
      diagram: { nodes: [N("v", "vLLM", "0.27.1", C[0], R[0], "accent"), N("c", "코드 분기", "읽어 확인", C[0], R[1]), N("s", "SGLang", "35f3c96", C[1], R[1], "accent")], edges: [{ from: "v", to: "c" }], pulses: [{ from: "v", to: "c", kind: "payload" }], highlight: ["c"] },
      takeaway: "**vLLM**과 **SGLang**의 코드 분기를 읽었다",
      narration: "vLLM은 6e448d0, SGLang은 35f3c96으로 고정하고 코드 분기를 대조했다.",
      mentions: ["vLLM", "SGLang", "코드 분기"],
    },
    {
      label: "가정",
      title: "시간과 크기는 잰 값이 아니다",
      subtitle: "설명용",
      diagram: { nodes: [N("v", "vLLM", "0.27.1", C[0], R[0], "accent"), N("c", "코드 분기", "읽어 확인", C[0], R[1]), N("s", "SGLang", "35f3c96", C[1], R[1], "accent"), N("n", "4·6·8 ms", "설명용", C[0], R[2], "muted")], edges: [{ from: "c", to: "n" }], pulses: [{ from: "c", to: "n", kind: "payload" }], highlight: ["n"] },
      takeaway: "**4·6·8 ms**는 설명용 가정이다",
      narration: "128B와 4·6·8 ms는 GPU를 돌려 잰 값이 아니라 설명용이다.",
      mentions: ["4·6·8 ms"],
    },
    {
      label: "경고",
      title: "분리가 처리량을 약속하지 않는다",
      subtitle: "vLLM 문서",
      diagram: { nodes: [N("v", "vLLM", "0.27.1", C[0], R[0], "accent"), N("c", "코드 분기", "읽어 확인", C[0], R[1]), N("s", "SGLang", "35f3c96", C[1], R[1], "accent"), N("n", "4·6·8 ms", "설명용", C[0], R[2], "muted"), N("w", "문서 경고", "TTFT·ITL 조정", C[1], R[2], "warn")], edges: [{ from: "n", to: "w" }], pulses: [{ from: "n", to: "w", kind: "payload" }], highlight: ["w"] },
      takeaway: "**문서 경고**: 처리량 개선 기능이 아니다",
      narration: "vLLM의 분리 prefill 문서는 목적이 TTFT·ITL 조정이며 처리량 개선 기능이 아니라고 적는다.",
      mentions: ["문서 경고", "TTFT·ITL"],
    },
  ],
};

