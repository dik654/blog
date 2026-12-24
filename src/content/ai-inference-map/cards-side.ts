import type { MapCard } from "./types.ts";

/**
 * 옆 갈래 두 칸: 데이터센터(전력·냉각·랙)와 측정(TTFT·TPOT·처리량).
 * 측정 칸은 세 부분(무엇을 재나 / 어떻게 재나 / 함정)으로 나눠 파일 안 순서도 그 순서를 따릅니다.
 * 근거: /cs/gpu/dc-power-intake-path, /cs/gpu/dc-cooling-operations, /cs/gpu/hw-power-cooling,
 *       /cs/ai/serving-latency-metrics-and-slo, /cs/ai/llm-token-big-picture(2절, 9절),
 *       /cs/ai/serving-benchmark-methodology, /cs/ai/agent-serving-slo-and-capacity, /cs/ai/llm-evaluation-criteria-and-methods.
 */
export const SIDE_CARDS: readonly MapCard[] = [
  {
    id: "pdu-load",
    layer: "datacenter",
    kind: "실무",
    concept: "랙 PDU 부하",
    question: "랙 PDU 한 줄에는 정격의 몇 %까지 실어야 할까?",
    aliases: ["A·B 전원 중 하나가 끊기면 남은 줄은 버틸까?", "PDU 부하는 얼마나 여유를 둬?", "이중화 전원(A·B)에서 한쪽만으로 최대 전력을 감당해야 하는 이유는?"],
    prereq: ["power-path"],
    deeper: [{ label: "데이터센터 전기 인입 경로", href: "/cs/gpu/dc-power-intake-path" }],
    tiers: {
      basic: {
        text: "40%입니다. 서버 전원 두 개가 A·B 줄에 부하를 반씩 나눠 들고 있다가 한 줄이 끊기면 남은 줄이 전부를 받으므로, 평소 30A 줄에 12A(40%)를 실어야 혼자 24A를 들어도 80% 안에서 랙 전체를 버팁니다.",
        figure: {
          kind: "compare",
          caption: "30A 줄 두 개 (가정)",
          columns: [
            { title: "평소", tone: "accent", items: ["A 12A (40%)", "B 12A (40%)"] },
            { title: "B를 내렸을 때", tone: "warn", items: ["A 24A (80%)", "B 0A"] },
          ],
        },
      },
      deep: {
        text: "40%는 서버 전원이 부하를 반씩 나눠 든다는 전제와 단상 랙 합계 위에 선 숫자입니다. 증설로 장비가 바뀌면 다시 계산하고, B쪽 UPS 정비처럼 한쪽을 일부러 내리는 날이 바로 이 여유를 쓰는 날입니다.",
      },
    },
  },
  {
    id: "power-path",
    layer: "datacenter",
    kind: "원리",
    concept: "전기 인입 경로",
    question: "GPU 랙의 전기는 어디서 어떻게 들어올까?",
    aliases: ["UPS와 PDU는 어디에 있어?", "정전이 나면 서버는 어떻게 버텨?", "서버 전원이 왜 두 개야?"],
    prereq: [],
    deeper: [
      { label: "데이터센터 전기 인입 경로", href: "/cs/gpu/dc-power-intake-path" },
      { label: "서버 전력·냉각", href: "/cs/gpu/hw-power-cooling" },
    ],
    tiers: {
      basic: {
        text: "전력회사 회선이 수변전 설비(변압기, 회선 전환 장치)를 지나 UPS와 랙 PDU를 거쳐 서버로 갑니다. 서버 전원 두 개는 A·B 두 PDU에 하나씩 꽂습니다. 회선을 바꾸는 짧은 틈은 UPS 배터리가 메워 서버는 끊김을 모릅니다.",
        figure: {
          kind: "flow",
          caption: "전기가 흐르는 방향",
          steps: [
            { label: "전력회사 회선", note: "보통 2회선" },
            { label: "수변전 설비", note: "변압기, 회선 전환(ALTS)" },
            { label: "UPS", note: "전환하는 틈을 배터리로", tone: "accent" },
            { label: "랙 PDU A·B", note: "서버 전원 두 개를 하나씩", tone: "store" },
          ],
          links: ["고압", "저압", "랙까지"],
        },
      },
      deep: {
        text: "전력회사가 기본으로 주는 2회선은 같은 변전소의 다른 주변압기에서 오는 것이 원칙이라, 변전소 모선 고장에는 함께 끊길 수 있습니다. 다른 변전소에서 받으려면 따로 요청하고 협의해야 합니다.",
      },
    },
  },
  {
    id: "power-to-heat",
    layer: "datacenter",
    kind: "원리",
    concept: "전기와 열",
    question: "GPU가 쓴 전기는 결국 어디로 갈까?",
    aliases: ["전력과 냉각은 왜 같이 계산해?", "서버 1kW면 열은 얼마야?"],
    prereq: ["power-path"],
    deeper: [
      { label: "서버 전력·냉각", href: "/cs/gpu/hw-power-cooling" },
      { label: "데이터센터 냉각 운영", href: "/cs/gpu/dc-cooling-operations" },
    ],
    tiers: {
      basic: {
        text: "거의 전부 열이 됩니다. 서버가 쓴 전기는 팬까지 포함해 실내 열로 바뀌므로, 2kW를 계속 쓰는 서버는 약 2kW의 열을 냅니다. 그래서 전원과 냉각은 같은 숫자의 두 면이고, 랙에 넣을 전력은 빼낼 수 있는 열로도 제한됩니다.",
      },
    },
  },
  {
    id: "cooling-minutes",
    layer: "datacenter",
    kind: "원리",
    concept: "냉각 정지 시간",
    question: "냉각이 멈추면 서버실은 몇 분을 버틸까?",
    aliases: ["데이터센터 냉각이 멈추면 어떻게 돼?", "냉동기가 서면 온도는 얼마나 빨리 올라?"],
    prereq: ["power-to-heat"],
    deeper: [{ label: "데이터센터 냉각 운영", href: "/cs/gpu/dc-cooling-operations" }],
    tiers: {
      basic: {
        text: "분 단위입니다. 공기만 데워진다고 보면 서버가 400kW를 쓰는 방은 분당 약 6°C씩 올라 20°C에서 32°C까지 2분입니다. 실제로는 벽·랙·배관의 물이 열을 나눠 받아 더 느리지만, 처음 1~2분은 이 계산에 가깝습니다.",
      },
      deep: {
        text: "계산은 이렇습니다. 방 공기 약 4,000kg을 1K 올리는 데 4.0MJ이 들고 서버는 1초에 0.4MJ을 넣으니 10초에 1K입니다. 같은 방에 2MW를 넣으면 분당 30°C가 됩니다. 물로 식히는 랙은 펌프가 서면 남는 시간이 초 단위라 따로 셉니다.",
        figure: {
          kind: "flow",
          caption: "공기만 데워진다는 가정",
          steps: [
            { label: "4.0MJ", note: "공기 4,000kg을 1K 올리는 열" },
            { label: "0.4MJ/초", note: "서버 400kW" },
            { label: "10초에 1K", note: "분당 6°C", tone: "warn" },
          ],
          links: ["÷", "="],
        },
      },
    },
  },
  {
    id: "ttft-only-up",
    layer: "metrics",
    part: "what",
    kind: "실무",
    concept: "TTFT만 늘 때",
    question: "TTFT만 늘고 TPOT은 그대로면 어디를 의심하나?",
    aliases: ["첫 글자만 늦어졌어", "TPOT은 정상인데 사용자가 느리다고 해", "대기 줄이 TTFT에 들어가?"],
    prereq: ["ttft-tpot"],
    deeper: [
      { label: "TTFT·TPOT·ITL과 SLO", href: "/cs/ai/serving-latency-metrics-and-slo" },
      { label: "Scheduling step 해부", href: "/cs/ai/continuous-batching-step-anatomy" },
    ],
    tiers: {
      basic: {
        text: "첫 토큰 앞의 구간을 의심합니다. 대기 줄(동시 요청 상한이나 KV 자리에 막혀 waiting에 선 시간), 네트워크, 길어진 프롬프트의 prefill입니다. TPOT이 그대로라는 것은 decode 스텝 자체는 그대로라는 뜻이라, GPU를 바꾸기 전에 대기 요청 수와 프롬프트 길이 분포부터 봅니다.",
        figure: {
          kind: "flow",
          caption: "TTFT 안에 든 세 구간",
          steps: [
            { label: "대기 줄", note: "동시 요청 상한·KV 자리", tone: "warn" },
            { label: "네트워크", note: "보내고 받는 시간" },
            { label: "prefill", note: "프롬프트가 길면 늘어남", tone: "accent" },
          ],
          links: ["자리가 나면", "첫 토큰까지"],
        },
      },
    },
  },
  {
    id: "agent-completion",
    layer: "metrics",
    part: "what",
    kind: "실무",
    concept: "에이전트 작업 완료 시간",
    question: "챗봇으로는 여유롭던 GPU가 에이전트로 바꾸자 금방 밀린다. 무엇을 재야 하나?",
    aliases: ["같은 GPU에서 챗봇은 여유로운데 에이전트로 바꾸니 금방 밀린다. 왜인가?", "동시 사용자를 늘렸더니 토큰 속도는 거의 그대로인데 작업 완료 시간만 크게 늘었다. 어디가 막힌 건가?"],
    prereq: ["ttft-tpot", "prefix-cache"],
    deeper: [{ label: "에이전트 서빙 용량은 SLO를 지키는 동시 에이전트 수로 잽니다", href: "/cs/ai/agent-serving-slo-and-capacity" }],
    tiers: {
      basic: {
        text: "에이전트는 매 호출에 지금까지의 대화와 도구 결과를 통째로 다시 보내고, 답을 받아야 다음 호출을 합니다. 한 호출의 느린 답이 수십 턴에 걸쳐 쌓이므로 토큰 속도 대신 작업 완료 시간과 SLO를 지키며 동시에 돌릴 수 있는 에이전트 수로 잽니다.",
      },
      deep: {
        text: "앞부분 기록이 KV 캐시에 남아 있으면 새로 붙은 도구 결과만 계산하지만, 밀려나 지워졌다면 문맥 전체를 다시 읽습니다. 동시 에이전트가 늘어 캐시가 밀려나기 시작하는 지점에서 토큰 속도는 그대로인데 완료 시간이 갑자기 늘 수 있습니다.",
      },
    },
  },
  {
    id: "ttft-tpot",
    layer: "metrics",
    part: "what",
    kind: "원리",
    concept: "TTFT와 TPOT",
    question: "TTFT와 TPOT는 각각 어느 구간을 잴까?",
    aliases: ["TTFT는 서버 계산 시간이야?", "첫 토큰 지연에 무엇이 들어가?", "TPOT와 ITL은 같아?", "사용자에게 응답 시간을 약속할 때 완료 시간과 첫 토큰 중 무엇을 기준으로 삼나?"],
    prereq: ["autoregressive"],
    deeper: [
      { label: "TTFT·TPOT·ITL과 SLO", href: "/cs/ai/serving-latency-metrics-and-slo" },
      { label: "토큰 하나가 나오기까지 · 2절", href: "/cs/ai/llm-token-big-picture#stopwatch" },
    ],
    shorts: { spec: "ttft", href: "/cs/ai/llm-token-big-picture#stopwatch" },
    tiers: {
      basic: {
        text: "TTFT는 요청을 보낸 순간부터 첫 토큰을 받은 순간까지라서 대기 줄·네트워크·prefill이 모두 들어갑니다. TPOT는 첫 토큰 뒤 토큰 하나당 걸린 시간입니다. 줄에서 200ms를 더 서면 모델이 같아도 TTFT가 200ms 늘어납니다.",
        figure: {
          kind: "flow",
          caption: "사용자 쪽 시계",
          steps: [
            { label: "보냄", note: "시계 시작" },
            { label: "대기 줄 + prefill", note: "여기까지 TTFT", tone: "accent" },
            { label: "토큰 2, 3, 4 …", note: "간격 평균이 TPOT", tone: "store" },
          ],
          links: ["네트워크", "첫 토큰 도착"],
        },
      },
    },
  },
  {
    id: "percentile",
    layer: "metrics",
    part: "what",
    kind: "원리",
    concept: "percentile SLO",
    question: "지연은 왜 평균 대신 p99로 볼까?",
    aliases: ["평균 말고 p99를 보는 이유는?", "SLO는 왜 percentile로 정해?"],
    prereq: ["ttft-tpot"],
    deeper: [{ label: "TTFT·TPOT·ITL과 SLO", href: "/cs/ai/serving-latency-metrics-and-slo" }],
    tiers: {
      basic: {
        text: "평균은 드문 긴 멈춤을 묻습니다. 토큰 간격 199개 중 하나만 220ms이고 나머지가 50ms면 TPOT는 약 50.85ms로 거의 그대로입니다. p99는 느린 쪽 1%의 경계라 이런 멈춤을 드러내므로, 목표(SLO)는 percentile로 약속합니다.",
      },
      deep: {
        text: "도착률이 처리율에 가까워지면 자리를 기다리는 시간이 TTFT 앞에 붙고, preemption 같은 멈춤이 간격 하나를 크게 튀게 합니다. 원인은 지표가 아니라 대기·중단 기록에서 따로 찾습니다. percentile 계산 방식(가장 가까운 순위, 선형 보간)도 도구마다 달라 함께 적습니다.",
      },
    },
  },
  {
    id: "throughput-latency",
    layer: "metrics",
    part: "what",
    kind: "원리",
    concept: "처리량과 지연",
    question: "배치를 키우면 처리량과 지연은 어떻게 변할까?",
    aliases: ["처리량을 올리면 지연은?", "서버 토큰/s와 사용자 체감은 같아?", "부하를 올려도 분당 완료 작업 수가 더 늘지 않는 지점은 무엇을 뜻하나?", "사용자당 속도를 올리면 토큰 단가는 어떻게 움직이나?"],
    prereq: ["continuous-batching", "ttft-tpot"],
    deeper: [
      { label: "토큰 하나가 나오기까지 · 9절", href: "/cs/ai/llm-token-big-picture#batch" },
      { label: "서빙 성능 측정 방법", href: "/cs/ai/serving-benchmark-methodology" },
    ],
    shorts: { spec: "kv-batch", href: "/cs/ai/llm-token-big-picture#batch" },
    tiers: {
      basic: {
        text: "서버 처리량은 늘고, 요청 하나의 TPOT는 조금씩 늡니다. 스텝 하나가 20ms라고 두면(가정) 요청 4개를 묶은 배치는 초당 200토큰, 1개는 50토큰을 냅니다. 가중치를 스텝마다 한 번 읽어 묶인 요청이 나눠 쓰기 때문입니다.",
        figure: {
          kind: "compare",
          caption: "같은 20ms 스텝 (가정)",
          columns: [
            { title: "요청 4개 배치", tone: "accent", items: ["스텝당 4토큰", "200 토큰/s"] },
            { title: "요청 1개", tone: "base", items: ["스텝당 1토큰", "50 토큰/s"] },
          ],
        },
      },
      deep: {
        text: "부하를 더 올려도 완료 수가 늘지 않고 지연만 늘면 포화점입니다. 그 뒤로 들어온 요청은 대기열에서 기다릴 뿐입니다. 거꾸로 사용자 한 명이 받는 속도를 약속하면 배치를 그만큼 작게 써야 해서 GPU당 처리량이 줄고 토큰당 원가가 오릅니다. 속도 약속은 곧 배치 크기 약속입니다.",
      },
    },
  },
  {
    id: "load-users",
    layer: "metrics",
    part: "how",
    kind: "실무",
    concept: "동시 사용자와 동시 요청",
    question: "'동시 N명'이라는 요구를 받으면 부하 시험을 어떻게 짜나?",
    aliases: ["동시 접속자 N명과 동시 요청 N건은 왜 다른 부하인가?", "이 서버로 몇 명까지 받나요에 어떻게 답하나?", "닫힌 부하와 열린 부하는 무엇이 다른가?"],
    prereq: ["ttft-tpot", "percentile"],
    deeper: [
      { label: "서빙 성능은 부하를 단계적으로 높여 정상 구간에서 비교합니다", href: "/cs/ai/serving-benchmark-methodology#load" },
      { label: "에이전트 서빙 용량은 SLO를 지키는 동시 에이전트 수로 잽니다", href: "/cs/ai/agent-serving-slo-and-capacity#measure" },
    ],
    tiers: {
      basic: {
        text: "사람은 답을 읽고 다음 질문을 쓰는 동안 쉬므로 동시 접속자 N명은 동시 요청 N건보다 가벼운 부하입니다. 실제 세션의 요청 순서와 대기 시간을 재생하거나, 부하를 단계적으로 올리며 SLO를 지키는 최대치를 찾고 그 값을 요청 형태와 함께 답합니다.",
      },
      deep: {
        text: "동시 요청 수를 고정하는 닫힌 방식은 요청이 끝나야 다음을 보내므로 실제 도착률이 서버 속도에 묶여, 서버가 느려지면 부하도 같이 줄어 보입니다. 도착률을 정하는 열린 방식은 서버 속도와 상관없이 요청이 들어옵니다. 실제 서비스가 동시성 제한을 갖는다면 둘 다 잽니다.",
      },
    },
  },
  {
    id: "compare-fixed",
    layer: "metrics",
    part: "how",
    kind: "실무",
    concept: "비교 전에 고정할 것",
    question: "두 모델의 처리량이 몇 배 차이 났다. 결론 내리기 전에 무엇을 확인하나?",
    aliases: ["두 모델의 처리량을 비교했더니 한쪽이 몇 배 앞섰다", "서버 벤치마크 수치를 서로 비교할 때 조건을 어떻게 고정하나?"],
    prereq: ["load-users"],
    deeper: [{ label: "서빙 성능은 부하를 단계적으로 높여 정상 구간에서 비교합니다", href: "/cs/ai/serving-benchmark-methodology#protocol" }],
    tiers: {
      basic: {
        text: "같은 엔진·설정·입력 분포에서 쟀는지, 출력 길이가 같은지, 준비 구간을 빼고 정상 구간만 썼는지를 봅니다. 한 모델이 짧게 답하면 같은 시간에 요청을 더 끝내 처리량이 높아 보입니다. 바꾼 것이 모델 하나뿐일 때만 차이를 모델 탓으로 돌립니다.",
      },
    },
  },
  {
    id: "report-conditions",
    layer: "metrics",
    part: "how",
    kind: "실무",
    concept: "숫자에 붙일 조건",
    question: "측정 결과를 보고할 때 숫자 옆에 반드시 붙일 조건은?",
    aliases: ["측정 결과를 보고할 때 숫자 옆에 반드시 붙여야 하는 조건은?", "용량 요구를 받으면 GPU 수를 말하기 전에 무엇을 물어야 하나?"],
    prereq: ["compare-fixed"],
    deeper: [{ label: "서빙 성능은 부하를 단계적으로 높여 정상 구간에서 비교합니다", href: "/cs/ai/serving-benchmark-methodology#reproducibility" }],
    tiers: {
      basic: {
        text: "모델과 정밀도, 엔진과 버전·주요 설정, 입력·출력 길이 분포, 부하 방식(동시 요청 수인지 도착률인지), 준비·측정 구간, 장비, 반복 횟수입니다. 하나라도 빠지면 같은 숫자를 다시 얻을 수 없고 다른 조건의 숫자와 비교할 수도 없습니다.",
      },
      easy: {
        text: "용량 요구를 받았을 때도 같은 목록을 거꾸로 묻습니다. 요청이 얼마나 길고, 답은 얼마나 길며, 몇 초 안에 첫 글자와 끝이 와야 하는지 정해져야 GPU 수를 셀 수 있습니다.",
      },
    },
  },
  {
    id: "mock-load",
    layer: "metrics",
    part: "traps",
    kind: "실무",
    concept: "흉내 낸 부하",
    question: "부하 시험에서 즉시 답하는 모의 도구와 고정 길이 합성 입력을 썼다. 결과를 어떻게 읽나?",
    aliases: ["부하 시험에서 도구 응답 시간이 거의 0인 모의 도구를 썼다. 결과를 어떻게 읽어야 하나?", "부하 시험에서 답변 완료 시간이 다른 시험보다 짧게 나왔다. 무엇을 확인해야 하나?"],
    prereq: ["load-users"],
    deeper: [
      { label: "서빙 성능은 부하를 단계적으로 높여 정상 구간에서 비교합니다", href: "/cs/ai/serving-benchmark-methodology#taxonomy" },
      { label: "에이전트 서빙 용량은 SLO를 지키는 동시 에이전트 수로 잽니다", href: "/cs/ai/agent-serving-slo-and-capacity" },
    ],
    tiers: {
      basic: {
        text: "흉내 낸 부분만큼 실제와 다르다고 읽습니다. 도구 대기가 0이면 작업 완료 시간에 도구 시간이 빠지고, 세션은 쉬지 않고 다음 호출을 보냅니다. 고정 길이 합성 입력은 실제 길이 분포의 긴 꼬리를 빼 P99를 낮춥니다. 결과 옆에 무엇을 흉내 냈는지 적습니다.",
      },
    },
  },
  {
    id: "small-sample",
    layer: "metrics",
    part: "traps",
    kind: "실무",
    concept: "적은 문항의 오차",
    question: "더 많이 압축한 모델이 덜 압축한 모델보다 점수가 높게 나왔다. 어떻게 읽나?",
    aliases: ["표본 수가 적을 때 모델 간 작은 오류율 차이를 믿어도 되나?", "LLM 채점으로 쟀더니 점수가 이상하게 낮게 나왔다. 무엇부터 의심하나?"],
    prereq: ["report-conditions"],
    deeper: [
      { label: "LLM 평가는 criteria·metric·비교 방식 세 층으로 나뉩니다", href: "/cs/ai/llm-evaluation-criteria-and-methods" },
      { label: "평가는 golden set을 채우고 offline·shadow·A/B를 통과해야 신뢰됩니다", href: "/cs/ai/evaluation-datasets-and-pipelines" },
    ],
    tiers: {
      basic: {
        text: "먼저 문항 수로 오차를 봅니다. 정답률 80%를 100문항으로 쟀다면 95% 신뢰구간이 대략 ±8%포인트라, 몇 점 차이로는 순서를 말할 수 없습니다. LLM이 채점했다면 채점 지시문과 답 형식 정규화가 맞는지도 먼저 확인합니다.",
      },
      deep: {
        text: "구간은 정규 근사로 1.96 × √(p(1−p)/n)입니다. p=0.8, n=100이면 √0.0016=0.04이고 1.96을 곱해 약 0.078입니다. 차이를 말하려면 문항을 늘리거나, 같은 문항에서 두 모델이 엇갈린 문항만 세는 짝지은 비교를 씁니다.",
      },
    },
  },
  {
    id: "greedy-repeat",
    layer: "metrics",
    part: "traps",
    kind: "원리",
    concept: "온도 0 반복",
    question: "온도 0으로 같은 문항을 다섯 번 돌려 다섯 번 다 맞았다. 표본이 다섯 개인가?",
    aliases: ["temperature 0으로 반복 측정하면 표본이 늘어나나?", "그리디 디코딩으로 여러 번 돌리면 무엇을 잰 것인가?"],
    prereq: ["small-sample", "autoregressive"],
    deeper: [{ label: "LLM 평가는 criteria·metric·비교 방식 세 층으로 나뉩니다", href: "/cs/ai/llm-evaluation-criteria-and-methods" }],
    tiers: {
      basic: {
        text: "아닙니다. 온도 0의 그리디 디코딩은 같은 입력에 거의 같은 답을 내므로 다섯 번 반복은 한 번 잰 것에 가깝습니다. 결론이 샘플링에도 버티는지 보려면 실제로 쓰는 온도에서 여러 번 뽑거나 문항 자체를 늘립니다.",
      },
    },
  },
];
