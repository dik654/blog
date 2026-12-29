import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { inspection } from "../../../../../content/book-toc/flow/tee/inspection.ts";

export const ROLES: ShortExplainerSpec = {
  id: "te04-roles",
  tag: "담당과 자료",
  question: "보고서를 받으면 누가 판단할까?",
  scenes: [
    {
      label: "증명자",
      title: "실행 중인 급여 앱이 어떤 환경인지 보고한다",
      subtitle: "7f3a는 이번 요청에 붙인 예시 값이다",
      diagram: inspection([["확인 요청", "7f3a"], ["증명자", "환경 측정"], ["증거", "측정값과 7f3a"], ["검증자", "자료 수신"]]),
      takeaway: "**증명자**가 이번 요청과 측정값을 묶어 보고한다",
      narration: "확인 요청에 붙은 값은 7f3a다. 증명자는 급여 앱이 실행 중인 환경의 측정값과 이 값을 함께 담은 증거를 검증자에게 보낸다.",
      mentions: ["확인 요청", "증명자", "증거", "검증자"],
    },
    {
      label: "검증자",
      title: "보고서가 기준을 충족하는지 평가한다",
      subtitle: "제조사가 보증한 내용과 허용 목록의 차이",
      diagram: inspection([["검증자", "증거 수신"], ["보증 자료", "서명 키 확인"], ["기준값", "허용한 이미지"], ["증명 결과", "조건 충족"]]),
      takeaway: "**보증 자료**와 기준값은 쓰임이 다르다",
      narration: "검증자는 보증 자료로 보고서에 서명한 키의 근거를 살핀다. 실행 이미지의 측정값은 미리 정한 기준값과 대조한다. 다른 조건도 맞으면 증명 결과에 충족했다고 적는다.",
      mentions: ["검증자", "보증 자료", "기준값", "증명 결과"],
    },
    {
      label: "지급 주체",
      title: "증명 결과를 업무 정책에 대입한다",
      subtitle: "허용하지 않은 지역에서 온 요청의 예",
      diagram: inspection([["증명 결과", "조건 충족"], ["지급 주체", "업무 정책 적용"], ["실행 지역", "허용 범위 밖"], ["급여 키", "지급 거부"]]),
      takeaway: "**실행 지역**이 맞지 않으면 지급을 거부한다",
      narration: "증명 결과를 받은 지급 주체는 업무 정책도 적용한다. 이 예에서는 실행 지역이 허용 범위 밖이라 급여 키를 지급하지 않는다.",
      mentions: ["증명 결과", "지급 주체", "실행 지역", "급여 키"],
    },
  ],
};

export const REPORTS: ShortExplainerSpec = {
  id: "te04-reports",
  tag: "보고서 읽기",
  question: "두 제조사에서 같은 질문을 한다면?",
  scenes: [
    {
      label: "실행 대상",
      title: "보고서에서 프로그램의 측정값을 찾는다",
      subtitle: "AMD SEV-SNP를 쓰는 급여 앱의 예",
      diagram: inspection([["SNP 보고서", "원문 보관"], ["시작 측정값", "실행 당시"], ["기준값", "허용한 이미지"], ["실행 대상", "일치"]]),
      takeaway: "**시작 측정값**을 허용한 이미지와 대조한다",
      narration: "SNP 보고서에서 시작 측정값을 찾는다. 사전에 등록한 기준값과 일치하는지 확인해 실행 대상을 구분한다.",
      mentions: ["SNP 보고서", "시작 측정값", "기준값", "실행 대상"],
    },
    {
      label: "플랫폼",
      title: "같은 프로그램이라도 플랫폼 조건을 확인한다",
      subtitle: "이번에는 Intel 계열의 예다",
      diagram: inspection([["Intel 보고서", "보안 버전"], ["최소 버전", "기준 충족"], ["보조 자료", "기한 만료"], ["자동 승인", "보류"]]),
      takeaway: "**보조 자료**가 만료되면 자동 승인을 보류한다",
      narration: "Intel 보고서에 적힌 보안 버전이 최소 버전 이상이다. 그래도 보조 자료의 기한이 지났다면 자동 승인을 보류하고 갱신 여부를 확인한다.",
      mentions: ["Intel 보고서", "최소 버전", "보조 자료", "자동 승인"],
    },
    {
      label: "요청 연결",
      title: "이번 요청을 확인할 항목이 비어 있다",
      subtitle: "필요한 항목이 누락된 예",
      diagram: inspection([["보고서 원문", "요청값 없음"], ["공통 결과", "누락"], ["판정 기록", "해석기 버전"], ["자동 승인", "보류"]]),
      takeaway: "**공통 결과**에 누락을 그대로 기록한다",
      narration: "보고서 원문에 이번 요청을 확인할 값이 없다. 공통 결과에 누락이라고 적고 판정 기록에 해석기 버전도 남긴다. 자동 승인은 보류한다.",
      mentions: ["보고서 원문", "공통 결과", "판정 기록", "자동 승인"],
    },
  ],
};
