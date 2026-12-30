import type { CodeRef } from "@/components/code/types";
import txEip4844Rs from "./codebase/alloy-v2.5.0/tx-eip4844.rs?raw";
import sidecarStructRs from "./codebase/alloy-v2.5.0/sidecar-struct.rs?raw";
import sidecarBindingRs from "./codebase/alloy-v2.5.0/sidecar-binding.rs?raw";
import sidecarProofRs from "./codebase/alloy-v2.5.0/sidecar-proof.rs?raw";
import versionedHashRs from "./codebase/alloy-v2.5.0/versioned-hash.rs?raw";
import sidecarVariantRs from "./codebase/alloy-v2.5.0/sidecar-variant.rs?raw";
import rethValidationRs from "./codebase/reth-v2.8.1/validate-eip4844.rs?raw";
import rethSidecarVersionRs from "./codebase/reth-v2.8.1/sidecar-version.rs?raw";

export const modernCodeRefs: Record<string, CodeRef> = {
  "transaction-fields": {
    path: "alloy-v2.5.0/crates/consensus/src/transaction/eip4844.rs",
    code: txEip4844Rs,
    lang: "rust",
    highlight: [3, 17],
    desc: "Alloy의 유형 3 거래는 블롭마다 32바이트짜리 참조값을 하나씩 적고 블롭 가스 가격의 상한도 남긴다. 원문은 별도로 받는다. validate_blob은 참조값 목록을 사이드카 검증 함수에 넘긴다.",
    annotations: [
      { lines: [3, 4], color: "sky", note: "거래 본문에 남는 블롭 참조 목록이다." },
      { lines: [21, 26], color: "emerald", note: "거래의 참조 목록과 사이드카를 함께 검증한다." },
    ],
  },
  "sidecar-fields": {
    path: "alloy-v2.5.0/crates/eips/src/eip4844/sidecar.rs",
    code: sidecarStructRs,
    lang: "rust",
    highlight: [15, 22],
    desc: "EIP-4844 사이드카에는 블롭, 커밋먼트, 증명을 담는 세 목록이 있다. 목록마다 같은 위치의 값이 한 블롭에 대응하는지 확인해야 한다. 공개 필드에 값을 채우는 것만으로는 이 조건을 보장할 수 없다.",
    annotations: [
      { lines: [3, 6], color: "amber", note: "세 목록은 길이가 같아야 하고 같은 번호의 자료는 한 블롭에 속해야 한다." },
      { lines: [15, 22], color: "sky", note: "원문과 KZG 검증에 쓰는 두 값을 세 목록에 나눠 담는다." },
    ],
  },
  "versioned-hash": {
    path: "alloy-v2.5.0/crates/eips/src/eip4844/mod.rs",
    code: versionedHashRs,
    lang: "rust",
    highlight: [1, 8],
    desc: "48바이트인 커밋먼트에 SHA-256을 적용한다. 그 결과의 첫 바이트를 KZG 버전 0x01로 바꾸면 32바이트짜리 버전 해시가 된다.",
    annotations: [
      { lines: [4, 4], color: "amber", note: "커밋먼트의 길이가 48바이트인지 확인하는 디버그용 코드다." },
      { lines: [5, 7], color: "emerald", note: "SHA-256 결과의 첫 바이트에 검증 방식을 표시한다." },
    ],
  },
  "sidecar-binding": {
    path: "alloy-v2.5.0/crates/eips/src/eip4844/sidecar.rs",
    code: sidecarBindingRs,
    lang: "rust",
    highlight: [1, 21],
    desc: "거래의 버전 해시와 사이드카의 커밋먼트가 몇 개씩인지 센다. 개수가 같으면 같은 번호에 있는 커밋먼트에서 버전 해시를 다시 구해 대조한다.",
    annotations: [
      { lines: [1, 8], color: "amber", note: "목록 길이가 다르면 모든 항목을 짝지을 수 없다." },
      { lines: [10, 21], color: "emerald", note: "각 커밋먼트에서 얻은 값을 거래의 같은 번호에 적힌 참조값과 대조한다." },
    ],
  },
  "sidecar-proof": {
    path: "alloy-v2.5.0/crates/eips/src/eip4844/sidecar.rs",
    code: sidecarProofRs,
    lang: "rust",
    highlight: [1, 9],
    desc: "거래의 참조값이 일치하면 블롭, 커밋먼트, 증명 세 목록을 KZG 일괄 검증 함수에 넣는다. 결과가 참일 때만 검증에 성공한다.",
    annotations: [
      { lines: [1, 7], color: "sky", note: "같은 검증 함수에 세 목록을 함께 넘긴다." },
      { lines: [9, 9], color: "amber", note: "결과가 false면 InvalidProof 오류를 돌려준다." },
    ],
  },
  "reth-delegation": {
    path: "reth-v2.8.1/crates/transaction-pool/src/validate/eth.rs",
    code: rethValidationRs,
    lang: "rust",
    highlight: [1, 11],
    desc: "Reth v2.8.1은 거래 대기열에서 거래와 사이드카를 Alloy에 넘긴다. 실패하면 거부 사유와 실패 횟수를 남긴다. 검증한 사이드카만 다음 저장 단계로 보낸다.",
    annotations: [
      { lines: [1, 7], color: "amber", note: "검증이 실패하면 오류를 거래 대기열의 거부 사유로 바꾼다." },
      { lines: [8, 11], color: "emerald", note: "성공하면 소요 시간을 기록하고 사이드카를 저장 단계로 넘긴다." },
    ],
  },
  "sidecar-version-boundary": {
    path: "reth-v2.8.1/crates/transaction-pool/src/validate/eth.rs",
    code: rethSidecarVersionRs,
    lang: "rust",
    highlight: [1, 25],
    desc: "Reth v2.8.1은 적용 중인 포크와 설정에 따라 EIP-4844의 v0 사이드카와 EIP-7594의 v1 사이드카를 구분한다. B₀·C₀·π₀는 v0의 예다.",
    annotations: [
      { lines: [1, 15], color: "sky", note: "오사카(Osaka) 포크 전후에 허용할 사이드카 버전을 확인한다." },
      { lines: [17, 25], color: "amber", note: "EIP-7594를 쓰지 않는 체인은 v1 사이드카를 거부한다." },
    ],
  },
  "alloy-sidecar-variant": {
    path: "alloy-v2.5.0/crates/consensus/src/transaction/eip4844_sidecar.rs",
    code: sidecarVariantRs,
    lang: "rust",
    highlight: [1, 14],
    desc: "Alloy는 공통 타입인 BlobTransactionSidecarVariant에서 선택한 사이드카 버전의 validate 함수를 호출한다.",
    annotations: [
      { lines: [1, 9], color: "emerald", note: "거래에서 검증 함수를 호출하는 방식은 사이드카 버전이 달라도 같다." },
    ],
  },
};
