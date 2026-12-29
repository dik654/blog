import type { CodeRef } from "@/components/code/types";
import nitro from "./codebase/arbitrum-sdk/packages/sdk/src/lib/message/ChildToParentMessageNitro.ts?raw";

export const codeRefs: Record<string, CodeRef> = {
 status: {code:nitro,"path": "arbitrum-sdk/packages/sdk/src/lib/message/ChildToParentMessageNitro.ts", "highlight": [241, 249], "lang": "typescript", "desc": "커밋 cbb96c6에서 메시지 루트의 확정과 실행 여부를 나눠 읽는다. CONFIRMED는 실행할 수 있다는 뜻이다.", "annotations": [{"lines": [241, 248], "color": "sky", "note": "가상 토큰 5개의 인출 메시지가 확정돼도 실행 전이면 CONFIRMED에 머문다. 실행한 뒤에는 EXECUTED를 확인한다."}]},
 execute: {code:nitro,"path": "arbitrum-sdk/packages/sdk/src/lib/message/ChildToParentMessageNitro.ts", "highlight": [774, 806], "lang": "typescript", "desc": "상태 확인 뒤 발신함 증명과 같은 메시지 자료를 L1에 보낸다. 네트워크 설정은 실제 배포와 대조해야 한다.", "annotations": [{"lines": [778, 790], "color": "amber", "note": "5개를 인출할 메시지의 실행 가능 여부를 검사하고 해당 네트워크의 발신함과 증명을 찾는다."}, {"lines": [792, 804], "color": "emerald", "note": "같은 position, destination, callvalue, data를 넘겨 L1 거래를 만든다. 성공 여부는 거래 영수증에서 따로 확인한다."}]},
};
