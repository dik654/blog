import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * record-numbers/what-the-total-cannot-tell의 절 머리 흐름 그림. ingredients·last-digits 절은 기존 그림이 머리를 맡는다.
 * 주인공은 글 머리 그림과 같은 기록 한 줄이고, 수치는 모두 해당 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const rec = (role: string) => N("record", "기록 한 줄", role, 0, 0, "accent");

const before = N("before", "앞 글의 보병", "170만", 0, 1, "muted");
const calc = N("calc", "적힌 계산", "앞 몇 절", 1, 0);
const tail = N("tail", "끝자리", "0이 아님", 1, 1, "warn");

export const TOTAL_OVERVIEW: ShortExplainerSpec = {
  id: "hi-total-over",
  tag: "들어가며",
  question: "자세하면 정밀할까?",
  scenes: [
    {
      label: "총계",
      title: "528만 3220이라는 수가 적혀 있다",
      subtitle: "170만보다 자세해 보인다",
      diagram: { nodes: [rec("528만 3220"), before], highlight: ["record"] },
      takeaway: "**기록 한 줄**이 사람 수를 528만 3220이라고 한다",
      narration: "테르모필라이까지 온 사람 수를 적은 기록 한 줄이다. 마지막 자리까지 0이 아니어서 앞 글의 보병 170만보다 정밀해 보인다.",
      mentions: ["기록 한 줄", "528만 3220", "170만"],
    },
    {
      label: "계산",
      title: "결과와 함께 계산이 남아 있다",
      subtitle: "어느 자리가 어디서 왔나",
      diagram: { nodes: [rec("528만 3220"), before, calc], edges: [{ from: "calc", to: "record" }], pulses: [{ from: "calc", to: "record", kind: "payload" }], highlight: ["calc"] },
      takeaway: "**적힌 계산**을 따라가면 자리의 출처가 보인다",
      narration: "저자는 그 앞 몇 절에 적힌 계산을 전부 남겼다. 배의 수와 한 척당 인원, 어림한 값이 차례로 나온다.",
      mentions: ["적힌 계산"],
    },
    {
      label: "질문",
      title: "끝자리의 정밀함은 무엇을 뜻할까",
      subtitle: "자릿수가 곧 정밀도는 아니다",
      diagram: { nodes: [rec("528만 3220"), before, calc, tail], edges: [{ from: "calc", to: "record" }, { from: "record", to: "tail" }], pulses: [{ from: "record", to: "tail", kind: "request" }], highlight: ["tail"] },
      takeaway: "**끝자리**가 자세하다고 정밀한 수는 아니다",
      narration: "계산이 적힌 총계에서 무엇을 쓸 수 있고 끝자리는 무엇을 뜻하는지가 이 글의 질문이다.",
      mentions: ["끝자리"],
    },
  ],
};

const plain = N("plain", "그대로 적힘", "배 1,207척", 0, 1);
const rate = N("rate", "비율로 곱함", "한 척 200명", 1, 1);
const guess = N("guess", "어림·가정", "여든 남짓", 1, 2, "warn");
const use = N("use", "받는 근거", "수마다 다름", 0, 2, "store");

