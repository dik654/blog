import type { CodeRef } from "@/components/code/types";
import evmEnvSource from "./codebase/reth-v2.8.1/evm-env.rs?raw";
import registrySource from "./codebase/revm-43.0.3/registry.rs?raw";
import providerSource from "./codebase/revm-43.0.3/provider.rs?raw";
import sha256Source from "./codebase/revm-43.0.3/sha256.rs?raw";
import ecrecoverSource from "./codebase/revm-43.0.3/ecrecover.rs?raw";

export const RETH_PRECOMPILES_PROJECT_META = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · revm 43.0.3",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
} as const;

export const rethPrecompilesCodeRefs: Record<string, CodeRef> = {
  "evm-env": {
    path: "reth-v2.8.1/crates/ethereum/evm/src/lib.rs",
    lang: "rust",
    highlight: [4, 10],
    desc: "Reth가 헤더와 ChainSpec을 읽어 현재의 SpecId를 담은 EvmEnv를 만든다.",
    annotations: [
      { lines: [4, 10], color: "sky", note: "이 블록의 헤더와 ChainSpec으로 EVM 환경을 고정한다." },
    ],
    code: evmEnvSource,
  },
  registry: {
    path: "revm-precompile-43.0.3/src/lib.rs",
    lang: "rust",
    highlight: [4, 85],
    desc: "적용 규칙별로 내장 함수 목록을 만들고 주소를 조회한다.",
    annotations: [
      { lines: [4, 9], color: "sky", note: "규칙별 목록을 한 번 만들고 다시 쓴다." },
      { lines: [12, 18], color: "emerald", note: "CALL이 지정한 주소를 현재 목록에서 찾는다." },
      { lines: [57, 69], color: "amber", note: "EVM 규칙 중 내장 함수에 변화가 생긴 시점을 찾는다." },
      { lines: [72, 85], color: "sky", note: "SpecId를 목록이 바뀐 포크에 대응시킨다." },
    ],
    code: registrySource,
  },
  provider: {
    path: "revm-handler-43.0.3/src/precompile_provider.rs",
    lang: "rust",
    highlight: [14, 58],
    desc: "등록되지 않은 주소를 처리하고 내장 함수의 결과를 InterpreterResult로 바꾸는 코드다.",
    annotations: [
      { lines: [45, 47], color: "amber", note: "현재 목록에 없는 주소는 일반 호출로 넘긴다." },
      { lines: [49, 55], color: "sky", note: "입력과 가스 한도, 별도 가스 저장분(reservoir)을 함수에 전달한다." },
      { lines: [18, 37], color: "rose", note: "호출이 중단되면 남은 가스와 출력이 사라진다." },
    ],
    code: providerSource,
  },
  sha256: {
    path: "revm-precompile-43.0.3/src/hash.rs",
    lang: "rust",
    highlight: [4, 13],
    desc: "입력 길이로 가스 비용을 먼저 구한 뒤 SHA-256을 실행한다.",
    annotations: [
      { lines: [5, 7], color: "amber", note: "60 + 12×ceil(bytes/32)로 구한 비용과 가스 한도를 비교한다." },
      { lines: [9, 11], color: "emerald", note: "비용을 낼 수 있는 입력만 라이브러리에 넘긴다." },
    ],
    code: sha256Source,
  },
  ecrecover: {
    path: "revm-precompile-43.0.3/src/secp256k1.rs",
    lang: "rust",
    highlight: [4, 27],
    desc: "ecRecover에서 가스 부족과 잘못된 서명 입력의 결과를 구분한다.",
    annotations: [
      { lines: [7, 9], color: "rose", note: "가스가 3,000에 못 미치면 바로 중단한다." },
      { lines: [14, 17], color: "amber", note: "잘못된 v를 넣은 예에서는 가스 3,000을 쓰고 빈 결과를 정상 반환한다." },
      { lines: [24, 27], color: "emerald", note: "형식 검사를 통과한 입력을 라이브러리에 넘긴다." },
    ],
    code: ecrecoverSource,
  },
};
