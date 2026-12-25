import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: extend(7절). 옛 속성을 지울 때의 순서(저자가 정리한 것): 새 속성 더하기, 함께 제공, 소비자 옮기기, 폐기 표시, 사용 0 확인 뒤 삭제.
 * 속성 이름은 본문의 이름 바꾸기 예(leadTimeDays를 leadTimeCalendarDays로)를 따랐습니다.
 */
const OLD: ShortNode = { id: "old", label: "옛 속성", role: "옛 이름", x: C[0], y: R[0], tone: "store" };
const NEW: ShortNode = { id: "new", label: "새 속성", role: "새 이름", x: C[1], y: R[1], tone: "accent" };
const CON: ShortNode = { id: "con", label: "소비자", role: "질의·화면", x: C[0], y: R[2] };
const DEP: ShortNode = { id: "dep", label: "폐기 표시", role: "기한과 대체", x: C[0], y: R[1], tone: "warn" };
const ZERO: ShortNode = { id: "zero", label: "사용 0건", role: "읽기 0", x: C[1], y: R[2], tone: "store" };

export const SCHEMA_RETIRE_ORDER_SHORT: ShortExplainerSpec = {
  id: "schema-retire-order",
  tag: "스키마 변경 · 지우는 순서",
  question: "옛 속성을 바로 지우지 않고 어떤 순서로 없앨까?",
  scenes: [
    {
      label: "더함",
      title: "먼저 새 속성을 더합니다",
      subtitle: "옛 속성은 그대로 둡니다",
      diagram: { nodes: [OLD, NEW], edges: [{ from: "old", to: "new", label: "더함" }], highlight: ["new"] },
      takeaway: "지우기 전에 **더하기**부터입니다",
      narration: "이름을 바꾸고 싶다면 새 속성을 먼저 더하고, 옛 속성은 건드리지 않습니다.",
      mentions: ["새 속성", "옛 속성"],
    },
    {
      label: "함께",
      title: "옛것과 새것을 함께 내보냅니다",
      subtitle: "소비자는 아직 옛것을 읽습니다",
      diagram: { nodes: [OLD, NEW, CON], edges: [{ from: "con", to: "old", label: "읽음" }], highlight: ["con"] },
      takeaway: "둘이 **같이** 살아 있습니다",
      narration: "질의, 화면 필터, 에이전트 도구의 설명 같은 소비자가 아직 옛 속성을 읽고 있어서 새 속성과 함께 제공합니다.",
      mentions: ["소비자", "옛 속성", "새 속성"],
    },
    {
      label: "옮김",
      title: "소비자를 하나씩 새것으로 옮깁니다",
      subtitle: "옛 속성을 읽는 곳이 줄어듭니다",
      diagram: { nodes: [OLD, NEW, CON], edges: [{ from: "con", to: "old", dashed: true }, { from: "con", to: "new", label: "옮김" }], pulses: [{ from: "con", to: "new", kind: "request" }], highlight: ["new"] },
      takeaway: "읽는 쪽이 **새것**으로 갑니다",
      narration: "소비자를 하나씩 새 속성으로 옮깁니다. 옛 속성을 읽는 곳이 남았는지는 사용 기록으로 확인합니다.",
      mentions: ["소비자", "새 속성", "옛 속성"],
    },
    {
      label: "폐기",
      title: "옛 속성에 폐기 표시를 답니다",
      subtitle: "사유, 삭제 예정 기한, 대체할 속성을 적습니다",
      diagram: { nodes: [OLD, NEW, CON, DEP], edges: [{ from: "dep", to: "old", label: "표시" }, { from: "con", to: "new" }], highlight: ["dep"] },
      takeaway: "곧 사라진다고 **알립니다**",
      narration: "옛 속성에 폐기 표시를 달고 삭제 예정 기한과 대체할 속성을 적어 두면, 아직 안 옮긴 소비자가 미리 알아챕니다.",
      mentions: ["폐기 표시", "옛 속성", "소비자"],
    },
    {
      label: "삭제",
      title: "사용이 0인 것을 확인하고 지웁니다",
      subtitle: "앞 단계를 건너뛰면 이름 바꾸기 사고가 납니다",
      diagram: { nodes: [OLD, DEP, CON, ZERO], edges: [{ from: "con", to: "zero" }, { from: "dep", to: "old", dir: "none" }], highlight: ["zero"] },
      takeaway: "사용 **0건**일 때만 지웁니다",
      narration: "옛 속성을 읽는 소비자가 한 곳도 없어 사용 0건인 것을 확인한 뒤에 삭제합니다. 하나라도 남은 채 지우면 이름 바꾸기 때의 빈 결과가 그대로 납니다.",
      mentions: ["옛 속성", "소비자", "사용 0건"],
    },
  ],
};
