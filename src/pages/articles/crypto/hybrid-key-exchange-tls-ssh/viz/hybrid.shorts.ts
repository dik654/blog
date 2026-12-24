import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: wire(1,216·1,120바이트) → combine(비밀 둘을 이어 붙임) → packet(첫 패킷이 쪼개질 때).
 * 바이트 수는 RFC 10024 4.1절의 값(X25519MLKEM768: 클라이언트 1,216 = 1,184 + 32, 서버 1,120 = 1,088 + 32, 비밀 64바이트, ML-KEM 쪽이 앞).
 * 둘째 그림의 250바이트(첫 메시지에서 키 값 말고 나머지 필드의 합)와 MSS 1,460은 설명용 가정이다.
 */

const CLI: ShortNode = { id: "cli", label: "클라이언트", x: C[0], y: R[0], tone: "base" };
const SRV: ShortNode = { id: "srv", label: "서버", x: C[1], y: R[0], tone: "base" };
const HELLO = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "hello", label: "첫 메시지", role, x: C[0], y: R[1], tone });
const REPLY = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "reply", label: "서버 답", role, x: C[1], y: R[1], tone });
const SECRETS: ShortNode = { id: "secrets", label: "비밀 둘", role: "각 32바이트", x: C[0], y: R[2], tone: "store" };
const KDF: ShortNode = { id: "kdf", label: "키 유도", role: "64바이트 입력", x: C[1], y: R[2], tone: "accent" };
const ATT: ShortNode = { id: "att", label: "공격자", role: "한 비밀만 앎", x: C[0], y: R[3], tone: "warn" };
const KEY: ShortNode = { id: "key", label: "세션 키", role: "여전히 모름", x: C[1], y: R[3], tone: "store" };

const BASE_EDGES = [
  { from: "cli", to: "hello", dir: "none" as const },
  { from: "srv", to: "reply", dir: "none" as const },
  { from: "hello", to: "reply", dir: "both" as const },
];

