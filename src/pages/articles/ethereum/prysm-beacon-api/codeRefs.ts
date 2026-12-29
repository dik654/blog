import type { CodeRef } from "@/components/code/types";
import serviceRaw from "./codebase/prysm/beacon-chain/rpc/service.go?raw";
import endpointsRaw from "./codebase/prysm/beacon-chain/rpc/endpoints.go?raw";
import handlerRaw from "./codebase/prysm/beacon-chain/rpc/eth/beacon/handlers_state.go?raw";
import staterRaw from "./codebase/prysm/beacon-chain/rpc/lookup/stater.go?raw";
import metadataRaw from "./codebase/prysm/beacon-chain/rpc/eth/helpers/metadata.go?raw";
import errorsRaw from "./codebase/prysm/beacon-chain/rpc/eth/shared/errors.go?raw";
import specRaw from "./codebase/beacon-apis/apis/beacon/states/root.yaml?raw";

export const codeRefs: Record<string, CodeRef> = {
  "service-wiring": {
    path: "beacon-chain/rpc/service.go — REST·gRPC registration",
    lang: "go",
    code: serviceRaw,
    highlight: [2, 29],
    desc: "REST endpoint는 Go ServeMux에, gRPC service는 grpc.Server에 따로 등록한다.",
    annotations: [
      { lines: [2, 20], color: "sky", note: "REST route는 method와 path를 함께 등록한다." },
      { lines: [22, 28], color: "amber", note: "gRPC service 등록은 같은 process 안에 따로 있는 통신 입구다." },
    ],
  },
  "rest-route": {
    path: "beacon-chain/rpc/endpoints.go — GetStateRoot route·middleware",
    lang: "go",
    code: endpointsRaw,
    highlight: [2, 44],
    desc: "State-root GET route와 JSON Accept, 압축, 요청 수·지연·오류 계측이 보이는 부분이다.",
    annotations: [
      { lines: [3, 14], color: "sky", note: "이 endpoint는 GET과 JSON 응답만 등록한다." },
      { lines: [17, 29], color: "emerald", note: "middleware 뒤에 Prometheus duration·count wrapper가 붙는다." },
      { lines: [34, 41], color: "amber", note: "status code가 400 이상이면 error counter를 올린다." },
    ],
  },
  "state-root-handler": {
    path: "beacon-chain/rpc/eth/beacon/handlers_state.go — GetStateRoot()",
    lang: "go",
    code: handlerRaw,
    highlight: [2, 59],
    desc: "state ID 하나로 root·state·optimistic·finalized를 차례로 모은다.",
    annotations: [
      { lines: [7, 17], color: "sky", note: "path 값을 확인하고 state root를 먼저 조회한다." },
      { lines: [21, 38], color: "emerald", note: "BeaconState와 optimistic mode는 따로 호출한다." },
      { lines: [40, 49], color: "amber", note: "finality는 state에서 계산한 block root를 기준으로 판정한다." },
      { lines: [51, 58], color: "rose", note: "세 결과가 JSON 응답 하나로 합쳐진다." },
    ],
  },
  "state-id-resolution": {
    path: "beacon-chain/rpc/lookup/stater.go — State()·StateRoot()",
    lang: "go",
    code: staterRaw,
    highlight: [3, 46],
    desc: "같은 head 문자열이라도 StateRoot는 HeadBlock에서, State는 HeadState에서 읽는다.",
    annotations: [
      { lines: [3, 21], color: "sky", note: "State(head)는 지금 chain view의 HeadState를 읽는다." },
      { lines: [23, 34], color: "emerald", note: "StateRoot(head)는 같은 ID를 따로 있는 root lookup으로 푼다." },
      { lines: [36, 46], color: "amber", note: "head state root는 HeadBlock의 state_root field다." },
    ],
  },
  metadata: {
    path: "beacon-chain/rpc/eth/helpers — IsOptimistic()·BlockRootFromState()",
    lang: "go",
    code: metadataRaw,
    highlight: [2, 44],
    desc: "optimistic 여부는 state ID로 판정하고, finalized 판정에 쓸 root는 BeaconState의 block header로 계산한다.",
    annotations: [
      { lines: [2, 20], color: "sky", note: "head이면 지금 node의 optimistic mode를 다시 조회한다." },
      { lines: [22, 44], color: "amber", note: "finality를 찾는 block root는 latest block header의 HashTreeRoot다." },
    ],
  },
  "error-mapping": {
    path: "beacon-chain/rpc/eth/shared/errors.go — state ID errors",
    lang: "go",
    code: errorsRaw,
    highlight: [2, 37],
    desc: "조회 실패를 400·404·500 HTTP status로 나누는 실제 mapping이다.",
    annotations: [
      { lines: [8, 24], color: "sky", note: "state root·BeaconState·slot coverage가 없으면 404다." },
      { lines: [26, 32], color: "emerald", note: "state ID parse 실패는 400이다." },
      { lines: [34, 37], color: "amber", note: "나머지 내부 오류는 500이다." },
    ],
  },
  "openapi-contract": {
    path: "beacon-APIs v4.0.0 — apis/beacon/states/root.yaml",
    lang: "yaml",
    code: specRaw,
    highlight: [2, 34],
    desc: "표준 endpoint에 꼭 있어야 하는 응답 field, JSON media type, 오류 status를 정해 둔 부분이다.",
    annotations: [
      { lines: [2, 8], color: "sky", note: "state ID는 꼭 넣어야 하는 path parameter다." },
      { lines: [10, 26], color: "emerald", note: "200 JSON에는 data.root와 두 boolean이 모두 있어야 한다." },
      { lines: [27, 34], color: "amber", note: "invalid ID·not found·internal error를 구분한다." },
    ],
  },
};
