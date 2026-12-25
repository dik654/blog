import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hash-tricks의 Tencent 사례(출발 포트 재배정, 라운드 단위)와 Alibaba 사례(연결별 미처리 바이트로 고르기).
 * 숫자는 본문이 쓴 값만 쓴다: ECN 계수기 5초마다 수집, 새 포트는 다음 집합 통신 라운드부터 적용, 몇 차례 재배정 뒤 안정(Tencent 자체 보고).
 * 그림용 이름(연결 ①②, 흐름)은 설명용이고 측정값이 아니다. 요청·알림(분홍 원)과 흐름(하늘색 네모)을 나눠 그린다.
 * 상자 id는 장면 사이에서 재사용한다.
 */

const HOST = (role: string, tone?: ShortNode["tone"], label = "서버 NIC"): ShortNode => ({ id: "host", label, role, x: C[0], y: R[0], tone });
const SW = (role: string, tone?: ShortNode["tone"], label = "스위치"): ShortNode => ({ id: "sw", label, role, x: C[1], y: R[0], tone });
const CTRL = (role: string, tone?: ShortNode["tone"], label = "중앙 제어기"): ShortNode => ({ id: "ctrl", label, role, x: C[1], y: R[1], tone });
const SIM = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sim", label: "해시 모의기", role, x: C[0], y: R[1], tone });

