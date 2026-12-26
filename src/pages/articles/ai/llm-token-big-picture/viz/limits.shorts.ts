import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: limits(12절, 이 지도가 일부러 그리지 않은 것). 절 머리 그림이다.
 * 왼쪽 위의 "지도의 길"에서 오른쪽 줄(위치 정보)과 아래로(정규화 → 헤드 잇기 → 왼쪽 아래 샘플링) 그림에서 뺀 계산 넷을 하나씩 더하고,
 * 마지막 장면에서 왼쪽 가운데로 서버가 같은 길 위에 얹는 것을 보인다. 설명은 12절 본문과 접어 둔 상세("실제 서버에서는 무엇이 더 붙을까?")를 따른다.
 */
const ROAD = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "road", label: "지도의 길", role: "토큰 하나의 순서", x: C[0], y: R[0], tone });
const POS: ShortNode = { id: "pos", label: "위치 정보", role: "RoPE", x: C[1], y: R[1], tone: "warn" };
const NORM: ShortNode = { id: "norm", label: "정규화", role: "블록 안", x: C[1], y: R[2], tone: "warn" };
const JOIN: ShortNode = { id: "join", label: "헤드 잇기", role: "헤드 여러 개를", x: C[1], y: R[3], tone: "warn" };
const SAMPLE: ShortNode = { id: "sample", label: "샘플링", role: "토큰 고르는 규칙", x: C[0], y: R[3], tone: "warn" };
const SERVER: ShortNode = { id: "server", label: "서버가 얹는 것", role: "128 KiB 줄이기", x: C[0], y: R[1], tone: "accent" };

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "map-limits",
  tag: "12절 · 그리지 않은 것",
  question: "이 지도에서 일부러 뺀 것은 무엇이고, 서버는 그 길 위에 무엇을 더 얹을까?",
  scenes: [
    {
      label: "위치 정보",
      title: "지도에는 길만 그렸다",
      subtitle: "위치 정보는 그림에 없다",
      diagram: {
        nodes: [ROAD("accent"), POS],
        edges: [{ from: "road", to: "pos", dashed: true, label: "뺌" }],
        highlight: ["pos"],
      },
      takeaway: "지도에서 뺀 **위치 정보**도 계산에서는 빠지면 안 된다",
      narration: "지도의 길은 토큰 하나가 나오는 순서만 그린다. 위치 정보(RoPE)는 그 순서를 바꾸지 않아 그림에서 뺐지만, 실제 숫자를 계산할 때는 빠지면 안 된다.",
      mentions: ["지도의 길", "위치 정보", "RoPE"],
    },
    {
      label: "정규화·잇기",
      title: "층 안의 계산도 뺐다",
      subtitle: "정규화와 헤드를 이어 붙이는 단계",
      diagram: {
        nodes: [ROAD(), POS, NORM, JOIN],
        edges: [{ from: "road", to: "pos", dashed: true }, { from: "pos", to: "norm", dashed: true, dir: "none" }, { from: "norm", to: "join", dashed: true, dir: "none" }],
        highlight: ["norm", "join"],
      },
      takeaway: "**정규화**와 **헤드 잇기**도 순서는 안 바꾸지만 숫자에는 필요하다",
      narration: "블록 안의 정규화와, 헤드 여러 개의 결과를 이어 붙여 다시 섞는 헤드 잇기도 그림에 없다. 순서를 바꾸지 않아 뺐지만 숫자를 셀 때는 넣어야 한다.",
      mentions: ["정규화", "헤드 잇기"],
    },
    {
      label: "샘플링",
      title: "토큰을 고르는 규칙도 그리지 않았다",
      subtitle: "점수에서 하나를 뽑는 방식",
      diagram: {
        nodes: [ROAD(), POS, NORM, JOIN, SAMPLE],
        edges: [{ from: "road", to: "pos", dashed: true }, { from: "pos", to: "norm", dashed: true, dir: "none" }, { from: "norm", to: "join", dashed: true, dir: "none" }, { from: "join", to: "sample", dashed: true, dir: "none" }],
        highlight: ["sample"],
      },
      takeaway: "**샘플링** 규칙도 지도에는 없다",
      narration: "점수에서 토큰 하나를 어떻게 뽑을지 정하는 샘플링 규칙도 지도에는 없다. 그림은 점수에서 하나를 고른다고만 말한다.",
      mentions: ["샘플링"],
    },
    {
      label: "서버가 얹음",
      title: "서버는 같은 길 위에 더 얹는다",
      subtitle: "캐시를 덜 쓰고 덜 읽는 쪽이다",
      diagram: {
        nodes: [ROAD(), POS, NORM, JOIN, SAMPLE, SERVER],
        edges: [{ from: "road", to: "pos", dashed: true }, { from: "pos", to: "norm", dashed: true, dir: "none" }, { from: "norm", to: "join", dashed: true, dir: "none" }, { from: "join", to: "sample", dashed: true, dir: "none" }, { from: "road", to: "server", label: "같은 길" }],
        pulses: [{ from: "road", to: "server", kind: "payload" }],
        highlight: ["server"],
      },
      takeaway: "서버가 얹는 **페이지·공유·압축**은 128 KiB를 줄이는 방법이다",
      narration: "서버가 얹는 것은 캐시를 고정 크기 페이지로 나누고, 같은 앞부분을 쓰는 요청끼리 캐시를 공유하고, 캐시를 8비트로 줄이는 방법이다. 모두 8절의 128 KiB를 덜 쓰고 덜 읽으려는 답이고, 추측 디코딩도 같은 길 위에 얹힌다.",
      mentions: ["서버가 얹는 것", "128 KiB"],
    },
  ],
};
