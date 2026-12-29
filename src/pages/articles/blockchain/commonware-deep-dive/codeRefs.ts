import type { CodeRef } from "@/components/code/types";
import wiringRaw from "./codebase/commonware/examples/bridge/src/bin/validator_wiring.rs?raw";
import proposeRaw from "./codebase/commonware/examples/bridge/src/application/propose.rs?raw";
import verifyReportRaw from "./codebase/commonware/examples/bridge/src/application/verify_report.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "bridge-wiring": {
    path: "examples/bridge/src/bin/validator.rs — runtime·network·application·Simplex wiring",
    lang: "rust",
    code: wiringRaw,
    highlight: [4, 49],
    desc: "하나의 Runtime Context에서 인덱서 연결과 인증 P2P, 세 합의 채널과 애플리케이션 수신함, Simplex 엔진을 연결한다.",
    annotations: [
      { lines: [4, 10], color: "sky", note: "인덱서는 P2P 합의 채널과 구별되는 별도 암호화 스트림으로 연결한다." },
      { lines: [12, 19], color: "emerald", note: "인증 P2P는 투표와 인증서, 자료 요청 처리기의 메시지를 서로 다른 채널로 나눠 보낸다." },
      { lines: [21, 39], color: "amber", note: "애플리케이션의 수신함 하나를 Simplex의 propose와 relay, report에 연결한다." },
      { lines: [41, 49], color: "violet", note: "네트워크와 엔진을 시작하면 애플리케이션의 실행 주체인 액터가 수신함을 계속 확인한다." },
    ],
  },
  "bridge-propose": {
    path: "examples/bridge/src/application/actor.rs — Message::Propose excerpt",
    lang: "rust",
    code: proposeRaw,
    highlight: [4, 34],
    desc: "애플리케이션은 인덱서에 블록 원문을 먼저 보관한다. Success(true)를 받아야 요약값을 Simplex에 돌려준다.",
    annotations: [
      { lines: [4, 8], color: "sky", note: "코드에서 허용하는 Random 블록 하나를 따라간다. 화면에 나오는 42는 설명용으로 가정한 값이다." },
      { lines: [10, 18], color: "emerald", note: "합의에 넘길 요약값을 계산한다. 블록 원문은 PutBlock 메시지로 인덱서에 보낸다." },
      { lines: [20, 31], color: "amber", note: "인덱서가 false로 응답하면 이번 제안은 여기서 멈춘다." },
      { lines: [33, 34], color: "violet", note: "저장을 확인한 뒤에만 합의 응답 채널로 요약값을 보낸다." },
    ],
  },
  "bridge-verify-report": {
    path: "examples/bridge/src/application/actor.rs — Message::Verify·Finalization excerpt",
    lang: "rust",
    code: verifyReportRaw,
    highlight: [4, 50],
    desc: "인덱서에서 블록 원문을 다시 읽어 요약값을 검증하고 Simplex의 최종 확정은 PutFinalization으로 따로 기록한다.",
    annotations: [
      { lines: [4, 20], color: "sky", note: "GetBlock이 블록을 돌려주지 못하면 애플리케이션은 검증 결과로 false를 반환한다." },
      { lines: [22, 35], color: "emerald", note: "Random 블록은 원문이 있으면 true를 반환한다. Bridge 블록은 외부 네트워크의 인증서를 검증한다." },
      { lines: [38, 50], color: "violet", note: "인덱서에 최종 확정 인증서를 기록할 때는 블록 저장 때와 다른 메시지를 보내고 별도 응답을 받는다." },
    ],
  },
};
