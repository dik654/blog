import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: continued-fraction(연분수로 주기 복원). N=21, 밑 a=2, 레지스터 512(= 2⁹ ≥ 21² = 441).
 * 2의 거듭제곱 mod 21은 1, 2, 4, 8, 16, 11, 1이라 주기 6. 측정값 85 → 85/512 → 연분수 [0; 6, 42, 2], 근사 1/6, 42/253, 85/512.
 * 분모가 21 이하인 첫 근사는 1/6 → 후보 6. 2⁶ = 64 = 3×21 + 1. 2³ = 8: gcd(7, 21) = 7, gcd(9, 21) = 3.
 */

const MEASURE = (tone?: ShortNode["tone"]): ShortNode => ({ id: "measure", label: "측정값 85", role: "512칸 중", x: C[0], y: R[0], tone: tone ?? "store" });
const FRAC: ShortNode = { id: "frac", label: "85/512", role: "약 0.166", x: C[1], y: R[0] };
const CF = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cf", label: "연분수", role, x: C[0], y: R[1], tone: tone ?? "accent" });
const CAND: ShortNode = { id: "cand", label: "후보 6", role: "분모 21 이하", x: C[1], y: R[1], tone: "accent" };
const CHECK: ShortNode = { id: "check", label: "검산", role: "2⁶ mod 21=1", x: C[0], y: R[2], tone: "store" };
const GCD: ShortNode = { id: "gcd", label: "최대공약수", role: "7과 3", x: C[1], y: R[2], tone: "accent" };
const FACT: ShortNode = { id: "fact", label: "21=3×7", role: "인수 둘", x: C[0], y: R[3], tone: "store" };

export const CONTINUED_FRACTION_SHORT: ShortExplainerSpec = {
  id: "continued-fraction-period",
  tag: "Shor의 후처리 · 연분수",
  question: "측정값 85에서 어떻게 주기 6과 인수 3·7을 얻을까?",
  scenes: [
    {
      label: "측정",
      title: "N=21, 밑 2로 돌려 85를 얻었습니다",
      subtitle: "레지스터는 0부터 511까지 512칸",
      diagram: {
        nodes: [MEASURE(), FRAC, CF("분수를 단순화", "muted")],
        edges: [{ from: "measure", to: "frac" }, { from: "frac", to: "cf" }],
        pulses: [{ from: "measure", to: "frac", kind: "payload" }],
        highlight: ["measure"],
      },
      takeaway: "측정값 **85**를 512로 나눈 분수를 얻습니다",
      narration: "21을 인수분해하려고 밑 2로 회로를 돌렸더니 512칸 가운데 측정값 85가 나왔습니다. 85/512는 약 0.166으로, 6분의 1에 아주 가깝지만 정확한 분수는 아닙니다.",
      mentions: ["측정값 85", "85/512"],
    },
    {
      label: "펼치기",
      title: "512를 85로 나누는 나눗셈을 되풀이합니다",
      subtitle: "512 = 6×85+2, 85 = 42×2+1, 2 = 2×1",
      diagram: {
        nodes: [MEASURE("muted"), FRAC, CF("512=6×85+2")],
        edges: [{ from: "measure", to: "frac", dir: "none" }, { from: "frac", to: "cf" }],
        pulses: [{ from: "frac", to: "cf", kind: "payload" }],
        highlight: ["cf"],
      },
      takeaway: "몫 6, 42, 2로 **연분수**를 펼칩니다",
      narration: "연분수는 512를 85로 나눈 몫 6과 나머지 2, 85를 2로 나눈 몫 42와 나머지 1을 차례로 모아 분수를 단순하게 근사하는 방법입니다.",
      mentions: ["연분수"],
    },
    {
      label: "후보",
      title: "분모가 21 이하인 첫 근사가 1/6입니다",
      subtitle: "근사 분수는 1/6, 42/253, 85/512",
      diagram: {
        nodes: [MEASURE("muted"), FRAC, CF("512=6×85+2"), CAND],
        edges: [{ from: "measure", to: "frac", dir: "none" }, { from: "cf", to: "cand", label: "1/6" }],
        pulses: [{ from: "cf", to: "cand", kind: "payload" }],
        highlight: ["cand"],
      },
      takeaway: "주기는 N보다 클 수 없어 **후보 6**입니다",
      narration: "몫 6과 42로 만든 근사 분수는 6분의 1과 253분의 42입니다. 주기는 21을 넘을 수 없으므로 분모가 21 이하인 첫 근사 1/6에서 후보 6을 얻습니다.",
      mentions: ["후보 6"],
    },
    {
      label: "검산",
      title: "2의 6제곱은 64이고 64 = 3×21 + 1입니다",
      subtitle: "나머지가 1이면 주기 6이 맞습니다",
      diagram: {
        nodes: [MEASURE("muted"), FRAC, CF("512=6×85+2"), CAND, CHECK],
        edges: [{ from: "cf", to: "cand", dir: "none" }, { from: "cand", to: "check" }],
        pulses: [{ from: "cand", to: "check", kind: "request" }],
        highlight: ["check"],
      },
      takeaway: "**검산**으로 후보 6을 확인합니다",
      narration: "2의 6제곱은 64이고 21로 나눈 나머지가 1이라 후보 6이 맞습니다. 이 검산에서 나머지가 1이 아니면 후보를 버리고 다시 측정합니다.",
      mentions: ["검산"],
    },
    {
      label: "최대공약수",
      title: "주기의 절반 3으로 8을 만들고 7과 9를 봅니다",
      subtitle: "8−1 = 7, 8+1 = 9",
      diagram: {
        nodes: [MEASURE("muted"), FRAC, CF("512=6×85+2"), CAND, CHECK, GCD],
        edges: [{ from: "cand", to: "check", dir: "none" }, { from: "check", to: "gcd", label: "2³" }],
        pulses: [{ from: "check", to: "gcd", kind: "payload" }],
        highlight: ["gcd"],
      },
      takeaway: "7과 9에서 21과의 **최대공약수**를 구합니다",
      narration: "주기가 짝수이므로 절반인 3을 지수로 써서 2의 3제곱 8을 얻습니다. 8에서 1을 뺀 7과 1을 더한 9를 각각 21과의 최대공약수에 넣으면 7과 3이 나옵니다.",
      mentions: ["최대공약수"],
    },
    {
      label: "인수",
      title: "3 곱하기 7이 21이라 인수분해가 끝납니다",
      subtitle: "gcd(7,21)=7, gcd(9,21)=3",
      diagram: {
        nodes: [MEASURE("muted"), FRAC, CF("512=6×85+2"), CAND, CHECK, GCD, FACT],
        edges: [{ from: "cand", to: "check", dir: "none" }, { from: "gcd", to: "fact", label: "곱" }],
        pulses: [{ from: "gcd", to: "fact", kind: "payload" }],
        highlight: ["fact"],
      },
      takeaway: "**21=3×7**로 인수 둘을 얻었습니다",
      narration: "최대공약수 7과 3을 곱하면 21=3×7이라 인수분해가 끝납니다. 이 후처리는 일반 컴퓨터가 몇 번의 나눗셈으로 하므로 양자 회로의 몫은 측정값 85를 만드는 데까지입니다.",
      mentions: ["21=3×7"],
    },
  ],
};
