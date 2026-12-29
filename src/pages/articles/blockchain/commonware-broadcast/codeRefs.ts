import type { CodeRef } from "@/components/code/types";

import contract from "./codebase/commonware/broadcast_traits.rs?raw";
import ingress from "./codebase/commonware/buffered_ingress.rs?raw";
import engine from "./codebase/commonware/buffered_engine.rs?raw";
import cache from "./codebase/commonware/buffered_cache.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "broadcast-contract": {
    path: "actor/src/lib.rs · broadcast/src/lib.rs",
    code: contract,
    lang: "rust",
    highlight: [4, 27],
    desc: "v2026.9.0의 공식 파일 두 개를 연결하고 Feedback과 Broadcaster가 맡은 일을 한국어 주석으로 설명했다.",
    annotations: [
      { lines: [4, 18], color: "sky", note: "Ok와 Backoff, Closed는 용량에 한도가 있는 로컬 접수처의 상태다." },
      { lines: [22, 27], color: "emerald", note: "Broadcaster는 수신자 목록과 Codec 메시지를 받아 로컬 Feedback을 반환한다." },
    ],
  },
  "buffered-ingress": {
    path: "broadcast/src/buffered/ingress.rs",
    code: ingress,
    lang: "rust",
    highlight: [2, 25],
    desc: "v2026.9.0의 버퍼 수신함 API에서 subscribe와 get, broadcast_shared 구현에 한국어 설명 주석을 붙였다.",
    annotations: [
      { lines: [4, 10], color: "sky", note: "subscribe는 캐시에 있는 값을 돌려주거나 도착할 때까지 기다린다." },
      { lines: [13, 17], color: "amber", note: "get은 현재 캐시만 조회하고 기다리지 않는다." },
      { lines: [20, 25], color: "emerald", note: "broadcast_shared는 로컬 수신함에 명령을 추가한다." },
    ],
  },
  "buffered-engine": {
    path: "broadcast/src/buffered/engine.rs",
    code: engine,
    lang: "rust",
    highlight: [3, 54],
    desc: "v2026.9.0에서 버퍼 엔진이 이벤트를 처리하고 전송하는 핵심 코드를 발췌해 한국어 주석을 붙였다.",
    annotations: [
      { lines: [3, 22], color: "sky", note: "로컬 수신함의 명령은 같은 액터의 반복문에서 처리한다." },
      { lines: [24, 43], color: "rose", note: "네트워크 프레임은 해석에 성공해야 handle_network에 넘긴다." },
      { lines: [46, 54], color: "emerald", note: "로컬 캐시에 항목을 넣은 뒤 send_ref를 호출한다. 원격 확인 응답을 기다리지 않는다." },
    ],
  },
  "buffered-cache": {
    path: "broadcast/src/buffered/engine.rs",
    code: cache,
    lang: "rust",
    highlight: [2, 60],
    desc: "v2026.9.0에서 대기 응답과 공유 캐시의 용량 제한을 다루는 insert_message와 insert_cache_entry의 핵심 구현이다.",
    annotations: [
      { lines: [7, 14], color: "sky", note: "캐시에 남길지 판단하기 전에 대기 중인 구독자에게 응답할 수 있다." },
      { lines: [23, 26], color: "rose", note: "최신 primary 집합 밖의 상대가 보낸 항목은 캐시에 남지 않는다." },
      { lines: [33, 40], color: "amber", note: "같은 상대가 요약값을 중복해서 보내도 참조 수는 늘지 않는다." },
      { lines: [42, 58], color: "emerald", note: "상대별 참조 수의 합이 0이 되면 공유 항목을 지운다." },
    ],
  },
};
