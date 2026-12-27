import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const ROUTE_CHAPTER = {
  id: "review-protected-route", tag: "3장 자료 경로", question: "주소가 어느 서버를 거쳤을까?",
  scenes: trace("배송 주소", "배송 한 건", {
    title: "배송에 필요한 자료를 고른다", subtitle: "자료가 오가는 곳부터 표시한다",
    compare: ["어떤 자료를 찾나", "주문", "상품과 수량", "배송", "주소와 연락처"],
    takeaway: "**배송 주소**를 읽은 서비스와 저장한 곳을 찾는다.",
    narration: "주문을 받은 곳과 물건을 보낼 곳은 서로 다른 정보를 쓴다. 고객의 주소가 어디서 어디로 전달됐는지 경로 하나를 그려 보자.",
    mentions: ["배송 주소"],
  }, [
    {
      target: "isms-aml/isms-security-infra", node: ["구간 확인", "배송 주소", "허용한 경로"],
      title: "정한 경로로 자료가 갔을까?", subtitle: "허용한 통신과 실제 통신을 비교한다",
      compare: ["설정과 관찰", "통신 정책", "배송 서버", "실제 기록", "배송 서버"],
      takeaway: "**허용한 경로**와 관찰한 경로를 나란히 놓는다.",
      narration: "규칙에서 배송 서버까지 통신을 허용한 사실을 찾았다. 어느 서비스가 실제로 그 서버와 통신했는지는 같은 시간대의 운영 기록에서 확인한다.",
      mentions: ["허용한 경로"],
    },
    {
      target: "isms-aml/isms-dev-security", node: ["배포 점검", "허용한 경로", "배포한 버전"],
      title: "검토한 코드가 실행됐을까?", subtitle: "검토한 변경과 배포한 결과를 연결한다",
      compare: ["어느 버전인가", "검토 기록", "버전 7", "실행 기록", "버전 7"],
      takeaway: "실제로 **배포한 버전**을 알아야 검토 결과를 뒷받침할 수 있다.",
      narration: "주소를 다루는 코드를 바꾸고 시험했다. 검토한 변경이 어느 빌드에 들어갔는지 찾은 뒤 운영 서버에서 실행한 결과물의 식별자와 대조한다.",
      mentions: ["배포한 버전"],
    },
    {
      target: "isms-aml/isms-encryption", node: ["저장 보호", "배포한 버전", "열람 권한"],
      title: "저장된 주소를 누가 읽을까?", subtitle: "저장 형태와 키 사용 권한을 구별한다",
      compare: ["서로 다른 점검", "저장한 값", "보호 여부", "사용 권한", "승인 이력"],
      takeaway: "보호한 자료를 읽는 데 필요한 **열람 권한**까지 확인한다.",
      narration: "주소를 보호해 저장하는 서비스가 있다고 하자. 주소를 다시 읽을 필요가 있는 처리와 그때 키 사용을 허용한 기록을 함께 살펴본다.",
      mentions: ["열람 권한"],
    },
  ], { path: ["1권 운영 기록", "2부 자료", "3장 자료 경로"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
