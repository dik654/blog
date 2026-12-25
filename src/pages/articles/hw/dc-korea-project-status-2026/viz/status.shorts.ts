import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: saemangeum(새만금 사례) — 같은 사업이 지나온 서류의 날짜순.
 * 날짜·MW는 새만금개발청 보도자료(2026-12-18 투자협약, 2026-12-23 건축허가)에서 읽은 값이고, 전기 칸은 그 자료에 적힌 것이 없어 "확인 못함"으로 둔다.
 */
const MOU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "mou", label: "MOU", role, x: C[0], y: R[0], tone });
const AGR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "agr", label: "투자협약", role, x: C[1], y: R[0], tone });
const PERMIT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "permit", label: "건축허가", role, x: C[1], y: R[1], tone });
const START = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "start", label: "착공", role, x: C[0], y: R[1], tone });
const POWER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "power", label: "전기", role, x: C[0], y: R[2], tone });
const RUN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "run", label: "가동", role, x: C[1], y: R[2], tone });

export const STATUS_SHORT: ShortExplainerSpec = {
  id: "dc-status",
  tag: "사업 현황",
  question: "발표한 센터가 가동하기까지 무슨 날짜를 지나나?",
  scenes: [
    {
      label: "MOU",
      title: "2026년 2월의 양해각서",
      subtitle: "기사 제목에는 이 날짜가 가장 크게 남습니다",
      diagram: {
        nodes: [MOU("2월 · 100MW", "accent"), AGR("아직", "muted"), PERMIT("아직", "muted"), START("아직", "muted"), POWER("아직", "muted"), RUN("아직", "muted")],
        edges: [{ from: "mou", to: "agr" }, { from: "agr", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "power" }, { from: "power", to: "run" }],
        pulses: [{ from: "mou", to: "agr", kind: "payload" }],
        highlight: ["mou"],
      },
      takeaway: "**MOU**는 하겠다는 약속의 첫 장입니다",
      narration: "새만금 사업은 2026년 2월에 100MW 규모의 MOU로 알려졌고, 이 시점의 숫자는 아직 설계가 아니라 의향이라 뒤에서 바뀔 수 있습니다.",
      mentions: ["MOU", "100MW"],
    },
    {
      label: "협약",
      title: "12월 18일 투자협약에서 165MW",
      subtitle: "2월의 100MW가 1.65배가 됐습니다",
      diagram: {
        nodes: [MOU("2월 · 100MW"), AGR("12-18 · 165MW", "accent"), PERMIT("아직", "muted"), START("아직", "muted"), POWER("아직", "muted"), RUN("아직", "muted")],
        edges: [{ from: "mou", to: "agr" }, { from: "agr", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "power" }, { from: "power", to: "run" }],
        pulses: [{ from: "mou", to: "agr", kind: "payload" }],
        highlight: ["agr"],
      },
      takeaway: "같은 사업의 **MW**가 서류마다 달라집니다",
      narration: "12월 18일의 투자협약은 1차분을 165MW로 적어서 2월의 100MW와 숫자가 달라졌는데, 기사만 읽으면 사업이 둘인지 하나인지 헷갈리는 자리입니다.",
      mentions: ["투자협약", "165MW"],
    },
    {
      label: "허가",
      title: "12월 23일 건축허가",
      subtitle: "협약 닷새 뒤의 서류",
      diagram: {
        nodes: [MOU("2월 · 100MW"), AGR("12-18 · 165MW"), PERMIT("12-23", "accent"), START("아직", "muted"), POWER("아직", "muted"), RUN("아직", "muted")],
        edges: [{ from: "mou", to: "agr" }, { from: "agr", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "power" }, { from: "power", to: "run" }],
        pulses: [{ from: "agr", to: "permit", kind: "payload" }],
        highlight: ["permit"],
      },
      takeaway: "**건축허가**가 나야 공사를 시작할 수 있습니다",
      narration: "건축허가는 건물을 지어도 된다는 허락이고, 허가가 났다고 곧바로 공사가 시작되는 것은 아니어서 착공 날짜는 따로 정해져 있습니다.",
      mentions: ["건축허가", "착공"],
    },
    {
      label: "착공",
      title: "착공은 2027년 3월 예정",
      subtitle: "아직 일어나지 않은 사건입니다",
      diagram: {
        nodes: [MOU("2월 · 100MW"), AGR("12-18 · 165MW"), PERMIT("12-23"), START("2027-03 예정", "warn"), POWER("아직", "muted"), RUN("아직", "muted")],
        edges: [{ from: "mou", to: "agr" }, { from: "agr", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "power" }, { from: "power", to: "run" }],
        pulses: [{ from: "permit", to: "start", kind: "payload" }],
        highlight: ["start"],
      },
      takeaway: "**예정**은 착공이라고 쓸 수 없습니다",
      narration: "보도자료는 착공을 이듬해 3월로 적었으니 2026년 12월 말 기준으로는 아직 하지 않은 일이고, 기사 제목이 착공이라고 써도 날짜가 미래면 예정으로 읽어야 합니다.",
      mentions: ["착공", "예정"],
    },
    {
      label: "전기",
      title: "전기는 이 자료에 적힌 것이 없다",
      subtitle: "건물과 따로 가는 서류입니다",
      diagram: {
        nodes: [MOU("2월 · 100MW"), AGR("12-18 · 165MW"), PERMIT("12-23"), START("2027-03 예정"), POWER("확인 못함", "warn"), RUN("아직", "muted")],
        edges: [{ from: "mou", to: "agr" }, { from: "agr", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "power" }, { from: "power", to: "run" }],
        pulses: [{ from: "start", to: "power", kind: "payload" }],
        highlight: ["power"],
      },
      takeaway: "건물이 서도 **전기**는 따로 확인합니다",
      narration: "건축허가 보도자료에는 전기를 어디까지 받았는지가 없고, 앞서 본 평가 심사의 결과도 이번에 공개 자료에서 찾지 못해 확인 못함으로 비워 둡니다.",
      mentions: ["전기", "확인 못함"],
    },
    {
      label: "가동",
      title: "가동 날짜는 어디에도 없다",
      subtitle: "착공부터 가동까지는 공사 기간이 더 듭니다",
      diagram: {
        nodes: [MOU("2월 · 100MW"), AGR("12-18 · 165MW"), PERMIT("12-23"), START("2027-03 예정"), POWER("확인 못함"), RUN("날짜 없음", "muted")],
        edges: [{ from: "mou", to: "agr" }, { from: "agr", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "power" }, { from: "power", to: "run" }],
        pulses: [{ from: "power", to: "run", kind: "payload" }],
        highlight: ["run"],
      },
      takeaway: "**가동** 날짜는 아직 공개되지 않았습니다",
      narration: "이 자료에는 가동 날짜가 없고 날짜 없음이라는 점이 중요한데, 2026년 12월의 이 사업 기사는 허가를 받았다는 데까지만 사실이고 가동한다는 말은 근거가 없습니다.",
      mentions: ["가동", "날짜 없음"],
    },
  ],
};
