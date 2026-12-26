// 장면 1 overview, 장면 2 path, 장면 3 format, 장면 4 sleep, 장면 5 wake-time, 장면 6 migrate, 장면 7 scheduler, 장면 8 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/model-sleep-wake-and-load-time(2권 4부 44장 44.6절). 장 층(chapter:operate-serving)의 "재우기" 칸(C1·R3)을 확대한 그림이다.
 * 질문 하나: 내려 둔 모델을 부른 요청은 언제 답을 받나. 구체물: 요청 하나(분홍 원, C0·R0)와 옮겨지는 16 GB 가중치(하늘색 네모).
 * 오른쪽 열은 올라오는 길(원격 → 디스크 → CPU 메모리 → GPU)이고 왼쪽 열은 읽는 방식·다른 서버·서버 고르기다.
 * 숫자는 모두 글에 있는 값(설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영", "재우기"], origin: { x: 222, y: 247 } } as const;

type Tone = ShortNode["tone"];
const req = (role: string): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone: "accent" });
const gpu = (role: string, tone?: Tone): ShortNode => ({ id: "gpu", label: "GPU", role, x: C[1], y: R[0], tone });
const cpu = (role: string, tone?: Tone): ShortNode => ({ id: "cpu", label: "CPU 메모리", role, x: C[1], y: R[1], tone });
const disk = (role: string, tone?: Tone): ShortNode => ({ id: "disk", label: "디스크", role, x: C[1], y: R[2], tone });
const far = (role: string, tone?: Tone): ShortNode => ({ id: "far", label: "원격 저장소", role, x: C[1], y: R[3], tone });
const peer = (role: string, tone?: Tone): ShortNode => ({ id: "peer", label: "다른 서버", role, x: C[0], y: R[1], tone });
const read = (role: string, tone?: Tone): ShortNode => ({ id: "read", label: "읽는 방식", role, x: C[0], y: R[2], tone });
const pick = (role: string, tone?: Tone): ShortNode => ({ id: "pick", label: "서버 고르기", role, x: C[0], y: R[3], tone });

