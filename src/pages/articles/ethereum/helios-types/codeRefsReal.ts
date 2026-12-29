import type { CodeRef } from "@/components/code/types";
import httpRpc from "./codebase/helios-0.11.1/http_rpc.rs?raw";
import types from "./codebase/helios-0.11.1/types.rs?raw";
import proof from "./codebase/helios-0.11.1/proof.rs?raw";
import verify from "./codebase/helios-0.11.1/verify.rs?raw";

export const codeRefsReal: Record<string, CodeRef> = {
  "helios-json-decode": {
    path: "helios-0.11.1/ethereum/src/rpc/http_rpc.rs · excerpts",
    code: httpRpc,
    lang: "rust",
    highlight: [18, 27],
    desc: "비콘 API의 갱신 자료는 어떤 형식으로 들어올까?\n\n응답 본문의 바이트를 serde_json::from_slice로 읽어 HttpRpcMessage<R>에 넣는다. get_updates에서 R은 Vec<UpdateData<S>>다. 각 항목의 data가 Update<S>다. 지정한 커밋에서 관련 부분을 발췌해 이어 붙였다.",
    annotations: [
      { lines: [18, 27], color: "sky", note: "HTTP body bytes를 JSON으로 decode한다. 이 호출은 SSZ decoder가 아니다." },
      { lines: [40, 52], color: "emerald", note: "get_updates는 period와 count로 endpoint를 만들고 typed data만 반환한다." },
      { lines: [55, 59], color: "amber", note: "응답 wrapper의 data가 fork-aware Update<S>로 deserialize된다." },
    ],
  },
  "helios-fork-types": {
    path: "helios-0.11.1/ethereum/consensus-core/src/types/mod.rs · excerpts",
    code: types,
    lang: "rust",
    highlight: [1, 31],
    desc: "Base와 Electra의 경로 길이와 실행 헤더는 어디에 정해져 있을까?\n\n표지가 없는 Update에서 Base는 U5와 U6, Electra는 U6와 U7을 쓴다. Capella·Deneb·Electra의 헤더에는 execution과 U4 경로가 있다. 검증하기 전에 포크별 자료를 GenericUpdate로 통일한다. 지정한 커밋의 관련 부분을 이어 붙인 발췌문이다.",
    annotations: [
      { lines: [1, 12], color: "sky", note: "Base와 Electra를 별도 tag 없이 구조로 고르는 untagged enum이다." },
      { lines: [13, 30], color: "emerald", note: "Next committee 5→6, finality 6→7 branch 길이가 타입에 들어 있다." },
      { lines: [33, 49], color: "amber", note: "Execution header와 U4 execution branch는 Capella·Deneb·Electra variant에만 있다." },
      { lines: [57, 80], color: "violet", note: "Fork별 object는 optional evidence를 가진 GenericUpdate로 정규화되어 검증 경계에 들어간다." },
    ],
  },
  "helios-proof-fold": {
    path: "helios-0.11.1/ethereum/consensus-core/src/proof.rs · excerpts",
    code: proof,
    lang: "rust",
    highlight: [1, 80],
    desc: "포크별 경로 길이는 실제 증명에서 어떻게 쓰일까?\n\n일렉트라가 시작한 에포크부터 확정 기록은 깊이 7, 다음 위원회는 깊이 6이다. 실행 페이로드는 깊이 4에 위치 9다. 공통 함수는 길이를 확인한 뒤 객체의 SSZ 루트에 옆 값을 순서대로 붙여 SHA-256을 계산한다. 마지막 값을 기준 루트와 비교한다. 지정한 커밋에서 발췌한 코드다.",
    annotations: [
      { lines: [8, 12], color: "sky", note: "Finality proof는 Electra에서 depth 7, 이전에는 6이다." },
      { lines: [30, 34], color: "emerald", note: "Next committee proof는 Electra에서 depth 6, 이전에는 5이다." },
      { lines: [45, 50], color: "amber", note: "Execution payload header는 body root 아래 depth 4, index 9로 확인한다." },
      { lines: [53, 80], color: "violet", note: "길이, sibling 방향, 마지막 root equality가 모두 통과해야 한다." },
    ],
  },
  "helios-update-verify": {
    path: "helios-0.11.1/ethereum/consensus-core/src/consensus_core.rs · verify_generic_update excerpt",
    code: verify,
    lang: "rust",
    highlight: [1, 105],
    desc: "JSON을 읽은 뒤 어떤 검사가 남을까?\n\nverify_generic_update는 참여 여부와 실행 증명, 시간과 기간, 확정 기록과 위원회 경로, 참여자 키와 BLS 서명을 확인한다. 저장 상태를 읽기 전용 참조로 받는다. 반환형이 Result<()>이고 성공하면 Ok(())를 돌려주므로 이 함수에서는 저장 상태를 바꾸지 않는다.",
    annotations: [
      { lines: [8, 15], color: "sky", note: "참여가 0이거나 execution payload proof가 틀리면 초기에 거절한다." },
      { lines: [23, 40], color: "emerald", note: "Signature slot의 시간 순서와 현재 Store가 허용하는 period를 확인한다." },
      { lines: [44, 78], color: "amber", note: "Finality와 next committee evidence는 각각 독립된 branch 검사를 거친다." },
      { lines: [80, 104], color: "violet", note: "Period에 맞는 committee와 participant bits, fork domain으로 BLS signature를 확인한다." },
    ],
  },
};
