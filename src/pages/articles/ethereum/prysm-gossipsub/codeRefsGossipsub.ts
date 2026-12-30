import type { CodeRef } from "@/components/code/types";
import encoderRaw from "./codebase/prysm/excerpts/decode_gossip_v7.go?raw";
import decodeRaw from "./codebase/prysm/excerpts/decode_pubsub_v7.go?raw";
import subscriberRaw from "./codebase/prysm/excerpts/subscribe_v7.go?raw";
import validateRaw from "./codebase/prysm/excerpts/validate_block_outcome_v7.go?raw";
import wrapperRaw from "./codebase/prysm/excerpts/validation_wrapper_v7.go?raw";

export const gossipsubCodeRefs: Record<string, CodeRef> = {
  "subscribe-topic": {
    path: "beacon-chain/sync/subscriber.go — subscribe() · Prysm v7.3.1",
    lang: "go",
    code: subscriberRaw,
    highlight: [1, 76],
    desc: "포크 구분자와 인코딩을 나타내는 끝부분을 붙여 주제 이름을 만든다. 이 이름으로 검사 함수를 등록하고 주제를 구독한다.",
    annotations: [
      {
        lines: [1, 15],
        color: "sky",
        note: "포크 일정과 대조해 구독 요청이 아직 유효한지 확인하고 주제 이름을 완성한다.",
      },
      {
        lines: [18, 38],
        color: "emerald",
        note: "주제별 검사 함수를 먼저 등록한 뒤 해당 주제를 구독한다.",
      },
      {
        lines: [43, 75],
        color: "amber",
        note: "구독자에게 전달할 ValidatorData가 있어야 처리 함수를 호출한다. 이때도 처리 시간에 제한을 둔다.",
      },
    ],
  },
  "decode-pubsub": {
    path: "beacon-chain/sync/decode_pubsub.go — decodePubsubMessage() · Prysm v7.3.1",
    lang: "go",
    code: decodeRaw,
    highlight: [1, 49],
    desc: "주제 이름에서 포크 구분자와 메시지 종류를 읽고 그에 맞는 SSZ 타입을 고른다.",
    annotations: [
      {
        lines: [1, 14],
        color: "sky",
        note: "빈 주제를 거절하고 포크 구분자와 인코딩을 나타내는 부분을 분리한다.",
      },
      {
        lines: [15, 35],
        color: "emerald",
        note: "하위 네트워크별 주제를 메시지 종류에 대응시켜 기본 형식을 찾는다.",
      },
      {
        lines: [36, 49],
        color: "violet",
        note: "포크 구분자에 맞는 타입을 고르고 크기를 제한하는 DecodeGossip을 호출한다.",
      },
    ],
  },
  "decode-gossip": {
    path: "beacon-chain/p2p/encoder/ssz.go — DecodeGossip() · Prysm v7.3.1",
    lang: "go",
    code: encoderRaw,
    highlight: [1, 38],
    desc: "압축한 입력의 상한과 원문 상한 10 MiB를 차례로 적용한다.",
    annotations: [
      {
        lines: [1, 10],
        color: "sky",
        note: "MaxCompressedLen으로 압축한 입력을 제한한다. 압축이 풀리면 SSZ 형식에 맞춰 읽는다.",
      },
      {
        lines: [13, 25],
        color: "rose",
        note: "메모리를 할당하기 전에 DecodedLen으로 원문의 길이를 읽는다. 10 MiB가 넘으면 거절한다.",
      },
      {
        lines: [27, 38],
        color: "amber",
        note: "32+n+n/6으로 Snappy 압축 결과의 최대 길이를 구한다. 나눗셈은 몫만 쓴다.",
      },
    ],
  },
  "validate-block-pubsub": {
    path: "beacon-chain/sync/validate_beacon_blocks.go — validateBeaconBlockPubSub() · Prysm v7.3.1",
    lang: "go",
    code: validateRaw,
    highlight: [1, 103],
    desc: "비콘 블록 한 개를 검사해 Accept, Reject, Ignore 가운데 하나를 돌려준다.",
    annotations: [
      {
        lines: [1, 22],
        color: "sky",
        note: "부모가 없으면 먼저 서명을 확인한다. 통과한 블록을 대기열에 넣고 부모를 요청한 경우에는 Ignore다.",
      },
      {
        lines: [23, 44],
        color: "emerald",
        note: "부모의 실행 페이로드가 아직 없는 경우와 실행 페이로드 입찰이 유효하지 않은 경우를 구별한다.",
      },
      {
        lines: [47, 60],
        color: "amber",
        note: "서명이나 제안자 번호가 잘못됐다면 Reject다. 지금 판정할 정보가 부족한 경우에는 Ignore가 될 수 있다.",
      },
      {
        lines: [63, 103],
        color: "violet",
        note: "검사한 블록을 구독자가 읽을 형식으로 바꾼다. 변환에 성공하면 ValidatorData에 넣고 Accept를 돌려준다.",
      },
    ],
  },
  "validation-wrapper": {
    path: "beacon-chain/sync/subscriber.go — wrapAndReportValidation() · Prysm v7.3.1",
    lang: "go",
    code: wrapperRaw,
    highlight: [1, 67],
    desc: "주제와 포크가 맞는지 확인하고 검사 시간을 제한한다. Reject와 Ignore를 따로 기록한다.",
    annotations: [
      {
        lines: [1, 27],
        color: "sky",
        note: "제한 시간을 설정하고 주제가 있는지, 체인이 시작됐는지, 포크 구분자가 맞는지 확인한다.",
      },
      {
        lines: [28, 47],
        color: "emerald",
        note: "현재 포크와 대조하고 검사 함수를 호출한다. 제한 시간이 지났는데 검사 결과가 Reject라면 Ignore로 바꾼다.",
      },
      {
        lines: [48, 67],
        color: "rose",
        note: "Reject와 Ignore의 집계와 로그를 구분해 어느 경우에 이웃에게 책임을 물을 수 있는지 남긴다.",
      },
    ],
  },
};
