import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { Fragment, type ReactNode } from "react";
import HanulCaseBranchViz from "./aml-compliance/viz/HanulCaseBranchViz";
import ProportionalBranchViz from "./aml-rba-deep/viz/ProportionalBranchViz";
import ResidualExposureViz from "./aml-rba-deep/viz/ResidualExposureViz";
import FilingStateViz from "./aml-str-reporting/viz/FilingStateViz";
import OwnershipChainViz from "./aml-cdd-deep/viz/OwnershipChainViz";
import TravelRuleChannelViz from "./aml-cdd-deep/viz/TravelRuleChannelViz";

type ArticleKey =
  | "aml-compliance"
  | "aml-cdd-deep"
  | "aml-rba-deep"
  | "aml-str-reporting";

type Row = readonly [string, string, string];
type Citation = {
  id: string;
  title: string;
  href: string;
  problem: string;
  contribution: string;
  assumptions: string;
  scope: string;
  notClaim: string;
};

type Config = {
  key: ArticleKey;
  eyebrow: string;
  title: string;
  lead: string;
  boundary: string;
  firstId: string;
  firstTitle: string;
  firstBody: readonly string[];
  secondId: string;
  secondTitle: string;
  secondBody: readonly string[];
  /** 선택: secondBody의 해당 문단 바로 앞에 넣을 Viz. 없으면 기존 렌더와 같습니다. */
  secondBodyViz?: { beforeParagraph: number; node: ReactNode };
  /** 선택: ExplainedFormula 바로 앞에 넣을 Viz. 없으면 기존 렌더와 같습니다. */
  formulaViz?: ReactNode;
  releaseId: string;
  releaseTitle: string;
  releaseSummary: string;
  stages: readonly Row[];
  controls: readonly Row[];
  failures: readonly Row[];
  question: string;
  idea: string;
  formula: string;
  annotatedFormula: string;
  operations: readonly { expression: string; annotation: string | readonly string[] }[];
  terms: readonly { symbol: string; name: string; description: string }[];
  assumptions: readonly string[];
  interpretation: string;
  citations: readonly Citation[];
};

const KOFIU_CDD = "https://www.kofiu.go.kr/kor/policy/amls05.do";
const KOFIU_STR = "https://www.kofiu.go.kr/kor/policy/amls03.do";
const KOFIU_LAWS = "https://www.kofiu.go.kr/kor/law/law.do";
const FATF_RECOMMENDATIONS =
  "https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html";
const FATF_RBA =
  "https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Risk-based-approach-banking-sector.html";
const FATF_DIGITAL_ID =
  "https://www.fatf-gafi.org/content/dam/fatf-gafi/guidance/Guidance-on-Digital-Identity.pdf.coredownload.pdf";
const FSC_TRAVEL_RULE = "https://www.fsc.go.kr/po010102/77579";
const FSC_VASP_2026 = "https://www.fsc.go.kr/no010101/87499";

