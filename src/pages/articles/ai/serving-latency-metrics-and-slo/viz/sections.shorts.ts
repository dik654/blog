import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리의 작은 흐름 그림. 절 하나에 묶음 하나이고, 숫자는 그 절 본문의 값(대부분 설명용 가정)이다. */
type Tone = ShortNode["tone"];
type Box = readonly [label: string, role: string, tone?: Tone];
/** 상자는 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → 다음 줄 순서로 놓고 선이 그 길을 따라간다. */
const SLOTS = [
  [C[0], R[0]],
  [C[1], R[0]],
  [C[1], R[1]],
  [C[0], R[1]],
  [C[0], R[2]],
  [C[1], R[2]],
] as const;
function D(boxes: readonly Box[], lit: readonly number[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: tone ?? (lit.includes(i) ? "accent" : "base") }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges.at(-1);
  return { nodes, edges, highlight: lit.map((i) => `n${i}`), pulses: last ? [{ ...last, kind: "request" }] : [] };
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "lat-overview",
  tag: "두 장면",
  question: "늦다는 말은 언제일까?",
  scenes: [
    {
      label: "한 마디",
      title: "답변이 늦다는 말에는 두 장면이 섞여 있다",
      subtitle: "같은 불만, 다른 순간",
      diagram: D([["요청 하나", "답변이 늦다"], ["첫 대기", "화면이 빔"], ["중간 멈춤", "다음 차례", "muted"]], [1]),
      takeaway: "**첫 대기**는 질문을 보낸 뒤 화면이 비어 있는 시간이다",
      narration: "요청 하나를 보냈는데 한참 화면이 비어 있다면 첫 대기가 긴 것이다. 늦다는 말 뒤에 숨은 첫 번째 장면이다.",
      mentions: ["요청 하나", "첫 대기"],
    },
    {
      label: "끊김",
      title: "글자가 나오다가 중간에 끊기기도 한다",
      subtitle: "두 번째 장면",
      diagram: D([["요청 하나", "답변이 늦다"], ["첫 대기", "화면이 빔"], ["중간 멈춤", "글자가 끊김"]], [2]),
      takeaway: "**중간 멈춤**은 첫 글자가 나온 뒤의 끊김이다",
      narration: "첫 글자가 빨리 나와도 도중에 글자가 끊길 수 있다. 전체 시간이 같아도 첫 대기와 중간 멈춤은 뒤질 곳이 다르다.",
      mentions: ["첫 대기", "중간 멈춤"],
    },
    {
      label: "읽는 길",
      title: "한 요청을 계산하고, 묶고, 코드로 확인한다",
      subtitle: "이 글의 순서",
      diagram: D([["요청 하나", "답변이 늦다"], ["직접 계산", "작은 숫자"], ["여러 요청", "약속 판정"], ["측정 코드", "무엇을 세나"]], [1, 2, 3]),
      takeaway: "**직접 계산**이 손에 익은 뒤에 약속과 코드를 본다",
      narration: "먼저 요청 하나의 도착 기록을 직접 계산한다. 이어서 여러 요청을 묶어 약속을 지켰는지 따지고, 끝으로 측정 코드가 무엇을 세는지 확인한다.",
      mentions: ["요청 하나", "직접 계산", "여러 요청", "측정 코드"],
    },
  ],
};

