import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: pii 절. 가상의 문의 한 줄이 정규식 치환을 지난 뒤 무엇이 남는지, 남은 것을 어떻게 세는지.
 * 치환 결과는 이 글의 가상 입력으로 직접 돌려 얻은 값이다(본문 pre 블록과 같다).
 */
const W = 284;
const RAW: ShortNode = { id: "raw", label: "원문", role: "김철수가 010-1234-5678로", x: C[0], y: R[0], w: W };
const RULE = (role: string): ShortNode => ({ id: "rule", label: "정규식", role, x: C[0], y: R[1], w: W, tone: "accent" });
const OUT = (role: string, tone: ShortNode["tone"], y: number = R[2]): ShortNode => ({ id: "out", label: "치환본", role, x: C[0], y, w: W, tone });
const CHECK = (y: number = R[3]): ShortNode => ({ id: "check", label: "잔존 검사", role: "표본 500건을 사람이 읽음", x: C[0], y, w: W, tone: "warn" });
const DROP: ShortNode = { id: "drop", label: "출처 제외", role: "남은 비율이 기준 초과", x: C[0], y: R[2], w: W, tone: "warn" };

export const PII_SHORT: ShortExplainerSpec = {
  id: "data-quality-pii",
  tag: "개인정보 표시",
  question: "문의 한 줄에서 개인정보를 가리면 무엇이 남을까?",
  scenes: [
    {
      label: "원문",
      title: "문의 한 줄에 이름과 전화번호가 같이 있다",
      subtitle: "가상으로 만든 문장입니다",
      diagram: { nodes: [RAW, OUT("아직 없음", "muted")], highlight: ["raw"] },
      takeaway: "**원문**에 이름과 번호가 같이 있습니다",
      narration: "문의 한 줄에 이름과 전화번호가 한 문장 안에 있어서, 학습 자료로 쓰기 전에 원문의 두 가지를 모두 가려야 합니다. 가린 치환본은 아직 없습니다.",
      mentions: ["원문", "치환본"],
    },
    {
      label: "탐지",
      title: "정규식으로 번호 모양부터 찾는다",
      subtitle: "전화, 주민번호, 카드, 이메일",
      diagram: {
        nodes: [RAW, RULE("번호 모양을 찾음"), OUT("아직 없음", "muted")],
        edges: [{ from: "raw", to: "rule", label: "검사" }],
        pulses: [{ from: "raw", to: "rule", kind: "request" }],
        highlight: ["rule"],
      },
      takeaway: "**정규식**은 모양이 정해진 번호를 잘 찾습니다",
      narration: "정규식은 전화번호처럼 모양이 정해진 값을 잘 찾지만, 이름은 정해진 모양이 없어서 원문에서도 이 검사에 걸리지 않습니다.",
      mentions: ["정규식", "원문"],
    },
    {
      label: "치환",
      title: "찾은 값은 지우지 말고 유형 표지로 바꾼다",
      subtitle: "문장이 깨지지 않게 둡니다",
      diagram: {
        nodes: [RAW, RULE("번호 모양을 찾음"), OUT("김철수가 [전화]로", "store")],
        edges: [{ from: "raw", to: "rule", dir: "none" }, { from: "rule", to: "out", label: "표지로" }],
        pulses: [{ from: "rule", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "삭제 대신 **표지**로 바꿔 문장을 지킵니다",
      narration: "번호를 지우면 문장이 깨진 채로 학습되니 전화라는 유형 표지로 바꿔 치환본을 만듭니다. 이 치환본에서 이름은 아직 그대로입니다.",
      mentions: ["치환본", "표지"],
    },
    {
      label: "잔존",
      title: "남은 게 있는지 사람이 표본을 읽어 센다",
      subtitle: "이름과 한글로 쓴 번호가 남습니다",
      diagram: {
        nodes: [OUT("김철수가 [전화]로", "store", R[0]), CHECK(R[1])],
        edges: [{ from: "out", to: "check", label: "표본" }],
        pulses: [{ from: "out", to: "check", kind: "request" }],
        highlight: ["check"],
      },
      takeaway: "이름처럼 놓친 것은 **잔존 검사**로 셉니다",
      narration: "치환본 표본 500건을 사람이 읽으며 남은 이름과 한글로 풀어 쓴 번호를 셉니다. 이 줄에는 김철수가 남았으니 잔존 한 건입니다.",
      mentions: ["잔존 검사", "치환본"],
    },
    {
      label: "제외",
      title: "남은 비율이 기준을 넘으면 그 출처는 뺀다",
      subtitle: "기준은 학습 전에 미리 정해 둡니다",
      diagram: {
        nodes: [OUT("김철수가 [전화]로", "muted", R[0]), CHECK(R[1]), DROP],
        edges: [{ from: "out", to: "check", dir: "none" }, { from: "check", to: "drop", label: "초과" }],
        pulses: [{ from: "check", to: "drop", kind: "payload" }],
        highlight: ["drop"],
      },
      takeaway: "기준을 넘은 출처는 **출처 제외**로 통째로 뺍니다",
      narration: "잔존 검사에서 남은 비율이 미리 정한 기준을 넘으면 그 출처를 학습 자료에서 빼고, 기준과 표본 수는 자료 설명 카드에 적어 둡니다.",
      mentions: ["출처 제외", "잔존 검사"],
    },
  ],
};