export const ECMP_PORT_FEEDBACK_SHORT: ShortExplainerSpec = {
  id: "ecmp-port-feedback",
  tag: "AI 망 · 해시 고치기",
  question: "해시가 몰아 놓은 흐름을 출발 포트로 어떻게 다시 나눌까?",
  scenes: [
    {
      label: "라운드",
      title: "흐름은 출발 포트 값으로 길이 정해져 흐릅니다",
      subtitle: "집합 통신 한 라운드",
      diagram: {
        nodes: [HOST("출발 포트를 고름"), SW("출력 링크를 고름"), CTRL("지켜보는 중", "muted")],
        edges: [{ from: "host", to: "sw", label: "흐름" }],
        pulses: [{ from: "host", to: "sw", kind: "payload" }, { from: "host", to: "sw", kind: "payload", delay: 0.5 }],
        highlight: ["host"],
      },
      takeaway: "**출발 포트** 값마다 갈 링크가 정해집니다",
      narration: "서버 NIC가 흐름마다 출발 포트를 정해 보내면 스위치는 그 값을 섞은 해시로 출력 링크를 고릅니다. 출발 포트 값마다 어느 링크로 갈지는 미리 셈할 수 있습니다.",
      mentions: ["서버 NIC", "스위치", "출발 포트"],
    },
    {
      label: "5초 계수",
      title: "스위치의 혼잡 표시 계수기가 5초마다 모입니다",
      subtitle: "한 링크에만 표시가 쌓입니다",
      diagram: {
        nodes: [HOST("출발 포트를 고름", "muted"), SW("ECN 계수기가 오름", "warn"), CTRL("알림을 받음")],
        edges: [{ from: "host", to: "sw" }, { from: "sw", to: "ctrl", label: "알림" }],
        pulses: [{ from: "sw", to: "ctrl", kind: "request" }],
        highlight: ["ctrl", "sw"],
      },
      takeaway: "혼잡이 보이면 **중앙 제어기**에 알립니다",
      narration: "스위치의 ECN 계수기를 5초마다 모아 혼잡이 보이면 스위치가 중앙 제어기에 알립니다. 어느 링크가 막혔는지는 스위치가 압니다.",
      mentions: ["스위치", "중앙 제어기", "ECN 계수기"],
    },
    {
      label: "모의",
      title: "제어기가 운영 스위치와 같은 해시를 모의합니다",
      subtitle: "막힌 흐름의 새 포트를 셈합니다",
      diagram: {
        nodes: [HOST("출발 포트를 고름", "muted"), SW("ECN 계수기가 오름", "muted"), CTRL("막힌 흐름을 고름", "accent"), SIM("같은 해시 알고리즘")],
        edges: [{ from: "ctrl", to: "sim", dir: "both" }],
        pulses: [{ from: "ctrl", to: "sim", kind: "request" }, { from: "sim", to: "ctrl", kind: "payload", delay: 0.7 }],
        highlight: ["sim"],
      },
      takeaway: "**해시 모의기**가 다른 링크로 가는 출발 포트를 셈합니다",
      narration: "중앙 제어기는 운영 스위치와 같은 해시 알고리즘의 해시 모의기를 돌려 막힌 흐름이 다른 링크로 가려면 어떤 출발 포트가 맞는지 셈합니다.",
      mentions: ["중앙 제어기", "해시 모의기", "출발 포트"],
    },
    {
      label: "새 포트",
      title: "새 출발 포트는 다음 라운드부터 적용됩니다",
      subtitle: "지금 라운드는 그대로 끝납니다",
      diagram: {
        nodes: [HOST("다음 라운드부터", "accent"), SW("ECN 계수기가 오름", "muted"), CTRL("새 포트를 보냄", "accent"), SIM("같은 해시 알고리즘", "muted")],
        edges: [{ from: "ctrl", to: "host" }],
        pulses: [{ from: "ctrl", to: "host", kind: "request" }],
        highlight: ["host"],
      },
      takeaway: "바뀐 포트는 **다음 라운드**에야 효과가 납니다",
      narration: "중앙 제어기가 막힌 흐름의 새 출발 포트를 서버 NIC에 보내지만 적용은 다음 집합 통신 라운드부터입니다. 라운드가 진행되는 동안 일어나는 변화에는 반응하지 못합니다.",
      mentions: ["서버 NIC", "중앙 제어기", "다음 라운드"],
    },
    {
      label: "안정",
      title: "몇 차례 재배정하면 계수기가 줄어 안정됩니다",
      subtitle: "다시 고르게 흐릅니다",
      diagram: {
        nodes: [HOST("새 포트로 보냄", "accent"), SW("ECN 계수기가 줆", "accent"), CTRL("바꿀 것이 없음", "muted")],
        edges: [{ from: "host", to: "sw", label: "흐름" }],
        pulses: [{ from: "host", to: "sw", kind: "payload" }, { from: "host", to: "sw", kind: "payload", delay: 0.5 }],
        highlight: ["sw"],
      },
      takeaway: "재배정이 몇 번 거듭되면 **ECN 계수기**가 줄어듭니다",
      narration: "다음 라운드부터 서버 NIC가 새 출발 포트로 보내면 막혔던 링크의 ECN 계수기가 줄어 중앙 제어기가 바꿀 것이 없어집니다. Tencent는 몇 차례 재배정 뒤 안정된다고 적지만 포드를 넘는 통신에서는 큐가 ECN 문턱을 넘는다고도 적습니다.",
      mentions: ["서버 NIC", "ECN 계수기", "중앙 제어기"],
    },
    {
      label: "호스트가 고름",
      title: "Alibaba는 호스트가 미처리 바이트가 적은 연결로 보냅니다",
      subtitle: "스위치의 신호 없이 호스트가 판단",
      diagram: {
        nodes: [
          HOST("메시지마다 고름", "accent", "라이브러리"),
          SW("미처리 바이트 많음", "warn", "연결 ①"),
          CTRL("미처리 바이트 적음", "accent", "연결 ②"),
        ],
        edges: [{ from: "host", to: "sw", dashed: true }, { from: "host", to: "ctrl" }],
        pulses: [{ from: "host", to: "ctrl", kind: "payload" }, { from: "host", to: "ctrl", kind: "payload", delay: 0.5 }],
        highlight: ["ctrl"],
      },
      takeaway: "막힌 연결은 **미처리 바이트**가 많아 피합니다",
      narration: "라이브러리는 겹치지 않는 경로마다 연결을 하나씩 맺고 메시지마다 처리되지 않은 바이트가 가장 적은 연결로 보냅니다. 막힌 연결 ①은 작업 큐가 천천히 빠져 미처리 바이트가 늘고 그것이 혼잡 신호가 됩니다.",
      mentions: ["라이브러리", "연결 ①", "미처리 바이트"],
    },
  ],
};