export const BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "lat-blackbox",
  tag: "네 자리",
  question: "측정은 어디서 갈라지나?",
  scenes: [
    {
      label: "기록",
      title: "보낸 시각과 받은 시각을 같은 시계로 남긴다",
      subtitle: "첫째 자리",
      diagram: D([["시각 기록", "같은 시계"], ["간격 계산", "다음 차례", "muted"], ["여러 요청", "다음 차례", "muted"]], [0]),
      takeaway: "**시각 기록**이 뒤의 모든 계산의 재료다",
      narration: "측정기는 요청을 보낸 시각과 응답이 도착한 시각들을 같은 시계로 남긴다.",
      mentions: ["시각 기록", "같은 시계"],
    },
    {
      label: "간격",
      title: "한 요청의 기다림과 간격을 계산한다",
      subtitle: "둘째 자리",
      diagram: D([["시각 기록", "같은 시계"], ["간격 계산", "요청 하나씩"], ["여러 요청", "다음 차례", "muted"]], [1]),
      takeaway: "**간격 계산**은 첫 도착까지와 그 뒤를 나눈다",
      narration: "계산기는 시각 기록에서 첫 도착까지의 시간과 이후 간격을 구한다. 아직 요청 하나만 다룬다.",
      mentions: ["시각 기록", "간격 계산"],
    },
    {
      label: "집계",
      title: "정한 범위의 여러 요청을 모은다",
      subtitle: "셋째 자리",
      diagram: D([["시각 기록", "같은 시계"], ["간격 계산", "요청 하나씩"], ["여러 요청", "기간 안"]], [2]),
      takeaway: "**여러 요청**의 값을 모으려면 범위를 먼저 정한다",
      narration: "간격 계산이 끝난 값을 여러 요청에서 모은다. 어느 기간의 어떤 요청인지가 정해져야 한다.",
      mentions: ["간격 계산", "여러 요청"],
    },
    {
      label: "판정",
      title: "미리 정한 기간과 한도에 견준다",
      subtitle: "넷째 자리",
      diagram: D([["시각 기록", "같은 시계"], ["간격 계산", "요청 하나씩"], ["여러 요청", "기간 안"], ["약속 판정", "한도와 비교"]], [3]),
      takeaway: "**약속 판정**만 남기면 어디가 느렸는지 못 찾는다",
      narration: "마지막에 약속 판정이 통과 여부를 가린다. 값 하나로 네 자리를 대신하면 어느 기다림이 길어졌는지 나중에 확인할 수 없다.",
      mentions: ["약속 판정"],
    },
  ],
};

export const CASE_SHORT: ShortExplainerSpec = {
  id: "lat-case",
  tag: "다섯 도착",
  question: "다섯 조각은 언제 오나?",
  scenes: [
    {
      label: "전송",
      title: "요청을 보낸 순간을 0초로 둔다",
      subtitle: "설명용 가정",
      diagram: D([["요청 하나", "0초에 전송"], ["첫 도착", "다음 차례", "muted"], ["네 간격", "다음 차례", "muted"]], [0]),
      takeaway: "**요청 하나**의 시계는 보낸 순간 0초에서 시작한다",
      narration: "요청 하나를 보낸 순간을 0초로 두자. 응답 토큰 다섯 개가 하나씩 따로 도착한다고 가정한다.",
      mentions: ["요청 하나", "0초"],
    },
    {
      label: "첫 도착",
      title: "1초 뒤에야 화면에 뭔가 보인다",
      subtitle: "첫 토큰 1.000초",
      diagram: D([["요청 하나", "0초에 전송"], ["첫 도착", "1.000초"], ["네 간격", "다음 차례", "muted"]], [1]),
      takeaway: "**첫 도착**까지 1초 동안 화면은 비어 있다",
      narration: "첫 토큰은 1.000초에 도착한다. 이 첫 도착 전까지는 화면에 아무것도 없다.",
      mentions: ["첫 도착", "1.000초"],
    },
    {
      label: "네 간격",
      title: "뒤따르는 네 간격 가운데 하나가 200ms다",
      subtitle: "40·45·200·42ms",
      diagram: D([["요청 하나", "0초에 전송"], ["첫 도착", "1.000초"], ["네 간격", "40·45·200·42"]], [2]),
      takeaway: "**네 간격** 합은 327ms이고 한 칸이 200ms다",
      narration: "네 간격은 40·45·200·42ms이고 합이 327ms다. 세 번째 칸 하나가 나머지 셋을 합친 것보다 길다.",
      mentions: ["네 간격", "40·45·200·42"],
    },
    {
      label: "마지막",
      title: "마지막 도착은 1.327초다",
      subtitle: "전체 시간",
      diagram: D([["요청 하나", "0초에 전송"], ["첫 도착", "1.000초"], ["네 간격", "40·45·200·42"], ["마지막", "1.327초"]], [3]),
      takeaway: "**마지막** 시각만 보면 200ms 멈춤이 사라진다",
      narration: "1초에 327ms를 더하면 마지막 토큰은 1.327초에 온다. 전체 시간 하나만 봐서는 중간에 200ms 멈춘 것이 드러나지 않는다.",
      mentions: ["마지막", "1.327초"],
    },
  ],
};

