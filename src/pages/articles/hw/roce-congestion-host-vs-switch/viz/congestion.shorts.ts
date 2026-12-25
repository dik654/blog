import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(누가 움직이나) · ecn-dcqcn(표시와 감속) · pfc-incidents(멈춤의 번짐).
 * 숫자는 ../../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자(모두 설명용 가정)와 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

/* ---------- overview: 막히면 누가 움직이나 ---------- */
const SEND = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "send", label: "보내는 서버", role, x: C[0], y: R[0], tone });
const SW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sw", label: "스위치", role, x: C[1], y: R[0], tone });
const RECV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "recv", label: "받는 서버", role, x: C[1], y: R[1], tone });

export const ROCE_WHO_SHORT: ShortExplainerSpec = {
  id: "roce-who-moves",
  tag: "RoCE 혼잡 제어",
  question: "스위치 버퍼가 차면 누가 움직일까?",
  scenes: [
    {
      label: "쏠림",
      title: "서버 넷이 한 서버에게 보냅니다",
      subtitle: "나가는 선은 하나뿐",
      diagram: {
        nodes: [SEND("넷이 동시에"), SW("버퍼가 참", "warn"), RECV("선 하나로 받음")],
        edges: [{ from: "send", to: "sw", label: "넷" }, { from: "sw", to: "recv", label: "하나" }],
        pulses: [{ from: "send", to: "sw", kind: "payload" }, { from: "sw", to: "recv", kind: "payload", delay: 0.6 }],
        highlight: ["sw"],
      },
      takeaway: "나가는 선 하나에 몰려 **스위치 버퍼**가 찹니다",
      narration: "보내는 서버 넷이 동시에 받는 서버 하나에게 보내는데 스위치에서 받는 서버로 나가는 선은 하나뿐이라, 들어오는 양이 나가는 양을 앞지르며 스위치 버퍼가 차오릅니다.",
      mentions: ["보내는 서버", "스위치", "받는 서버"],
    },
    {
      label: "멈춤",
      title: "스위치가 앞 링크에 멈추라고 합니다",
      subtitle: "방법 A: PFC",
      diagram: {
        nodes: [SEND("멈춤", "muted"), SW("버퍼가 참", "warn"), RECV("선 하나로 받음")],
        edges: [{ from: "send", to: "sw", dir: "both" }, { from: "sw", to: "recv" }],
        pulses: [{ from: "sw", to: "send", kind: "request", label: "멈춰" }],
        highlight: ["send"],
      },
      takeaway: "버퍼가 넘치기 전에 **스위치**가 앞 링크를 멈춥니다",
      narration: "버퍼가 임계값을 넘으면 스위치가 보내는 서버 쪽 링크에 멈추라는 요청을 보내고, 보내는 서버는 요청이 풀릴 때까지 아무것도 보내지 못합니다.",
      mentions: ["스위치", "보내는 서버"],
    },
    {
      label: "표시",
      title: "표시를 받은 서버가 스스로 줄입니다",
      subtitle: "방법 B: ECN과 DCQCN",
      diagram: {
        nodes: [SEND("속도를 줄임", "accent"), SW("패킷에 표시", "base"), RECV("쪽지를 돌려줌")],
        edges: [{ from: "send", to: "sw" }, { from: "sw", to: "recv" }, { from: "recv", to: "send" }],
        pulses: [
          { from: "sw", to: "recv", kind: "payload", label: "표시" },
          { from: "recv", to: "send", kind: "request", delay: 0.8, label: "쪽지" },
        ],
        highlight: ["recv"],
      },
      takeaway: "**받는 서버**의 쪽지로 보내는 서버가 줄입니다",
      narration: "스위치는 멈추지 않고 지나가는 패킷에 표시만 남깁니다. 그 표시를 본 받는 서버가 보내는 서버에게 쪽지를 돌려주면 보내는 서버가 스스로 속도를 줄입니다.",
      mentions: ["스위치", "받는 서버", "보내는 서버", "쪽지", "표시"],
    },
    {
      label: "서버만",
      title: "스위치의 도움 없이 서버만으로 판단합니다",
      subtitle: "방법 C: 지연을 신호로",
      diagram: {
        nodes: [SEND("왕복 시간을 잼", "accent"), SW("그냥 전달", "muted"), RECV("확인을 돌려줌")],
        edges: [{ from: "send", to: "sw" }, { from: "sw", to: "recv" }, { from: "recv", to: "send" }],
        pulses: [{ from: "send", to: "sw", kind: "payload" }, { from: "recv", to: "send", kind: "request", delay: 0.8, label: "확인" }],
        marks: [{ x: 144, y: 214, text: "왕복 시간이 늘면 줄임", tone: "accent", anchor: "middle" }],
        highlight: ["send"],
      },
      takeaway: "**왕복 시간**이 늘면 서버가 스위치 없이 줄입니다",
      narration: "스위치는 표시도 멈춤도 없이 그냥 전달합니다. 보내는 서버가 확인이 돌아오는 왕복 시간을 재다가 시간이 늘어나면 스스로 속도를 줄입니다.",
      mentions: ["스위치", "보내는 서버", "왕복 시간", "확인"],
    },
  ],
};

