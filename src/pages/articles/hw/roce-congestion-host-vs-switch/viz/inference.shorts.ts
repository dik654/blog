import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: inference-need(추론은 어디서 망을 쓰나) · reading-vendor-numbers(같은 숫자, 다른 조건).
 * 숫자는 ../../roce-congestion-host-vs-switch.tsx 머리 주석의 값이다. 공급자 표에서 계산한 값과 설명용 가정을 섞지 않는다.
 */


export const ROCE_INFERENCE_SHORT: ShortExplainerSpec = {
  id: "roce-inference-needs",
  tag: "RoCE와 추론",
  question: "추론 요청은 언제 서버 사이의 RDMA 망을 쓸까?",
  scenes: [
    {
      label: "한 서버",
      title: "모델이 한 서버에 들어가면 망을 안 씁니다",
      subtitle: "요청과 응답만 오갑니다",
      diagram: {
        nodes: [
          { id: "user", label: "요청", role: "사용자에서 옴", x: C[0], y: R[0] },
          { id: "a", label: "서버 A", role: "모델이 다 들어감", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "user", to: "a", dir: "both" }],
        pulses: [{ from: "user", to: "a", kind: "request" }, { from: "a", to: "user", kind: "payload", delay: 0.7 }],
        marks: [{ x: 144, y: 150, text: "서버 사이 선은 필요 없음", tone: "muted", anchor: "middle" }],
        highlight: ["a"],
      },
      takeaway: "한 서버 안에서 끝나면 **서버 사이 선**은 필요 없습니다",
      narration: "모델이 서버 A 한 대에 다 들어가면 요청이 들어오고 응답이 나갈 뿐 서버 사이를 오가는 데이터가 없습니다. 이 경우 RDMA 망은 필요하지 않습니다.",
      mentions: ["서버 A", "요청"],
    },
    {
      label: "둘로 쪼갬",
      title: "모델이 두 서버에 걸치면 토큰마다 오갑니다",
      subtitle: "층마다 서버 사이를 건넙니다",
      diagram: {
        nodes: [
          { id: "user", label: "요청", role: "사용자에서 옴", x: C[0], y: R[0] },
          { id: "a", label: "서버 A", role: "앞쪽 층", x: C[1], y: R[0], tone: "accent" },
          { id: "b", label: "서버 B", role: "뒤쪽 층", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "user", to: "a", dir: "both" }, { from: "a", to: "b", dir: "both", label: "토큰마다" }],
        pulses: [{ from: "a", to: "b", kind: "payload", label: "중간값" }, { from: "b", to: "a", kind: "payload", delay: 0.8 }],
        highlight: ["b"],
      },
      takeaway: "토큰마다 **서버 B**와 중간값을 주고받습니다",
      narration: "모델의 층을 서버 A와 서버 B에 나눠 두면 토큰 하나를 만들 때마다 중간값이 서버 사이를 건넙니다. 이 전송 시간이 토큰 사이 간격에 그대로 들어옵니다.",
      mentions: ["서버 A", "서버 B", "중간값"],
    },
    {
      label: "KV 전달",
      title: "prefill 서버가 KV 캐시를 decode 서버로 보냅니다",
      subtitle: "도착해야 첫 토큰이 나옵니다",
      diagram: {
        nodes: [
          { id: "user", label: "요청", role: "긴 입력", x: C[0], y: R[0] },
          { id: "a", label: "prefill 서버", role: "입력을 계산", x: C[1], y: R[0], tone: "accent" },
          { id: "b", label: "decode 서버", role: "토큰을 생성", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "user", to: "a" }, { from: "a", to: "b", label: "KV" }],
        pulses: [{ from: "a", to: "b", kind: "payload", label: "KV 캐시" }],
        highlight: ["b"],
      },
      takeaway: "**KV 캐시**가 도착해야 첫 토큰이 나옵니다",
      narration: "prefill 서버가 긴 입력을 계산해 만든 KV 캐시가 decode 서버에 도착해야 첫 토큰이 나옵니다. 요청 하나의 KV 캐시가 1GB를 넘기도 해서 선이 느리면 첫 토큰이 늦습니다.",
      mentions: ["prefill 서버", "decode 서버", "KV 캐시"],
    },
    {
      label: "조용한 TCP",
      title: "RDMA 망이 없으면 오류 없이 TCP로 떨어집니다",
      subtitle: "느려졌는데 로그에는 아무것도 없습니다",
      diagram: {
        nodes: [
          { id: "user", label: "요청", role: "긴 입력", x: C[0], y: R[0] },
          { id: "a", label: "prefill 서버", role: "입력을 계산", x: C[1], y: R[0] },
          { id: "b", label: "decode 서버", role: "첫 토큰이 늦음", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "user", to: "a" }, { from: "a", to: "b", label: "TCP", dashed: true }],
        pulses: [{ from: "a", to: "b", kind: "payload", label: "KV 캐시" }],
        marks: [{ x: 144, y: 200, text: "전송 종류는 직접 확인", tone: "warn", anchor: "middle" }],
        highlight: ["b"],
      },
      takeaway: "전송이 **TCP**로 떨어져도 오류는 안 납니다",
      narration: "서버 사이에 RDMA 망이 없으면 KV 캐시 전송이 오류 없이 TCP라는 느린 길로 바뀝니다. 그래서 어떤 전송이 실제로 쓰였는지를 직접 확인해야 합니다.",
      mentions: ["TCP", "KV 캐시"],
    },
  ],
};

