import type { CodeRef } from "@/components/code/types";
import fiatMintRaw from "./codebase/stablecoin-evm/fiat_mint.sol?raw";
import fiatBurnRaw from "./codebase/stablecoin-evm/fiat_burn.sol?raw";
import cctpDepositBurnRaw from "./codebase/evm-cctp/deposit_burn.sol?raw";
import cctpReceiveRaw from "./codebase/evm-cctp/receive_message.sol?raw";
import cctpValidateRaw from "./codebase/evm-cctp/validate_message.sol?raw";
import cctpMintRaw from "./codebase/evm-cctp/mint_destination.sol?raw";

export const usdcCodeRefs: Record<string, CodeRef> = {
  "fiat-token-mint": {
    path: "contracts/v1/FiatTokenV1.sol:114 — mint()",
    lang: "solidity",
    code: fiatMintRaw.trimEnd(),
    highlight: [1, 32],
    desc: "circlefin/stablecoin-evm @ fc85788 · 일시 중지와 발행 권한, 차단 목록과 한도를 확인하고 공급량과 수령인 잔액을 함께 늘리는 코드",
    annotations: [
      {
        lines: [8, 15],
        color: "violet",
        note: "승인된 발행자만 발행을 요청할 수 있다. 계약은 차단 목록과 일시 중지 여부도 확인한다.",
      },
      {
        lines: [20, 24],
        color: "amber",
        note: "발행자에게 남은 한도보다 큰 요청은 거절한다.",
      },
      {
        lines: [26, 30],
        color: "emerald",
        note: "검사를 통과한 수량만큼 총공급량(totalSupply)과 수령인 잔액이 함께 늘어난다.",
      },
    ],
  },
  "fiat-token-burn": {
    path: "contracts/v1/FiatTokenV1.sol:357 — burn()",
    lang: "solidity",
    code: fiatBurnRaw.trimEnd(),
    highlight: [1, 22],
    desc: "circlefin/stablecoin-evm @ fc85788 · 승인된 발행자가 자기 잔액에서 토큰을 소각해 totalSupply를 줄이는 코드",
    annotations: [
      {
        lines: [7, 13],
        color: "violet",
        note: "소각할 때도 일시 중지 여부와 발행 권한, 차단 목록을 확인한다.",
      },
      {
        lines: [15, 16],
        color: "amber",
        note: "수량은 0보다 크고 호출자의 잔액 이하여야 한다.",
      },
      {
        lines: [18, 21],
        color: "rose",
        note: "여기에는 체인의 공급량이 줄었다는 기록만 남는다. 은행 지급은 따로 확인해야 한다.",
      },
    ],
  },
  "cctp-deposit-burn": {
    path: "src/v2/TokenMessengerV2.sol:332 — _depositForBurn()",
    lang: "solidity",
    code: cctpDepositBurnRaw.trimEnd(),
    highlight: [1, 64],
    desc: "circlefin/evm-cctp-contracts @ a92a2b4 · 출발지에서 토큰을 소각하고 목적지와 수령인, 수량과 수수료, 확정 수준을 담은 메시지를 만드는 코드",
    annotations: [
      {
        lines: [11, 22],
        color: "amber",
        note: "수량과 수령인, 수수료 상한을 먼저 확인한다.",
      },
      {
        lines: [25, 30],
        color: "violet",
        note: "등록된 상대 체인의 메시지 계약을 찾고 출발지 토큰을 소각한다.",
      },
      {
        lines: [33, 50],
        color: "emerald",
        note: "소각 내역과 목적지를 정해진 형식의 메시지로 만들어 출발지의 MessageTransmitter에 넘긴다.",
      },
    ],
  },
  "cctp-receive": {
    path: "src/v2/MessageTransmitterV2.sol:206 — receiveMessage()",
    lang: "solidity",
    code: cctpReceiveRaw.trimEnd(),
    highlight: [1, 52],
    desc: "circlefin/evm-cctp-contracts @ a92a2b4 · 메시지를 확인하고 nonce를 사용 처리한 뒤 확정 수준에 맞는 처리 함수를 부르는 코드",
    annotations: [
      {
        lines: [5, 13],
        color: "violet",
        note: "서명과 메시지 각 항목의 검증 결과를 먼저 받는다.",
      },
      {
        lines: [15, 16],
        color: "rose",
        note: "같은 메시지로 중복 발행하지 않도록 nonce를 사용한 것으로 기록한다.",
      },
      {
        lines: [18, 37],
        color: "emerald",
        note: "실제 적용한 확정 수준에 따라 최종 확정 전이나 후의 처리 함수를 호출한다.",
      },
    ],
  },
  "cctp-validate": {
    path: "src/v2/MessageTransmitterV2.sol:271 — _validateReceivedMessage()",
    lang: "solidity",
    code: cctpValidateRaw.trimEnd(),
    highlight: [1, 51],
    desc: "circlefin/evm-cctp-contracts @ a92a2b4 · 서명과 목적지 도메인, 호출자와 버전, nonce 사용 여부를 확인하는 코드",
    annotations: [
      {
        lines: [17, 23],
        color: "violet",
        note: "Circle 측의 서명과 메시지의 바이너리 형식을 확인한다.",
      },
      {
        lines: [25, 37],
        color: "amber",
        note: "현재 체인이 목적지인지, 호출자 제한과 버전이 맞는지 확인한다.",
      },
      {
        lines: [39, 43],
        color: "rose",
        note: "이미 사용한 nonce는 목적지에서 처리 함수를 부르기 전에 거절한다.",
      },
    ],
  },
  "cctp-mint-destination": {
    path: "src/v2/TokenMessengerV2.sol:405 — _handleReceiveMessage()",
    lang: "solidity",
    code: cctpMintRaw.trimEnd(),
    highlight: [1, 72],
    desc: "circlefin/evm-cctp-contracts @ a92a2b4 · 소각 메시지의 버전과 만료, 수수료를 확인하고 수령인과 수수료 수령인에게 합계 amount를 발행하는 코드",
    annotations: [
      {
        lines: [5, 20],
        color: "emerald",
        note: "확인한 수량에서 수수료를 떼어 수령인과 수수료 수령인에게 나눠 발행한다.",
      },
      {
        lines: [50, 61],
        color: "amber",
        note: "메시지 본문의 버전과 만료 블록을 확인한다.",
      },
      {
        lines: [63, 70],
        color: "rose",
        note: "실제 수수료가 전송량 이상이거나 출발지에서 허용한 상한(maxFee)을 넘으면 거절한다.",
      },
    ],
  },
};
