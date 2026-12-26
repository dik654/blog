// 장면 1 overview, 장면 2 tiers, 장면 3 hit-rate, 장면 4 break-even, 장면 5 piece-size, 장면 6 compression, 장면 7 connector, 장면 8 network, 장면 9 limits
import type { ShortExplainerSpec, ShortNode, ShortDiagram } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/kv-cache-tiering-offload-vs-recompute(2권 1부 3장 3.4절). 장 흐름의 "GPU 밖으로" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절 9개(순서 그대로): 위 주석의 목록과 같다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 흐름과 같은 자리(C0·R0)에 있고, 옮겨지는 KV 값은 하늘색 네모다.
 * 숫자는 모두 글에 있는 설명용 가정: 8,192 token = 1 GiB, CPU 25 GB/s 43 ms, 다시 계산 328 ms, 적중 13.3%·98.7%,
 * 기준선 3.3 GB/s, 32 KiB 조각 2.9 GB/s, 4배 압축 268 ms, NIC 10 GB/s ÷ 4 = 2.5 GB/s, 복사 선로 약 37%.
 */
const ZOOM = { path: ["2권 추론", "KV 자리", "GPU 밖으로"], origin: { x: 66, y: 173 } } as const;

type Tone = ShortNode["tone"];
const at = (id: string, label: string, col: 0 | 1, row: 0 | 1 | 2 | 3) => (role: string, tone?: Tone): ShortNode => ({ id, label, role, x: C[col], y: R[row], ...(tone ? { tone } : {}) });
const REQ = at("req", "요청 하나", 0, 0);
const GPU = at("gpu", "GPU", 1, 0);
const CPU = at("cpu", "CPU 메모리", 1, 1);
const FAR = at("far", "먼 계층", 1, 2);
const CALC = at("calc", "다시 계산", 0, 1);
const SET = at("set", "작업 집합", 0, 2);
const LINE = at("line", "기준선", 0, 2);
const COPY = at("copy", "복사 호출", 0, 3);
const SCHED = at("sched", "스케줄러 쪽", 0, 2);
const WORK = at("work", "워커 쪽", 0, 3);

