// 장면 1 overview, 장면 2 update-clock, 장면 3 schedule-function, 장면 4 resume-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/lr-scheduling(4권 1부 5장 5.3절). 장 흐름의 '학습률 일정' 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 update-clock, 3 schedule-function, 4 resume-boundary (공통 끝 절 제외).
 * 구체물은 자료 한 행(51,200개 중 하나)이다. 값(16·4·8·512·100·1,000, 600+400)은 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "학습률 일정"], origin: { x: 66, y: 82 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lr-article",
  tag: "5.3 학습률 일정",
  question: "보폭은 무엇을 세나?",
  scenes: [
    {
      label: "총 갱신",
      title: "표본 51,200개를 열 번 훑으면 1,000번 갱신한다",
      subtitle: "1절 · 세는 단위부터",
      diagram: {
        nodes: [N("req", "자료 한 행", "51,200개 중 하나", C[0], R[0], "accent"), N("per", "update 1회", "512개 소비", C[1], R[0], "accent"), N("tot", "total budget", "1,000 updates", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "per" }, { from: "per", to: "tot" }],
        pulses: [{ from: "per", to: "tot", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "per", "tot"],
      },
      takeaway: "**total budget**은 epoch가 아니라 **update 1회**를 센 수다",
      narration: "자료 한 행은 표본 하나다. 각 rank가 16개씩 4번 모은다. 8개 rank에서 모은 표본 512개를 쓰면 update 1회가 끝난다. 전체 자료를 열 번 훑으면 total budget은 1,000회다.",
      mentions: ["자료 한 행", "update 1회", "total budget"],
    },
    {
      label: "갱신 예산",
      title: "epoch당 100번, 열 번이면 1,000번",
      subtitle: "2절 · ceil과 누적",
      diagram: {
        nodes: [N("req", "자료 한 행", "micro-batch 하나", C[0], R[0], "accent"), N("eff", "update당", "16×4×8=512", C[1], R[0], "base"), N("ep", "epoch당", "100 updates", C[1], R[1], "accent"), N("T", "T", "10×100=1,000", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "eff" }, { from: "eff", to: "ep" }, { from: "ep", to: "T" }],
        pulses: [{ from: "ep", to: "T", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "ep", "T"],
      },
      takeaway: "**update당** 512개로 나눠 **T**를 구한다",
      narration: "자료 한 행이 속한 dataset 51,200개를 update당 512개(effective batch)로 나누면 epoch당 100 updates다. 10 epoch를 곱해 T=1,000이 된다.",
      mentions: ["자료 한 행", "update당", "T", "epoch당"],
    },
    {
      label: "보폭",
      title: "schedule은 방향 대신 길이를 바꾼다",
      subtitle: "3절 · ηₜ와 uₜ",
      diagram: {
        nodes: [N("req", "자료 한 행", "갱신에 실림", C[0], R[0], "accent"), N("dir", "방향 uₜ", "optimizer가 냄", C[1], R[0], "base"), N("eta", "ηₜ", "길이를 정함", C[1], R[1], "accent"), N("move", "이동 Δₜ", "−ηₜ·uₜ", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "dir" }, { from: "dir", to: "eta" }, { from: "eta", to: "move" }],
        pulses: [{ from: "eta", to: "move", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "eta", "move"],
      },
      takeaway: "**ηₜ**는 **방향 uₜ**의 길이를 정할 뿐이다",
      narration: "자료 한 행이 만든 gradient로 optimizer가 방향 uₜ를 내면 schedule의 ηₜ가 그 방향의 이동 크기를 정한다. 그래서 이동 Δₜ는 둘을 함께 봐야 한다.",
      mentions: ["자료 한 행", "방향 uₜ", "ηₜ", "이동 Δₜ"],
    },
    {
      label: "재개",
      title: "600번째에서 저장해 같은 자리로 돌아온다",
      subtitle: "4절 · off-by-one 검사",
      diagram: {
        nodes: [N("req", "자료 한 행", "다음 update", C[0], R[0], "accent"), N("ck", "checkpoint", "t·T·state·LR", C[1], R[0], "base"), N("res", "재개", "600+400", C[1], R[1], "accent"), N("cmp", "연속 1000", "trace 대조", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "ck" }, { from: "ck", to: "res" }, { from: "res", to: "cmp" }],
        pulses: [{ from: "res", to: "cmp", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "res", "cmp"],
      },
      takeaway: "**checkpoint**는 시계와 호출 순서까지 남긴다",
      narration: "자료 한 행을 읽을 다음 update를 되살리려면 checkpoint에 cursor, 총 예산, scheduler state, 호출 순서를 저장한다. 600+resume+400을 연속 1000 updates와 맞대어 재개를 판정한다.",
      mentions: ["자료 한 행", "checkpoint", "재개", "연속 1000"],
    },
  ],
};
