// 장면 1 overview, 장면 2 roles-artifacts, 장면 3 freshness-binding, 장면 4 vendor-appraisal, 장면 5 release-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { inspection } from "../inspection.ts";

const zoom = { path: ["1권 신뢰", "2장 확인"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te04",
  tag: "원격 확인",
  question: "누구에게 급여 키를 줄까?",
  scenes: [
    {
      label: "요청",
      title: "급여 앱이 다른 컴퓨터에서 다시 실행된다",
      subtitle: "파일을 열기 전에 확인할 일",
      diagram: inspection([["실행 환경", "급여 앱"], ["키 요청", "파일 열기"], ["확인 요청", "이번 값 7f3a"], ["증거 제출", "측정값과 7f3a"]], zoom),
      takeaway: "지금의 **실행 환경**을 확인할 자료를 요청한다",
      narration: "급여 앱의 키 요청을 받았다. 실행 환경을 확인하려고 일회용 값을 보낸다. 이 예에서 확인 요청에 쓴 값은 7f3a다. 앱은 이 값과 측정값을 함께 보고한다.",
      mentions: ["실행 환경", "키 요청", "확인 요청", "7f3a"],
    },
    {
      label: "판정",
      title: "서명이 맞아도 업무상 허가가 필요하다",
      subtitle: "실행 환경을 평가하는 쪽과 키를 주는 쪽",
      diagram: inspection([["증명자", "환경 보고"], ["검증자", "기준과 대조"], ["평가 결과", "기준 충족"], ["지급 주체", "업무 정책 확인"]], zoom),
      takeaway: "**지급 주체**가 업무 정책을 별도로 적용한다",
      narration: "증명자가 보고서를 보낸다. 검증자는 기준과 대조한 뒤 평가 결과를 낸다. 지급 주체는 이 결과와 요청한 조직, 실행 지역을 함께 본다.",
      mentions: ["증명자", "검증자", "평가 결과", "지급 주체"],
    },
    {
      label: "수신자",
      title: "이번 자료를 보낸 앱과 키를 받을 앱을 대조한다",
      subtitle: "7f3a와 pk_W는 설명용 값이다",
      diagram: inspection([["서명된 값", "7f3a 일치"], ["앱 공개키", "pk_W"], ["TLS 연결", "같은 키 확인"], ["수신자", "검증한 앱"]], zoom),
      takeaway: "**앱 공개키**로 검증한 대상과 통신 상대를 연결한다",
      narration: "서명된 값이 이번에 발급한 7f3a와 같다. 보고서의 앱 공개키 pk_W를 TLS 연결에서도 확인하면 수신자가 검증한 앱과 같은지 판단할 수 있다.",
      mentions: ["서명된 값", "앱 공개키", "TLS 연결", "수신자"],
    },
    {
      label: "누락",
      title: "제조사 보고서에서 필요한 값이 빠졌다",
      subtitle: "같은 기준을 다른 형식의 보고서에 적용할 때",
      diagram: inspection([["보고서 원문", "항목 확인"], ["필수 항목", "값 없음"], ["공통 판정", "누락"], ["자동 지급", "보류"]], zoom),
      takeaway: "**필수 항목**이 없으면 누락으로 기록한다",
      narration: "보고서 원문에서 필수 항목을 찾을 수 없다. 제조사별 자료를 공통 판정으로 옮길 때 누락이라고 기록하고 키의 자동 지급을 보류한다.",
      mentions: ["보고서 원문", "필수 항목", "공통 판정", "자동 지급"],
    },
    {
      label: "배포",
      title: "여덟 건 중 한 건을 잘못 허용했다",
      subtitle: "보조 자료가 만료된 표본을 허용했다고 가정한다",
      diagram: inspection([["시험 표본", "8건"], ["잘못된 허용", "1건"], ["배포 기준", "0건만 허용"], ["확인 결과", "배포 중단"]], zoom),
      takeaway: "**잘못된 허용**이 한 건이라도 있으면 이전 구성으로 돌아간다",
      narration: "시험 표본 8건에서 잘못된 허용이 1건 나왔다고 하자. 배포 기준은 0건이다. 이 확인 결과에 따라 배포를 멈추고 이전 구성으로 되돌린다.",
      mentions: ["시험 표본", "잘못된 허용", "배포 기준", "확인 결과"],
    },
  ],
};