export const RECORD_SHORT: ShortExplainerSpec = {
  id: "lat-record",
  tag: "남길 것",
  question: "시각 말고 무엇을 남기나?",
  scenes: [
    {
      label: "이벤트",
      title: "어느 요청의 어느 수신인지 함께 남긴다",
      subtitle: "토큰 수도 같이",
      diagram: D([["수신 시각", "언제 왔나"], ["토큰 수", "이벤트마다"], ["실패 포함", "다음 차례", "muted"]], [1]),
      takeaway: "**수신 시각** 옆에 그 이벤트의 **토큰 수**를 붙인다",
      narration: "수신 시각만으로는 부족해서 어느 요청의 어느 이벤트인지, 한 이벤트에 토큰이 몇 개 묶였는지를 함께 남긴다.",
      mentions: ["수신 시각", "토큰 수"],
    },
    {
      label: "집계",
      title: "실패까지 넣어야 빨라진 착시가 없다",
      subtitle: "성공·실패와 조건",
      diagram: D([["수신 시각", "언제 왔나"], ["토큰 수", "이벤트마다"], ["실패 포함", "빼지 않는다"], ["조건", "길이·버전·기간"]], [2, 3]),
      takeaway: "**실패 포함**을 빼면 장애가 늘어도 빨라 보인다",
      narration: "집계 기록에는 성공과 실패, 입력·출력 길이, 도구 버전, 측정 기간을 붙인다. 실패 포함 규칙이 없으면 실패가 늘어난 서비스가 빨라 보일 수 있다.",
      mentions: ["실패 포함"],
    },
    {
      label: "표본",
      title: "무엇을 한 표본으로 세는지 정한다",
      subtitle: "요청 평균과 모든 간격",
      diagram: D([["수신 시각", "언제 왔나"], ["토큰 수", "이벤트마다"], ["실패 포함", "빼지 않는다"], ["조건", "길이·버전·기간"], ["표본 단위", "요청 vs 간격", "warn"]], [4]),
      takeaway: "**표본 단위**가 다르면 긴 응답의 무게가 달라진다",
      narration: "요청마다 평균 하나를 모은 분포와 모든 수신 간격을 모은 분포는 표본 개수가 다르고 긴 응답의 비중도 다르다. 표본 단위를 먼저 고른다.",
      mentions: ["표본 단위"],
    },
  ],
};

export const TERMS_SHORT: ShortExplainerSpec = {
  id: "lat-terms",
  tag: "세 이름",
  question: "세 이름은 어느 구간인가?",
  scenes: [
    {
      label: "TTFT",
      title: "보낸 시각에서 첫 토큰까지가 TTFT다",
      subtitle: "Time to First Token",
      diagram: D([["전송", "client 시계"], ["TTFT", "1초"], ["ITL", "다음 차례", "muted"]], [1]),
      takeaway: "**TTFT**는 **전송**부터 첫 토큰 수신까지다",
      narration: "client가 전송한 시각부터 첫 토큰이 도착할 때까지를 TTFT라 한다. 앞 사례에서는 1초다.",
      mentions: ["TTFT", "전송"],
    },
    {
      label: "ITL",
      title: "이어지는 도착 사이의 간격이 ITL이다",
      subtitle: "Inter-Token Latency",
      diagram: D([["전송", "client 시계"], ["TTFT", "1초"], ["ITL", "40·45·200·42"]], [2]),
      takeaway: "**ITL**은 이웃한 두 도착의 차이다",
      narration: "첫 토큰 뒤에 이어지는 도착 사이의 간격이 ITL이다. 여러 토큰이 한 이벤트에 묶이면 토큰별 시각은 되살릴 수 없다.",
      mentions: ["ITL"],
    },
    {
      label: "E2E",
      title: "마지막 토큰까지의 전체 시간이 E2E다",
      subtitle: "End-to-End latency",
      diagram: D([["전송", "client 시계"], ["TTFT", "1초"], ["ITL", "40·45·200·42"], ["E2E", "1.327초"]], [3]),
      takeaway: "**E2E**는 어느 종료 사건까지인지 정해야 한다",
      narration: "토큰 기준 E2E는 1.327초다. 도구가 마지막 usage 이벤트를 끝으로 삼으면 마지막 토큰 시각과 달라진다. 셋 모두 같은 client 시계에서 잰다.",
      mentions: ["E2E", "client"],
    },
  ],
};

