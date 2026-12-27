import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const DATA_PART = {
  id: "review-data-trace", tag: "2부 자료", question: "자료의 사본은 어디에 있을까?",
  scenes: trace("고객 자료", "사본 두 곳", {
    title: "배송 주소가 두 곳에 남았다", subtitle: "서비스 데이터와 백업 사본이 있다",
    compare: ["주소 하나의 사본", "서비스", "배송 주소", "지난주 백업", "배송 주소"],
    takeaway: "**고객 자료**를 저장한 곳을 사본까지 포함해 찾는다.",
    narration: "배송 주소가 운영 서버에 있고 지난주 백업에도 한 부가 있다. 사용하는 곳과 복구할 때만 쓰는 곳을 함께 표시한다.",
    mentions: ["고객 자료"],
  }, [
    {
      target: "protected-route", node: ["보호 경로", "배송 주소", "저장 위치"],
      title: "주소를 읽을 수 있는 곳을 찾는다", subtitle: "서비스 경로마다 적용된 제한을 본다",
      compare: ["배송할 때와 보관할 때", "조회", "배송 서비스", "저장", "고객 장부"],
      takeaway: "**저장 위치**에 따라 접근 권한과 보호 방법이 다를 수 있다.",
      narration: "배송 서비스는 주소를 읽어야 한다. 다른 서비스까지 같은 권한을 가질 필요가 있는지, 저장된 값은 어떻게 보호하는지 살펴본다.",
      mentions: ["저장 위치"],
    },
    {
      target: "return-to-service", node: ["복구 시험", "저장 위치", "복구한 사본"],
      title: "백업이 성공했다고 적혀 있다", subtitle: "주소를 다시 읽을 수 있는지 시험한다",
      compare: ["기록과 시험 결과", "백업 작업", "성공", "서비스 조회", "확인 전"],
      takeaway: "**복구한 사본**에서 주소가 정확하게 보이는지 확인한다.",
      narration: "백업 프로그램은 복사가 끝났다고 기록했다. 격리한 시험 환경에서 사본을 열고 필요한 자료와 권한 설정을 정상적으로 읽을 수 있는지 확인한다.",
      mentions: ["복구한 사본"],
    },
    {
      target: "privacy-promise", node: ["보관 기한", "복구한 사본", "보관 근거"],
      title: "배송이 끝난 주소는 어떻게 할까?", subtitle: "보관할 근거가 남아 있는지 확인한다",
      compare: ["어제 달라진 상태", "지난주", "배송 중", "오늘", "배송 완료"],
      takeaway: "복구로 되살아난 주소에도 같은 **보관 근거**를 확인한다.",
      narration: "사본을 만든 날에는 주소가 필요했지만 지금은 사정이 다를 수 있다. 이용 목적과 별도 보관 근거를 확인한 뒤 복구한 사본에도 처리 결과를 반영한다.",
      mentions: ["보관 근거"],
    },
  ], { path: ["1권 운영 기록", "2부 자료"], origin: { x: 222, y: 99 } }),
} satisfies ShortExplainerSpec;
