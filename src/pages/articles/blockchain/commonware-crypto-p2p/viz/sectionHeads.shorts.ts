import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// bob-receipt
export const RECEIPT: ShortExplainerSpec = {
  id: "cw-p2p-inbox", tag: "수신", question: "Bob의 프로그램이 언제 m7을 얻을까?",
  scenes: hardwareScenes(["Bob의 노드", "m7 도착"], [
    ["채널 확인", "7번", "등록한 7번 채널로 온 메시지다", "채널 확인을 마쳤다. Bob은 Alice에게 적용되는 7번 채널의 수신 한도도 확인한다."],
    ["수신함", "한 칸에 m7", "수신함에 여유가 있어 m7이 들어간다", "지금은 빈자리가 있다. 수신함에 m7을 넣고 Bob의 프로그램이 꺼낼 때까지 기다린다."],
    ["수신 함수", "공개 키와 m7", "수신 함수가 두 값을 함께 돌려준다", "Bob의 수신 함수가 Alice의 공개 키와 m7을 돌려줬다. 이때 Bob 쪽 수신을 확인할 수 있다. 저장 여부는 따로 본다."],
  ]),
};

// evidence
export const CODE: ShortExplainerSpec = {
  id: "cw-p2p-evidence", tag: "구현 근거", question: "m7을 받은 기록은 어느 코드에서 확인할까?",
  scenes: hardwareScenes(["Commonware", "v2026.9.0"], [
    ["상대 확인", "Syn부터 Ack까지", "상대 확인을 마치면 연결을 쓸 수 있다", "두 노드는 Syn부터 Ack까지 메시지를 주고받는다. 상대 확인을 마친 단계에서는 아직 m7을 보내지 않았다."],
    ["전송 요청", "Feedback", "전송 요청의 결과는 Alice 쪽에서 나온다", "전송 요청을 처리하는 코드에서 Feedback을 읽는다. 어떤 경우에 Ok가 나오는지 살핀다."],
    ["수신 기록", "Receiver", "수신 기록은 Bob 쪽에서 확인한다", "Receiver가 보낸 사람의 공개 키와 데이터를 함께 돌려주는 곳이 Bob의 수신 기록을 확인할 지점이다."],
  ]),
};

// self-check
export const CHECK: ShortExplainerSpec = {
  id: "cw-p2p-check", tag: "복습", question: "전송 요청이 접수되면 네 칸에 꼭 들어갈까?",
  scenes: hardwareScenes(["보낸 메시지", "m7"], [
    ["Alice 쪽", "요청 접수", "Alice 쪽에서 요청 접수를 마쳤다", "이제 Bob에게 보낼 차례다. Alice 쪽에서 확인한 결과로는 Bob에게 빈자리가 있는지 알 수 없다."],
    ["Bob의 수신함", "네 칸 모두 참", "Bob의 수신함이 이미 찼다", "두 상대에게 두 건씩 허용하는 예다. Bob의 수신함에서 아무것도 꺼내지 않아 네 건이 남았다."],
    ["새로 온 m7", "다섯 번째", "새로 온 m7만 들어가지 못한다", "다섯 번째인 m7은 들어가지 못했다. 앞의 네 건은 그대로 남아 있으므로 Bob이 읽을 수 있다."],
  ]),
};

// return-map
export const NEXT: ShortExplainerSpec = {
  id: "cw-p2p-next", tag: "수신 이후", question: "Bob이 받은 사실을 Alice도 알 수 있을까?",
  scenes: hardwareScenes(["전송 요청", "7번 채널"], [
    ["Bob의 수신", "Alice와 m7", "Bob의 수신 여부는 반환값으로 확인한다", "수신 함수가 보낸 사람의 공개 키와 m7을 돌려주면 Bob의 수신을 확인할 수 있다."],
    ["프로그램 처리", "승인과 저장", "승인과 저장에는 별도의 확인이 필요하다", "프로그램 처리 단계에서 권한과 메시지 형식을 살피고 승인과 저장이 끝났는지 확인한다."],
    ["별도 응답", "작업 번호", "별도 응답으로 작업 결과를 알린다", "Alice가 결과를 알아야 한다면 Bob이 작업 번호를 넣어 별도 응답을 보낸다. 이때도 중복과 시간 초과를 처리해야 한다."],
  ]),
};
