import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 기존 Viz가 없는 overview·own-position·audience·handoff 절만 담당한다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const FOUGHT = N("fought", "당사자", "한쪽에서 싸움", C[0], R[0]);
const SAW = N("saw", "목격", "따질 조건", C[1], R[0]);

/** 본문 대응: #overview */
export const WRITER_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "hi-wt-open",
  tag: "당사자의 기록",
  question: "보았다면 믿을까",
  scenes: [
    {
      label: "당사자",
      title: "전쟁을 적은 사람이 그 전쟁에서 싸웠다",
      subtitle: "유대와 로마의 전쟁, 일곱 권",
      diagram: { nodes: [FOUGHT, N("book", "전쟁사", "일곱 권", C[0], R[1], "accent")], edges: [{ from: "fought", to: "book" }] },
      takeaway: "**당사자**가 **전쟁사**를 썼다",
      narration: "저자는 처음에 로마와 맞서 싸웠고 그 뒤에는 있도록 강제되었다고 적는다. 그런 당사자가 일곱 권의 전쟁사를 썼다.",
      mentions: ["당사자", "전쟁사"],
    },
    {
      label: "목격",
      title: "직접 본 사람도 거짓을 적었다",
      subtitle: "저자 자신이 서문에 쓴 말",
      diagram: { nodes: [FOUGHT, SAW, N("book", "전쟁사", "일곱 권", C[0], R[1]), N("false", "거짓 서술", "있던 사람들", C[1], R[1], "warn")], edges: [{ from: "fought", to: "book" }, { from: "saw", to: "false" }], highlight: ["saw", "false"] },
      takeaway: "**목격**은 그대로 신뢰의 근거가 되지 않는다",
      narration: "서문 첫 문단은 그 자리에 있던 사람들도 거짓 서술을 했다고 적는다. 목격은 따져야 할 조건이다.",
      mentions: ["목격", "거짓 서술"],
    },
    {
      label: "질문",
      title: "당사자는 무엇을 더 적어야 할까",
      subtitle: "기록이 읽힐 수 있으려면",
      diagram: { nodes: [FOUGHT, SAW, N("book", "전쟁사", "일곱 권", C[0], R[1]), N("false", "거짓 서술", "있던 사람들", C[1], R[1], "warn"), N("more", "더 적을 것", "자기 치우침", C[0], R[2], "accent")], edges: [{ from: "fought", to: "book" }, { from: "saw", to: "false" }, { from: "book", to: "more" }], highlight: ["more"] },
      takeaway: "**자기 치우침**을 먼저 적는 경우를 본다",
      narration: "1편은 저자가 두 칸을 나눴고 2편은 믿음의 범위를 선언했다. 여기서는 저자가 자기 치우침을 더 적을 것으로 내놓는다.",
      mentions: ["자기 치우침", "더 적을 것"],
    },
  ],
};

const ME = N("me", "저자 요셉", "마티아스 아들", C[0], R[0], "accent");
const JEW = N("jew", "유대 쪽", "제사장·항전", C[0], R[1]);
const ROME = N("rome", "로마 쪽", "뒤에 진영", C[1], R[1]);

/** 본문 대응: #own-position */
export const WRITER_POSITION_SHORT: ShortExplainerSpec = {
  id: "hi-wt-self",
  tag: "자기 자리",
  question: "꼬리표는 누구에게",
  scenes: [
    {
      label: "소개",
      title: "이름과 선 자리가 한 문장에 있다",
      subtitle: "서문 1절",
      diagram: { nodes: [ME, N("born", "신분", "히브리·제사장", C[1], R[1])], edges: [{ from: "me", to: "born", dir: "none" }] },
      takeaway: "**저자 요셉**이 자기 **신분**을 먼저 밝힌다",
      narration: "저자 요셉은 마티아스의 아들이고 태생이 히브리인인 제사장이라고 자기를 소개한다.",
      mentions: ["저자 요셉", "신분"],
    },
    {
      label: "두 방향",
      title: "치우칠 자리가 두 쪽에 있다",
      subtitle: "독자에게 먼저 알린다",
      diagram: { nodes: [ME, JEW, ROME], edges: [{ from: "me", to: "jew" }, { from: "me", to: "rome" }], highlight: ["jew", "rome"] },
      takeaway: "**유대 쪽**으로도 **로마 쪽**으로도 치우칠 수 있다",
      narration: "제사장이고 맞서 싸웠다는 사실은 유대 쪽으로, 처음에만 맞서 싸웠다고 적은 그 뒤의 일은 로마 쪽으로 치우칠 자리다.",
      mentions: ["유대 쪽", "로마 쪽"],
    },
    {
      label: "가르기",
      title: "주장의 방향에 따라 의심을 다르게 건다",
      subtitle: "모든 문장에 똑같이 걸지 않는다",
      diagram: { nodes: [ME, JEW, ROME, N("check", "읽는 사람", "방향을 본다", C[0], R[2], "store")], edges: [{ from: "me", to: "jew" }, { from: "me", to: "rome" }, { from: "jew", to: "check" }], highlight: ["check"] },
      takeaway: "**읽는 사람**은 주장마다 무게를 달리 둔다",
      narration: "로마 쪽에 유리한 주장과 유대 쪽에 유리한 주장은 같은 무게가 아니다. 읽는 사람이 방향을 보고 가린다.",
      mentions: ["로마 쪽", "유대 쪽", "읽는 사람"],
    },
  ],
};