/* ---------- ecn-dcqcn: 표시와 감속 ---------- */
const NSEND = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nsend", label: "보내는 NIC", role, x: C[0], y: R[0], tone });
const QUEUE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "queue", label: "스위치 큐", role, x: C[1], y: R[0], tone });
const NRECV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nrecv", label: "받는 NIC", role, x: C[1], y: R[1], tone });

export const ROCE_ECN_SHORT: ShortExplainerSpec = {
  id: "roce-ecn-dcqcn-loop",
  tag: "RoCE 혼잡 제어",
  question: "표시 하나가 어떻게 보내는 속도를 낮출까?",
  scenes: [
    {
      label: "큐 증가",
      title: "큐가 표시 시작선을 넘습니다",
      subtitle: "멈춤 선까지는 아직 한참",
      diagram: {
        nodes: [NSEND("100G로 보냄"), QUEUE("500KB 넘음", "warn"), NRECV("받는 중")],
        edges: [{ from: "nsend", to: "queue" }, { from: "queue", to: "nrecv" }],
        pulses: [{ from: "nsend", to: "queue", kind: "payload" }, { from: "queue", to: "nrecv", kind: "payload", delay: 0.6 }],
        highlight: ["queue"],
      },
      takeaway: "**스위치 큐**가 500KB를 넘으면 표시가 시작됩니다",
      narration: "보내는 NIC가 100G로 보내는 동안 스위치 큐가 쌓여 표시를 시작하는 500KB를 넘습니다. 가정으로 둔 멈춤 선은 2MB라서 아직 한참 멉니다.",
      mentions: ["보내는 NIC", "스위치 큐"],
    },
    {
      label: "표시",
      title: "스위치가 패킷에 혼잡 표시를 남깁니다",
      subtitle: "버리지 않고 지나갑니다",
      diagram: {
        nodes: [NSEND("100G로 보냄"), QUEUE("확률로 표시", "accent"), NRECV("표시를 봄")],
        edges: [{ from: "nsend", to: "queue" }, { from: "queue", to: "nrecv" }],
        pulses: [{ from: "queue", to: "nrecv", kind: "payload", label: "표시" }],
        highlight: ["nrecv"],
      },
      takeaway: "큐가 길수록 **표시**가 더 자주 붙습니다",
      narration: "스위치 큐는 패킷을 버리지 않고, 큐 길이에 비례하는 확률로 표시를 남긴 채 받는 NIC에게 넘깁니다. 받는 NIC는 표시된 패킷이 도착한 것으로 혼잡을 알아챕니다.",
      mentions: ["스위치 큐", "받는 NIC", "표시"],
    },
    {
      label: "쪽지",
      title: "받는 NIC가 쪽지를 돌려보냅니다",
      subtitle: "혼잡할 때만 오는 신호",
      diagram: {
        nodes: [NSEND("쪽지를 기다림"), QUEUE("확률로 표시", "base"), NRECV("쪽지를 보냄", "accent")],
        edges: [{ from: "nsend", to: "queue" }, { from: "queue", to: "nrecv" }, { from: "nrecv", to: "nsend" }],
        pulses: [{ from: "nrecv", to: "nsend", kind: "request", label: "쪽지" }],
        highlight: ["nrecv"],
      },
      takeaway: "**받는 NIC**가 보내는 NIC에게 쪽지를 돌려줍니다",
      narration: "받는 NIC는 표시된 패킷을 보면 보내는 NIC에게 쪽지를 돌려보냅니다. 쪽지는 혼잡할 때만 가고, 한 흐름에 너무 자주 가지 않게 간격을 둡니다.",
      mentions: ["받는 NIC", "보내는 NIC", "쪽지"],
    },
    {
      label: "감속",
      title: "보내는 NIC가 속도를 반으로 줄입니다",
      subtitle: "쪽지가 없으면 천천히 되올립니다",
      diagram: {
        nodes: [NSEND("100G → 50G", "accent"), QUEUE("확률로 표시", "base"), NRECV("쪽지를 보냄", "base")],
        edges: [{ from: "nsend", to: "queue" }, { from: "queue", to: "nrecv" }, { from: "nrecv", to: "nsend" }],
        pulses: [{ from: "nsend", to: "queue", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "표시선 < 멈춤선", tone: "warn", anchor: "middle" }],
        highlight: ["nsend"],
      },
      takeaway: "**표시선 < 멈춤선**이어야 감속이 먼저입니다",
      narration: "쪽지를 받은 보내는 NIC는 속도를 절반으로 줄였다가 쪽지가 끊기면 천천히 되올립니다. 이 감속이 멈춤 선에 닿기 전에 끝나려면 표시선 < 멈춤선 순서여야 합니다.",
      mentions: ["보내는 NIC", "표시선 < 멈춤선"],
    },
  ],
};

