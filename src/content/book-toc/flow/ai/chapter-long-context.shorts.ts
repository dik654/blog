import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 5부 15장 ‘긴 문맥을 감당하는 어텐션’ 흐름. 부 층 15장 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로는 "1권 이론 › 넓히기 › 긴 문맥"이다.
 * 장면 i ↔ 본문 절: 15.1 linear-attention-and-state-space-models, 15.2 sparse-windowed-attention-patterns (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 15.1은 d=128, 64K 토큰에서 어텐션 KV 32 MiB와 고정 state 64 KiB, state 원소 16,384개(128×128),
 * 15.2는 10×10 인과 마스크에서 전부 보면 55칸, 창이면 27칸, 창+전역이면 34칸, 창 4096과 길이 32,768에서 계산이 8분의 1.
 * 주인공 ‘토큰 기록’은 부 그림의 분홍 원(요청 하나)이 이 장에서 길게 쌓인 토큰들의 기록으로 이어진 것이다.
 * 기록을 압축할 때의 검색 한계가 두 번째 방법을 소개하는 계기다. 압축한 값을 창에 넣지는 않는다.
 */
const ZOOM = { path: ["1권 이론", "넓히기", "긴 문맥"], origin: { x: 222, y: 99 } } as const;
const REC = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "rec", label: "토큰 기록", role, x: C[0], y: R[0], tone });
const S1 = (tone: ShortNode["tone"] = "muted", role = "기록을 압축"): ShortNode => ({ id: "mix", label: "선형·SSM", role, x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted", role = "볼 범위 제한"): ShortNode => ({ id: "win", label: "창·희소", role, x: C[1], y: R[1], tone });

export const LONG_CONTEXT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-long-context",
  tag: "15장 긴 문맥",
  question: "긴 기록의 비용을 어떻게 막을까?",
  scenes: ([
    {
      label: "토큰 기록",
      title: "토큰 기록이 길어질수록 어텐션이 읽고 저장할 것이 불어난다",
      subtitle: "장의 흐름: 기록을 압축하거나, 볼 범위를 제한한다",
      diagram: { nodes: [REC("길게 쌓임"), S1(), S2()], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**토큰 기록**이 길어도 비용이 같이 늘지 않게 어텐션을 바꾼다",
      narration: "어텐션은 이전 토큰마다 key와 value를 남겨 두고 새 토큰이 그 기록을 전부 훑는다. 그래서 문맥이 길어질수록 계산과 저장이 함께 불어난다. 이 장은 두 가지 길을 본다. 기록을 고정 크기 state로 눌러 담거나, 어느 토큰을 볼지 미리 정해 범위를 줄인다.",
      mentions: ["토큰 기록"],
    },
    {
      label: "선형·SSM",
      title: "state 하나만 남기면 64K의 32 MiB가 64 KiB",
      subtitle: "15.1절 · 어텐션을 recurrent state로 다시 쓰기",
      diagram: {
        nodes: [REC("64K 토큰"), S1("accent", "32 MiB→64 KiB"), S2()],
        edges: [{ from: "rec", to: "mix" }],
        pulses: [{ from: "rec", to: "mix", kind: "request" }],
        zoom: ZOOM,
        highlight: ["mix"],
      },
      takeaway: "**선형·SSM**은 기록을 고정 크기 state에 눌러 담는다",
      narration: "key와 value를 먼저 묶어 두면 새 토큰은 그 묶음 하나만 읽으면 된다. 묶음은 128×128, 곧 16,384개 값의 state이고 문맥이 64K 토큰이 되어도 크기가 변하지 않는다. 어텐션의 KV 기록 32 MiB가 state 64 KiB로 줄어드는 대신, 용량을 넘는 사실은 서로 겹쳐 써져 검색이 흐려진다. 그래서 일부 층만 정확한 기록으로 남기는 hybrid 구조가 뒤따른다.",
      mentions: ["선형·SSM", "64 KiB"],
    },
    {
      label: "창·희소",
      title: "10×10 마스크에서 55칸을 27칸으로 줄이고 먼 곳은 전역 토큰이 잇는다",
      subtitle: "15.2절 · 기록은 그대로 두고 읽을 범위만 줄이기",
      diagram: {
        nodes: [REC("길게 쌓임"), S1("base", "압축과 검색 한계"), S2("accent", "55칸→27칸")],
        edges: [
          { from: "rec", to: "mix" },
          { from: "mix", to: "win", dir: "none", label: "다른 방법" },
        ],
        pulses: [{ from: "mix", to: "win", kind: "request" }],
        zoom: ZOOM,
        highlight: ["win"],
      },
      takeaway: "**창·희소 어텐션**은 볼 토큰의 집합을 미리 줄인다",
      narration: "이번에는 기록을 압축하지 않고 어느 (query, key) 쌍을 계산할지만 미리 줄인다. 10×10 인과 마스크에서 전부 보면 55칸이지만 최근 토큰만 보는 창이면 27칸이고, 창 밖의 먼 곳을 잇는 전역 토큰을 더해도 34칸이다. 창 4096에 길이 32,768이면 계산은 8분의 1이다. 층 단위로 창과 전체를 나누는 hybrid와, 볼 곳을 모델이 고르는 학습형 희소가 이 장의 끝이다.",
      mentions: ["창", "27칸"],
    },
  ] satisfies ShortScene[]).map(withBranches("long-context")),
};