export const TOTAL_TAGS: ShortExplainerSpec = {
  id: "hi-total-tags",
  tag: "부품 2",
  question: "어떤 종류의 수일까?",
  scenes: [
    {
      label: "적힘",
      title: "배의 수는 그냥 적힌다",
      subtitle: "세어졌다고 전제한다",
      diagram: { nodes: [rec("수의 종류"), plain], edges: [{ from: "record", to: "plain" }], highlight: ["plain"] },
      takeaway: "**그대로 적힘**은 절차가 따로 없을 수 있다",
      narration: "기록 한 줄 속 배 1,207척은 원문에 적힌 그대로의 수다. 어떻게 세었는지는 적혀 있지 않다.",
      mentions: ["그대로 적힘", "1,207척"],
    },
    {
      label: "곱함",
      title: "한 척당 200명은 비율이다",
      subtitle: "척수만큼 곱해진다",
      diagram: { nodes: [rec("수의 종류"), plain, rate], edges: [{ from: "record", to: "plain" }, { from: "plain", to: "rate" }], pulses: [{ from: "plain", to: "rate", kind: "payload" }], highlight: ["rate"] },
      takeaway: "**비율로 곱함**이 틀리면 오차도 곱해진다",
      narration: "1,207척에 한 척 200명을 곱하면 비율로 계산한 수가 된다. 비율을 저자가 정했다는 것도 적혀 있다.",
      mentions: ["비율로 곱함", "200명"],
    },
    {
      label: "어림",
      title: "여든 남짓은 어림이라고 밝힌다",
      subtitle: "가정도 문장에 적힌다",
      diagram: { nodes: [rec("수의 종류"), plain, rate, guess], edges: [{ from: "record", to: "plain" }, { from: "plain", to: "rate" }, { from: "rate", to: "guess" }], highlight: ["guess"] },
      takeaway: "**어림·가정**은 다른 기록과 맞출 근거가 못 된다",
      narration: "오십노선의 여든 남짓, 몰이꾼 2만, 유럽 육군 30만과 종자 가정이 어림·가정이다.",
      mentions: ["어림·가정", "여든 남짓"],
    },
    {
      label: "근거",
      title: "종류를 보고 근거를 다르게 잡는다",
      subtitle: "정확하다는 보증은 아니다",
      diagram: { nodes: [rec("수의 종류"), plain, rate, guess, use], edges: [{ from: "record", to: "plain" }, { from: "plain", to: "rate" }, { from: "rate", to: "guess" }, { from: "guess", to: "use" }], pulses: [{ from: "guess", to: "use", kind: "request" }], highlight: ["use"] },
      takeaway: "**받는 근거**를 다르게 잡게 해 주는 표시다",
      narration: "표시는 그 수가 맞는지를 알려 주지 않는다. 어떤 받는 근거를 잡아야 하는지를 알려 줄 뿐이다.",
      mentions: ["받는 근거"],
    },
  ],
};

const outside = N("outside", "총계 밖", "여자·첩·환관", 0, 1, "muted");
const grain = N("grain", "하루 밀", "11만 340", 1, 0);
const divide = N("divide", "48로 나눔", "11만 67+4", 1, 1, "store");
const gap = N("gap", "어긋남", "찾을 수 있다", 1, 2, "warn");

