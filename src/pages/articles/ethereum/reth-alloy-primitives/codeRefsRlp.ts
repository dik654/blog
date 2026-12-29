import type { CodeRef } from "@/components/code/types";
import headerSrc from "./codebase/alloy-rlp/header.rs?raw";
import decodeSrc from "./codebase/alloy-rlp/decode.rs?raw";

export const rlpCodeRefs: Record<string, CodeRef> = {
  "rlp-header": {
    path: "alloy-rlp/src/header.rs",
    lang: "rust",
    highlight: [10, 57],
    desc: "Header::decode는 첫 바이트로 종류와 길이를 알아낸다. 표준 형식인지, 주어진 길이만큼 입력이 남았는지 확인한다.",
    annotations: [
      { lines: [16, 24], color: "sky", note: "한 바이트와 짧은 문자열을 구분하고 비표준 표현을 거절" },
      { lines: [27, 42], color: "amber", note: "긴 길이의 최소 표현과 범위를 검사" },
      { lines: [52, 56], color: "rose", note: "선언한 길이만큼 내용이 있는지 확인" },
    ],
    code: headerSrc,
  },
  "rlp-decode-exact": {
    path: "alloy-rlp/src/decode.rs",
    lang: "rust",
    highlight: [8, 25],
    desc: "값 하나를 읽는 함수는 뒤에 바이트가 더 있어도 성공할 수 있다. decode_exact는 읽은 뒤 남은 입력이 있으면 거절한다.",
    annotations: [
      { lines: [14, 16], color: "sky", note: "객체 하나를 복원하고 다음 바이트로 이동" },
      { lines: [18, 22], color: "rose", note: "남은 바이트가 있으면 UnexpectedLength" },
    ],
    code: decodeSrc,
  },
  "rlp-integer": {
    path: "alloy-rlp/src/decode.rs",
    lang: "rust",
    highlight: [27, 52],
    desc: "정수 1024를 00 04 00으로 적으면 값이 같아도 바이트가 달라진다. 정수로 읽을 때 맨 앞의 0 때문에 LeadingZero 오류가 난다.",
    annotations: [
      { lines: [34, 36], color: "amber", note: "자료형의 크기를 넘는 정수는 Overflow" },
      { lines: [45, 47], color: "rose", note: "불필요한 첫 0바이트는 LeadingZero" },
      { lines: [49, 51], color: "emerald", note: "허용한 길이 안에서만 왼쪽에 0을 채워 정수로 복원" },
    ],
    code: decodeSrc,
  },
};
