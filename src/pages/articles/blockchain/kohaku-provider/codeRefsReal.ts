import type { CodeRef } from "@/components/code/types";
import providerTs from "./codebase/kohaku-alpha13/provider.ts?raw";
import heliosTs from "./codebase/kohaku-alpha13/helios-index.ts?raw";
import rawTs from "./codebase/kohaku-alpha13/raw-index.ts?raw";
import waitTs from "./codebase/kohaku-alpha13/wait.ts?raw";

const PINNED = "ethereum/kohaku @kohaku-eth/provider 0.1.0-alpha.13 · commit b4ad096e";

export const kohakuProviderCodeRefs: Record<string, CodeRef> = {
  "kohaku-provider-interface": {
    path: "kohaku@provider-0.1.0-alpha.13/packages/provider/src/provider.ts",
    code: providerTs,
    lang: "typescript",
    highlight: [9, 92],
    desc: `앱은 어디까지 같은 방식으로 조회할 수 있을까?\n\n${PINNED}에서 EthereumProvider가 제공하는 조회 함수와 결과 형식을 확인한다. TxSigner는 별도의 역할이다. 타입을 나누어도 사용자 승인이나 키 보관 방식이 정해지지는 않는다.`,
    annotations: [
      { lines: [9, 20], color: "sky", note: "getLogs는 조회 조건을 받아 로그 목록을 돌려준다." },
      { lines: [27, 70], color: "emerald", note: "영수증과 호출 결과, 가스량과 계정의 거래 횟수도 조회할 수 있다." },
      { lines: [77, 91], color: "amber", note: "TxSigner의 역할을 조회용 인터페이스와 별도로 정의한다." },
    ],
  },
  "kohaku-helios-route": {
    path: "kohaku@provider-0.1.0-alpha.13/packages/provider/src/helios/index.ts",
    code: heliosTs,
    lang: "typescript",
    highlight: [7, 59],
    desc: `두 화면에 이름이 같은 제공자가 있어도 누가 답했는지 어떻게 알까?\n\n${PINNED}에서 첫 동기화를 마치는 시점과 실제로 로그에 답하는 곳을 구별한다. 로그 조회에 실행 RPC가 답한 기록에서도 다른 조회는 Helios가 맡는다.`,
    annotations: [
      { lines: [7, 28], color: "rose", note: "로그 조회에 실행 RPC가 답한 경우에도 다른 요청은 Helios에서 처리한다." },
      { lines: [36, 40], color: "amber", note: "주석에 기본 조회 범위가 최근 8,191개 블록이며 느릴 수 있다고 적혀 있다." },
      { lines: [43, 50], color: "sky", note: "실행 노드의 주소를 확인하고 Helios 클라이언트를 만든 뒤 동기화를 기다린다." },
      { lines: [52, 58], color: "emerald", note: "응답 경로가 달라도 결과는 같은 변환 코드를 거친다." },
    ],
  },
  "kohaku-raw-normalize": {
    path: "kohaku@provider-0.1.0-alpha.13/packages/provider/src/raw/index.ts",
    code: rawTs,
    lang: "typescript",
    highlight: [28, 137],
    desc: `블록 번호 0x11은 어디서 17n으로 바뀔까?\n\n${PINNED}의 convertLog는 블록 번호를 큰 정수로 바꾸고 순번이 있으면 일반 숫자로 바꾼다. 로그 배열에는 응답 출처가 남지 않는다.`,
    annotations: [
      { lines: [28, 38], color: "sky", note: "조회 조건을 변환하고 돌려받은 로그마다 convertLog를 적용한다." },
      { lines: [109, 130], color: "emerald", note: "블록 번호는 큰 정수로 바꾼다. 순번이 없거나 null이면 그 항목을 생략한다." },
      { lines: [132, 137], color: "violet", note: "영수증에 상태 값이 없으면 변환 함수가 0을 넣는다. 가스량과 로그도 변환한다." },
    ],
  },
  "kohaku-receipt-wait": {
    path: "kohaku@provider-0.1.0-alpha.13/packages/provider/src/raw/wait.ts",
    code: waitTs,
    lang: "typescript",
    highlight: [1, 76],
    desc: `10초가 지나면 무엇이 멈출까?\n\n${PINNED}에서는 영수증이 없다는 답을 받은 뒤 기본 100ms를 기다린다. 응답을 기다린 시간도 10초에 들어간다. 이미 보낸 요청은 계속될 수 있고, 영수증을 발견해도 실행 성공이나 최종 확정까지 알 수는 없다.`,
    annotations: [
      { lines: [1, 28], color: "sky", note: "기본 조회 간격은 100ms이고 전체 대기는 10초로 제한한다." },
      { lines: [35, 50], color: "amber", note: "응답이 오지 않아도 대기를 끝낼 수 있도록 별도의 타이머를 둔다." },
      { lines: [52, 66], color: "emerald", note: "조회가 끝나면 시간을 먼저 확인한다. 영수증이 없을 때만 다음 조회를 기다린다." },
      { lines: [69, 75], color: "rose", note: "대기가 끝나면 타이머를 정리한다. 이미 진행 중인 요청을 취소하는 코드는 없다." },
    ],
  },
};
