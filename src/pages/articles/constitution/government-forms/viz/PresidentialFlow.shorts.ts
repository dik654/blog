import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #presidential. 예산안 P의 부결이 대통령 임기로 번지지 않는 흐름과 세 위험, 확인할 출구. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (tone: ShortNode["tone"] = "base") => N("p", "예산안 P", "부결", C[0], R[0], tone);
const PREZ = (role: string, tone: ShortNode["tone"] = "base") => N("prez", "가당 대통령", role, C[0], R[1], tone);
const MAJ = (tone: ShortNode["tone"] = "base") => N("maj", "의회 다수", "나당·다당 160석", C[1], R[0], tone);
const TERM = (tone: ShortNode["tone"] = "base") => N("term", "고정 임기", "반대만으론 유지", C[0], R[2], tone);
const POST = (tone: ShortNode["tone"] = "base") => N("post", "대통령직", "비례 분할 불가", C[1], R[1], tone);
const STOP: ShortEdge = { from: "p", to: "prez", dashed: true };
const AGAINST: ShortEdge = { from: "maj", to: "p" };
const HOLD: ShortEdge = { from: "term", to: "prez", dir: "none" };

export const PRESIDENTIAL_FLOW: ShortExplainerSpec = {
  id: "pl-gov-pres",
  tag: "대통령제",
  question: "P가 지면 누가 남을까?",
  scenes: [
    {
      label: "부결",
      title: "P는 졌고 대통령은 남는다",
      subtitle: "그 표결만으로는 끝나지 않는다",
      diagram: { nodes: [P("accent"), PREZ("임기 계속", "accent")], edges: [STOP], pulses: [{ from: "p", to: "prez", kind: "request" }], highlight: ["prez"] },
      takeaway: "**예산안 P**의 부결과 **가당 대통령**의 퇴진은 별개다",
      narration: "예산안 P가 부결되어도 그 표결만으로 가당 대통령의 자리가 끝나지는 않는다.",
      mentions: ["예산안 P", "가당 대통령"],
    },
    {
      label: "두 위임",
      title: "두 쪽이 모두 국민의 위임을 말한다",
      subtitle: "첫째 위험 · 이중 정통성",
      diagram: { nodes: [P(), PREZ("자기 공약", "accent"), MAJ("accent")], edges: [STOP, AGAINST], highlight: ["maj"] },
      takeaway: "**의회 다수**와 **가당 대통령**이 함께 위임을 주장한다",
      narration: "가당 대통령은 P가 자기 공약이라 하고, 의회 다수인 160석은 의회의 뜻이라 할 수 있다. 헌법은 어느 쪽이 진짜 국민인지는 판정하지 않는다.",
      mentions: ["가당 대통령", "의회 다수", "160석"],
    },
    {
      label: "고정 임기",
      title: "정책 반대만으로는 임기를 못 줄인다",
      subtitle: "둘째 위험 · 경직성",
      diagram: { nodes: [P(), PREZ("임기 계속"), MAJ(), TERM("accent")], edges: [STOP, AGAINST, HOLD], highlight: ["term"] },
      takeaway: "**고정 임기**는 예측하기 쉽지만 바꾸기는 어렵다",
      narration: "고정 임기는 누가 언제까지 맡는지 미리 알려 준다. 대신 심각한 실패가 있어도 단순한 정책 반대만으로는 줄일 수 없다.",
      mentions: ["고정 임기"],
    },
    {
      label: "한 자리",
      title: "대통령직 한 자리는 나눌 수 없다",
      subtitle: "셋째 위험 · 승자독식",
      diagram: { nodes: [P(), PREZ("임기 계속"), MAJ(), TERM(), POST("accent")], edges: [STOP, AGAINST, HOLD, { from: "prez", to: "post", dir: "none" }], highlight: ["post"] },
      takeaway: "**대통령직** 자체는 의석처럼 비례해 나눌 수 없다",
      narration: "대통령직은 비례해 나눌 수 없다. 그렇다고 연정이나 내각 임명, 의회 권한까지 모두 승자독식이라는 말은 아니다.",
      mentions: ["대통령직"],
    },
    {
      label: "출구",
      title: "타협부터 보고 제거 절차는 그다음",
      subtitle: "교착의 출구 · 조문별 확인",
      diagram: {
        nodes: [P(), PREZ("임기 계속"), MAJ(), TERM(), POST(), N("deal", "타협·재의결", "먼저 확인", C[0], R[3], "accent"), N("out", "제거 절차", "헌법마다 다름", C[1], R[3], "muted")],
        edges: [STOP, AGAINST, HOLD, { from: "deal", to: "out" }],
        highlight: ["deal", "out"],
      },
      takeaway: "**타협·재의결**을 먼저, **제거 절차**는 그다음에 본다",
      narration: "타협·재의결 규칙과 다음 선거부터 확인한다. 탄핵·소환 같은 제거 절차는 그다음이며 나라마다 요건이 다르다.",
      mentions: ["타협·재의결", "제거 절차"],
    },
  ],
};
