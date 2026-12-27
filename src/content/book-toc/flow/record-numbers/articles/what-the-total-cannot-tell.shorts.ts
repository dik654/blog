import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * record-numbers/what-the-total-cannot-tell 글 머리 큰 그림. 장 흐름(2장 숫자의 출처)의 "총계의 재료" 칸에서 확대해 들어온다.
 * 주인공은 기록 한 줄이고, 수치는 모두 본문의 값이다.
 *
 * 장면 1 overview, 장면 2 ingredients, 장면 3 tags, 장면 4 last-digits, 장면 5 the-check, 장면 6 handoff
 */
const ZOOM = { path: ["1권 사료 읽기", "숫자의 출처", "끝자리가 자세해도 어림은 남는다"], origin: { x: 222, y: 99 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const rec = (role: string) => N("record", "기록 한 줄", role, 0, 0, "accent");
const calc = N("calc", "적힌 계산", "앞 몇 절", 0, 1);
const army = N("army", "전투원 합계", "264만 1610", 1, 1);
const twice = N("twice", "두 배 가정", "종자도 같게", 1, 0, "warn");
const kind = N("kind", "수의 종류", "비율과 어림", 1, 2);
const tail = N("tail", "끝 네 자리", "3220", 0, 2, "store");
const check = N("check", "식량 검산", "값이 어긋남", 1, 3, "warn");
const next = N("next", "다음 숫자", "시키는 액수", 0, 3, "muted");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-total",
  tag: "총계의 재료",
  question: "총계는 센 수일까?",
  scenes: [
    {
      label: "총계",
      title: "528만 3220과 그 계산이 함께 남았다",
      subtitle: "수만 받지 않아도 된다",
      diagram: { nodes: [rec("528만 3220"), calc], edges: [{ from: "calc", to: "record" }], pulses: [{ from: "calc", to: "record", kind: "payload" }], highlight: ["record", "calc"], zoom: ZOOM },
      takeaway: "**기록 한 줄**의 총계 곁에 **적힌 계산**이 있다",
      narration: "크세르크세스가 테르모필라이까지 이끈 사람이 528만 3220이라는 기록 한 줄이 있다. 앞 몇 절에는 이 수를 만든 적힌 계산이 남아 있다.",
      mentions: ["기록 한 줄", "적힌 계산", "528만 3220"],
    },
    {
      label: "재료",
      title: "전투원 합계를 두 배로 만든다",
      subtitle: "마지막 가정이 절반이다",
      diagram: { nodes: [rec("총계"), calc, army, twice], edges: [{ from: "calc", to: "record" }, { from: "army", to: "twice" }, { from: "twice", to: "record" }], pulses: [{ from: "army", to: "twice", kind: "payload" }], highlight: ["army", "twice"], zoom: ZOOM },
      takeaway: "**두 배 가정** 하나가 총계의 절반을 만든다",
      narration: "비율과 어림을 쌓으면 전투원 합계가 264만 1610이다. 저자는 종자와 수송 인원도 같다고 두는 두 배 가정을 더해 총계를 얻는다.",
      mentions: ["전투원 합계", "두 배 가정", "264만 1610"],
    },
    {
      label: "종류",
      title: "재료마다 어떤 수인지가 적혀 있다",
      subtitle: "받는 근거가 다르다",
      diagram: { nodes: [rec("총계"), calc, army, twice, kind], edges: [{ from: "calc", to: "record" }, { from: "kind", to: "army" }, { from: "army", to: "twice" }, { from: "twice", to: "record" }], pulses: [{ from: "kind", to: "army", kind: "request" }], highlight: ["kind"], zoom: ZOOM },
      takeaway: "**수의 종류**가 달라 근거도 따로 잡는다",
      narration: "그대로 적힌 수, 비율을 곱한 수, 어림하거나 가정한 수가 한 합에 들어간다. 저자가 적은 말에서 수의 종류를 읽는다.",
      mentions: ["수의 종류"],
    },
    {
      label: "끝자리",
      title: "3220은 합과 자리올림에서 나왔다",
      subtitle: "사람을 하나씩 센 자리가 아니다",
      diagram: { nodes: [rec("총계"), calc, army, twice, kind, tail], edges: [{ from: "calc", to: "record" }, { from: "kind", to: "army" }, { from: "army", to: "twice" }, { from: "calc", to: "tail" }], pulses: [{ from: "calc", to: "tail", kind: "payload" }], highlight: ["tail"], zoom: ZOOM },
      takeaway: "**끝 네 자리** 3220은 정밀도의 표시가 아니다",
      narration: "몇몇 재료의 끝자리를 더하고 두 배로 하면 끝 네 자리 3220이 남는다. 가장 거친 어림을 품은 합인데도 표기는 끝까지 숫자를 갖는다.",
      mentions: ["끝 네 자리", "3220"],
    },
    {
      label: "검산",
      title: "저자의 식량 계산은 맞지 않는다",
      subtitle: "적어 두었기에 찾는다",
      diagram: { nodes: [rec("총계"), calc, army, twice, kind, tail, check], edges: [{ from: "calc", to: "record" }, { from: "kind", to: "army" }, { from: "army", to: "twice" }, { from: "calc", to: "tail" }, { from: "kind", to: "check" }], pulses: [{ from: "kind", to: "check", kind: "request" }], highlight: ["check"], zoom: ZOOM },
      takeaway: "**식량 검산**의 어긋남은 나눗셈 한 번으로 드러난다",
      narration: "저자는 총계로 하루 밀 11만 340 메딤노이를 끌어낸다. 48로 나눠 다시 한 식량 검산은 11만 67 메딤노이와 4 코이닉스라 어긋난다.",
      mentions: ["식량 검산"],
    },
    {
      label: "다음",
      title: "세려고 적지 않은 숫자도 있다",
      subtitle: "다음 글의 질문",
      diagram: { nodes: [rec("총계"), calc, army, twice, kind, tail, check, next], edges: [{ from: "calc", to: "record" }, { from: "kind", to: "army" }, { from: "army", to: "twice" }, { from: "calc", to: "tail" }, { from: "kind", to: "check" }], highlight: ["next"], zoom: ZOOM },
      takeaway: "**다음 숫자**는 무엇을 하라고 정하는 액수다",
      narration: "지금까지의 수는 얼마나 있는지를 재려고 적혔다. 다음 숫자는 사람을 다치게 하면 은 얼마를 물라는 식이어서 검산할 수가 없다.",
      mentions: ["다음 숫자"],
    },
  ],
};
