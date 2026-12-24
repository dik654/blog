import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: blinding(검출기 눈멀게 하기). 눈사태 광다이오드 검출기를 쓰는 수신 장비를 도청자가 원격 제어하는 흐름.
 */

const ALICE = (tone?: ShortNode["tone"]): ShortNode => ({ id: "alice", label: "송신 장비", role: "약한 펄스", x: C[0], y: R[0], tone });
const EVE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "eve", label: "도청자", role, x: C[0], y: R[1], tone });
const BOB = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "bob", label: "수신 검출기", role, x: C[0], y: R[2], tone });
const LOG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "log", label: "수신 기록", role, x: C[1], y: R[2], tone });

export const QKD_BLINDING_SHORT: ShortExplainerSpec = {
  id: "qkd-detector-blinding",
  tag: "구현 공격",
  question: "증명된 프로토콜인데 장치가 뚫리면 키는 어떻게 새나?",
  scenes: [
    {
      label: "눈멂",
      title: "밝은 빛을 계속 비춥니다",
      subtitle: "검출기가 광자 하나에 반응하지 않게 됨",
      diagram: {
        nodes: [ALICE("muted"), EVE("밝은 빛을 켬"), BOB("문턱 넘으면 클릭", "warn")],
        edges: [{ from: "eve", to: "bob", label: "밝은 빛" }],
        pulses: [{ from: "eve", to: "bob", kind: "request" }],
        highlight: ["bob"],
      },
      takeaway: "수신 검출기가 **세기 문턱**에 반응하게 바뀝니다",
      narration: "도청자가 연속된 밝은 빛을 비추면 수신 검출기의 눈사태 광다이오드는 광자 하나에 반응하는 모드를 벗어나 빛 세기가 문턱을 넘을 때만 클릭하는 보통 검출기처럼 동작합니다.",
      mentions: ["밝은 빛", "수신 검출기", "도청자"],
    },
    {
      label: "가로채기",
      title: "도청자가 신호를 먼저 가로채 잽니다",
      subtitle: "자기 기저를 골라서",
      diagram: {
        nodes: [ALICE(), EVE("자기 기저로 잼"), BOB("문턱 넘으면 클릭", "muted")],
        edges: [{ from: "alice", to: "eve", label: "가로채기" }, { from: "eve", to: "bob", dashed: true }],
        pulses: [{ from: "alice", to: "eve", kind: "payload" }],
        highlight: ["eve"],
      },
      takeaway: "도청자가 **먼저 측정**해 값을 알아 둡니다",
      narration: "도청자는 송신 장비의 약한 펄스를 가로채기로 받아 자기가 고른 기저로 재서 값을 얻습니다. 이 값을 수신 검출기가 같은 값으로 읽게 만드는 것이 다음 일입니다.",
      mentions: ["가로채기", "도청자", "수신 검출기"],
    },
    {
      label: "재전송",
      title: "문턱을 살짝 넘는 밝은 펄스를 다시 보냅니다",
      subtitle: "측정 결과를 담아서",
      diagram: {
        nodes: [ALICE("muted"), EVE("자기 기저로 잼"), BOB("문턱 넘으면 클릭")],
        edges: [{ from: "eve", to: "bob", label: "밝은 펄스" }],
        pulses: [{ from: "eve", to: "bob", kind: "payload" }],
        highlight: ["bob"],
      },
      takeaway: "**문턱을 살짝 넘는** 밝은 펄스로 되돌려 보냅니다",
      narration: "도청자는 잰 결과를 문턱을 간신히 넘는 밝은 펄스에 실어 수신 검출기로 보냅니다. 수신 장비는 여전히 단일 광자를 받는다고 믿습니다.",
      mentions: ["밝은 펄스", "수신 검출기", "도청자"],
    },
    {
      label: "기저",
      title: "기저가 같을 때만 클릭이 납니다",
      subtitle: "다르면 빛이 둘로 갈려 아무 일도 없음",
      diagram: {
        nodes: [ALICE("muted"), EVE("자기 기저로 잼"), BOB("같으면 클릭"), LOG("같은 기저만")],
        edges: [{ from: "eve", to: "bob", label: "밝은 펄스" }, { from: "bob", to: "log", dir: "forward" }],
        pulses: [{ from: "bob", to: "log", kind: "payload" }],
        highlight: ["log"],
      },
      takeaway: "**수신 기록**에는 같은 기저인 회차만 남습니다",
      narration: "수신 기저가 도청자와 같으면 빛이 한 검출기에 몰려 클릭하고, 다르면 둘로 갈려 어느 쪽도 문턱을 넘지 못합니다. 그래서 수신 기록에는 도청자가 값을 이미 아는 회차만 남습니다.",
      mentions: ["수신 기록"],
    },
    {
      label: "오류 0",
      title: "오류가 없어 들키지 않고 키가 샙니다",
      subtitle: "프로토콜의 검사는 통과합니다",
      diagram: {
        nodes: [ALICE("muted"), EVE("키 전체를 앎", "warn"), BOB("같으면 클릭", "muted"), LOG("오류 0", "warn")],
        edges: [{ from: "eve", to: "bob" }, { from: "bob", to: "log" }],
        pulses: [{ from: "eve", to: "log", kind: "request" }],
        highlight: ["eve", "log"],
      },
      takeaway: "오류 **0**이라 표본 검사가 통과합니다",
      narration: "남은 수신 기록은 도청자와 기저가 같은 회차뿐이라 비트 오류가 0이고 표본 검사는 이상을 찾지 못합니다. 도청자는 키 전체를 압니다.",
      mentions: ["수신 기록", "도청자"],
    },
  ],
};
