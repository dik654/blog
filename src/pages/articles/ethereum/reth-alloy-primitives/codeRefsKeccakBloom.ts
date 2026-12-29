import type { CodeRef } from "@/components/code/types";
import addressSrc from "./codebase/alloy-primitives/address.rs?raw";
import keccakSrc from "./codebase/alloy-primitives/keccak.rs?raw";
import bloomSrc from "./codebase/alloy-primitives/bloom.rs?raw";

export const keccakBloomCodeRefs: Record<string, CodeRef> = {
  "keccak-hash": {
    path: "alloy-primitives/src/utils/mod.rs",
    lang: "rust",
    highlight: [1, 28],
    desc: "keccak256은 선택한 구현에 임의 길이의 바이트열을 넘긴다. 계산 결과로 32바이트인 B256을 받는다.",
    annotations: [
      { lines: [4, 8], color: "sky", note: "선택한 구현에 바이트열을 전달" },
      { lines: [15, 23], color: "emerald", note: "계산 결과로 32바이트를 채움" },
      { lines: [26, 27], color: "violet", note: "값을 채운 B256을 반환" },
    ],
    code: keccakSrc,
  },
  "address-create": {
    path: "alloy-primitives/src/bits/address.rs",
    lang: "rust",
    highlight: [12, 43],
    desc: "보내는 주소와 순번이 같으면 구현마다 같은 새 주소가 나와야 한다. 정해진 RLP 바이트를 해시 함수에 넣고 끝 20바이트를 Address로 쓴다.",
    annotations: [
      { lines: [25, 39], color: "amber", note: "목록의 길이 표시와 주소, 순번을 차례로 적음" },
      { lines: [41, 42], color: "rose", note: "Keccak-256 결과의 [12..32]를 새 주소로 사용" },
    ],
    code: addressSrc,
  },
  "bloom-accrue": {
    path: "alloy-primitives/src/bits/bloom.rs",
    lang: "rust",
    highlight: [18, 30],
    desc: "주소나 주제로 2,048비트 필터에서 세 곳을 켠다. 해시 결과 앞쪽에서 2바이트씩 세 쌍을 읽고 각각 11비트로 위치를 정한다.",
    annotations: [
      { lines: [19, 22], color: "sky", note: "먼저 입력을 Keccak-256으로 계산" },
      { lines: [25, 29], color: "rose", note: "위치 세 곳을 골라 비트를 켬" },
    ],
    code: bloomSrc,
  },
  "bloom-contains": {
    path: "alloy-primitives/src/bits/bloom.rs",
    lang: "rust",
    highlight: [7, 16],
    desc: "블룸 필터를 통과해도 실제로 없을 수 있다. API 문서와 검사 코드에서 통과한 항목을 후보로만 보는 이유를 확인한다.",
    annotations: [
      { lines: [7, 11], color: "amber", note: "포함할 가능성이 있어도 오탐할 수 있음" },
      { lines: [13, 16], color: "emerald", note: "세 비트가 모두 켜졌는지만 검사" },
    ],
    code: bloomSrc,
  },
};