export const HYBRID_TWO_SECRETS_SHORT: ShortExplainerSpec = {
  id: "hybrid-kex-two-secrets",
  tag: "하이브리드 키 교환 · TLS 1.3",
  question: "새 키 교환을 겹치면 실제로 몇 바이트가 오가고 왜 안전할까?",
  scenes: [
    {
      label: "기존",
      title: "지금까지는 값 하나씩을 주고받았습니다",
      subtitle: "X25519 공개값은 32바이트",
      diagram: {
        nodes: [CLI, SRV, HELLO("X25519 32바이트"), REPLY("X25519 32바이트")],
        edges: BASE_EDGES,
        pulses: [{ from: "hello", to: "reply", kind: "payload" }],
        highlight: ["hello"],
      },
      takeaway: "기존에는 **32바이트** 값 하나씩을 주고받습니다",
      narration: "클라이언트는 첫 메시지에 X25519 공개값 32바이트를 싣고 서버는 같은 크기의 값으로 답합니다. 합쳐 64바이트이고 이 값에서 공유 비밀이 나옵니다.",
      mentions: ["첫 메시지"],
    },
    {
      label: "키 추가",
      title: "첫 메시지에 ML-KEM 공개키가 붙습니다",
      subtitle: "32 + 1,184 = 1,216바이트",
      diagram: {
        nodes: [CLI, SRV, HELLO("1,216바이트", "accent"), REPLY("X25519 32바이트")],
        edges: BASE_EDGES,
        pulses: [{ from: "hello", to: "reply", kind: "payload" }],
        highlight: ["hello"],
      },
      takeaway: "첫 메시지가 **1,216바이트**로 커집니다",
      narration: "클라이언트는 X25519 값 32바이트 옆에 ML-KEM-768 공개키 1,184바이트를 이어 붙여 첫 메시지에 싣습니다. 키 값만 1,216바이트가 됩니다.",
      mentions: ["첫 메시지", "1,216바이트"],
    },
    {
      label: "서버 답",
      title: "서버는 캡슐 1,088바이트와 값 32바이트로 답합니다",
      subtitle: "1,088 + 32 = 1,120바이트",
      diagram: {
        nodes: [CLI, SRV, HELLO("1,216바이트"), REPLY("1,120바이트", "accent")],
        edges: BASE_EDGES,
        pulses: [{ from: "reply", to: "hello", kind: "payload" }],
        highlight: ["reply"],
      },
      takeaway: "서버 답은 **1,120바이트**입니다",
      narration: "서버는 ML-KEM 암호문 1,088바이트에 자기 X25519 값 32바이트를 붙여 1,120바이트로 답합니다. 오가는 키 값은 모두 2,336바이트입니다.",
      mentions: ["서버 답", "1,120바이트"],
    },
    {
      label: "비밀 둘",
      title: "양쪽이 비밀을 따로 둘 계산합니다",
      subtitle: "ML-KEM 비밀 32 + X25519 비밀 32",
      diagram: {
        nodes: [CLI, SRV, HELLO("1,216바이트"), REPLY("1,120바이트"), SECRETS],
        edges: [...BASE_EDGES, { from: "hello", to: "secrets", label: "계산" }],
        pulses: [{ from: "hello", to: "secrets", kind: "request" }],
        highlight: ["secrets"],
      },
      takeaway: "양쪽이 **비밀 둘**을 따로 만듭니다",
      narration: "ML-KEM에서 나온 공유 비밀 32바이트와 X25519에서 나온 공유 비밀 32바이트가 따로 생깁니다. 두 계산은 서로 다른 어려운 문제에 기대고 있습니다.",
      mentions: ["비밀 둘"],
    },
    {
      label: "이어 붙임",
      title: "둘을 이어 붙여 키 유도에 넣습니다",
      subtitle: "ML-KEM 비밀이 앞, X25519 비밀이 뒤",
      diagram: {
        nodes: [CLI, SRV, HELLO("1,216바이트"), REPLY("1,120바이트"), SECRETS, KDF],
        edges: [...BASE_EDGES, { from: "hello", to: "secrets" }, { from: "secrets", to: "kdf" }],
        pulses: [{ from: "secrets", to: "kdf", kind: "payload" }],
        highlight: ["kdf"],
      },
      takeaway: "두 비밀을 **이어 붙여** 키 유도에 넣습니다",
      narration: "이 그룹에서는 비밀 둘 가운데 ML-KEM 비밀이 앞, X25519 비밀이 뒤인 64바이트가 TLS의 키 유도 입력이 됩니다. 이후 절차는 기존 TLS 1.3과 같습니다.",
      mentions: ["키 유도", "비밀 둘"],
    },
    {
      label: "한쪽 깨짐",
      title: "한쪽이 깨져도 세션 키는 남습니다",
      subtitle: "64바이트 입력의 절반만 알면 부족합니다",
      diagram: {
        nodes: [CLI, SRV, HELLO("1,216바이트"), REPLY("1,120바이트"), SECRETS, KDF, ATT, KEY],
        edges: [...BASE_EDGES, { from: "hello", to: "secrets" }, { from: "secrets", to: "kdf" }, { from: "att", to: "kdf", dashed: true }, { from: "kdf", to: "key", dir: "none" }],
        highlight: ["att", "key"],
      },
      takeaway: "한쪽만 깨져도 **세션 키**는 알 수 없습니다",
      narration: "공격자가 두 비밀 가운데 하나만 풀어도 키 유도의 입력 나머지 절반을 모르므로 세션 키를 만들지 못합니다. 하이브리드의 목적이 이것이고 이 보장은 키 교환에만 해당합니다.",
      mentions: ["공격자", "세션 키"],
    },
  ],
};

const PCLI = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cli", label: "클라이언트", role, x: C[0], y: R[0], tone });
const MID = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "mid", label: "중간 장비", role, x: C[0], y: R[1], tone });
const PSRV: ShortNode = { id: "srv", label: "서버", x: C[0], y: R[2], tone: "base" };
const P1 = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "p1", label: "첫 패킷", role, x: C[1], y: R[0], tone });
const P2: ShortNode = { id: "p2", label: "둘째 패킷", role: "6바이트", x: C[1], y: R[1], tone: "warn" };
const CHK: ShortNode = { id: "chk", label: "점검", role: "key_share 길이", x: C[1], y: R[2], tone: "accent" };
const PATH = [
  { from: "cli", to: "mid" },
  { from: "mid", to: "srv" },
];