export const LOAD_SHORT: ShortExplainerSpec = {
  id: "lat-load",
  tag: "처리량",
  question: "서버 합계와 내 속도는?",
  scenes: [
    {
      label: "합계",
      title: "60초에 120요청, 출력 24000토큰",
      subtitle: "설명용 가정",
      diagram: D([["60초 구간", "120요청"], ["처리량", "400토큰/s"], ["32개", "다음 차례", "muted"]], [1]),
      takeaway: "**처리량**은 무엇을 어느 구간에서 셌는지 적는다",
      narration: "60초 구간에 120요청이 끝나고 출력 토큰 24000개를 받았다면 처리량은 2요청/s, 400토큰/s다.",
      mentions: ["60초 구간", "처리량"],
    },
    {
      label: "동시 수",
      title: "동시 요청이 늘면 간격도 길어질 수 있다",
      subtitle: "1개·8개·32개 가정",
      diagram: D([["1개", "20ms·50/s"], ["8개", "28ms·286/s"], ["32개", "50ms·640/s"]], [2]),
      takeaway: "합계는 늘어도 한 사람의 **간격**은 길어졌다",
      narration: "동시에 처리하는 요청 1개, 8개, 32개에서 출력 간격은 20, 28, 50ms이고 서버 합계는 50, 약 286, 640토큰/s다. 설명용 가정이며 늘 커진다는 법칙은 아니다.",
      mentions: ["1개", "8개", "32개", "50ms"],
    },
    {
      label: "뒤집힘",
      title: "현장 기록에서 설정의 우열이 뒤집힌다",
      subtitle: "P2P 끔과 켬",
      diagram: D([["동시 100개", "합계 900 대 600"], ["혼자 1개", "44 대 65"], ["뒤집힘", "조건에 따라", "warn"]], [2]),
      takeaway: "**동시 100개**에서는 끈 쪽, **혼자 1개**는 켠 쪽이 빠르다",
      narration: "커뮤니티 기록에서 P2P를 끄면 동시 100개의 합계가 약 900, 켜면 약 600토큰/s다. 혼자 1개일 때는 끈 쪽 44, 켠 쪽 65토큰/s다. 직접 잰 값이 아닌 현장 경험이다.",
      mentions: ["동시 100개", "혼자 1개"],
    },
    {
      label: "기준",
      title: "용량은 요청별 속도를 지키는 부하에서 잰다",
      subtitle: "합계의 최댓값이 아니다",
      diagram: D([["속도 약속", "20토큰/s 이상"], ["900 기록", "요청당 약 9"], ["판정", "기준 미달", "warn"]], [2]),
      takeaway: "**속도 약속**을 지키는 동시성의 합계를 용량으로 쓴다",
      narration: "코딩 에이전트처럼 요청별 하위 25% 속도가 20토큰/s 이상이어야 한다면, 요청당 약 9토큰/s인 900 기록은 기준에 못 미친다.",
      mentions: ["속도 약속", "900 기록"],
    },
  ],
};