const CONFIG: Record<ArticleKey, Config> = {
  "aml-compliance": {
    key: "aml-compliance",
    eyebrow: "자금세탁방지 업무의 역할과 기록",
    title: "거래처가 한 곳에서 세 곳으로 늘었다",
    lead: "한울무역이 대금을 보낼 곳이 지난달 한 곳에서 이번 달 세 곳으로 늘었다. 창구에서 받은 자료만으로 설명되지 않는 거래는 누가 어떻게 확인할까?",
    boundary: "한울무역은 설명을 위한 가상의 법인이다. 가상자산사업자를 비롯해 자금세탁방지 의무를 지는 기관에서는 어떤 자료를 넘겨받아 누가 무엇을 판단할까? 여기서는 모의 자료로 역할과 기록의 차이를 살핀다. 실제 의무는 적용되는 법령과 거래 조건을 확인해야 한다.",
    firstId: "aml-control-system",
    firstTitle: "고객이 준 자료와 담당자가 확인한 사실을 나눈다",
    firstBody: [
      "한울무역은 주로 국내에서 급여와 매입 대금을 지급하며 월 거래 규모가 5천만 원 안팎이라고 설명했다. 고객확인(CDD)을 맡은 직원은 법인의 신원과 실제소유자, 거래 목적을 확인한다. 위험에 맞춰 자금 출처 등 필요한 자료를 더 확인하는 절차를 강화된 고객확인(EDD)이라 한다.",
      "이번 달에는 새 해외 거래처로 대금을 여러 차례 보냈다. 창구에서 청구서를 두 장 받았다면 어느 거래처의 자료인지 적고, 나머지 한 곳에 관해 어떤 질문이 남았는지 기록한다. 검토 담당자는 그때의 고객 정보와 원거래를 대조한다.",
      "자금세탁방지(AML)와 테러자금조달금지(CFT) 업무에서 이사회는 감수할 위험의 범위와 필요한 자원을 검토한다. 준법 담당자는 내부 기준과 보고 체계를 관리한다. 검토 담당자는 근거를 정리해 보고 책임자에게 전달한다. 감사 담당자는 표본을 골라 이 절차가 실제로 지켜졌는지 독립적으로 확인한다.",
    ],
    secondId: "cdd-monitor-str",
    secondTitle: "경보를 검토하고 보고 여부와 거래 조치를 따로 정한다",
    secondBody: [
      "거래 번호로 경보를 열어 어떤 규칙이 어느 거래에 반응했는지 찾는다. 한울무역이 새 거래처와 맺은 계약, 청구서, 실제 수취인과 자금 출처, 연결된 거래를 대조한다. 몇 차례에 나눠 보냈다는 사실만으로 결론을 내리기 어렵다.",
      "근거를 검토한 결과 설명이 충분하면 그 이유와 확인한 자료, 검토자를 기록한다. 법에서 정한 의심의 합당한 근거가 있는 등 보고 요건에 해당하면 금융정보분석원에 지체 없이 의심거래보고(STR)를 한다. 보고 관련 정보는 권한이 있는 업무 담당자에게만 제공한다.",
      "거래 보류나 동결, 고객 관계 종료는 각 조치의 근거와 권한을 확인해 결정한다. 의심거래보고로 범죄가 확정되는 것도 아니다. 자동으로 보고와 동결을 한꺼번에 실행하는 프로그램이라면 잘못 울린 경보 하나로 고객에게 불이익을 줄 수 있다.",
      "검토 당시의 고객 정보, 거래 번호, 규칙과 모델의 판, 경보와 검토 번호, 결정자와 결정 시각, 접수 결과를 잇는다. 같은 사람이 나중에 고객 정보를 고쳤더라도 그때 무엇을 근거로 판단했는지 확인할 수 있어야 한다.",
    ],
    secondBodyViz: { beforeParagraph: 0, node: <HanulCaseBranchViz /> },
    releaseId: "aml-release",
    releaseTitle: "규칙을 바꾸기 전에 실패한 경우를 시험한다",
    releaseSummary: "외부로 연결하지 않은 시험 환경에서 한 번에 한 조건만 바꾼다. 적용 법령과 시행일을 확인한 뒤 내부 정책, 규칙과 모델의 판, 시험 자료와 승인자, 제한 적용 범위, 직전 절차를 기록한다. 프로그램을 되돌릴 때에도 이미 접수된 보고를 다시 보내지 않도록 외부 처리 결과와 대조한다.",
    stages: [
      ["접수", "고객 자료", "법인이 설명한 영업 내용과 예상 거래를 기록한다."],
      ["비교", "거래 경보", "어떤 거래가 이전 기록과 다른지 찾는다."],
      ["검토", "판단 근거", "고객의 설명과 자료를 맞추고 남은 의문을 적는다."],
      ["결정", "처리 내역", "보고 여부를 판단하고 제출한 경우 접수 결과를 확인한다."],
    ],
    controls: [
      ["고객확인", "누가 무엇을 위해 거래할까?", "신원과 실제소유자, 목적과 자금 출처를 필요한 범위에서 확인한다."],
      ["위험 평가", "어디에 주의를 더 기울일까?", "위험기반접근법(RBA)에 따라 고객과 상품, 채널과 지역의 위험 및 이를 줄일 대책을 검토한다."],
      ["거래 점검", "무엇이 달라졌나?", "예상과 다른 거래가 있으면 거래 기록과 경보를 검토할 담당자에게 연결한다."],
      ["보고 검토", "어떤 이유로 판단했나?", "근거를 확인하고 결정한 이유와 참고 자료를 기록한다. 보고했다면 접수 결과까지 남긴다."],
    ],
    failures: [
      ["고객을 확인할 수 없다", "확인을 마친 것으로 처리하지 않는다. 담당자가 거래 거절이나 관계 종료, 보고 검토 등 필요한 절차를 확인한다.", "확인 실패 사유"],
      ["예전 규칙이 적용된다", "거래 당시 적용할 판을 찾아 다시 비교한다. 잘못 처리된 범위와 책임자를 기록한다.", "규칙의 판"],
      ["점수만으로 제출한다", "필요한 검토 절차를 건너뛰고 시험용 제출이 나가지 않는지 확인한다.", "권한과 전송 기록"],
      ["접수 뒤 응답이 끊긴다", "먼저 접수 여부를 확인한다. 같은 건이 중복 제출되지 않았는지 비교한다.", "제출 번호"],
      ["고객 안내에 보고 내역이 섞인다", "안내문에서 비밀 정보가 드러나지 않게 차단하고 접근 권한과 열람 내역을 확인한다.", "열람 기록"],
      ["경보가 여덟 배 늘어난다", "같은 집단에서 놓친 위험 거래와 경보의 정밀도, 대기 시간, 필요 인력과 고객 불편을 거래 유형별로 비교한다.", "전후 비교"],
    ],
    question: "고객을 확인했어도 기록을 보호하지 못한다면 절차를 바꿔도 될까?",
    idea: "이 예에서 새 절차를 일부 업무에 적용하려면 네 조건을 모두 충족해야 한다. 각 조건이 확인되면 1, 확인되지 않으면 0으로 둔다.",
    formula: "A=C\\land M\\land D\\land G",
    annotatedFormula: "\\begin{aligned}A&=\\underbrace{C}_{\\text{고객확인}}\\land\\underbrace{M}_{\\text{거래 점검}}\\\\[3pt]&\\quad\\land\\underbrace{D}_{\\text{검토와 보고}}\\land\\underbrace{G}_{\\text{관리}}\\end{aligned}",
    operations: [
      {"expression": "C\\land M\\land D\\land G", "annotation": "한 가지라도 빠지면 새 절차의 적용을 보류한다."},
      {"expression": "1\\land1\\land1\\land0=0", "annotation": "기록을 보호하지 못하면 마지막 조건을 충족하지 못한다."},
    ],
    terms: [
      {"symbol": "C", "name": "고객확인", "description": "확인할 수 없는 정보를 그대로 승인하지 않는다."},
      {"symbol": "M", "name": "거래 점검", "description": "예상과 다른 거래를 근거 기록까지 추적할 수 있다."},
      {"symbol": "D", "name": "검토와 보고", "description": "권한 있는 담당자가 근거를 검토하고 보고 결과를 확인한다."},
      {"symbol": "G", "name": "관리", "description": "보고의 비밀을 지키고 절차를 독립적으로 검증하며 오류가 나면 복구할 수 있다."},
      {"symbol": "A", "name": "제한 적용", "description": "내부 시험을 통과해 제한된 범위에서 적용할 수 있다."},
    ],
    assumptions: [
      "같은 고객과 거래 기록으로 비교하고 외부 보고와 고객 알림은 모의 응답으로만 시험한다.",
      "각 조건은 내부 시험의 예다. 보고 의무를 정하는 법적 기준은 별도로 확인한다.",
    ],
    interpretation: "고객확인과 거래 점검, 보고 절차를 통과해도 승인받지 않은 사람이 보고 자료를 보았다면 G가 0이다. A도 0이므로 권한을 바로잡고 재시험한다.",
    citations: [
      {
        id: "paper-fatf-recommendations-aml",
        title: "국제자금세탁방지기구 권고사항",
        href: FATF_RECOMMENDATIONS,
        problem: "자금세탁과 테러자금조달을 막기 위한 조치와 감독을 위험에 맞춰 정한다.",
        contribution: "위험기반접근법, 고객확인, 기록 보관, 의심거래보고와 감독에 관한 국제 기준을 제공한다.",
        assumptions: "공식 원문을 확인하고 국내에서는 적용되는 법령과 감독 규정을 함께 검토한다.",
        scope: "국제자금세탁방지기구가 정한 권고사항의 범위를 확인한다.",
        notClaim: "모든 기관에 하나의 점수나 조직 구조, 처리 절차를 지정하지 않는다.",
      },
      {
        id: "paper-kofiu-aml-laws",
        title: "KoFIU · 자금세탁방지 관련 법령 체계",
        href: KOFIU_LAWS,
        problem: "우리나라에서 적용할 자금세탁방지 의무의 근거를 찾는다.",
        contribution: "관련 법률과 시행령, 규정을 확인할 수 있다.",
        assumptions: "해당 기관과 상품, 거래 시점에 맞는 조문과 해석을 확인한다.",
        scope: "국내 자금세탁방지 관련 법령의 체계를 안내한다.",
        notClaim: "실제 사건에서는 적용할 법령과 구체적인 사실관계를 검토해야 한다.",
      },
    ],
  },
  "aml-cdd-deep": {
    key: "aml-cdd-deep",
    eyebrow: "법인 고객과 실제소유자",
    title: "한울무역을 대신해 누가 어떤 거래를 맡길 수 있을까?",
    lead: "한울무역이 매입처를 늘렸다고 한다. 회사 이름과 신청인의 권한을 어떻게 확인하고, 새 거래처에 보낸 돈이 매입 대금인지 어떻게 알아볼까?",
    boundary: "고객확인(CDD)은 고객이 알려 준 내용을 자료와 대조하는 일에서 출발한다. 법인 고객이라면 법인의 존재와 대리인의 권한, 실제로 소유하거나 지배하는 사람을 구별한다. 거래가 이어지면 새 기록을 그때까지 알고 있던 내용과 비교한다.",
    firstId: "identity-beneficial-owner",
    firstTitle: "등기 자료와 주주 명부는 서로 다른 질문에 답한다",
    firstBody: [
      "한울무역의 이름과 등록번호는 신청서에 적혀 있다. 담당자는 등기 자료의 번호와 일치하는지 보고 신청한 사람의 신원과 위임 범위를 확인한다. 위임장에 거래 내역을 볼 권한만 있다면 거래 지시까지 맡았는지 따로 확인해야 한다.",
      "회사를 대표할 수 있는 사람과 그 회사를 지배하는 사람이 다를 수 있다. 한울무역 주주 명부에 법인 A가 있으면 법인 A의 주주를 확인한다. 두 자료에서 어느 날의 지분을 보고 있는지 확인하고 발급처와 확인한 사람을 남긴다.",
      "국내에서 일반 법인의 실제소유자를 확인할 때는 원칙적으로 지분이 25퍼센트 이상인 사람부터 찾는다. 이 단계에서 확인하기 어려우면 관련 규정에 따라 최다 출자자나 주요 임원을 선임할 권한이 있는 사람 등 실질적으로 지배하는 사람을 살핀다. 그래도 확인할 수 없을 때 대표자를 확인한다. 적용 대상과 예외도 해당 거래 시점의 규정에서 확인한다.",
    ],
    secondId: "risk-refresh-edd",
    secondTitle: "두 장의 청구서로 어디까지 확인할 수 있을까?",
    secondBody: [
      "한울무역은 국내에서 급여와 매입 대금으로 매달 5천만 원을 지급할 계획이라고 밝혔다. 이번 매입 대금을 마련한 계좌와 그 돈이 들어온 경위를 보면 해당 거래의 자금 출처를 조사할 수 있다. 고객이 그동안 재산을 형성한 과정은 더 긴 기간의 사업 수익과 자산 변동 자료에서 살핀다.",
      "송금 기록에 새 거래처 세 곳이 있는데 청구서는 두 장이다. 두 장의 상호와 금액, 날짜가 실제 송금과 일치한다면 남은 질문은 세 번째 송금의 목적이다. 다음 날 추가 청구서가 들어오면 받은 시각과 대조 결과를 기록한다. 전날의 검토 기록도 당시 알 수 있던 내용대로 남긴다.",
      "소유 관계가 바뀌거나 이전 자료를 신뢰하기 어려워지면 다음 정기 점검 전에 다시 확인한다. 위험이 높으면 강화된 고객확인(EDD)을 적용해 거래 목적과 자금 출처를 더 확인하고, 추가 승인과 거래 점검의 범위를 정한다. 서류를 더 받았을 때는 어떤 의문을 풀었는지 기록한다.",
      "가상자산사업자(VASP) 사이의 이전에서는 자산이 이동한 주소와 당사자 정보를 별개로 관리한다. 정보 제공 의무인 트래블룰을 적용하는 거래라면 송금인과 수취인 정보, 상대 사업자가 정보를 받았다는 기록을 같은 이전 건에 연결한다. 아래 예시는 두 기록을 맞추는 방법을 보여 준다.",
      "2022년 제도 시행 당시의 안내와 2026년 8월 시행령 개정안 의결 자료는 서로 다른 시점을 다룬다. 후자는 금액 기준 폐지 등 변경 사항과 항목별 시행 시점을 설명한다. 실제 이전에는 그날 효력이 있는 조문과 감독 규정을 적용한다.",
    ],
    secondBodyViz: { beforeParagraph: 3, node: <TravelRuleChannelViz /> },
    formulaViz: <OwnershipChainViz />,
    releaseId: "cdd-release",
    releaseTitle: "확인하지 못한 고객을 그대로 통과시키는지 시험한다",
    releaseSummary: "고객이 정보 제공을 거부해 고객확인을 할 수 없으면 신규 거래를 거절하고 이미 맺은 거래관계는 종료하며, 의심거래보고 여부도 검토한다. 절차를 바꾸기 전에 이런 사례와 오래된 자료, 실제소유자 오인, 강화된 확인 누락 사례를 기존 절차와 새 절차로 각각 처리해 본다. 검토자와 적용 기준을 기록하고 잘못 접수한 건이 있으면 적용을 멈춰 원인을 고친다.",
    stages: [
      ["신청", "누가 왔을까?", "한울무역을 대신해 신청한 사람의 신원을 확인한다."],
      ["권한", "무엇을 맡겼을까?", "등기와 위임장으로 허용 범위를 확인한다."],
      ["지분", "누가 소유할까?", "법인 주주의 주주까지 살핀다."],
      ["지급", "어디에 썼을까?", "매입처와 실제로 대금을 받은 곳을 비교한다."],
    ],
    controls: [
      ["신원 확인", "신청인의 이름이 맞을까?", "제출한 자료와 독립적인 자료를 대조한다."],
      ["실제소유자", "회사를 누가 지배할까?", "지분과 약정, 의결권 자료를 기준일에 맞춰 확인한다."],
      ["자금 출처", "이번 돈은 어디에서 왔을까?", "계좌 내역과 거래 증빙을 맞춰 본다."],
      ["거래 점검", "설명에서 무엇이 달라졌을까?", "예상한 상대방과 금액을 실제 지급 내역과 대조한다."],
    ],
    failures: [
      ["전자 신원 확인만 통과했다", "서비스가 확인한 항목을 보고 빠진 권한과 실제소유자, 거래 목적을 더 확인한다.", "확인 범위"],
      ["대표자가 바뀌었다", "새 등기와 기존 대리권 자료를 대조해 현재 유효한 범위를 기록한다.", "변경일"],
      ["고객이 자료 제공을 거부했다", "고객확인이 불가능한지 확인하고 그 결과에 따라 거절이나 종료 조치를 취한다. 의심거래보고 여부도 검토한다.", "조치 근거"],
      ["기존 절차와 결과가 다르다", "같은 자료와 같은 기준일을 썼는지 확인한다. 일부 업무부터 적용하고 문제가 생기면 검증한 이전 절차로 돌아간다.", "복구 조건"],
    ],
    question: "김민지는 이 경로로 한울무역 지분의 얼마를 가질까?",
    idea: "한울무역에서 법인 A가 가진 몫만 따로 보고, 그중 김민지에게 해당하는 비율을 구한다.",
    formula: "b=\\prod_{j=1}^{k}s_j",
    annotatedFormula: "b=\\underbrace{s_1}_{\\text{법인 A 몫}}\\times\\underbrace{s_2}_{\\text{김민지 몫}}",
    operations: [
      {"expression": "s_1=60/100=0.60", "annotation": "법인 A가 한울무역 지분의 60퍼센트를 갖고 있다."},
      {"expression": "s_2=50/100=0.50", "annotation": "김민지는 법인 A 지분의 절반을 갖고 있다."},
      {"expression": "0.60\\times0.50=0.30", "annotation": "한울무역 전체를 기준으로 30퍼센트다."},
    ],
    terms: [
      {"symbol": "s_j", "name": "단계별 지분", "description": "한 단계에서 다음 주주가 보유한 비율이다. j는 경로 안에서의 순서다."},
      {"symbol": "k", "name": "단계 수", "description": "이 경로는 한울무역에서 법인 A를 거쳐 김민지까지 두 단계다."},
      {"symbol": "b", "name": "간접 지분", "description": "한 경로에서 계산한 몫이다. 전체 지배력을 나타내는 값과 구별한다."},
    ],
    assumptions: [
      "두 법인의 주주 명부가 같은 기준일의 소유 관계를 나타낸다.",
      "계산에는 한 경로만 쓰며 의결권 약정 등은 별도로 살핀다.",
    ],
    interpretation: "30퍼센트는 25퍼센트보다 5퍼센트포인트 크다. 같은 사람에게 닿는 다른 경로가 있다면 각각 계산하고 중복된 몫이 있는지 확인한다. 명의가 다른 주주와의 약정이나 의결권 자료도 살펴 실제 지배 관계를 확인한다.",
    citations: [
      {
        id: "paper-kofiu-cdd",
        title: "KoFIU · 고객확인제도(CDD)",
        href: KOFIU_CDD,
        problem: "고객의 신원과 실제소유자, 거래 목적을 확인하고 계속해서 거래 내역을 검토한다.",
        contribution: "국내 고객확인과 강화된 확인, 실제소유자를 확인하는 순서와 고객확인이 불가능할 때의 조치를 설명한다.",
        assumptions: "지분 확인 사례의 기준일은 2026년 11월 2일이다. 적용 대상과 예외는 거래 시점의 법령과 업무 규정에서 확인한다.",
        scope: "금융정보분석원이 국내 금융회사 등의 고객확인 절차와 실제소유자 확인 순서를 설명한 자료다.",
        notClaim: "한 가지 문서나 지분 계산으로 모든 확인을 마칠 수 없다.",
      },
      {
        id: "paper-fatf-digital-id",
        title: "국제자금세탁방지기구 디지털 신원 확인 지침",
        href: FATF_DIGITAL_ID,
        problem: "전자 신원 확인 수단을 어떤 경우에 신뢰할 수 있을지 평가한다.",
        contribution: "자료의 독립성과 신뢰도, 신원 확인 체계의 관리 방법을 다룬다.",
        assumptions: "실제 사용한 기술의 신뢰 수준과 고객별 위험을 검토한다.",
        scope: "국제자금세탁방지기구 권고사항 제10항을 디지털 신원 확인에 적용하는 지침이다.",
        notClaim: "신원 확인 서비스를 써도 실제소유자와 목적, 자금 출처는 따로 확인하고 이후 거래를 계속 살펴야 한다.",
      },
      {
        id: "paper-fsc-travel-rule",
        title: "금융위원회 · 특정금융정보법상 Travel Rule 시행 안내",
        href: FSC_TRAVEL_RULE,
        problem: "사업자 사이에서 가상자산을 이전할 때 송금인과 수취인 정보를 해당 거래와 연결한다.",
        contribution: "2022년 시행 당시 대상과 제공할 정보, 시점과 보관 방법을 설명한다.",
        assumptions: "2026년 8월 14일의 거래를 검토할 때는 그날 시행 중인 규정과 이후 바뀌는 항목의 시행일을 나눠 확인한다.",
        scope: "제도 도입 당시 국내 기준을 설명한 안내다.",
        notClaim: "당시의 금액 기준과 절차가 이후 거래에도 그대로 적용된다고 단정하지 않는다.",
      },
      {
        id: "paper-kofiu-vasp-2026",
        title: "금융위원회 특정금융정보법 시행령 2026년 개정 안내",
        href: FSC_VASP_2026,
        problem: "가상자산 이전 정보 제공 기준이 언제 어떻게 달라지는지 살핀다.",
        contribution: "금액 기준 폐지와 해외 사업자 및 개인지갑 관련 절차, 항목별 시행 시기를 설명한다.",
        assumptions: "거래 시점의 공포문과 부칙, 감독 규정을 확인한다.",
        scope: "2026년 8월 11일 의결 당시의 공식 설명이다.",
        notClaim: "모든 변경 사항이 의결 당일에 곧바로 적용된다고 볼 수 없다.",
      },
    ],
  },
  "aml-rba-deep": {
    key: "aml-rba-deep",
    eyebrow: "위험 평가와 대책의 효과",
    title: "처음 값이 같은데 왜 둘째 상황부터 살펴볼까?",
    lead: "한울무역의 검토를 맡았다. 처음에는 위험의 크기가 같은 두 상황에서 예방 조치를 한 뒤 4와 7.5가 남았다. 어디부터 다시 확인할까?",
    boundary: "위험기반접근법(RBA)은 조직이 감당할 위험과 실제로 줄일 수 있는 위험을 비교하는 방법이다. 어떤 고객과 상품, 지역과 거래 경로에 더 많은 시간과 인력을 배정할지 판단한다. 개별 거래의 보고 요건은 해당 거래의 자료로 따로 판단한다.",
    firstId: "risk-model-input",
    firstTitle: "비교할 두 상황에 관찰 기간과 근거를 붙인다",
    firstBody: [
      "첫째 상황은 한울무역을 실제로 지배하는 사람을 잘못 파악해 필요한 확인을 빠뜨리는 경우다. 주주 자료와 지배 구조를 대조한다. 둘째는 해외 송금 상품을 새 경로로 접수하면서 중요한 거래를 검토하지 못하는 경우다. 관련 지역, 송금 기록과 해당 경로에 남는 접수 내역을 확인한다.",
      "같은 기간에 같은 유형의 거래를 관찰했는지 확인한다. 자료에 없는 값도 따로 표시한다. 고객의 소유 관계가 비어 있는데 낮은 위험으로 채우면 확인이 더 필요한 곳을 놓치기 쉽다. 담당자를 지정하고 필요한 자료와 재검토 시점을 기록한다.",
      "위험이 낮음, 중간, 높음에 1과 2와 3을 붙이면 순서를 표시할 수 있다. 하지만 중간과 높음의 차이가 낮음과 중간의 차이와 같다고 볼 근거는 없다. 다음 예제는 순서에 붙인 숫자 대신 같은 기준으로 추정한 가능성과 영향을 쓴다.",
    ],
    secondId: "proportional-controls",
    secondTitle: "조치의 강도와 실제 효과를 함께 확인한다",
    secondBody: [
      "위험이 크면 강화된 고객확인과 상급자 승인, 추가 거래 점검이 필요한지 살핀다. 기본 절차를 줄이려면 위험이 낮다는 근거가 충분하고 관련 법령과 정책이 허용하는지 확인한다. 어떤 경우에도 점수만으로 필수 의무를 생략하지 않는다.",
      "첫째 상황에서는 소유 관계 자료를 대조하는 절차로 처음 값의 60퍼센트를 줄였다고 가정한다. 둘째에서는 새 경로의 자료를 점검해 25퍼센트를 줄였다. 이 비율을 실제 업무에 쓸 때는 비교할 집단과 기간을 맞추고 누락된 자료가 추정에 미친 영향도 확인한다.",
      "지난달 거래로 경보 기준을 조정했다면 이번 달 자료를 보기 전에 그 기준을 고정한다. 이번 달 자료에서 보고 결과를 알고 난 뒤 기준을 고쳤다면 다음 기간의 자료로 다시 시험한다. 상품과 지역별 차이, 거래 구성의 변화도 기록한다.",
      "재현율은 검토해야 했던 거래 중 찾아낸 비율이고 정밀도는 경보가 울린 거래 중 실제로 검토가 필요했던 비율이다. 중요한 거래를 더 찾았어도 담당자가 감당하지 못하면 대기 시간이 길어진다. 사람이 판단을 바꾼 이유와 고객이 추가 확인에 쓴 시간도 함께 살핀다.",
    ],
    secondBodyViz: { beforeParagraph: 0, node: <ProportionalBranchViz /> },
    formulaViz: <ResidualExposureViz />,
    releaseId: "rba-release",
    releaseTitle: "경보가 하루 120건인데 100건만 끝낼 수 있다면",
    releaseSummary: "같은 집단으로 시험한 두 규칙의 판, 법령과 시행일, 실제 평가 결과와 담당 인력을 남긴다. 담당자와 승인자를 정하고 제한된 범위부터 적용한다. 검토 기한을 지키기 어렵거나 고객 불편이 커지면 범위 확대를 멈추고 확인해 둔 이전 모델과 정책으로 돌아간다.",
    stages: [
      ["첫째", "소유 관계", "지배 구조를 확인하지 못한 경우를 찾는다."],
      ["둘째", "접수 경로", "거래 절차가 바뀌며 빠진 기록을 찾는다."],
      ["비교", "대책의 효과", "각 대책을 적용한 뒤 남은 위험을 비교한다."],
      ["결정", "점검 순서", "추정의 한계와 담당자의 검토 여력을 확인한다."],
    ],
    controls: [
      ["고유위험", "조치 전에는 얼마였을까?", "예방 대책을 고려하기 전의 가능성과 영향을 추정한다."],
      ["통제 효과", "대책으로 얼마나 줄였나?", "대책을 시험한 자료로 줄어든 비율을 추정한다."],
      ["잔여위험", "지금 얼마나 남았을까?", "조치를 적용하고도 남은 부분을 확인한다."],
      ["위험감수수준", "어디까지 받아들일까?", "조직이 받아들일 범위를 정하고 그 범위를 넘으면 대책을 보완한다."],
    ],
    failures: [
      ["실제소유자 자료가 빠졌다", "미확인으로 두고 담당자가 자료를 보완하거나 필요한 제한을 검토한다.", "누락 항목"],
      ["검토할 건이 쌓인다", "하루 120건 중 100건을 끝내면 20건이 남는다. 위험도와 기한에 따라 우선순위를 정하고 추가 인력을 검토한다.", "대기 시간"],
      ["시험 자료로 기준을 정했다", "해당 자료를 기준 조정용으로 다시 분류한다. 새 기간의 자료로 성능을 확인한다.", "기간별 표본"],
      ["한 상품의 성능만 떨어진다", "상품별 누락과 불편을 따로 확인하고 적용 범위를 재검토한다.", "유형별 결과"],
    ],
    question: "두 상황에 남은 위험을 같은 단위로 합하면 얼마일까?",
    idea: "먼저 발생 가능성과 영향을 곱한다. 그 값에서 조치 뒤에 남은 비율만큼을 구해 더한다.",
    formula: "R=\\sum_{s=1}^{n}p_sL_s(1-m_s)",
    annotatedFormula: "\\begin{aligned}r_s&=\\underbrace{p_s L_s}_{\\text{조치 전}}\\underbrace{(1-m_s)}_{\\text{남은 비율}}\\\\[3pt]R&=\\sum_{s=1}^{n}r_s\\end{aligned}",
    operations: [
      {"expression": "0.10\\times100\\times(1-0.60)=4", "annotation": "첫째는 10에서 60퍼센트를 줄였다."},
      {"expression": "0.05\\times200\\times(1-0.25)=7.5", "annotation": "둘째는 10에서 25퍼센트를 줄였다."},
      {"expression": "4+7.5=11.5", "annotation": "둘째의 값이 3.5만큼 크다."},
    ],
    terms: [
      {"symbol": "s", "name": "상황 번호", "description": "첫째와 둘째를 구분한다. n은 비교하는 상황의 수다."},
      {"symbol": "p_s", "name": "발생 가능성", "description": "정한 기간에 해당 상황이 생길 것으로 추정한 확률이다."},
      {"symbol": "L_s", "name": "영향", "description": "그 상황의 피해를 같은 내부 단위로 표현한 값이다."},
      {"symbol": "m_s", "name": "조치 효과", "description": "처음 위험에서 대책이 줄인 비율이다. 0과 1 사이의 값으로 둔다."},
      {"symbol": "r_s", "name": "남은 값", "description": "각 상황에 조치를 적용한 뒤 남은 위험의 크기다."},
      {"symbol": "R", "name": "내부 비교 지표", "description": "같은 기준으로 구한 남은 값을 합한 결과다."},
    ],
    assumptions: [
      "두 상황에서 겹치는 피해를 중복해서 세지 않는다고 가정한다.",
      "확률과 영향, 대책의 효과는 계산을 위한 가상의 수치다.",
    ],
    interpretation: "둘째의 값이 7.5로 더 크다. 우선 새 접수 경로에서 놓치는 거래를 살핀다. 합계 11.5는 내부 비교에 쓰는 값으로, 어느 고객의 범죄 확률이나 법적 보고 요건을 나타내지 않는다.",
    citations: [
      {
        id: "paper-fatf-rba-recommendation",
        title: "국제자금세탁방지기구 권고사항 제1항",
        href: FATF_RECOMMENDATIONS,
        problem: "자금세탁과 테러자금조달의 위험에 맞게 조치의 강도를 정한다.",
        contribution: "2025년 개정한 권고사항 제1항에서 위험에 비례해 조치의 강도를 정하는 원칙을 살핀다.",
        assumptions: "국내에서 반드시 지킬 조치와 위험이 낮을 때 허용되는 절차를 확인한다.",
        scope: "국제자금세탁방지기구 권고사항 제1항을 중심으로 살핀다.",
        notClaim: "모든 기관에 적용할 점수와 가중치, 경계값을 정하지 않는다.",
      },
      {
        id: "paper-fatf-rba-banking",
        title: "국제자금세탁방지기구 은행 부문 위험기반접근법 지침",
        href: FATF_RBA,
        problem: "은행에서 위험을 파악한 뒤 어떤 대책을 적용하고 누가 관리할지 검토한다.",
        contribution: "위험의 식별과 평가, 완화 조치와 내부 관리 방법을 다룬다.",
        assumptions: "대상 기관과 상품, 지역의 차이와 발행 이후 달라진 기준을 확인한다.",
        scope: "은행 부문에서 위험기반접근법을 적용할 때 참고하는 지침이다.",
        notClaim: "국내 가상자산사업자에게 적용할 의무와 대책의 실제 효과를 따로 확인해야 한다.",
      },
    ],
  },
  "aml-str-reporting": {
    key: "aml-str-reporting",
    eyebrow: "의심거래보고의 근거와 기록",
    title: "세 번째 청구서에는 왜 다른 이름이 적혔을까?",
    lead: "한울무역이 뒤늦게 낸 세 번째 청구서에 돈을 받은 곳과 다른 이름이 적혀 있다. 어떤 사실을 확인했고 어느 부분을 더 살펴야 하는지 적어 보자.",
    boundary: "의심거래보고(STR)를 검토할 때는 거래 기록에서 읽은 사실과 그 사실에서 내린 판단을 나눠 적는다. 보고 여부를 결정하고 승인된 자료를 보낸 뒤에도 접수 결과와 근거를 확인할 수 있어야 한다. 아래 상호와 금액은 모두 가상의 사례다.",
    firstId: "alert-case-decision",
    firstTitle: "자료에서 확인한 두 이름과 고객의 설명을 구분한다",
    firstBody: [
      "한울무역은 6월 3일 한강상사에 300만 원을 보냈다. 6월 4일 제출한 300만 원짜리 청구서의 발행인은 솔빛상사다. 검토 기록에 이 두 문장을 적고 각각의 근거인 송금 기록과 청구서 번호를 붙인다.",
      "한울무역은 한강상사가 솔빛상사를 대신해 돈을 받았다고 설명했다. 이 설명을 들었다는 사실은 기록할 수 있다. 실제로 수령 권한을 맡겼는지는 별도 문제다. 담당자는 계약 내용과 결제 조건, 기존에 파악한 거래 목적을 대조한다.",
      "현재 자료만으로는 대리 수령 관계를 확인하기 어려워 매입 대금이라는 설명이 충분히 뒷받침되지 않는다고 판단했다. 이것은 검토자의 추론이다. 근거가 추가되면 판단이 어떻게 달라지는지도 남긴다. 상호가 다르다는 한 가지 사실만으로 보고 여부를 결론 내리지 않는다.",
      "특정금융정보법 제4조는 거래 재산이 불법재산이라고 의심할 만한 합당한 근거가 있는 등 법에서 정한 경우 금융회사 등이 금융정보분석원장에게 지체 없이 보고하도록 정한다. 필요한 요건이 충족된 경우 추가 자료를 기다리느라 보고를 늦춰서는 안 된다. 보고가 곧 수사 개시나 유죄 판단을 뜻하지는 않는다.",
    ],
    secondId: "report-evidence-confidentiality",
    secondTitle: "한 번 보낸 문서에는 어떤 결과가 돌아올까?",
    secondBody: [
      "다음은 기관 내부에서 중복 전송을 막고 처리 결과를 남기는 설계 예시다. 같은 문서의 중복 제출을 막기 위해 문서마다 고유한 번호를 두고, 실제 전송 시도는 별도로 센다. 보고가 필요한 별도 상황을 가정한다. 승인한 문서의 판과 검토자, 승인자, 전송 시각, 보낸 자료의 해시값과 시도 번호를 한 건에 모은다. 해시값은 두 자료의 내용이 같은지 대조하는 데 쓴다. 실제 접수 확인 방식은 기관에 적용되는 절차를 따른다.",
      "전송 뒤 응답이 없으면 접수 여부를 아직 모르는 상태다. 담당자에게 즉시 알리고 지정된 절차로 이전 시도의 결과를 확인한다. 접수됐다면 접수 기록을 연결한다. 반려됐다면 사유를 확인해 수정한 내용을 승인받고 정해진 절차로 신속히 처리한다. 내부에 붙인 번호만으로 상대 기관의 중복 처리를 막을 수 있다고 가정하지 않는다.",
      "법 제4조 제6항은 법에서 정한 예외를 제외하고 보고하려는 사실이나 보고한 사실을 거래 상대방 등에게 누설하는 것을 금지한다. 일반 상담 업무에 불필요한 보고 정보는 서버에서 분리한다. 겉으로 보이는 화면에 더해 응답 자료와 내려받기 파일, 일반 업무 기록을 확인한다.",
      "법 제5조의4에 따른 의무 이행 관련 자료와 정보는 해당 금융거래 등의 관계가 종료한 때부터 5년간 보존한다. 보고서를 쓴 날과 거래관계가 끝난 날은 다를 수 있다. 자료별 적용 범위와 거래 유형에 따른 종료 시점, 별도의 법적 보존 근거를 확인한다. 보존해야 할 자료는 권한을 제한해 보호하고 복구 시험을 한다.",
    ],
    secondBodyViz: { beforeParagraph: 1, node: <FilingStateViz /> },
    releaseId: "str-release",
    releaseTitle: "접수한 기록을 남긴 채 이전 절차로 돌아갈 수 있을까?",
    releaseSummary: "시험용 거래와 모의 접수처를 두고 이전 절차와 새 절차로 같은 사례를 처리한다. 문서의 형식과 적용 법령을 확인하고 설명의 근거, 중복 접수와 권한 없는 조회를 점검한다. 문제가 생기면 새 절차를 중단하고 담당자에게 즉시 알린다. 이전 방식으로 돌아가도 이미 접수된 건과 미확인 건의 기록은 유지한다.",
    stages: [
      ["인계", "세 번째 대금", "결제 기록과 한울무역의 매입 목적을 확인한다."],
      ["대조", "다른 두 이름", "돈을 받은 회사와 청구한 회사의 상호를 비교한다."],
      ["판단", "대리 수령 설명", "설명과 맞는 자료와 확인하지 못한 부분을 기록한다."],
      ["보고", "요건과 처리 결과", "권한이 있는 담당자가 결정하고 제출한 건은 접수를 확인한다."],
    ],
    controls: [
      ["사실", "기록에서 무엇을 읽었나?", "한강상사에 송금했고 솔빛상사가 청구했다."],
      ["설명", "고객이 무엇이라고 했나?", "한강상사가 대금을 대신 받는다고 설명했다."],
      ["추론", "어떤 근거가 더 필요한가?", "두 업체의 약정이 확인되는지에 따라 설명을 평가한다."],
      ["권한", "누가 결과를 남길 수 있나?", "검토와 승인, 별도의 거래 조치에 필요한 권한을 구분한다."],
    ],
    failures: [
      ["보고 사유에 점수만 있다", "누가 언제 얼마를 보냈는지와 무엇을 의심하는지 적고 검토한 자료를 연결한다.", "문서 검토"],
      ["응답이 늦어 두 번 보냈다", "기존 시도 번호로 처리 결과를 대조하고 중복 여부를 담당자가 확인한다.", "전송 기록"],
      ["상담 화면에서 보고 사실이 보인다", "잘못된 접근을 즉시 제한하고 노출 범위를 조사한다. 권한 없는 계정으로 화면과 응답 자료를 다시 시험한다.", "접근 기록"],
      ["원거래 자료를 찾을 수 없다", "보존 대상과 기간을 확인해 승인된 사본을 복구한다. 문서의 각 판과 원자료가 맞는지 대조한다.", "복구 결과"],
    ],
    question: "승인한 자료를 일반 상담 직원도 볼 수 있다면 이 경로를 써도 될까?",
    idea: "예시 점검표에서 결정과 서술, 근거, 비밀 보호가 모두 충족되는지 확인한다. 충족하면 1이고 미충족이면 0이다.",
    formula: "S=D\\land N\\land E\\land C",
    annotatedFormula: "S=\\underbrace{D\\land N}_{\\text{결정과 서술}}\\land\\underbrace{E\\land C}_{\\text{근거와 보호}}",
    operations: [
      {"expression": "D=N=E=1", "annotation": "권한 있는 담당자가 판단했다. 문서와 근거를 대조했다."},
      {"expression": "C=0", "annotation": "해당 업무를 맡지 않은 사람도 보고 자료를 볼 수 있다."},
      {"expression": "1\\land1\\land1\\land0=0", "annotation": "이 경로의 제출 준비 상태는 0이다."},
    ],
    terms: [
      {"symbol": "D", "name": "보고 결정", "description": "권한을 가진 담당자가 보고 근거와 결정을 확인했다."},
      {"symbol": "N", "name": "검토 문서", "description": "누가 어떤 거래를 했는지 적고 사실과 추론을 구분했다."},
      {"symbol": "E", "name": "근거 자료", "description": "각 사실을 원래의 고객 정보와 거래 자료에서 확인할 수 있다."},
      {"symbol": "C", "name": "비밀 보호", "description": "제출 자료와 경로를 보호하고 접근 권한을 제한했다."},
      {"symbol": "S", "name": "제출 준비", "description": "예시에 설정한 내부 항목 네 개를 모두 충족했는지 나타낸다."},
    ],
    assumptions: [
      "기관 내부의 시험용 점검표다. 법령상 보고 요건은 별도로 판단한다.",
      "결과가 1이어도 외부 기관에 접수됐다는 뜻은 아니다.",
    ],
    interpretation: "비밀 보호 항목이 0이어서 이 경로의 사용을 멈춘다. 담당자에게 즉시 알리고 승인된 안전한 절차로 보고 의무를 지체 없이 이행한다. 문제가 된 경로는 권한을 수정하고 다시 검증한다.",
    citations: [
      {
        id: "paper-kofiu-str",
        title: "KoFIU · 의심거래보고(STR)",
        href: KOFIU_STR,
        problem: "의심할 만한 합당한 근거 등 법이 정한 요건에 해당하면 지체 없이 보고한다.",
        contribution: "보고에 필요한 정보와 금융정보분석원의 접수 및 분석 흐름을 설명한다.",
        assumptions: "해당 기관과 거래에 적용할 법령과 내부 담당자의 권한을 확인한다.",
        scope: "국내 의심거래보고제도에 관한 안내다.",
        notClaim: "보고가 곧 거래 동결이나 수사 개시, 유죄 확정을 뜻하지 않는다.",
      },
      {
        id: "paper-kofiu-str-law",
        title: "KoFIU · 특정금융정보법 등 현행 법령",
        href: KOFIU_LAWS,
        problem: "보고 의무와 관련 자료 보존, 보고 사실 누설 금지를 법령에서 확인한다.",
        contribution: "법률과 시행령, 관련 규정으로 연결한다.",
        assumptions: "각 조문의 시행일과 적용 대상, 거래 시점을 확인한다.",
        scope: "국내 보고 의무를 검토할 때 참고할 법령 목록이다.",
        notClaim: "개별 자료의 보존 범위와 기간을 계산할 때는 자료의 종류와 거래관계가 끝난 시점을 확인해야 한다.",
      },
    ],
  },
};

