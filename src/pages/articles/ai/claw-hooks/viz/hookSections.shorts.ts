/** claw-hooks 절 머리 그림. 구체물은 git push origin main 요청 하나다. */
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

export const CH_PROTOCOL: ShortExplainerSpec = {
  id: "ch-protocol",
  ...chain("hook 프로토콜", "hook은 무엇을 주고받나?", [
    { id: "m", box: "matcher", role: "tool name", tab: "고르기", title: "tool 이름이 맞는 command만 돈다", sub: "Bash에 걸린 hook", take: "**matcher**가 맞는 command만 고른다", say: "현재 tool name과 matcher가 맞는 hook command만 고른다." },
    { id: "seq", box: "순서 실행", role: "등록한 차례", tab: "순서", title: "병렬이 아니라 차례로 돈다", sub: "앞의 지연이 뒤를 늦춘다", take: "**순서 실행**이라 앞 hook이 느리면 모두 밀린다", say: "고른 command는 등록한 차례대로 순서 실행된다. 앞 hook의 지연이 tool 실행까지 늦춘다." },
    { id: "in", box: "JSON stdin", role: "event·input", tab: "입력", title: "payload는 표준 입력으로 간다", sub: "HOOK_* 변수도 함께", take: "**JSON stdin**과 부모 environment가 함께 간다", say: "JSON stdin에 event와 input이 담기고 부모 environment도 그대로 물려받는다." },
    { id: "out", box: "exit·stdout", role: "결과 읽기", tab: "결과", title: "종료 코드와 출력으로 답한다", sub: "sh -lc로 실행", take: "**exit·stdout**이 hook의 답이다", say: "runner는 exit·stdout을 읽어 결과를 정한다. sh -lc로 넘기니 shell 의미가 끼어든다." },
  ]),
};
export const CH_GATE: ShortExplainerSpec = {
  id: "ch-release",
  ...chain("배포 검사", "무엇을 먼저 고정할까?", [
    { id: "base", box: "같은 조건", role: "commit·입력 고정", tab: "조건", title: "base와 candidate를 같은 조건에서 돌린다", sub: "full commit SHA까지", take: "**같은 조건**에서만 비교가 된다", say: "hook 목록, tool input, environment, commit SHA가 같은 조건에서 base와 candidate를 실행한다." },
    { id: "bad", box: "어긋난 입력", role: "형식 오류·취소", tab: "주입", title: "정상 경로보다 깨진 경로를 넣는다", sub: "exit 2·timeout 포함", take: "**어긋난 입력**을 일부러 넣는다", say: "malformed JSON, exit 2, timeout과 cancel 같은 어긋난 입력을 주입한다." },
    { id: "cmp", box: "호출 수 비교", role: "0 또는 1", tab: "비교", title: "실행기가 불렸는지 센다", sub: "decision·정리 상태도", take: "**호출 수 비교**로 새어 나간 실행을 잡는다", say: "executor 호출 수 비교와 함께 decision, process cleanup, stdout digest를 맞춰 본다." },
    { id: "stop", box: "배포 중단", role: "애매하면 멈춤", tab: "판정", title: "하나라도 새면 배포하지 않는다", sub: "terminal receipt도 확인", take: "**배포 중단** 기준은 무단 호출 하나다", say: "무단 executor call이 있거나 terminal receipt가 모호하면 배포 중단이다.", tone: "warn" },
  ]),
};
