import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 5부 15장 ‘긴 문맥을 감당하는 어텐션’ 흐름. 부 층 15장 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로는 "1권 이론 › 늘리고 바꾸기 › 긴 문맥"이다.
 * 장면 i ↔ 본문 절: 15.1 linear-attention-and-state-space-models, 15.2 sparse-windowed-attention-patterns (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 15.1은 d=128, 64K 토큰에서 어텐션 KV 32 MiB와 고정 state 64 KiB, state 원소 16,384개(128×128),
 * 15.2는 10×10 인과 마스크에서 전부 보면 55칸, 창이면 27칸, 창+전역이면 34칸, 32,768칸 중 4,096칸을 읽는 위치에서 키 수가 8분의 1.
 * 주인공 ‘토큰 기록’은 부 그림의 분홍 원(요청 하나)이 이 장에서 길게 쌓인 토큰들의 기록으로 이어진 것이다.
 * 기록을 압축할 때의 검색 한계가 두 번째 방법을 소개하는 계기다. 압축한 값을 창에 넣지는 않는다.
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "긴 문맥"], origin: { x: 222, y: 99 } } as const;
const REC = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "rec", label: "토큰 기록", role, x: C[0], y: R[0], tone });
const S1 = (tone: ShortNode["tone"] = "muted", role = "기록을 압축"): ShortNode => ({ id: "mix", label: "선형·SSM", role, x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted", role = "볼 범위 제한"): ShortNode => ({ id: "win", label: "창·희소", role, x: C[1], y: R[1], tone });

export const LONG_CONTEXT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-long-context",
  tag: "15장 긴 문맥",
  question: "긴 기록을 저장하고 읽는 비용을 어떻게 줄일까?",
  scenes: ([
    {
      label: "토큰 기록",
      title: "토큰 기록이 길어질수록 어텐션이 읽고 저장할 것이 불어난다",
      subtitle: "차분 어텐션과 잠재 KV는 ‘토큰 기록’에서 갈라진다",
      diagram: { nodes: [REC("길게 쌓임"), S1(), S2()], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**토큰 기록**을 압축하거나 읽을 위치를 미리 정해 비용을 줄인다",
      narration: "일반 어텐션은 새 토큰을 만들 때마다 이전 토큰의 키와 값을 모두 읽는다. 기록을 한 상태에 모으거나 읽을 범위를 정하면 비용이 줄어든다. 토큰 기록에서 갈라진 차분 어텐션과 잠재 KV는 15.1절과 함께 읽는다.",
      mentions: ["토큰 기록", "차분 어텐션", "잠재 KV"],
    },
    {
      label: "선형·SSM",
      title: "65,536개 토큰의 기록은 32 MiB이고 고정 크기 상태는 64 KiB다",
      subtitle: "15.1절 · 선형 어텐션에서 헤드 하나가 저장하는 양",
      diagram: {
        nodes: [REC("64K 토큰"), S1("accent", "32 MiB→64 KiB"), S2()],
        edges: [{ from: "rec", to: "mix" }],
        pulses: [{ from: "rec", to: "mix", kind: "request" }],
        zoom: ZOOM,
        highlight: ["mix"],
      },
      takeaway: "**선형·SSM**에서는 고정 크기의 상태를 갱신한다",
      narration: "128차원인 헤드 하나를 비교하자. 토큰마다 16비트 키와 값을 따로 저장하면 65,536개 토큰에 32 MiB가 든다. 선형 어텐션 예에서는 128×128 행렬에 32비트 값 16,384개를 저장해 64 KiB를 쓴다. 기록이 길어져도 상태의 크기는 그대로지만 여러 정보가 겹치면 원하는 값을 찾기 어려워진다. 그래서 일부 층에만 토큰별 기록을 남기는 방법도 쓴다.",
      mentions: ["선형·SSM", "64 KiB"],
    },
    {
      label: "창·희소",
      title: "토큰 10개가 읽을 수 있는 55칸 중 최근 세 칸씩만 남기면 27칸이다",
      subtitle: "15.2절 · 앞서 압축한 상태를 쓰지 않고 토큰 기록에서 다시 시작한다",
      diagram: {
        nodes: [
          REC("길게 쌓임"), S1("muted", "압축과 검색 한계"), S2("accent", "55칸→27칸"),
          { id: "maskInput", label: "토큰 기록 10개", role: "10×10 인과 마스크", x: C[1], y: R[2] },
        ],
        edges: [
          { from: "rec", to: "mix" },
          { from: "maskInput", to: "win" },
        ],
        pulses: [{ from: "maskInput", to: "win", kind: "request" }],
        zoom: ZOOM,
        highlight: ["win"],
      },
      takeaway: "**창·희소 어텐션**에서는 각 위치가 읽을 칸을 미리 정한다",
      narration: "이번에는 토큰 기록 10개를 놓고 어느 위치를 읽을지 정한다. 자기 위치와 그 앞을 모두 읽으면 55칸이다. 자기 위치를 포함해 최근 3개만 읽으면 27칸이다. 여기에 모두가 0번을 읽는 연결을 더하면 34칸이 된다. 별도의 큰 예에서 32,768칸 대신 4,096칸을 읽는다면 한 위치에서 읽는 양은 8분의 1이다. 이어서 층별로 다른 창을 쓰는 방법과 모델이 직접 읽을 곳을 고르는 방법을 본다.",
      mentions: ["창", "27칸"],
    },
  ] satisfies ShortScene[]).map(withBranches("long-context")),
};