export const ROCE_NUMBERS_SHORT: ShortExplainerSpec = {
  id: "roce-vendor-number-trace",
  tag: "RoCE와 추론",
  question: "공급자의 큰 수치는 어떤 조건에서 나온 값일까?",
  scenes: [
    {
      label: "시험대",
      title: "작은 시험대의 한 지점에서 값이 나옵니다",
      subtitle: "서버 2대, 스위치 1대",
      diagram: {
        nodes: [
          { id: "bench", label: "시험대", role: "서버 2·스위치 1", x: C[0], y: R[0] },
          { id: "tgr", label: "처리량", role: "+27.5% (동시 100)", x: C[1], y: R[0], tone: "accent" },
          { id: "ib", label: "InfiniBand", role: "비교 대상", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "bench", to: "tgr" }, { from: "bench", to: "ib", dir: "none" }],
        pulses: [{ from: "bench", to: "tgr", kind: "payload" }],
        highlight: ["tgr"],
      },
      takeaway: "**처리량 +27.5%**는 동시 요청 100개 지점의 값입니다",
      narration: "시험대 표에서 동시 요청 100개 지점의 처리량이 InfiniBand보다 27.5% 높게 적혀 있습니다. 같은 표의 다른 지점은 5퍼센트에서 15퍼센트 사이입니다.",
      mentions: ["시험대", "처리량", "InfiniBand"],
    },
    {
      label: "다른 지점",
      title: "지연 20.4%는 다른 지점의 값입니다",
      subtitle: "동시 요청 50개",
      diagram: {
        nodes: [
          { id: "bench", label: "시험대", role: "서버 2·스위치 1", x: C[0], y: R[0] },
          { id: "tgr", label: "처리량", role: "+27.5% (동시 100)", x: C[1], y: R[0] },
          { id: "ib", label: "InfiniBand", role: "비교 대상", x: C[0], y: R[1], tone: "muted" },
          { id: "itl", label: "지연", role: "−20.4% (동시 50)", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "bench", to: "tgr" }, { from: "bench", to: "ib", dir: "none" }, { from: "bench", to: "itl" }],
        pulses: [{ from: "bench", to: "itl", kind: "payload" }],
        highlight: ["itl"],
      },
      takeaway: "**지연 −20.4%**는 동시 요청 50개 지점의 값입니다",
      narration: "토큰 사이 지연이 20.4% 낮다는 값은 동시 요청 50개 지점에서 나옵니다. 처리량과 지연의 최대치는 서로 다른 지점에서 하나씩 고른 값입니다.",
      mentions: ["지연", "처리량"],
    },
    {
      label: "옮겨 다님",
      title: "두 숫자가 조건 없이 제품 페이지로 옮겨 갑니다",
      subtitle: "다른 스위치의 소개 글",
      diagram: {
        nodes: [
          { id: "bench", label: "시험대", role: "서버 2·스위치 1", x: C[0], y: R[0] },
          { id: "tgr", label: "처리량", role: "+27.5% (동시 100)", x: C[1], y: R[0] },
          { id: "page", label: "제품 페이지", role: "조건 없이 인용", x: C[0], y: R[1], tone: "warn" },
          { id: "itl", label: "지연", role: "−20.4% (동시 50)", x: C[1], y: R[1] },
        ],
        edges: [{ from: "bench", to: "tgr" }, { from: "bench", to: "itl" }, { from: "itl", to: "page" }],
        pulses: [{ from: "itl", to: "page", kind: "payload", label: "복사" }],
        highlight: ["page"],
      },
      takeaway: "숫자만 **제품 페이지**로 복사됩니다",
      narration: "같은 두 숫자가 시험 조건 없이 다른 스위치의 제품 페이지에 다시 나타납니다. 읽는 사람은 그 숫자가 어느 시험대에서 나왔는지 알 수 없습니다.",
      mentions: ["제품 페이지", "시험대"],
    },
    {
      label: "큰 도면",
      title: "수천 GPU 사례 글에서도 재인용됩니다",
      subtitle: "혼잡 규모가 전혀 다른 망입니다",
      diagram: {
        nodes: [
          { id: "bench", label: "시험대", role: "서버 2·스위치 1", x: C[0], y: R[0] },
          { id: "tgr", label: "처리량", role: "+27.5% (동시 100)", x: C[1], y: R[0] },
          { id: "page", label: "제품 페이지", role: "조건 없이 인용", x: C[0], y: R[1] },
          { id: "itl", label: "지연", role: "−20.4% (동시 50)", x: C[1], y: R[1] },
          { id: "big", label: "8천 GPU 도면", role: "여러 홉·여러 흐름", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "bench", to: "tgr" }, { from: "bench", to: "itl" }, { from: "itl", to: "page" }, { from: "itl", to: "big" }],
        pulses: [{ from: "itl", to: "big", kind: "payload", label: "재인용" }],
        highlight: ["big"],
      },
      takeaway: "스위치 하나의 값이 **8천 GPU 도면**에 붙습니다",
      narration: "서버 2대 시험의 숫자가 8천 GPU 도면 사례에 다시 인용됩니다. 스위치 하나짜리 시험에는 여러 홉의 혼잡과 흐름 충돌이 없어 대규모 혼잡 제어를 검증하지 못합니다.",
      mentions: ["8천 GPU 도면"],
    },
    {
      label: "빠진 값",
      title: "같은 표에서 첫 토큰 시간은 반대로 나옵니다",
      subtitle: "다섯 지점 모두",
      diagram: {
        nodes: [
          { id: "bench", label: "시험대", role: "서버 2·스위치 1", x: C[0], y: R[0] },
          { id: "tgr", label: "처리량", role: "+27.5% (동시 100)", x: C[1], y: R[0] },
          { id: "ttft", label: "첫 토큰", role: "상대가 모두 낮음", x: C[0], y: R[1], tone: "accent" },
          { id: "itl", label: "지연", role: "−20.4% (동시 50)", x: C[1], y: R[1] },
        ],
        edges: [{ from: "bench", to: "tgr" }, { from: "bench", to: "itl" }, { from: "bench", to: "ttft" }],
        highlight: ["ttft"],
      },
      takeaway: "**첫 토큰** 시간은 비교 대상이 다섯 지점 모두 낮습니다",
      narration: "같은 표에서 첫 토큰이 나오기까지의 시간은 동시 요청 다섯 지점 모두 비교 대상인 InfiniBand 쪽이 더 짧습니다. 고른 숫자만 인용하면 이 반대 방향의 값은 빠집니다.",
      mentions: ["첫 토큰"],
      textOnly: ["InfiniBand"], // 앞 장면의 비교 대상 상자를 이 장면에서는 지우고 narration에서만 한 번 부른다
    },
  ],
};