function FlowViz({ config }: { config: Config }) {
  return (
    <figure
      data-viz={`${config.key}-decision-flow`}
      data-viz-canvas
      className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <figcaption className="border-b border-border/70 px-4 py-4 sm:px-5">
        <p className="text-sm font-semibold">이 거래를 검토할 때 남겨야 할 기록</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">각 단계에서 무엇을 확인하고 다음 담당자에게 무엇을 넘기는지 살핀다.</p>
      </figcaption>
      <div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {config.stages.map(([tag, title, body], index) => (
          <div key={tag} className="min-w-0 bg-background p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-[11px] font-bold tracking-[.08em] text-muted-foreground">{tag}</span>
            </div>
            <p className="mt-3 break-keep text-sm font-semibold">{title}</p>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

function Evidence({ item, index }: { item: Citation; index: number }) {
  return (
    <div id={item.id} className="scroll-mt-24">
      <CitationBlock source={item.title} citeKey={index + 1} type="paper" href={item.href}>
        <p><strong className="block">확인할 문제</strong> {item.problem}</p>
        <p><strong className="block">자료가 알려 주는 점</strong> {item.contribution}</p>
        <p><strong className="block">적용 조건</strong> {item.assumptions}</p>
        <p><strong className="block">다루는 범위</strong> {item.scope}</p>
        <p><strong className="block">추가로 확인할 점</strong> {item.notClaim}</p>
      </CitationBlock>
    </div>
  );
}

type SectionPictures = {
  overviewViz: ReactNode;
  firstViz: ReactNode;
  secondViz: ReactNode;
  releaseViz: ReactNode;
};

export default function AmlControlsArticle({ article, ...pictures }: { article: ArticleKey } & SectionPictures) {
  const config = CONFIG[article];
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">{config.eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight">{config.title}</h2>
        </header>
        {pictures.overviewViz}
        <p className="text-lg leading-8 text-foreground/90">{config.lead}</p>
        <aside className="rounded-lg border border-border p-4 text-sm leading-6">{config.boundary}</aside>
        <FlowViz config={config} />
        <ContentBoundary article={config.key} />
      </section>

      <section id={config.firstId} className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">01 · 판단에 필요한 정보</p><h2 className="mt-2 text-2xl font-bold">{config.firstTitle}</h2></header>
        {pictures.firstViz}
        {config.firstBody.map((paragraph) => <p key={paragraph} className="leading-7">{paragraph}</p>)}
        <div className="grid gap-3 md:grid-cols-2">
          {config.controls.map(([tag, title, body]) => (
            <div key={tag} className="min-w-0 rounded-lg border border-border p-4">
              <p className="text-xs font-bold tracking-[.08em] text-primary">{tag}</p>
              <p className="mt-2 font-semibold">{title}</p>
              <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id={config.secondId} className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">02 · 사례와 계산</p><h2 className="mt-2 text-2xl font-bold">{config.secondTitle}</h2></header>
        {pictures.secondViz}
        {config.secondBody.map((paragraph, index) => (
          <Fragment key={paragraph}>
            {config.secondBodyViz?.beforeParagraph === index ? config.secondBodyViz.node : null}
            <p className="leading-7">{paragraph}</p>
          </Fragment>
        ))}
        {config.formulaViz ?? null}
        <ExplainedFormula question={config.question} idea={config.idea} formula={config.formula} annotatedFormula={config.annotatedFormula} operations={config.operations} terms={config.terms} assumptions={config.assumptions} interpretation={config.interpretation} />
        {config.citations.map((item, index) => <Evidence key={item.id} item={item} index={index} />)}
      </section>

      <section id={config.releaseId} className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">03 · 다시 시험하기</p><h2 className="mt-2 text-2xl font-bold">{config.releaseTitle}</h2></header>
        {pictures.releaseViz}
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] gap-3 bg-muted/40 px-4 py-3 text-xs font-semibold"><span>시험 상황</span><span>기대 결과</span></div>
          {config.failures.map(([fault, oracle, receipt]) => (
            <div key={fault} className="grid grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] gap-3 border-t border-border px-4 py-3 text-sm">
              <span className="min-w-0 break-words font-medium">{fault}</span><span className="min-w-0 break-words text-muted-foreground">{oracle} <strong className="text-foreground">[{receipt}]</strong></span>
            </div>
          ))}
        </div>
        <p className="leading-7">{config.releaseSummary}</p>
        <h3 className="text-xl font-semibold">열 가지 문제로 복습하기</h3>
        <p className="leading-7">앞의 여섯 문제는 사례를 따라 용어와 계산을 확인한다. 뒤의 네 문제는 조건을 하나씩 바꾸고 어떤 기록이 있어야 판단을 다시 내릴 수 있는지 묻는다.</p>
      </section>
    </article>
  );
}
