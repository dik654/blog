import type { CodeRef } from "@/components/code/types";
import exchange from "./codebase/hyperliquid-python-sdk/hyperliquid/exchange.py?raw";
import signing from "./codebase/hyperliquid-python-sdk/hyperliquid/utils/signing.py?raw";
import example from "./codebase/hyperliquid-python-sdk/examples/basic_order.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  order: {path:"hyperliquid-python-sdk/hyperliquid/exchange.py",code:exchange,highlight:[140,189],lang:"python",desc:"커밋 2fdb18f에서 order()가 요청을 만들면 bulk_orders()가 자산 번호와 서명, nonce를 붙여 보낸다. 서버가 주문을 체결하는 코드는 이 파일에 없다.",annotations:[{lines:[151,161],color:"sky",note:"0.1 BTC, 50000달러, Gtc라는 요청이 OrderRequest에 들어간다."},{lines:[166,175],color:"emerald",note:"자산 이름을 번호로 바꾼 뒤 전송할 작업과 밀리초 단위 nonce를 만든다."},{lines:[177,189],color:"amber",note:"네트워크, 자산 보관 계정(vault), 만료 조건까지 서명한 뒤 API의 응답을 돌려준다. 포지션 변화는 여기서 계산하지 않는다."}]},
  wire: {path:"hyperliquid-python-sdk/hyperliquid/utils/signing.py",code:signing,highlight:[505,527],lang:"python",desc:"주문값을 전송 형식으로 바꾸는 공개 코드다. p와 s는 전송용 문자열이고 a는 자산 번호다.",annotations:[{lines:[505,516],color:"sky",note:"예시의 가격 50000과 수량 0.1은 p와 s에 넣는다. reduce_only는 별도 필드다."},{lines:[519,527],color:"emerald",note:"한 건 이상의 전송용 주문을 type=order인 작업으로 묶는다."}]},
  status: {path:"hyperliquid-python-sdk/examples/basic_order.py",code:example,highlight:[22,38],lang:"python",desc:"원본은 테스트넷에서 ETH 0.2·1100을 쓴 예제다. BTC 사례와 수치는 달라도 ok 응답, resting 확인, oid 조회, 취소 순서를 비교할 수 있다.",annotations:[{lines:[22,31],color:"sky",note:"ok 응답 안에 resting이 있는지 읽고 oid로 조회한다. ok만으로 체결 여부를 알 수는 없다."},{lines:[33,38],color:"amber",note:"아직 대기 중인 주문의 oid를 취소에 쓴다. 체결 이력은 별도로 확인한다."}]},
};
