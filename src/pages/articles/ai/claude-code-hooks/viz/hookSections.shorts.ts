/** claude-code-hooks 절 머리 그림. 구체물은 PreToolUse에서 block-rm.sh를 부르는 hook 하나다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const AT = [
  [C[0], R[0]], [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]],
] as const;

type Step = { id: string; box: string; role: string; tone?: ShortTone; edge?: string; tab: string; title: string; sub: string; take: string; say: string };

function chain(tag: string, question: string, steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map((step, i) => {
      const nodes: ShortNode[] = steps.map((s, k) => ({
        id: s.id, label: s.box, role: s.role, x: AT[k][0], y: AT[k][1], tone: k === i ? (s.tone ?? "accent") : k < i ? "base" : "muted",
      }));
      const edges = steps.slice(1, i + 1).map((s, k) => ({ from: steps[k].id, to: s.id, label: s.edge }));
      const last = edges[edges.length - 1];
      return {
        label: step.tab,
        title: step.title,
        subtitle: step.sub,
        diagram: { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [step.id] },
        takeaway: step.take,
        narration: step.say,
        mentions: [step.box],
      };
    }),
  };
}

export const CCH_SECURITY: ShortExplainerSpec = {
  id: "cch-security",
  ...chain("신뢰 경계", "hook은 안전한가?", [
    { id: "ws", box: "Workspace", role: "script를 바꿈", tab: "바꿈", title: "작업 폴더의 script는 바뀔 수 있다", sub: "출발은 누구나 고칠 수 있는 파일", take: "**Workspace**가 handler 파일을 바꿀 수 있다", say: "Workspace가 바꿀 수 있는 script가 hook handler라고 해 보자." },
    { id: "cred", box: "조직 권한", role: "함께 실행", tab: "권한", title: "높은 권한으로 돌면 공격 경로가 된다", sub: "hook이 새 통로가 된다", take: "**조직 권한**으로 돌면 새 공격 경로가 생긴다", say: "그 script를 조직 권한인 credential로 실행하면 hook이 새로운 공격 경로가 된다.", tone: "warn" },
    { id: "pin", box: "고정", role: "path·revision", tab: "고정", title: "실행 조건을 못 박는다", sub: "environment·timeout·URL·log", take: "**고정** 대상은 path와 revision, 환경, 시간 제한이다", say: "handler의 path와 revision, environment, timeout, allowed URL, log retention을 고정한다." },
    { id: "fail", box: "실패 시험", role: "open·closed", tab: "시험", title: "실패 방향을 event별로 시험한다", sub: "version 따라 schema도 확인", take: "**실패 시험**으로 fail-open과 fail-closed를 가른다", say: "실패할 때 fail-open인지 fail-closed인지 event별 실패 시험을 하고, 현재 version의 schema도 확인한다." },
  ]),
};