const pic = (nodes: ShortNode[], edges: NonNullable<ShortDiagram["edges"]>, pulses: NonNullable<ShortDiagram["pulses"]>, highlight: string[]): ShortDiagram => ({ nodes, edges, pulses, highlight, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kv-tiering",
  tag: "GPU 밖으로",
  question: "KV를 옮길까 다시 만들까?",
  scenes: [
    {
      label: "밀려남",
      title: "자리가 차면 1 GiB짜리 앞부분이 밀려난다",
      subtitle: "1절 · 버리면 다시 계산",
      diagram: pic(
        [REQ("8,192토큰 앞부분", "accent"), GPU("자리 없음", "warn"), CALC("328 ms")],
        [{ from: "req", to: "gpu" }, { from: "req", to: "calc" }],
        [{ from: "req", to: "calc", kind: "request" }],
        ["gpu"],
      ),
      takeaway: "버리면 **다시 계산**에 328 ms가 든다",
      narration: "요청 하나가 같은 8,192토큰 앞부분을 다시 가져왔는데 GPU 자리가 차서 그 KV 1 GiB가 이미 밀려나 있다. 버렸다면 다시 계산하는 데 328 ms가 든다(설명용 가정).",
      mentions: ["요청 하나", "GPU", "다시 계산"],
    },
    {
      label: "계층",
      title: "버리지 않고 더 넓고 느린 곳에 내려 둔다",
      subtitle: "2절 · 계층별 1 GiB 이동",
      diagram: pic(
        [REQ("8,192토큰 앞부분", "accent"), GPU("40 GiB 몫"), CALC("328 ms", "muted"), CPU("43 ms", "store"), FAR("디스크·서버", "store")],
        [{ from: "gpu", to: "cpu" }, { from: "cpu", to: "far" }],
        [{ from: "gpu", to: "cpu", kind: "payload" }],
        ["cpu", "far"],
      ),
      takeaway: "**CPU 메모리**와 **먼 계층**이 사본을 받는다",
      narration: "GPU에서 밀려난 KV는 CPU 메모리로, 더 멀리는 디스크나 다른 서버 같은 먼 계층으로 내려 둔다. CPU에서 1 GiB를 올리는 데는 약 43 ms가 걸린다.",
      mentions: ["CPU 메모리", "먼 계층", "GPU"],
    },
    {
      label: "적중",
      title: "CPU 계층을 더하면 적중률이 13.3%에서 98.7%",
      subtitle: "3절 · 용량 ÷ 작업 집합",
      diagram: pic(
        [REQ("초당 10번", "accent"), GPU("적중 13.3%"), CALC("매초 0.04초"), CPU("합쳐 98.7%", "accent"), FAR("디스크·서버", "muted"), SET("300종", "store")],
        [{ from: "gpu", to: "cpu", dir: "none" }],
        [{ from: "gpu", to: "cpu", kind: "payload" }],
        ["set", "cpu"],
      ),
      takeaway: "**작업 집합** 대비 용량이 적중률을 정한다",
      narration: "1 GiB짜리 앞부분 300종이 작업 집합이면 GPU만으로는 13.3%, CPU 메모리를 더하면 98.7%가 적중한다. 매초 prefill 일은 2.84초치에서 0.04초치로 준다.",
      mentions: ["작업 집합", "CPU 메모리", "GPU"],
    },
    {
      label: "기준선",
      title: "3.3 GB/s보다 빠른 곳의 사본만 가져온다",
      subtitle: "4절 · 128 KiB × 25,000 token/s",
      diagram: pic(
        [REQ("8,192토큰 앞부분", "accent"), GPU("43 ms에 받음"), CALC("328 ms"), CPU("25 GB/s", "store"), FAR("10·6·1 GB/s", "muted"), LINE("3.3 GB/s", "accent")],
        [{ from: "cpu", to: "gpu" }, { from: "line", to: "far", dir: "none" }],
        [{ from: "cpu", to: "gpu", kind: "payload" }],
        ["line"],
      ),
      takeaway: "**기준선**은 길이와 무관한 대역폭 하나다",
      narration: "옮기는 시간과 다시 계산하는 시간이 같아지는 기준선은 3.3 GB/s다. 25 GB/s인 CPU 메모리는 43 ms에 올라와 328 ms 계산을 이기지만 1 GB/s 길은 진다.",
      mentions: ["기준선", "CPU 메모리"],
    },
    {
      label: "조각",
      title: "32 KiB씩 옮기면 선로가 빨라도 진다",
      subtitle: "5절 · 호출 준비 10 µs",
      diagram: pic(
        [REQ("8,192토큰 앞부분", "accent"), GPU("371 ms 대기", "warn"), CALC("328 ms"), CPU("선로 25 GB/s", "store"), FAR("10·6·1 GB/s", "muted"), LINE("3.3 GB/s"), COPY("2.9 GB/s", "warn")],
        [{ from: "cpu", to: "gpu", dashed: true }, { from: "copy", to: "line" }],
        [{ from: "cpu", to: "gpu", kind: "payload" }],
        ["copy"],
      ),
      takeaway: "작은 **복사 호출**은 실효 대역폭을 끌어내린다",
      narration: "선로가 25 GB/s여도 32 KiB 복사 호출마다 10 µs가 들면 실효는 2.9 GB/s로 기준선 아래다. 32 MiB로 묶으면 다시 43 ms에 올라온다.",
      mentions: ["복사 호출", "기준선"],
    },
    {
      label: "압축",
      title: "느린 망은 4배 줄여 268 ms로 만든다",
      subtitle: "6절 · 1,074 ms ÷ 4",
      diagram: pic(
        [REQ("8,192토큰 앞부분", "accent"), GPU("기다림"), CALC("328 ms"), CPU("받아 둠", "muted"), FAR("4배 압축 전송", "accent"), LINE("3.3 GB/s", "muted")],
        [{ from: "far", to: "cpu" }, { from: "cpu", to: "gpu", dashed: true }],
        [{ from: "far", to: "cpu", kind: "payload" }],
        ["far"],
      ),
      takeaway: "**먼 계층**의 사본은 줄여 보내면 앞선다",
      narration: "1 GB/s 망 너머 먼 계층의 사본은 1,074 ms라 진다. 4배 압축해 보내면 약 268 ms로 328 ms 다시 계산보다 짧다. 압축을 푸는 시간은 뺀 값이고, 그래도 느린 조각만 다시 계산한다.",
      mentions: ["먼 계층", "다시 계산"],
    },
    {
      label: "연결부",
      title: "정하는 쪽과 옮기는 쪽이 일을 나눈다",
      subtitle: "7절 · 엔진과 저장소 사이",
      diagram: pic(
        [REQ("8,192토큰 앞부분", "accent"), GPU("층별로 받음"), CALC("질문만 계산"), CPU("사본 있음", "store"), FAR("디스크·서버", "muted"), SCHED("무엇을 옮길지", "accent"), WORK("층별로 옮김", "accent")],
        [{ from: "sched", to: "work" }, { from: "cpu", to: "gpu" }],
        [{ from: "cpu", to: "gpu", kind: "payload" }],
        ["sched", "work"],
      ),
      takeaway: "**스케줄러 쪽**이 정하고 **워커 쪽**이 옮긴다",
      narration: "엔진과 저장소 사이 연결부에서 스케줄러 쪽은 어떤 전송을 할지 정하고, 워커 쪽은 KV를 층별로 저장하고 불러온다.",
      mentions: ["스케줄러 쪽", "워커 쪽"],
    },
    {
      label: "망",
      title: "요청 넷이 NIC 하나를 나누면 2.5 GB/s",
      subtitle: "8절 · 10 GB/s ÷ 4",
      diagram: pic(
        [REQ("요청 넷 중 하나", "accent"), GPU("기다림"), CALC("328 ms", "accent"), CPU("받아 둠", "muted"), FAR("2.5 GB/s", "warn"), LINE("3.3 GB/s")],
        [{ from: "line", to: "far", dir: "none" }, { from: "calc", to: "gpu", dashed: true }],
        [{ from: "calc", to: "gpu", kind: "payload" }],
        ["far"],
      ),
      takeaway: "나눠 쓰는 망은 **기준선** 아래로 떨어진다",
      narration: "다른 서버의 NIC 실효 10 GB/s를 요청 넷이 한꺼번에 가져가면 요청 하나의 몫은 2.5 GB/s다. 기준선 3.3 GB/s 아래라 다시 계산이 낫다.",
      mentions: ["요청 하나", "기준선", "다시 계산"],
    },
    {
      label: "한계",
      title: "같은 앞부분이어야 하고 내릴 때도 선로를 쓴다",
      subtitle: "9절 · 장비에서 재서 판단",
      diagram: pic(
        [REQ("토큰까지 같아야", "accent"), GPU("계산 뒤 내림"), CALC("곡선 재기"), CPU("쓰기도 선로", "warn"), FAR("모델·설정 기록", "muted")],
        [{ from: "gpu", to: "cpu" }],
        [{ from: "gpu", to: "cpu", kind: "payload" }],
        ["cpu"],
      ),
      takeaway: "**요청 하나**의 앞부분이 다르면 사본은 못 쓴다",
      narration: "요청 하나의 앞부분은 한 토큰도 다르지 않아야 사본을 쓸 수 있고, GPU에서 내리는 복사도 같은 선로를 쓴다. 판정은 장비에서 올리는 시간과 다시 계산하는 시간을 재서 한다.",
      mentions: ["요청 하나", "GPU", "다시 계산"],
    },
  ],
};
