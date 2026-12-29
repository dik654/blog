import type { CodeRef } from "@/components/code/types";
import capabilitySource from "./codebase/reth-v2.8.1/capability.rs?raw";
import sessionAuthSource from "./codebase/reth-v2.8.1/session-auth.rs?raw";
import statusHandshakeSource from "./codebase/reth-v2.8.1/status-handshake.rs?raw";
import sessionTestSource from "./codebase/reth-v2.8.1/session-test.rs?raw";

export const RETH_NETWORK_PROJECT_META = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · d763342f",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
} as const;

export const rethNetworkCodeRefs: Record<string, CodeRef> = {
  "session-auth": {
    path: "reth-v2.8.1/crates/net/network/src/session/mod.rs",
    lang: "rust",
    highlight: [3, 54],
    desc: "인증한 ID와 Hello의 ID를 대조한다. 필수 ETH 규격과 Status까지 확인하고 Established를 보낸다.",
    annotations: [
      { lines: [3, 3], color: "sky", note: "ECIES로 확인한 상대의 공개 키를 기준으로 삼는다." },
      { lines: [17, 28], color: "rose", note: "Hello의 ID가 다르면 연결을 닫는다." },
      { lines: [30, 42], color: "amber", note: "공통 ETH 버전이 없으면 Status 전에 끝낸다." },
      { lines: [46, 54], color: "emerald", note: "Status 검사를 통과하면 Established를 보낸다." },
    ],
    code: sessionAuthSource,
  },
  capability: {
    path: "reth-v2.8.1/crates/net/eth-wire/src/capability.rs",
    lang: "rust",
    highlight: [4, 49],
    desc: "이름과 버전이 모두 같은 항목 중 이름별로 가장 높은 버전을 고른다.",
    annotations: [
      { lines: [12, 27], color: "sky", note: "공통 목록에서 이름별로 최고 버전을 고른다." },
      { lines: [29, 31], color: "rose", note: "공통 항목이 없으면 NoSharedCapabilities를 돌려준다." },
      { lines: [34, 46], color: "emerald", note: "각 규격에서 쓸 메시지 번호 범위를 계산한다." },
    ],
    code: capabilitySource,
  },
  status: {
    path: "reth-v2.8.1/crates/net/eth-wire/src/handshake.rs",
    lang: "rust",
    highlight: [3, 55],
    desc: "ETH Status의 응답 여부와 크기, 해석 가능 여부를 살피고 네 항목을 대조한다.",
    annotations: [
      { lines: [3, 11], color: "amber", note: "Status 응답이 없으면 세션을 열지 않는다." },
      { lines: [13, 20], color: "rose", note: "크기를 확인하고 선택한 버전으로 읽는다." },
      { lines: [22, 48], color: "sky", note: "최초 블록과 규격 버전, 체인을 각각 대조한다." },
      { lines: [50, 52], color: "emerald", note: "Fork ID 검사까지 통과해야 한다." },
    ],
    code: statusHandshakeSource,
  },
  "session-test": {
    path: "reth-v2.8.1/crates/net/network/tests/it/session.rs",
    lang: "rust",
    highlight: [4, 21],
    desc: "서로 지원한다고 알린 목록에서 eth/67을 고르는 통합 시험이다.",
    annotations: [
      { lines: [6, 17], color: "sky", note: "양쪽이 알린 버전을 나란히 놓는다." },
      { lines: [20, 21], color: "emerald", note: "양쪽에 있는 가장 높은 버전은 eth/67이다." },
    ],
    code: sessionTestSource,
  },
};
