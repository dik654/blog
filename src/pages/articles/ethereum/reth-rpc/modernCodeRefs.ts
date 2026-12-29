import type { CodeRef } from "@/components/code/types";
import rpcConfig from "./codebase/reth-v2.8.1/rpc-config.rs?raw";
import ethBalance from "./codebase/reth-v2.8.1/eth-balance.rs?raw";
import stateView from "./codebase/reth-v2.8.1/state-view.rs?raw";
import authServer from "./codebase/reth-v2.8.1/auth-server.rs?raw";
import engineNewPayload from "./codebase/reth-v2.8.1/engine-new-payload.rs?raw";

export const rethRpcCodeRefs: Record<string, CodeRef> = {
  "rpc-config": {
    path: "reth-v2.8.1/crates/rpc/rpc-builder/src/config.rs",
    code: rpcConfig,
    lang: "rust",
    highlight: [6, 42],
    desc: "공개 HTTP와 웹소켓의 모듈, JWT로 인증할 엔진의 설정을 별도로 만든다.",
    annotations: [
      { lines: [7, 15], color: "sky", note: "--http로 HTTP를 켰을 때 사용할 모듈을 고른다." },
      { lines: [31, 42], color: "amber", note: "엔진 API에는 인증용 주소와 JWT 비밀값을 따로 설정한다." },
    ],
  },
  "eth-balance": {
    path: "reth-v2.8.1/crates/rpc/rpc-eth-api/src/core.rs + helpers/state.rs",
    code: ethBalance,
    lang: "rust",
    highlight: [7, 31],
    desc: "eth_getBalance는 EthState에 잔액 읽기를 맡긴다. 먼저 블록 시점을 고르고 그때의 계정 상태를 읽는다.",
    annotations: [
      { lines: [7, 12], color: "sky", note: "JSON-RPC 메서드는 입력값을 읽고 조회를 넘긴다." },
      { lines: [19, 31], color: "emerald", note: "StateProvider로 계정을 읽는다. 계정이 없으면 잔액 0을 돌려준다." },
    ],
  },
  "state-view": {
    path: "reth-v2.8.1/crates/rpc/rpc-eth-api/src/helpers/state.rs",
    code: stateView,
    lang: "rust",
    highlight: [21, 42],
    desc: "BlockId가 대기 상태와 최신 상태, 특정 블록 중 무엇인지 보고 StateProviderBox를 고른다.",
    annotations: [
      { lines: [14, 19], color: "amber", note: "대기 상태를 구성할 수 있는지 먼저 확인한다." },
      { lines: [22, 42], color: "emerald", note: "입출력을 기다리는 작업 안에서 읽을 시점을 하나 정하고 조회한다." },
    ],
  },
  "auth-server": {
    path: "reth-v2.8.1/crates/rpc/rpc-builder/src/auth.rs",
    code: authServer,
    lang: "rust",
    highlight: [5, 23],
    desc: "엔진 인증 서버는 JSON-RPC 요청을 해석하고 메서드를 찾기 전에 HTTP에서 JWT를 검사한다.",
    annotations: [
      { lines: [5, 6], color: "amber", note: "HTTP 요청을 받아 JWT부터 확인한다." },
      { lines: [11, 18], color: "sky", note: "인증한 요청만 엔진 전용 모듈에 넘긴다." },
    ],
  },
  "engine-new-payload": {
    path: "reth-v2.8.1/crates/rpc/rpc-engine-api/src/engine_api.rs",
    code: engineNewPayload,
    lang: "rust",
    highlight: [6, 49],
    desc: "engine_newPayloadV4가 입력을 ExecutionData로 묶고 V4의 규칙에 맞는지 본 뒤 합의 엔진에 전달한다.",
    annotations: [
      { lines: [14, 17], color: "rose", note: "허용하지 않은 실행 요청 해시 표현은 실행 전에 거절한다." },
      { lines: [39, 43], color: "amber", note: "현재 포크의 버전별 필드를 확인한다." },
      { lines: [44, 45], color: "emerald", note: "검사를 통과한 후보만 합의 엔진에 넘겨 PayloadStatus를 받는다." },
    ],
  },
};

export const RETH_RPC_PROJECT_META = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
} as const;