const SEEN = N("seen", "본 일·겪음", "정확히 적기", C[0], R[0], "accent");
const KNOW = N("know", "겪은 독자", "진실을 안다", C[1], R[0], "store");

/** 본문 대응: #audience */
export const WRITER_AUDIENCE_SHORT: ShortExplainerSpec = {
  id: "hi-wt-reader",
  tag: "겪은 독자",
  question: "누가 거짓을 잡을까",
  scenes: [
    {
      label: "약속",
      title: "본 대로, 겪은 대로 적겠다고 한다",
      subtitle: "서문 8절",
      diagram: { nodes: [SEEN, N("know", "겪은 독자", "진실을 안다", C[1], R[1], "store")], edges: [{ from: "seen", to: "know" }] },
      takeaway: "**겪은 독자**에게 말하므로 감추지 않겠다고 한다",
      narration: "저자는 보았거나 겪은 대로 정확하게 적고 자기 재난도 감추지 않겠다고 한다. 겪은 독자가 그 진실을 알기 때문이다.",
      mentions: ["겪은 독자"],
    },
    {
      label: "걸릴 상대",
      title: "거짓을 적으면 걸릴 상대가 있다",
      subtitle: "서문 12절에서도 되풀이",
      diagram: { nodes: [SEEN, KNOW, N("lie", "거짓 서술", "들통날 수 있음", C[1], R[1], "warn")], edges: [{ from: "seen", to: "know" }, { from: "know", to: "lie", label: "견제" }], highlight: ["lie"] },
      takeaway: "**거짓 서술**은 아는 사람 앞에서 걸린다",
      narration: "서문을 닫으며 저자는 전쟁을 겪어 아는 사람들에게 불평하거나 고발할 거리를 남기지 않았다고 밝힌다. 거짓 서술에는 걸릴 상대가 있다.",
      mentions: ["거짓 서술"],
    },
    {
      label: "한계",
      title: "이 제약은 아는 사람이 있을 때 걸린다",
      subtitle: "세대가 지나면 달라진다",
      diagram: { nodes: [SEEN, KNOW, N("lie", "거짓 서술", "들통날 수 있음", C[1], R[1], "warn"), N("later", "뒤 세대", "같지 않음", C[1], R[2], "muted")], edges: [{ from: "seen", to: "know" }, { from: "know", to: "lie", label: "견제" }, { from: "lie", to: "later", dashed: true }], highlight: ["later"] },
      takeaway: "**뒤 세대**에게는 같은 방식으로 작동하지 않는다",
      narration: "걸릴 상대라는 제약은 겪은 독자가 살아 있는 동안 걸린다. 뒤 세대 독자에게는 같은 방식이 아니다.",
      mentions: ["겪은 독자", "뒤 세대"],
    },
  ],
};

const TALE = N("tale", "서술", "꼬리표 있음", C[0], R[0]);
const NUM = N("num", "숫자", "군대·은", C[1], R[0], "accent");

/** 본문 대응: #handoff */
export const WRITER_HANDOFF_SHORT: ShortExplainerSpec = {
  id: "hi-wt-number",
  tag: "다음 질문",
  question: "숫자는 센 결과일까",
  scenes: [
    {
      label: "세 저자",
      title: "세 저자가 자기 방법을 적어 두었다",
      subtitle: "서술의 신뢰 범위를 잡았다",
      diagram: { nodes: [TALE, N("range", "신뢰 범위", "방법 진술로", C[0], R[1], "store")], edges: [{ from: "tale", to: "range" }] },
      takeaway: "**서술**에는 **신뢰 범위**를 잡을 단서가 있었다",
      narration: "저자의 방법 진술을 읽어 서술의 신뢰 범위를 잡는 법을 세웠다.",
      mentions: ["서술", "신뢰 범위"],
    },
    {
      label: "숫자",
      title: "숫자는 꼬리표 없이 전해지기 쉽다",
      subtitle: "센 결과처럼 보인다",
      diagram: { nodes: [TALE, NUM, N("range", "신뢰 범위", "방법 진술로", C[0], R[1], "store"), N("count", "센 결과?", "그렇게 보임", C[1], R[1], "warn")], edges: [{ from: "tale", to: "range" }, { from: "num", to: "count" }], highlight: ["num", "count"] },
      takeaway: "**숫자**를 곧바로 **센 결과?**로 받기 쉽다",
      narration: "군대가 몇 명이고 은 몇 세켈을 물렸다는 식의 숫자는 읽는 쪽이 센 결과로 받아들이기 쉽다.",
      mentions: ["숫자", "센 결과"],
    },
    {
      label: "절차",
      title: "그 수가 어떻게 만들어졌는지 묻는다",
      subtitle: "첫 글은 170만",
      diagram: { nodes: [TALE, NUM, N("range", "신뢰 범위", "방법 진술로", C[0], R[1], "store"), N("count", "170만", "적힌 절차", C[1], R[1], "accent"), N("how", "만든 절차", "다음에 확인", C[1], R[2], "store")], edges: [{ from: "tale", to: "range" }, { from: "num", to: "count" }, { from: "count", to: "how" }], highlight: ["how"] },
      takeaway: "**170만**은 절차까지 적힌 드문 경우다",
      narration: "다음 분류는 숫자가 만들어진 절차를 묻는다. 첫 글은 170만이 어떤 절차로 나왔는지 사료에 적힌 경우를 본다.",
      mentions: ["170만", "절차"],
    },
  ],
};
