import type { CodeRef } from "@/components/code/types";
import addressSrc from "./codebase/alloy-primitives/address.rs?raw";
import aliasesSrc from "./codebase/alloy-primitives/aliases.rs?raw";
import fixedSrc from "./codebase/alloy-primitives/fixed.rs?raw";
import uintSrc from "./codebase/ruint/uint.rs?raw";
import addSrc from "./codebase/ruint/add.rs?raw";

export const primCodeRefs: Record<string, CodeRef> = {
  "primitives-addr": {
    path: "alloy-primitives/src/bits/address.rs",
    lang: "rust",
    highlight: [3, 10],
    desc: "Address는 FixedBytes<20>을 감싼 별도 자료형이다. 같은 20바이트여도 이더리움 주소를 구분해 다룰 수 있다.",
    annotations: [
      { lines: [6, 9], color: "sky", note: "주소 의미를 가진 20바이트 타입" },
    ],
    code: addressSrc,
  },
  "primitives-u256": {
    path: "alloy-primitives/src/aliases.rs",
    lang: "rust",
    highlight: [3, 12],
    desc: "U256은 Uint<256, 4>의 별칭이다. 256비트 숫자를 몇 조각으로 나눌지도 함께 정한다.",
    annotations: [
      { lines: [5, 6], color: "amber", note: "비트 수와 조각 수를 자료형에 기록" },
      { lines: [10, 12], color: "violet", note: "U256은 64비트 조각 네 개" },
    ],
    code: aliasesSrc,
  },
  "fixed-bytes-struct": {
    path: "alloy-primitives/src/bits/fixed.rs",
    lang: "rust",
    highlight: [1, 18],
    desc: "[u8; N]을 감싸고 TryFrom으로 바꿀 때 길이를 검사한다. 길이가 다른 바이트열이 들어오면 거절한다.",
    annotations: [
      { lines: [6, 7], color: "violet", note: "내부 저장 공간은 정확히 N바이트" },
      { lines: [11, 17], color: "rose", note: "바이트 수가 N일 때만 생성" },
    ],
    code: fixedSrc,
  },
  "fixed-bytes-addr": {
    path: "alloy-primitives/src/bits/address.rs",
    lang: "rust",
    highlight: [3, 10],
    desc: "Address는 별도 자료형이라 같은 길이의 바이트열과 구분해 주소 전용 연산을 둘 수 있다.",
    annotations: [
      { lines: [6, 9], color: "sky", note: "20바이트를 감싸는 Address" },
    ],
    code: addressSrc,
  },
  "u256-limbs": {
    path: "ruint/src/lib.rs",
    lang: "rust",
    highlight: [1, 20],
    desc: "CPU가 256비트 수를 여러 조각으로 나눠 계산할 수 있도록 Uint는 [u64; LIMBS]에 낮은 자리부터 담는다.",
    annotations: [
      { lines: [4, 6], color: "amber", note: "LIMBS개의 u64 배열" },
      { lines: [13, 20], color: "violet", note: "낮은 자리부터 배열에 넣음" },
    ],
    code: uintSrc,
  },
  "u256-overflowing": {
    path: "ruint/src/add.rs",
    lang: "rust",
    highlight: [12, 27],
    desc: "덧셈할 때 올림을 네 조각에 차례로 전달한다. 마지막 64비트에서도 올림이 생겼는지는 값과 따로 돌려준다.",
    annotations: [
      { lines: [19, 23], color: "rose", note: "낮은 자리의 올림을 다음 조각에 전달" },
      { lines: [25, 26], color: "emerald", note: "값과 범위를 넘었는지를 함께 반환" },
    ],
    code: addSrc,
  },
};
