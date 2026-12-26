import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #names — 앞 절에서 본 물건과 동작에 용어를 붙인다(번호표→어휘 목록, 행 읽기→임베딩 조회, 두 표→W·U, 이웃 범위→문맥 범위).
 */
const left = (id: string, label: string, role: string, row: number, tone: "base" | "muted" = "base") => ({ id, label, role, x: C[0], y: R[row], tone });
const right = (id: string, label: string, role: string, row: number, tone: "accent" | "muted" = "accent") => ({ id, label, role, x: C[1], y: R[row], tone });

const L = [left("t1", "번호표", "단어와 번호", 0), left("t2", "행 읽기", "번호로 한 줄", 1), left("t3", "두 표", "입력과 대상", 2), left("t4", "이웃 범위", "반경 1이면 한 칸", 3)];
const N = [right("n1", "어휘 목록", "ID 대응표", 0), right("n2", "임베딩 조회", "벡터를 꺼냄", 1), right("n3", "W와 U", "별도 매개변수", 2), right("n4", "문맥 범위", "이웃을 찾는 폭", 3)];
const upTo = (k: number) => [...L, ...N.slice(0, k).map((node, i) => (i === k - 1 ? node : { ...node, tone: "muted" as const }))];
const edgesTo = (k: number) => N.slice(0, k).map((_, i) => ({ from: `t${i + 1}`, to: `n${i + 1}` }));

export const W2V_NAMES_SHORT: ShortExplainerSpec = {
  id: "w2v-names",
  tag: "Word2Vec · 용어",
  question: "이미 본 물건에는 어떤 이름이 붙나?",
  scenes: [
    {
      label: "번호표",
      title: "번호표의 이름은 어휘 목록이다",
      subtitle: "Vocabulary",
      diagram: { nodes: upTo(1), edges: edgesTo(1), highlight: ["n1"] },
      takeaway: "단어와 번호의 대응표가 **어휘 목록**이다",
      narration: "번호표는 어휘 목록이라고 부른다. saw의 두 출현은 모두 ID 3을 쓰고, 문장의 위치와 ID는 다른 값이다.",
      mentions: ["번호표", "어휘 목록"],
    },
    {
      label: "행 읽기",
      title: "행을 읽는 동작은 임베딩 조회다",
      subtitle: "Embedding lookup",
      diagram: { nodes: upTo(2), edges: edgesTo(2), highlight: ["n2"] },
      takeaway: "ID가 가리키는 줄을 꺼내는 일이 **임베딩 조회**다",
      narration: "번호로 한 줄을 읽는 행 읽기를 임베딩 조회라고 부른다. cat의 입력 벡터는 [1, 2, 0]이다.",
      mentions: ["행 읽기", "임베딩 조회"],
    },
    {
      label: "두 표",
      title: "두 표는 W와 U라고 쓴다",
      subtitle: "입력 표와 출력 표",
      diagram: { nodes: upTo(3), edges: edgesTo(3), highlight: ["n3"] },
      takeaway: "입력 역할과 대상 역할의 두 표는 **W와 U**다",
      narration: "입력 역할의 행과 예측 대상 역할의 행을 따로 보관하는 두 표를 W와 U라고 쓴다. 둘은 별도 매개변수다.",
      mentions: ["두 표", "W와 U"],
    },
    {
      label: "이웃 범위",
      title: "이웃을 찾는 범위는 문맥 범위다",
      subtitle: "Context window",
      diagram: { nodes: upTo(4), edges: edgesTo(4), highlight: ["n4"] },
      takeaway: "이웃을 찾는 폭이 **문맥 범위**다",
      narration: "현재 위치에서 이웃을 찾는 이웃 범위를 문맥 범위라고 부른다. 반경 1이면 좌우로 한 칸씩 본다.",
      mentions: ["이웃 범위", "문맥 범위"],
    },
  ],
};
