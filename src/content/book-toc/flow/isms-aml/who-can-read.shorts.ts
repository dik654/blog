import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const ACCESS_CHAPTER = {
  id: "review-who-can-read", tag: "2장 접근", question: "로그인하면 다 볼 수 있을까?",
  scenes: trace("조회 요청", "고객 주소", {
    title: "로그인은 성공했다", subtitle: "고객 주소를 읽을 권한은 따로 본다",
    compare: ["고객 자료실", "로그인", "성공", "주소 조회", "확인 전"],
    takeaway: "**조회 요청** 한 건에서 사용자와 허용한 일을 구별한다.",
    narration: "직원이 로그인해 자료실에 들어왔다. 고객 주소를 열려는 순간에는 이 직원에게 그 자료를 볼 권한이 있는지도 살펴야 한다.",
    mentions: ["조회 요청"],
  }, [
    {
      target: "isms-aml/isms-auth-management", node: ["계정 확인", "로그인 기록", "사용자 계정"],
      title: "로그인한 계정은 누구 것일까?", subtitle: "발급한 때와 현재 상태를 대조한다",
      compare: ["언제의 상태인가", "발급 당일", "재직", "오늘", "부서 이동"],
      takeaway: "**사용자 계정**을 발급한 뒤에도 소속과 상태는 바뀐다.",
      narration: "고객 상담을 맡아서 계정을 받았던 직원이 부서를 옮겼다. 계정 소유자와 변경 이력을 살펴 지금도 어떤 일을 맡는지 확인한다.",
      mentions: ["사용자 계정"],
    },
    {
      target: "isms-aml/isms-access-control", node: ["조회 권한", "사용자 계정", "허용한 조회"],
      title: "주문 번호만 읽을 수 있게 한다", subtitle: "필요한 자료와 허용 범위를 맞춘다",
      compare: ["같은 직원의 두 요청", "주문 번호", "조회 허용", "배송 주소", "조회 제한"],
      takeaway: "직원이 맡은 일에 맞춰 **조회 권한**을 정한다.",
      narration: "새 부서에서는 주문 번호만 확인하면 된다. 자료실에 접속할 수 있는지와 고객 주소까지 읽을 수 있는지를 따로 확인한다.",
      mentions: ["조회 권한"],
    },
    {
      target: "isms-aml/sender-bound-tokens-dpop-mtls", node: ["요청자 확인", "허용한 조회", "요청자 증명"],
      title: "요청을 보낸 쪽을 어떻게 확인할까?", subtitle: "토큰과 요청에 쓰인 키의 관계를 본다",
      compare: ["어떤 정보를 확인하나", "토큰", "허용 범위", "요청 증명", "키의 소유"],
      takeaway: "**요청자 증명**으로 토큰에 연결한 키를 사용했는지 확인한다.",
      narration: "서비스가 요청을 보낸 프로그램의 키에 토큰을 연결한 경우를 보자. 프로그램이 그 키를 사용했다는 증거와 토큰에 적힌 권한 범위를 함께 확인한다.",
      mentions: ["요청자 증명"],
    },
  ], { path: ["1권 운영 기록", "1부 계정", "2장 접근"], origin: { x: 222, y: 99 } }),
} satisfies ShortExplainerSpec;
