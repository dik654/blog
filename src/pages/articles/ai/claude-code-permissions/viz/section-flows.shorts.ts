/**
 * ai/claude-code-permissions의 절 머리 흐름 그림. overview 절에 둔다(precedence·sandbox-boundary는 기존 그림이 절 머리에 있다).
 * 구체물은 첫 절의 Bash 호출 `rm -rf build && npm test`다. 판정 결과는 본문의 예측 문제와 다음 그림에 남긴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const CCP_OVERVIEW: ShortExplainerSpec = {
  id: "ccp-overview",
  tag: "두 층",
  question: "보이면 실행될까?",
  scenes: [
    {
      label: "목록",
      title: "도구가 보이는 것은 제안할 수 있다는 뜻일 뿐",
      subtitle: "Registry의 몫",
      diagram: {
        nodes: [
          { id: "a", label: "Registry", role: "이름·입력 모양", x: C[0], y: R[0], tone: "accent" },
          { id: "m", label: "Model", role: "목록을 본다", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "m" }],
        highlight: ["a"],
      },
      takeaway: "**Registry**는 실행 권한을 주지 않는다",
      narration: "Model은 Registry에서 도구 이름과 입력 모양을 본다. 그것만으로는 실제 호출이 허용된 것이 아니다.",
      mentions: ["Registry", "Model"],
    },
    {
      label: "호출",
      title: "Model이 호출 한 건을 제안한다",
      subtitle: "rm -rf build 뒤 npm test",
      diagram: {
        nodes: [
          { id: "a", label: "Registry", role: "이름·입력 모양", x: C[0], y: R[0], tone: "base" },
          { id: "m", label: "Model", role: "목록을 본다", x: C[0], y: R[1], tone: "base" },
          { id: "b", label: "Bash 호출", role: "명령 두 조각", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "m" }, { from: "m", to: "b" }],
        pulses: [{ from: "m", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**Bash 호출** 안에 명령이 둘 들어 있다",
      narration: "이번 Bash 호출은 rm -rf build && npm test 한 건이다. Claude Code는 이 compound command를 subcommand로 나눠 본다.",
      mentions: ["Bash 호출"],
    },
    {
      label: "판정",
      title: "실행 전에 runtime이 rule과 대조한다",
      subtitle: "결과는 셋 중 하나",
      diagram: {
        nodes: [
          { id: "a", label: "Registry", role: "이름·입력 모양", x: C[0], y: R[0], tone: "base" },
          { id: "m", label: "Model", role: "목록을 본다", x: C[0], y: R[1], tone: "base" },
          { id: "b", label: "Bash 호출", role: "명령 두 조각", x: C[1], y: R[1], tone: "base" },
          { id: "c", label: "판정", role: "deny·ask·allow", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "a", to: "m" }, { from: "m", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**판정**은 목록과 다른 층에서 내린다",
      narration: "runtime의 판정은 현재 identity·resource·operation에 맞는 rule과 hook 결정을 적용한다. 결과는 deny·ask·allow로 갈린다.",
      mentions: ["판정", "deny·ask·allow"],
    },
  ],
};
