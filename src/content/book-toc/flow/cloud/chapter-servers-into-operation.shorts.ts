import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 1부 2장 서버를 올리고 지켜본다) 흐름. 부 층의 이 장 칸을 확대한 것이라 zoom.origin이 그 상자 가운데(222, 99)다.
 * 장면 i ↔ 본문 절: server-bringup-raid-lvm, ops-automation-partial-failure, network-device-monitoring-snmp-syslog, network-fault-isolation (맨 앞 장면은 도입, target null).
 * 값은 해당 절 글의 것이다: 4TB 디스크 네 개, 100대·37번째, 30%·4,620, 여섯 칸. 더 읽기 2편은 장면이 아니라 점선 곁가지 칸이다(chapter-branches.ts).
 */
const ZOOM = { path: ["Cloud", "2권", "서버 올리기"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "req", label: "서버 운영", role, x: C[0], y: R[0], tone });
const A1 = (role = "입고와 디스크", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "서버 올리기", role, x: C[1], y: R[0], tone });
const A2 = (role = "여러 대", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "일괄 작업", role, x: C[1], y: R[1], tone });
const A3 = (role = "값과 시각", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a3", label: "장비 감시", role, x: C[0], y: R[1], tone });
const A4 = (role = "아래 칸부터", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a4", label: "고장 좁히기", role, x: C[0], y: R[2], tone });

export const CLOUD_CHAPTER_SERVERS_INTO_OPERATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-servers-ops",
  tag: "서버 운영",
  question: "서버를 어떻게 올릴까?",
  scenes: ([
    {
      label: "입고",
      title: "요청을 받을 서버를 올리고 지켜본다",
      subtitle: "입고에서 고장까지",
      diagram: {
        nodes: [REQ("설치부터 복구까지", "accent"), A1(), A2(), A3(), A4()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**서버 운영**의 첫 단계는 새 장비를 설치하는 **서버 올리기**다",
      narration: "서버 운영은 한 대를 준비하는 서버 올리기에서 시작한다. 일괄 작업으로 여러 대의 설정을 맞추고 장비 감시로 평소 값을 모아 둔다. 장애가 나면 이 기록을 고장 좁히기에 쓴다.",
      mentions: ["서버 운영", "서버 올리기", "일괄 작업", "장비 감시", "고장 좁히기"],
    },
    {
      label: "올리기",
      title: "디스크 4개를 샀는데 1개만 보인다",
      subtitle: "BMC, RAID, LVM의 순서",
      diagram: {
        nodes: [REQ("디스크 구성"), A1("4TB × 4", "accent"), A2(), A3(), A4()],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**서버 올리기** 단계에서 **4TB × 4** 디스크를 어떻게 묶을지 정한다",
      narration: "서버 올리기 단계에서는 전원을 켜기 전 부품부터 확인한다. 원격 관리 장치 BMC와 펌웨어를 설정한 뒤 4TB × 4 디스크를 묶는 방식에 따라 설치 화면에 어떻게 보일지 확인한다(가정).",
      mentions: ["서버 올리기", "4TB × 4"],
    },
    {
      label: "자동화",
      title: "100대 중 37번째에서 스크립트가 멈췄다",
      subtitle: "일부 성공에서 다시 시작하기",
      diagram: {
        nodes: [REQ("설정 배포"), A1(), A2("100대", "accent"), A3(), A4()],
        edges: [{ from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**일괄 작업**은 **100대**의 결과를 하나씩 남겨 다시 돌릴 수 있게 한다",
      narration: "일괄 작업은 일부 서버에서만 성공할 수 있다. 100대 가운데 37번째에서 멈춰도 다시 실행하려면 서버별로 설정을 읽고 비교한다. 다를 때만 바꾸고 다시 읽어 결과를 기록한다.",
      mentions: ["일괄 작업", "100대"],
    },
    {
      label: "감시",
      title: "어제 값이 없으면 느린지 알 수 없다",
      subtitle: "쌓고, 견주고, 알린다",
      diagram: {
        nodes: [REQ("평소 값 기록"), A1(), A2(), A3("지난 값", "accent"), A4()],
        edges: [{ from: "a2", to: "a3" }],
        pulses: [{ from: "a2", to: "a3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a3"],
      },
      takeaway: "**장비 감시**는 숫자를 시각과 함께 쌓아 **지난 값**과 견준다",
      narration: "사용률 30%, 오류 4,620만으로는 이상 여부를 알기 어렵다. 장비 감시 단계에서는 SNMP와 syslog로 값을 모아 지난 값과 비교하고 급한 일만 담당자에게 알린다.",
      mentions: ["장비 감시", "지난 값"],
    },
    {
      label: "고장",
      title: "인터넷이 안 된다는 한 줄에서 시작한다",
      subtitle: "처음 실패한 칸에서 멈춘다",
      diagram: {
        nodes: [REQ("장애 신고"), A1(), A2(), A3(), A4("여섯 칸", "accent")],
        edges: [{ from: "a3", to: "a4" }],
        pulses: [{ from: "a3", to: "a4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a4"],
      },
      takeaway: "**고장 좁히기** 단계에서는 **여섯 칸** 중 처음 실패한 곳을 찾는다",
      narration: "고장 좁히기에 앞서 누가 언제부터 무엇을 못 하는지 묻는다. 케이블부터 위로 여섯 칸을 확인하고 처음 실패한 곳에서 멈춘다. 문제를 해결한 뒤에는 조치 내용을 기록한다.",
      mentions: ["고장 좁히기", "여섯 칸"],
    },
  ] satisfies ShortScene[]).map(withBranches("servers-into-operation")),
};
