import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절)와 regress(5절). 이름도 형식도 그대로인데 뜻만 영업일로 바뀐 리드타임이 검사를 모두 통과하고,
 * 기대 답을 먼저 고친 회귀 시험만 실패해서 구현이 고쳐지는 순서. 숫자(7일, 01-16 도착, 약속 01-15)는 예제 허브와 같은 설명용 가정입니다.
 */
const OFFER: ShortNode = { id: "offer", label: "공급 조건", role: "마루씰", x: C[0], y: R[0], tone: "store" };
const LEAD: ShortNode = { id: "lead", label: "리드타임", role: "값 7 그대로", x: C[1], y: R[0] };

export const SCHEMA_MEANING_CHANGE_SHORT: ShortExplainerSpec = {
  id: "schema-meaning-change",
  tag: "스키마 변경 · 뜻 바꾸기",
  question: "뜻만 바뀌면 누가 잡나?",
  scenes: [
    {
      label: "값",
      title: "마루씰의 리드타임은 7이다",
      subtitle: "지금까지는 달력일로 읽었다",
      diagram: {
        nodes: [OFFER, LEAD, { id: "meaning", label: "달력일로", role: "7일 뒤 01-12", x: C[0], y: R[1] }],
        edges: [{ from: "offer", to: "lead", dir: "none" }, { from: "meaning", to: "lead" }],
        highlight: ["meaning"],
      },
      takeaway: "리드타임 **7일**이다",
      narration: "공급 조건 마루씰의 리드타임은 7이고, 지금까지는 달력일로 읽어서 오늘 1월 5일에서 7일 뒤인 1월 12일에 입고된다고 봤다.",
      mentions: ["공급 조건", "리드타임", "달력일로"],
    },
    {
      label: "뜻",
      title: "구매팀장이 영업일 기준이라고 정정한다",
      subtitle: "표의 값은 하나도 안 바뀐다",
      diagram: {
        nodes: [OFFER, LEAD, { id: "meaning", label: "영업일로", role: "뜻만 바뀜", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "offer", to: "lead", dir: "none" }, { from: "meaning", to: "lead" }],
        highlight: ["meaning"],
      },
      takeaway: "값은 그대로, **뜻**만 바뀐다",
      narration: "7일은 영업일로 센 값이라는 정정이 나왔다. 표에서 바뀐 칸은 없고 리드타임을 읽는 뜻만 달라졌다.",
      mentions: ["영업일로", "리드타임"],
    },
    {
      label: "검사",
      title: "형식 검사는 모두 통과한다",
      subtitle: "이름도 형식도 그대로이기 때문이다",
      diagram: {
        nodes: [LEAD, { id: "meaning", label: "영업일로", role: "뜻만 바뀜", x: C[0], y: R[1], tone: "warn" }, { id: "check", label: "형식 검사", role: "이름·형식 비교", x: C[1], y: R[1] }],
        edges: [{ from: "check", to: "lead", label: "통과", labelSide: "flip" }],
        highlight: ["check"],
      },
      takeaway: "검사가 **못 보는** 변경이다",
      narration: "열 이름과 자료형을 비교하는 형식 검사는 바뀐 것이 없다고 보고 통과시킨다. 뜻은 표에 적혀 있지 않기 때문이다.",
      mentions: ["형식 검사", "통과"],
    },
    {
      label: "결과",
      title: "대체 발주의 답이 뒤집힌다",
      subtitle: "주말을 건너뛰면 하루 늦는다",
      diagram: {
        nodes: [{ id: "meaning", label: "영업일로", role: "뜻만 바뀜", x: C[0], y: R[0], tone: "warn" }, LEAD, { id: "result", label: "01-16 도착", role: "약속 01-15 넘김", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "meaning", to: "lead", dir: "none" }, { from: "meaning", to: "result" }],
        highlight: ["result"],
      },
      takeaway: "도착이 **01-16**으로 밀린다",
      narration: "영업일로 7일을 세면 1월 14일에 입고되고 출하 2일을 더해 01-16 도착이라서, 약속한 1월 15일을 넘긴다.",
      mentions: ["영업일로", "01-16 도착"],
    },
    {
      label: "시험",
      title: "정답을 적어 둔 시험만 이를 안다",
      subtitle: "기대 답을 먼저 고치면 실패한다",
      diagram: {
        nodes: [{ id: "meaning", label: "영업일로", role: "뜻만 바뀜", x: C[0], y: R[0], tone: "warn" }, { id: "result", label: "01-16 도착", role: "약속 01-15 넘김", x: C[0], y: R[1], tone: "warn" }, { id: "test", label: "회귀 시험", role: "정답을 적어 둠", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "meaning", to: "result", dir: "none" }, { from: "test", to: "result" }],
        highlight: ["test"],
      },
      takeaway: "기대 답을 **먼저** 고친다",
      narration: "01-16 도착이면 약속을 넘기니 회귀 시험의 기대 답을 먼저 '못 맞춤, 추가 비용 140,000원'으로 고친다. 계산은 아직 달력일이라 01-14 도착, '맞춤'으로 나와서 회귀 시험이 실패한다.",
      mentions: ["회귀 시험", "01-16 도착"],
    },
    {
      label: "고침",
      title: "실패한 시험이 구현을 고치게 한다",
      subtitle: "영업일로 더하는 계산으로 바꾼다",
      diagram: {
        nodes: [{ id: "result", label: "01-16 도착", role: "약속 01-15 넘김", x: C[0], y: R[1], tone: "warn" }, { id: "test", label: "회귀 시험", role: "정답을 적어 둠", x: C[1], y: R[1], tone: "accent" }, { id: "fix", label: "계산 수정", role: "영업일로 계산", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "test", to: "result", dir: "none" }, { from: "test", to: "fix" }],
        highlight: ["fix"],
      },
      takeaway: "시험이 **통과**할 때까지 고친다",
      narration: "계산 수정으로 영업일로 더하게 바꾸면 회귀 시험이 통과한다. 뜻 바꾸기를 막는 방법은 이것뿐이다.",
      mentions: ["계산 수정", "회귀 시험"],
    },
  ],
};