/* ---------- pfc-incidents: 멈춤의 번짐 ---------- */
export const ROCE_PAUSE_SHORT: ShortExplainerSpec = {
  id: "roce-pause-spread",
  tag: "RoCE 혼잡 제어",
  question: "NIC 한 장의 고장이 왜 망 전체를 멈추게 할까?",
  scenes: [
    {
      label: "연발",
      title: "고장 난 NIC가 멈춰 달라고 계속 보냅니다",
      subtitle: "받지도 못하면서 멈춤 요청만 보냅니다",
      diagram: {
        nodes: [
          { id: "bad", label: "고장 NIC", role: "멈춤 요청 연발", x: C[0], y: R[0], tone: "warn" },
          { id: "tor", label: "ToR 스위치", role: "서버 쪽 포트", x: C[1], y: R[0] },
          { id: "spine", label: "상위 스위치", role: "아직 정상", x: C[1], y: R[1] },
        ],
        edges: [{ from: "bad", to: "tor", dir: "both" }, { from: "tor", to: "spine", dir: "both" }],
        pulses: [{ from: "bad", to: "tor", kind: "request", label: "멈춰" }],
        highlight: ["bad"],
      },
      takeaway: "고장 NIC가 **멈춤 요청**을 끝없이 보냅니다",
      narration: "수신 파이프라인이 멈춘 고장 NIC가 연결된 ToR 스위치에게 멈춤 요청을 끝없이 보내니, 서버 쪽 포트는 보낼 수가 없어 큐가 비지 않습니다.",
      mentions: ["고장 NIC", "ToR 스위치", "멈춤 요청"],
    },
    {
      label: "위로",
      title: "큐가 차서 한 칸 위 스위치도 멈춥니다",
      subtitle: "멈춤이 홉마다 거슬러 올라갑니다",
      diagram: {
        nodes: [
          { id: "bad", label: "고장 NIC", role: "멈춤 요청 연발", x: C[0], y: R[0], tone: "warn" },
          { id: "tor", label: "ToR 스위치", role: "큐가 참", x: C[1], y: R[0], tone: "warn" },
          { id: "spine", label: "상위 스위치", role: "멈춘 채 대기", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "bad", to: "tor", dir: "both" }, { from: "tor", to: "spine", dir: "both" }],
        pulses: [{ from: "tor", to: "spine", kind: "request", label: "멈춰" }],
        highlight: ["spine"],
      },
      takeaway: "멈춤이 **상위 스위치**까지 거슬러 올라갑니다",
      narration: "ToR 스위치의 큐가 차면 이번에는 ToR 스위치가 상위 스위치에게 멈춰 달라고 요청하고, 그렇게 멈춤이 홉마다 한 칸씩 위로 번집니다.",
      mentions: ["ToR 스위치", "상위 스위치"],
    },
    {
      label: "다른 길",
      title: "다른 ToR로 가는 흐름까지 멈춥니다",
      subtitle: "상위 스위치를 같이 쓰기 때문입니다",
      diagram: {
        nodes: [
          { id: "bad", label: "고장 NIC", role: "멈춤 요청 연발", x: C[0], y: R[0], tone: "warn" },
          { id: "tor", label: "ToR 스위치", role: "큐가 참", x: C[1], y: R[0], tone: "warn" },
          { id: "spine", label: "상위 스위치", role: "멈춘 채 대기", x: C[1], y: R[1], tone: "warn" },
          { id: "tor2", label: "다른 ToR", role: "멈춤을 받음", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "bad", to: "tor", dir: "both" }, { from: "tor", to: "spine", dir: "both" }, { from: "spine", to: "tor2", dir: "both" }],
        pulses: [{ from: "spine", to: "tor2", kind: "request", label: "멈춰" }],
        highlight: ["tor2"],
      },
      takeaway: "**다른 ToR**의 흐름까지 같은 멈춤에 걸립니다",
      narration: "상위 스위치가 멈추면 그 스위치를 지나는 다른 ToR의 흐름도 함께 멈추어, 고장 NIC와 아무 관계가 없는 서버까지 영향을 받기 시작합니다.",
      mentions: ["다른 ToR", "상위 스위치"],
    },
    {
      label: "무관한 서버",
      title: "혼잡과 상관없는 서버의 통신도 굳습니다",
      subtitle: "망 전체가 멈춘 것처럼 보입니다",
      diagram: {
        nodes: [
          { id: "bad", label: "고장 NIC", role: "멈춤 요청 연발", x: C[0], y: R[0], tone: "warn" },
          { id: "tor", label: "ToR 스위치", role: "큐가 참", x: C[1], y: R[0], tone: "warn" },
          { id: "spine", label: "상위 스위치", role: "멈춘 채 대기", x: C[1], y: R[1], tone: "warn" },
          { id: "tor2", label: "다른 ToR", role: "멈춤을 받음", x: C[0], y: R[1], tone: "warn" },
          { id: "victim", label: "무관한 서버", role: "통신이 굳음", x: C[0], y: R[2], tone: "muted" },
        ],
        edges: [{ from: "bad", to: "tor", dir: "both" }, { from: "tor", to: "spine", dir: "both" }, { from: "spine", to: "tor2", dir: "both" }, { from: "tor2", to: "victim", dir: "both" }],
        highlight: ["victim"],
      },
      takeaway: "고장과 **무관한 서버**까지 통신이 굳습니다",
      narration: "다른 ToR에 달린 무관한 서버의 통신도 멈춤 때문에 진행하지 못합니다. 원인은 NIC 한 장인데 증상은 여러 랙이 멈춰 버리는 모습으로 나타납니다.",
      mentions: ["무관한 서버", "다른 ToR"],
    },
    {
      label: "감시",
      title: "감시 장치가 그 포트만 무손실에서 뺍니다",
      subtitle: "멈춤 요청이 한참 이어질 때 작동합니다",
      diagram: {
        nodes: [
          { id: "bad", label: "고장 NIC", role: "포트가 끊김", x: C[0], y: R[0], tone: "muted" },
          { id: "tor", label: "ToR 스위치", role: "감시 장치 작동", x: C[1], y: R[0], tone: "accent" },
          { id: "spine", label: "상위 스위치", role: "다시 흐름", x: C[1], y: R[1] },
          { id: "tor2", label: "다른 ToR", role: "다시 흐름", x: C[0], y: R[1] },
          { id: "victim", label: "무관한 서버", role: "통신 재개", x: C[0], y: R[2] },
        ],
        edges: [{ from: "bad", to: "tor", dir: "none", dashed: true }, { from: "tor", to: "spine" }, { from: "spine", to: "tor2" }, { from: "tor2", to: "victim" }],
        pulses: [{ from: "tor", to: "spine", kind: "payload" }, { from: "spine", to: "tor2", kind: "payload", delay: 0.5 }],
        highlight: ["tor"],
      },
      takeaway: "**감시 장치**가 그 포트만 끊으면 나머지가 흐릅니다",
      narration: "ToR 스위치의 감시 장치가 큐는 안 빠지는데 멈춤 요청만 계속 들어오는 포트를 찾아 그 포트의 무손실 동작만 끕니다. 나머지 흐름은 다시 흐르고 고장 NIC는 수리 대상이 됩니다.",
      mentions: ["ToR 스위치", "감시 장치", "고장 NIC"],
    },
  ],
};