export const TOTAL_CHECK: ShortExplainerSpec = {
  id: "hi-total-check",
  tag: "부품 4",
  question: "검산은 맞을까?",
  scenes: [
    {
      label: "경계",
      title: "셀 수 없다고 적은 자리가 있다",
      subtitle: "총계에 없는 것",
      diagram: { nodes: [rec("총계"), outside], edges: [{ from: "record", to: "outside", dir: "none", dashed: true }], highlight: ["outside"] },
      takeaway: "**총계 밖**이 무엇인지도 적혀 있다",
      narration: "기록 한 줄 다음 절에서 저자는 빵 굽는 여자, 첩, 환관의 수는 아무도 말할 수 없다고 적어 총계 밖을 짚는다.",
      mentions: ["총계 밖"],
    },
    {
      label: "식량",
      title: "총계로 하루 밀의 양을 끌어낸다",
      subtitle: "한 사람에 한 코이닉스",
      diagram: { nodes: [rec("총계"), outside, grain], edges: [{ from: "record", to: "outside", dir: "none", dashed: true }, { from: "record", to: "grain" }], pulses: [{ from: "record", to: "grain", kind: "payload" }], highlight: ["grain"] },
      takeaway: "**하루 밀**은 11만 340 메딤노이라고 적었다",
      narration: "사람마다 밀 한 코이닉스씩만 받아도 하루 밀이 11만 340 메딤노이 든다고 저자는 계산한다.",
      mentions: ["하루 밀", "11만 340"],
    },
    {
      label: "다시",
      title: "48로 나누면 값이 다르다",
      subtitle: "1 메딤노스는 48 코이닉스",
      diagram: { nodes: [rec("총계"), outside, grain, divide], edges: [{ from: "record", to: "outside", dir: "none", dashed: true }, { from: "record", to: "grain" }, { from: "grain", to: "divide", dir: "both" }], pulses: [{ from: "grain", to: "divide", kind: "request" }], highlight: ["divide"] },
      takeaway: "**48로 나눔**의 답은 11만 67 메딤노이 남짓이다",
      narration: "5,283,220을 48로 나눈 결과는 11만 67 메딤노이와 4 코이닉스다. 영역자도 이 계산이 틀렸다고 적었다.",
      mentions: ["48로 나눔", "11만 67"],
    },
    {
      label: "값어치",
      title: "틀린 계산이 남은 것이 값이다",
      subtitle: "규칙까지 적었으므로",
      diagram: { nodes: [rec("총계"), outside, grain, divide, gap], edges: [{ from: "record", to: "outside", dir: "none", dashed: true }, { from: "record", to: "grain" }, { from: "grain", to: "divide", dir: "both" }, { from: "divide", to: "gap" }], pulses: [{ from: "divide", to: "gap", kind: "payload" }], highlight: ["gap"] },
      takeaway: "**어긋남**은 적어 둔 계산에서만 찾는다",
      narration: "결과만 있었다면 확인할 길이 없었을 것이다. 계산을 적으면 틀릴 위험이 늘지만 어긋남을 찾을 수 있게 된다.",
      mentions: ["어긋남"],
    },
  ],
};

const measured = N("measured", "재려는 수", "얼마나 있나", 0, 1);
const order = N("order", "시키는 수", "은을 물어라", 1, 1, "warn");
const ask = N("ask", "읽을 것", "다음 글의 몫", 1, 2, "store");

export const TOTAL_HANDOFF: ShortExplainerSpec = {
  id: "hi-total-next",
  tag: "다음 글",
  question: "세지 않은 숫자는?",
  scenes: [
    {
      label: "재기",
      title: "두 글의 숫자는 양을 재려던 것이다",
      subtitle: "얼마나 있는지",
      diagram: { nodes: [rec("사료의 숫자"), measured], edges: [{ from: "record", to: "measured" }], highlight: ["measured"] },
      takeaway: "**재려는 수**는 해상도를 물을 수 있다",
      narration: "지금까지 본 기록 한 줄의 숫자는 무엇이 얼마나 있는지를 적은 재려는 수였다.",
      mentions: ["재려는 수"],
    },
    {
      label: "시키기",
      title: "하라고 정하는 숫자도 있다",
      subtitle: "은을 얼마 물어라",
      diagram: { nodes: [rec("사료의 숫자"), measured, order], edges: [{ from: "record", to: "measured" }, { from: "measured", to: "order", dir: "none", dashed: true }], highlight: ["order"] },
      takeaway: "**시키는 수**는 센 결과가 아니다",
      narration: "사람을 쳐서 다치게 하면 은 얼마를 물라는 식의 시키는 수는 해상도를 물을 수 없고 검산할 수도 없다.",
      mentions: ["시키는 수"],
    },
    {
      label: "질문",
      title: "거기서는 무엇을 읽을까",
      subtitle: "섞어 쓰면 무엇이 틀릴까",
      diagram: { nodes: [rec("사료의 숫자"), measured, order, ask], edges: [{ from: "record", to: "measured" }, { from: "order", to: "ask" }], pulses: [{ from: "order", to: "ask", kind: "request" }], highlight: ["ask"] },
      takeaway: "**읽을 것**이 달라지니 섞어 쓰지 않아야 한다",
      narration: "시키는 수에서 읽을 것은 무엇이고 재려는 수와 섞으면 무엇이 잘못되는지가 다음 글의 질문이다.",
      mentions: ["읽을 것", "시키는 수", "재려는 수"],
    },
  ],
};
