import type { CodeRef } from "@/components/code/types";

import handshake from "./codebase/commonware/handshake_flow.rs?raw";
import encrypted from "./codebase/commonware/encrypted_connection.rs?raw";
import channels from "./codebase/commonware/channel_registration.rs?raw";
import delivery from "./codebase/commonware/delivery_path.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "handshake-flow": {
    path: "cryptography/src/handshake.rs",
    code: handshake,
    lang: "rust",
    highlight: [3, 87],
    desc: "Commonware v2026.9.0에서 Syn을 만들고 SynAck를 검증한 뒤 방향별 암호화 객체와 마지막 Ack 확인값을 준비한다.",
    annotations: [
      { lines: [3, 34], color: "sky", note: "연결을 거는 쪽이 시각과 상대 신원, 임시 키를 순서대로 기록하고 Syn을 만든다." },
      { lines: [48, 69], color: "rose", note: "SynAck의 시각과 서명, 공유 비밀값과 상대의 확인값을 검증한다." },
      { lines: [72, 87], color: "emerald", note: "양쪽의 확인값이 맞아야 각 방향에서 보내고 받는 데 쓸 객체를 돌려준다." },
    ],
  },
  "encrypted-listener": {
    path: "stream/src/encrypted.rs",
    code: encrypted,
    lang: "rust",
    highlight: [3, 40],
    desc: "Commonware v2026.9.0에서 시각 범위와 고정 공개 키를 확인하는 곳부터 마지막 Ack를 검증하는 곳까지 읽는다.",
    annotations: [
      { lines: [3, 11], color: "amber", note: "시각을 비교할 때 오래된 쪽의 하한은 포함하고 미래 쪽의 상한은 제외한다." },
      { lines: [16, 19], color: "rose", note: "고정 공개 키를 bouncer에 넘겨 허용한 상대임을 확인한 뒤 Syn을 읽는다." },
      { lines: [22, 40], color: "emerald", note: "Syn과 Ack 검증을 마친 뒤에야 상대 정보와 암호화된 통신 경로를 돌려준다." },
    ],
  },
  "channel-registration": {
    path: "p2p/src/authenticated/channels.rs",
    code: channels,
    lang: "rust",
    highlight: [3, 48],
    desc: "Commonware v2026.9.0에서 채널별 수신함 크기와 Receiver 반환값, 용량을 초과했을 때의 공식 테스트를 확인한다.",
    annotations: [
      { lines: [3, 27], color: "sky", note: "허용한 상대 수에 상대별 순간 허용량을 곱하면 한 채널의 수신함 용량이 나온다." },
      { lines: [30, 33], color: "emerald", note: "프로그램은 보낸 사람의 공개 키와 복호화를 마친 데이터를 함께 받는다." },
      { lines: [36, 48], color: "rose", note: "네 칸이 찬 상태에서 다섯 번째를 넣으면 Unreliable::Rejected가 나온다." },
    ],
  },
  "delivery-path": {
    path: "p2p/src/authenticated/router · lookup peer actor",
    code: delivery,
    lang: "rust",
    highlight: [3, 47],
    desc: "Alice의 라우터가 요청을 받은 뒤 연결된 중계 경로를 찾는다. Bob 쪽은 채널과 수신 한도를 확인하고 빈자리를 기다리지 않고 수신함에 넣기를 시도한다.",
    annotations: [
      { lines: [3, 16], color: "amber", note: "라우터를 시작하기 전에도 Ok가 나올 수 있다. 시작한 뒤에는 크기가 정해진 대기열에 넣는다." },
      { lines: [20, 23], color: "rose", note: "연결된 상대의 중계 대기열에 넣은 결과는 처음 호출한 쪽에 원격 수신 확인으로 돌아가지 않는다." },
      { lines: [28, 47], color: "emerald", note: "Bob은 메시지를 읽고 채널과 상대별 한도를 확인한 뒤 프로그램의 수신함에 넣기를 시도한다." },
    ],
  },
};