export const BENCH_SHORT: ShortExplainerSpec = {
  id: "lat-bench",
  tag: "실제 코드",
  question: "코드는 무엇을 내놓나?",
  scenes: [
    {
      label: "TPOT",
      title: "다섯 토큰 값을 넣으면 81.75ms다",
      subtitle: "vLLM의 TPOT 식",
      diagram: D([["입력 값", "5토큰·1.327"], ["TPOT", "81.75ms"], ["ITL 목록", "다음 차례", "muted"]], [1]),
      takeaway: "**TPOT**는 출력 토큰이 2개 이상일 때만 센다",
      narration: "output_len=5, latency=1.327, ttft=1이라는 입력 값을 넣으면 TPOT=(1.327−1)/4=0.08175초다. 토큰이 하나면 간격이 없어 표본에서 뺀다.",
      mentions: ["입력 값", "TPOT"],
    },
    {
      label: "두 목록",
      title: "같은 요청에서 ITL 목록은 따로 남는다",
      subtitle: "묶음 수신",
      diagram: D([["입력 값", "5토큰·1.327"], ["TPOT", "81.75ms"], ["ITL 목록", "40·287ms", "warn"]], [2]),
      takeaway: "**ITL 목록**과 TPOT는 표본 단위가 다르다",
      narration: "묶음 수신에서도 토큰 5개가 확인되면 TPOT는 같지만 ITL 목록은 40·287ms로 남는다. 두 목록을 합치면 안 된다.",
      mentions: ["ITL 목록", "TPOT"],
    },
    {
      label: "종료",
      title: "usage 이벤트가 끝을 옮기면 값도 달라진다",
      subtitle: "1.350초 가정",
      diagram: D([["입력 값", "5토큰·1.327"], ["usage 끝", "1.350초"], ["TPOT", "87.5ms", "warn"]], [1, 2]),
      takeaway: "**usage 끝**이 1.350초면 TPOT는 87.5ms가 된다",
      narration: "마지막 토큰 뒤 1.350초에 usage 이벤트가 오면 latency가 1.350초가 될 수 있고, TPOT는 87.5ms로 토큰 기준 81.75ms와 달라진다.",
      mentions: ["usage 끝", "TPOT"],
    },
    {
      label: "조건 처리량",
      title: "조건을 모두 만족한 요청만 따로 센다",
      subtitle: "goodput",
      diagram: D([["완료 120개", "60초 동안"], ["만족 90개", "지연 조건"], ["goodput", "1.5요청/s"]], [2]),
      takeaway: "**goodput**은 구간 P95 약속을 자동 판정하지 않는다",
      narration: "완료 120개 가운데 만족 90개만 설정한 지연 조건을 모두 지켰다면 goodput은 90/60=1.5요청/s다. 5분 구간의 P95 약속을 가리는 기능은 아니다.",
      mentions: ["goodput", "완료 120개", "만족 90개"],
    },
  ],
};

