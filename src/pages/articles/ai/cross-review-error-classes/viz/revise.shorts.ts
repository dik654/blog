import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(25·16·8건, 설명용 값) → repeated-fix("고친 원고는 새 원고이고 새 원고는 검증되지 않은 원고").
 * 숫자는 모두 (가정)이다. 새 오류의 세 경로(새로 쓴 문장·표를 짜다 지워짐·자기 모순)는 repeated-fix 본문과 같다.
 */

const V1 = (tone?: ShortNode["tone"]): ShortNode => ({ id: "v1", label: "원고 v1", role: "처음 원고", x: C[0], y: R[0], tone });
const CHECK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "check", label: "검증자", role, x: C[1], y: R[0], tone });
const FOUND = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "found", label: "지적", role, x: C[1], y: R[1], tone });
const FIX: ShortNode = { id: "fix", label: "고침", role: "지적을 반영", x: C[0], y: R[1] };
const V2 = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "v2", label: "원고 v2", role, x: C[0], y: R[2], tone });
const NEWERR: ShortNode = { id: "newerr", label: "새 오류", role: "고치다 생김", x: C[1], y: R[2], tone: "warn" };

export const REVISE_SHORT: ShortExplainerSpec = {
  id: "cross-review-revise",
  tag: "교차 검증 · 고치다 생기는 오류",
  question: "지적을 다 고치면 원고는 깨끗해질까?",
  scenes: [
    {
      label: "검증",
      title: "검증자가 원고 v1에서 틀린 곳만 찾습니다",
      subtitle: "한 방향 검증",
      diagram: {
        nodes: [V1(), CHECK("틀린 것만 찾음"), FOUND("돌려받을 곳", "muted")],
        edges: [{ from: "v1", to: "check", label: "넘김" }, { from: "check", to: "found" }],
        pulses: [{ from: "v1", to: "check", kind: "payload" }],
        highlight: ["check"],
      },
      takeaway: "**검증자**는 원고를 읽고 틀린 곳만 찾습니다",
      narration: "원고 v1을 검증자에게 넘기면 틀린 곳만 골라냅니다.",
      mentions: ["검증자", "원고 v1"],
    },
    {
      label: "지적",
      title: "첫 라운드에서 25건이 돌아옵니다",
      subtitle: "설명용 값(가정)",
      diagram: {
        nodes: [V1(), CHECK("틀린 것만 찾음"), FOUND("25건 (가정)", "accent")],
        edges: [{ from: "v1", to: "check" }, { from: "check", to: "found" }],
        pulses: [{ from: "check", to: "found", kind: "payload" }],
        highlight: ["found"],
      },
      takeaway: "첫 라운드의 **지적**은 25건(가정)입니다",
      narration: "첫 라운드에서 지적 25건(가정)이 돌아옵니다.",
      mentions: ["지적", "25건 (가정)"],
    },
    {
      label: "고침",
      title: "지적을 반영해 원고를 고칩니다",
      subtitle: "고친 원고는 새 원고입니다",
      diagram: {
        nodes: [V1("muted"), CHECK("틀린 것만 찾음", "muted"), FOUND("25건 (가정)"), FIX, V2("아직 검증 안 됨", "accent")],
        edges: [{ from: "found", to: "fix" }, { from: "fix", to: "v2" }],
        pulses: [{ from: "found", to: "fix", kind: "payload" }, { from: "fix", to: "v2", kind: "payload", delay: 0.8 }],
        highlight: ["fix", "v2"],
      },
      takeaway: "고친 결과는 검증되지 않은 **원고 v2**입니다",
      narration: "지적을 반영해 고치면 원고 v2가 만들어지는데, 이 원고는 아직 아무도 검증하지 않았습니다.",
      mentions: ["원고 v2", "지적"],
    },
    {
      label: "새 오류",
      title: "고치는 과정에서 새 오류가 섞입니다",
      subtitle: "새 문장·표 재편·자기 모순",
      diagram: {
        nodes: [V1("muted"), CHECK("틀린 것만 찾음", "muted"), FOUND("25건 (가정)", "muted"), FIX, V2("아직 검증 안 됨", "warn"), NEWERR],
        edges: [{ from: "fix", to: "v2" }, { from: "v2", to: "newerr", dir: "none", label: "섞임" }],
        pulses: [{ from: "fix", to: "newerr", kind: "request" }],
        highlight: ["newerr"],
      },
      takeaway: "**새 오류**는 고치다가 생깁니다",
      narration: "새로 쓴 문장이 사실과 어긋나거나, 표를 다시 짜다 한계가 지워지거나, 다른 곳의 서술과 부딪히는 오류가 원고 v2에 섞입니다.",
      mentions: ["새 오류", "원고 v2"],
    },
    {
      label: "재검증",
      title: "세 번째 라운드는 새 오류만 찾게 합니다",
      subtitle: "앞 두 라운드와 모집단이 다릅니다",
      diagram: {
        nodes: [V1("muted"), CHECK("새 오류만 찾음", "accent"), FOUND("8건 (가정)", "warn"), FIX, V2("다시 검증", "base"), NEWERR],
        edges: [{ from: "check", to: "found" }, { from: "v2", to: "newerr", dir: "none" }],
        pulses: [{ from: "check", to: "found", kind: "payload" }],
        highlight: ["check", "found"],
      },
      takeaway: "**검증자**를 다시 돌려 8건 (가정)을 잡습니다",
      narration: "원고 v2를 검증자에게 다시 넘기면 새 오류 8건 (가정)이 잡힙니다. 앞의 25건과는 세는 대상이 다릅니다.",
      mentions: ["검증자", "원고 v2", "8건 (가정)", "새 오류"],
    },
  ],
};