const d = (diagram: Omit<ShortDiagram, "zoom">): ShortDiagram => ({ ...diagram, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-model-sleep",
  tag: "44.6 재우기",
  question: "내린 모델, 언제 답할까?",
  scenes: [
    {
      label: "내려 둠",
      title: "재우기 칸: 부른 모델이 GPU에 없다",
      subtitle: "80 GB에 16 GB 모델 여섯 개",
      diagram: d({
        nodes: [req("내린 모델 질문"), gpu("6개면 96 GB", "warn"), disk("모델 파일", "store")],
        edges: [{ from: "req", to: "gpu" }],
        pulses: [{ from: "req", to: "gpu", kind: "request" }],
        highlight: ["gpu"],
      }),
      takeaway: "**GPU**에 다 못 올려 덜 쓰는 모델을 내린다",
      narration: "8B 모델 여섯 개의 가중치는 96 GB라 80 GB GPU 한 장에 다 올릴 수 없다. 내려 둔 모델을 부른 요청 하나는 디스크 같은 곳에서 가중치가 올라올 때까지 기다린다.",
      mentions: ["GPU", "요청 하나", "96 GB", "디스크"],
    },
    {
      label: "올리는 길",
      title: "가장 느린 구간이 올리는 시간을 정한다",
      subtitle: "16 GB 가중치",
      diagram: d({
        nodes: [req("기다림"), gpu("받는 중"), disk("2.67초", "store"), far("16초", "store")],
        edges: [{ from: "far", to: "disk" }, { from: "disk", to: "gpu" }],
        pulses: [{ from: "far", to: "disk", kind: "payload" }],
        highlight: ["far"],
      }),
      takeaway: "**디스크**면 2.67초, **원격 저장소**면 16초",
      narration: "가중치 16 GB는 원격 저장소, 디스크, 호스트 메모리를 거쳐 GPU에 올라온다. 구간을 겹쳐도 전체 시간은 가장 느린 구간을 따라간다.",
      mentions: ["디스크", "원격 저장소", "GPU"],
    },
    {
      label: "읽는 방식",
      title: "읽는 방식이 나쁘면 선로 속도가 안 나온다",
      subtitle: "큰 덩어리를 순차로",
      diagram: d({
        nodes: [req("기다림"), gpu("받는 중"), disk("2.67초", "store"), far("16초", "muted"), read("순차로 크게", "accent")],
        edges: [{ from: "far", to: "disk", dashed: true }, { from: "disk", to: "gpu" }, { from: "read", to: "disk" }],
        pulses: [{ from: "disk", to: "gpu", kind: "payload" }],
        highlight: ["read"],
      }),
      takeaway: "**읽는 방식**이 디스크 대역폭을 얼마나 쓸지 정한다",
      narration: "작은 조각을 흩어 읽으면 디스크 대역폭이 다 나오지 않는다. 읽는 방식을 바꿔 큰 덩어리를 순차로 읽고 주소는 색인으로 계산한다.",
      mentions: ["읽는 방식", "디스크"],
    },
    {
      label: "재우기",
      title: "내릴 때 가중치를 CPU 메모리에 남긴다",
      subtitle: "프로세스는 끄지 않는다",
      diagram: d({
        nodes: [req("아직 없음"), gpu("자리 비움"), cpu("16 GB 사본", "store"), disk("2.67초", "muted"), far("16초", "muted"), read("순차로 크게", "muted")],
        edges: [{ from: "gpu", to: "cpu" }, { from: "far", to: "disk", dashed: true }],
        pulses: [{ from: "gpu", to: "cpu", kind: "payload" }],
        highlight: ["cpu"],
      }),
      takeaway: "재우면 가중치는 **CPU 메모리**에 남는다",
      narration: "레벨 1로 재우면 가중치를 CPU 메모리로 옮기고 KV 캐시는 버려 GPU를 비운다. 레벨 2는 가중치까지 버려 디스크 같은 곳에서 다시 올린다.",
      mentions: ["CPU 메모리", "GPU", "디스크"],
    },
    {
      label: "깨우기",
      title: "깨우는 시간은 부른 요청만 낸다",
      subtitle: "요청의 5%라면 평균 32 ms",
      diagram: d({
        nodes: [req("0.64초 더"), gpu("받는 중", "accent"), cpu("16 GB 사본", "store"), disk("2.67초", "muted"), far("16초", "muted"), read("순차로 크게", "muted")],
        edges: [{ from: "req", to: "gpu" }, { from: "cpu", to: "gpu" }],
        pulses: [{ from: "cpu", to: "gpu", kind: "payload" }],
        highlight: ["req"],
      }),
      takeaway: "**요청 하나**는 0.64초를 통째로 더 기다린다",
      narration: "CPU 메모리에서 깨우면 그 모델을 부른 요청 하나는 0.64초를 더 기다린다. 요청의 5%만 그렇다면 평균은 32 ms라 작아 보인다.",
      mentions: ["요청 하나", "CPU 메모리", "0.64초"],
    },
    {
      label: "옮기기",
      title: "자리를 내려면 돌던 요청을 옮긴다",
      subtitle: "토큰 34.8 KB, KV는 1.14 GB",
      diagram: d({
        nodes: [req("0.64초 더"), gpu("자리를 냄", "accent"), peer("토큰만 받음"), cpu("16 GB 사본", "store"), disk("2.67초", "muted"), far("16초", "muted"), read("순차로 크게", "muted")],
        edges: [{ from: "gpu", to: "peer" }, { from: "cpu", to: "gpu" }],
        pulses: [{ from: "gpu", to: "peer", kind: "payload" }],
        highlight: ["peer"],
      }),
      takeaway: "**다른 서버**에는 토큰만 보내 다시 계산한다",
      narration: "올릴 GPU가 다른 요청으로 바쁘면 그 요청을 다른 서버로 옮긴다. KV 대신 토큰만 보내면 받는 쪽이 0.348초에 다시 계산한다.",
      mentions: ["다른 서버", "GPU"],
    },
    {
      label: "서버 선택",
      title: "시작이 가장 빠른 서버로 보낸다",
      subtitle: "대기 시간 + 로딩 시간",
      diagram: d({
        nodes: [req("시작할 곳?"), gpu("받는 중"), peer("토큰만 받음"), cpu("16 GB 사본", "store"), disk("2.67초", "muted"), far("16초", "muted"), read("순차로 크게", "muted"), pick("옮기면 0.99초", "accent")],
        edges: [{ from: "cpu", to: "gpu" }],
        pulses: [{ from: "cpu", to: "gpu", kind: "payload" }],
        highlight: ["pick"],
      }),
      takeaway: "**서버 고르기**는 대기와 로딩의 합을 본다",
      narration: "서버 고르기에서는 메모리에 있고 5초 밀린 서버가 5.64초, 디스크의 한가한 서버가 2.67초다. 돌던 요청을 옮기면 앞의 서버가 약 0.99초로 가장 빠르다.",
      mentions: ["서버 고르기", "디스크", "0.99초"],
    },
    {
      label: "한계",
      title: "CPU 메모리와 제어 경로가 먼저 막힌다",
      subtitle: "장비에서 재고 켠다",
      diagram: d({
        nodes: [req("목표와 비교"), gpu("구간별 실측"), peer("토큰만 받음", "muted"), cpu("모델 15개까지", "warn"), disk("2.67초", "muted"), far("16초", "muted"), read("순차로 크게", "muted"), pick("재고 켠다")],
        edges: [{ from: "cpu", to: "gpu" }],
        highlight: ["cpu"],
      }),
      takeaway: "**CPU 메모리**가 차면 더 느린 길로 내려간다",
      narration: "CPU 메모리 224 GiB에는 16 GB 모델 15개가 들어가고, 넘으면 레벨 2나 디스크로 내려간다. 큰 모델의 긴 로딩과 개발용 제어 경로도 남은 한계다.",
      mentions: ["CPU 메모리", "디스크"],
    },
  ],
};