export const PROCEDURE_SHORT: ShortExplainerSpec = {
  id: "lat-procedure",
  tag: "판정 순서",
  question: "빠진 관측은 어떻게 세나?",
  scenes: [
    {
      label: "구간",
      title: "평가할 구간과 포함 규칙을 먼저 고정한다",
      subtitle: "하루 288개",
      diagram: D([["평가 구간", "288개 고정"], ["누락 10개", "다음 차례", "muted"], ["실패 3개", "다음 차례", "muted"]], [0]),
      takeaway: "**평가 구간**은 측정하기 전에 정해 둔다",
      narration: "시작 포함·끝 제외인 5분 간격처럼 평가 구간과 최소 표본 수를 미리 정한다. 진행 중이거나 시간을 넘긴 요청은 따로 감시한다.",
      mentions: ["평가 구간"],
    },
    {
      label: "누락",
      title: "측정이 빠진 구간은 통과로 세지 않는다",
      subtitle: "10구간 누락 가정",
      diagram: D([["평가 구간", "288개 고정"], ["누락 10개", "미확인", "warn"], ["실패 3개", "다음 차례", "muted"]], [1]),
      takeaway: "**누락 10개**를 지우고 278개로 통과를 선언하지 않는다",
      narration: "10구간의 측정이 빠지면 나머지 278개가 모두 통과해도 하루 99% 목표를 지켰다고 선언하지 않는다. 누락 10개는 미확인으로 남기는 것이 이 글의 예시 정책이다.",
      mentions: ["누락 10개"],
    },
    {
      label: "실패",
      title: "확인된 실패가 2개를 넘으면 바로 위반이다",
      subtitle: "floor(288×0.01)",
      diagram: D([["평가 구간", "288개 고정"], ["누락 10개", "미확인", "warn"], ["실패 3개", "위반", "warn"]], [2]),
      takeaway: "**실패 3개**면 누락과 상관없이 위반이다",
      narration: "허용 실패는 floor(288×0.01)=2개다. 실패 3개가 확인되면 누락 여부와 관계없이 위반이다.",
      mentions: ["실패 3개"],
    },
    {
      label: "달성",
      title: "관측이 모두 있고 실패가 한도 안일 때만 달성",
      subtitle: "남은 분모는 고정",
      diagram: D([["평가 구간", "288개 고정"], ["누락 10개", "미확인", "warn"], ["실패 3개", "위반", "warn"], ["달성", "둘 다 없음"]], [3]),
      takeaway: "**달성**은 누락이 없고 실패가 2개 이하일 때다",
      narration: "누락도 없고 실패가 허용 한도 안이어야 달성이다. 누락을 실패로 치는 정책도 가능하지만 측정한 뒤에 유리하게 바꾸지는 않는다.",
      mentions: ["달성"],
    },
  ],
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "lat-limits",
  tag: "지표의 끝",
  question: "지표 하나로 다 알 수 있나?",
  scenes: [
    {
      label: "분포",
      title: "간격의 P99가 모든 조건을 보장하지 않는다",
      subtitle: "P99 ≤ 80ms",
      diagram: D([["P99 80ms", "간격 분포"], ["요청 조건", "직접 센다"], ["코딩 에이전트", "다음 차례", "muted"]], [1]),
      takeaway: "**요청 조건**을 통과한 수는 따로 세어야 한다",
      narration: "간격의 P99 80ms 이하를 정해도 요청마다 모든 지연 조건을 지킨다는 뜻은 아니다. 긴 응답이 간격 표본을 많이 내놓아 분포를 끌고 간다.",
      mentions: ["P99 80ms", "요청 조건"],
    },
    {
      label: "속도",
      title: "80ms 간격은 초당 12.5토큰이다",
      subtitle: "약속의 용도",
      diagram: D([["P99 80ms", "초당 12.5"], ["대화형", "쓸 만함"], ["코딩 에이전트", "20 이상 요구", "warn"]], [2]),
      takeaway: "같은 **80ms**도 **코딩 에이전트**에는 느리다",
      narration: "80ms 간격은 초당 12.5토큰이고 MLPerf DeepSeek-R1 Server 기준과 같은 값이다. 대화형 예시로는 쓸 만해도, AA-AgentPerf는 코딩 에이전트에 20토큰/s 이상을 요구한다.",
      mentions: ["80ms", "코딩 에이전트", "대화형"],
    },
    {
      label: "두 상한",
      title: "메모리 상한과 지연 상한은 다를 수 있다",
      subtitle: "재 봐야 안다",
      diagram: D([["메모리 상한", "들어가는 묶음"], ["지연 상한", "약속 지키는 부하"], ["먼저 막힘", "재 봐야", "warn"]], [0, 1]),
      takeaway: "**메모리 상한**과 **지연 상한** 중 어느 것이 먼저인지 잰다",
      narration: "메모리에 들어가는 최대 묶음과 지연 약속을 지키는 최대 부하는 다를 수 있다. 어느 쪽이 먼저 막히는지는 재 봐야 안다.",
      mentions: ["메모리 상한", "지연 상한"],
    },
    {
      label: "같은 조건",
      title: "비교하려면 측정 조건부터 맞춘다",
      subtitle: "평균과 꼬리",
      diagram: D([["평균", "꼬리와 별개"], ["종료 사건", "같게"], ["실패 규칙", "같게"], ["percentile", "같은 방식"]], [1, 2, 3]),
      takeaway: "**평균**이 좋아져도 꼬리가 좋아졌다고 말할 수 없다",
      narration: "평균과 꼬리는 서로를 말해 주지 않는다. 종료 사건, 실패 규칙, percentile 방식, 수집 누락까지 같아야 수치 변화를 해석할 수 있다.",
      mentions: ["평균", "종료 사건", "실패 규칙", "percentile"],
    },
  ],
};