export const HYBRID_FIRST_PACKET_SHORT: ShortExplainerSpec = {
  id: "hybrid-first-packet",
  tag: "하이브리드 키 교환 · 첫 패킷",
  question: "첫 메시지가 한 패킷을 넘으면 어디서 무엇이 깨질까?",
  scenes: [
    {
      label: "한 패킷",
      title: "기존 첫 메시지는 한 패킷에 들어갑니다",
      subtitle: "나머지 250바이트(가정) + 키 값 32바이트",
      diagram: {
        nodes: [PCLI("첫 메시지를 보냄"), MID("패킷을 읽음"), PSRV, P1("282바이트")],
        edges: [...PATH, { from: "cli", to: "p1", dir: "none" }],
        pulses: [{ from: "cli", to: "mid", kind: "payload" }],
        highlight: ["p1"],
      },
      takeaway: "기존 첫 메시지는 **한 패킷**이면 충분합니다",
      narration: "첫 메시지에서 키 값을 뺀 나머지 필드를 250바이트로 가정하면 X25519 값 32바이트를 더해 282바이트입니다. 첫 패킷 안에 들어가 중간 장비도 한 번에 읽습니다.",
      mentions: ["첫 패킷", "중간 장비"],
    },
    {
      label: "1,466",
      title: "키 값이 1,216바이트로 늘면 합이 1,466입니다",
      subtitle: "250 + 1,216 = 1,466",
      diagram: {
        nodes: [PCLI("첫 메시지를 보냄"), MID("패킷을 읽음"), PSRV, P1("1,466바이트", "accent")],
        edges: [...PATH, { from: "cli", to: "p1", dir: "none" }],
        pulses: [{ from: "cli", to: "mid", kind: "payload" }],
        highlight: ["p1"],
      },
      takeaway: "합이 **1,466바이트**로 늘어납니다",
      narration: "나머지 필드 250바이트에 하이브리드 키 값 1,216바이트를 더하면 1,466바이트입니다. 이 값이 첫 패킷에 실을 수 있는 크기와 비교됩니다.",
      mentions: ["첫 패킷", "1,466바이트"],
    },
    {
      label: "쪼개짐",
      title: "MSS 1,460바이트를 6바이트 넘겨 두 패킷이 됩니다",
      subtitle: "1,466 − 1,460 = 6",
      diagram: {
        nodes: [PCLI("패킷 둘을 보냄"), MID("패킷을 읽음"), PSRV, P1("1,460바이트"), P2],
        edges: [...PATH, { from: "cli", to: "p1", dir: "none" }, { from: "p1", to: "p2", dashed: true }],
        pulses: [{ from: "cli", to: "mid", kind: "payload" }],
        highlight: ["p2"],
      },
      takeaway: "6바이트가 넘쳐 **두 패킷**으로 쪼개집니다",
      narration: "MSS를 1,460바이트로 가정하면 6바이트가 둘째 패킷으로 넘어갑니다. 실제 경계는 경로의 MTU와 첫 메시지의 나머지 필드 크기에 따라 달라집니다.",
      mentions: ["둘째 패킷"],
    },
    {
      label: "차단",
      title: "첫 패킷만 보는 장비는 연결을 끊을 수 있습니다",
      subtitle: "첫 메시지가 한 패킷이라는 가정",
      diagram: {
        nodes: [PCLI("패킷 둘을 보냄"), MID("첫 패킷만 봄", "warn"), PSRV, P1("1,460바이트"), P2],
        edges: [...PATH, { from: "cli", to: "p1", dir: "none" }, { from: "p1", to: "p2", dashed: true }],
        highlight: ["mid"],
      },
      takeaway: "중간 장비의 가정이 틀리면 **연결이 끊깁니다**",
      narration: "첫 메시지가 한 패킷이라고 가정하고 구현한 중간 장비는 나머지를 보지 못해 연결을 끊을 수 있습니다. 어느 장비가 그런지는 환경마다 달라 직접 시험해야 합니다.",
      mentions: ["중간 장비"],
    },
    {
      label: "점검",
      title: "패킷 캡처에서 key_share 길이를 봅니다",
      subtitle: "1,216이 보이는데 연결이 안 되면 경로를 의심합니다",
      diagram: {
        nodes: [PCLI("패킷 둘을 보냄"), MID("첫 패킷만 봄", "warn"), PSRV, P1("1,460바이트"), P2, CHK],
        edges: [...PATH, { from: "cli", to: "p1", dir: "none" }, { from: "p1", to: "p2", dashed: true }, { from: "p2", to: "chk" }],
        highlight: ["chk"],
      },
      takeaway: "캡처의 **key_share** 길이로 경로를 가려냅니다",
      narration: "점검은 클라이언트 쪽 캡처에서 key_share가 1,216바이트로 나가는지, 서버 쪽 캡처에는 도착하는지를 비교합니다. 나가는데 도착하지 않는 구간에 막는 장비가 있습니다.",
      mentions: ["점검", "key_share"],
    },
  ],
};
