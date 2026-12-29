import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { Fragment, type ComponentType, type ReactNode } from "react";
import IntentDigestViz from "./vasp-wallet-security/viz/IntentDigestViz";
import WithdrawalStatesViz from "./vasp-wallet-security/viz/WithdrawalStatesViz";
import LedgerJoinViz from "./vasp-custody-management/viz/LedgerJoinViz";
import ColdRatioBasisViz from "./vasp-custody-management/viz/ColdRatioBasisViz";
import PorInclusionViz from "./vasp-custody-management/viz/PorInclusionViz";
import WithdrawalLifecycleViz from "./vasp-custody-management/viz/WithdrawalLifecycleViz";
import InfoAccessTimelineViz from "./vasp-unfair-trading/viz/InfoAccessTimelineViz";
import LateCancelGenerationViz from "./vasp-unfair-trading/viz/LateCancelGenerationViz";
import SpoofReconstructionViz from "./vasp-unfair-trading/viz/SpoofReconstructionViz";
import AlertQueueBacklogViz from "./vasp-unfair-trading/viz/AlertQueueBacklogViz";

type ArticleKey =
  | "vasp-custody-management"
  | "vasp-wallet-security"
  | "vasp-unfair-trading";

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
  releaseId: string;
  releaseTitle: string;
  releaseSummary: string;
  controls: readonly (readonly [string, string, string])[];
  stages: readonly (readonly [string, string, string])[];
  failures: readonly (readonly [string, string, string])[];
  question: string;
  idea: string;
  formula: string;
  mobileFormula: string;
  annotatedFormula: string;
  operations: readonly { expression: string; annotation: string | readonly string[] }[];
  terms: readonly { symbol: string; name: string; description: string }[];
  assumptions: readonly string[];
  interpretation: string;
  citations: readonly Citation[];
  /** 절 안에서 해당 문단 바로 앞에 보일 그림을 지정한다. */
  vizBeforeParagraph?: {
    first?: Readonly<Record<number, ComponentType>>;
    second?: Readonly<Record<number, ComponentType>>;
  };
};

const FSC_LAW = "https://www.fsc.go.kr/po020201/83937";
const FSC_SURVEILLANCE = "https://www.fsc.go.kr/no010101/82943";
const FSC_RESULTS = "https://www.fsc.go.kr/no010101/87357";
const FATF_VASP = "https://www.fatf-gafi.org/content/dam/fatf/documents/recommendations/Updated-Guidance-VA-VASP.pdf";

const CONFIG: Record<ArticleKey, Config> = {
  "vasp-custody-management": {
    key: "vasp-custody-management",
    eyebrow: "고객 장부와 보관 수량",
    title: "민지에게 돌려줄 수량과 보관한 수량은 어떻게 맞춰 볼까?",
    lead: "민지가 2 BTC를 맡기고 0.3 BTC를 출금한다. 사업자가 돌려줘야 할 잔액과 지갑에 남은 수량을 어떻게 맞춰 볼까?",
    boundary: "앞의 예에서 고객 두 명에게 돌려줄 수량은 다섯 개와 두 개다. 이 수량은 사업자의 입장에서 보면 고객에게 갚아야 할 채무다. 지갑 주소 한 곳에 일곱 개가 보인다고 해서 그중 누구 몫이 몇 개인지 알 수는 없다. 이번에는 민지가 비트코인 2 BTC를 맡겼다고 하고 고객별 잔액과 보관 기록을 함께 살펴보자.",
    firstId: "asset-liability-control",
    firstTitle: "민지의 장부와 지갑 잔액을 어느 시점에 맞출까?",
    firstBody: [
      "오후 세 시까지 반영한 입금과 출금, 매매와 수수료를 고객별로 정리한다. 민지가 맡긴 2 BTC에 변동이 없다면 이때 민지에게 돌려줄 수량은 2 BTC다. 다른 고객의 BTC도 같은 시각을 기준으로 합한다.",
      "보관 목록에는 직접 관리하는 지갑의 주소와 네트워크, 외부 수탁자에게 맡긴 수량과 키를 쓸 권한을 기록한다. 여러 고객이 한 주소를 함께 쓰거나 한 고객의 자산을 여러 주소에 나눠 둘 수 있다. 자산을 옮기고 있다면 같은 수량을 두 번 세지 않도록 거래 기록을 확인한다. 사업자 자신의 자산과 이용자 자산은 구분해 보관하며, 이용자가 맡긴 것과 종류와 수량이 같은 자산을 실제로 보유해야 한다. 국내 가상자산이용자보호법 제7조가 정한 의무다.",
      "이렇게 수량을 대조한 다음에는 인터넷과 분리한 콜드 월렛에 얼마나 보관하는지 살핀다. 국내 가상자산업감독규정 제9조에 따라 자산 종류별로 현재 보관한 수량에 전월 말일 기준 최근 1년간의 일평균 원화환산액을 곱한다. 그 값을 모두 더하면 이용자 가상자산의 경제적 가치가 나온다. 같은 방법으로 구한 콜드 월렛 보관분의 가치를 전체 가치로 나눈다.",
      "위 그림에서 X 한 개의 기준 환산액은 1원, Y는 20원으로 가정했다. 셋째 날 수량을 단순히 더하면 110개 중 97개로 약 88.2%다. 전체 가치는 X 100원과 Y 200원을 합해 300원이다. 그중 콜드 월렛에 보관한 가치는 X 90원과 Y 140원을 합친 230원으로, 전체의 약 76.7%다. 매일 정해진 시각에 비율을 계산하고 80% 이상을 상시 유지해야 하므로 월말에 83.3%를 기록해도 셋째 날의 미달 사실은 남는다.",
      "외부 수탁자를 이용한다면 기준 시각이 같은 잔액 명세와 블록체인 기록, 키 사용 권한을 입증하는 자료와 출금 확인 기록을 맞춰 본다. 다음 날 받은 명세가 어느 시각을 가리키는지, 사고로 자산을 옮길 수 없는 시간은 없었는지도 확인한다. 수탁자와 맺은 계약과 실제 보관 방식에 적용되는 의무는 따로 검토한다.",
    ],
    secondId: "proof-withdrawal-boundary",
    secondTitle: "빠진 고객이 있어도 내 잔액은 맞을 수 있다",
    secondBody: [
      "준비금 증명(Proof of Reserves, PoR)은 특정 시점에 확인한 자산을 보고하는 방식이다. 여기서는 고객별로 돌려줄 수량까지 목록에 넣어 대조하는 사례를 다룬다. 언제 어느 네트워크에서 어떤 주소와 수탁자를 확인했는지, 누가 목록에 들어갔는지, 어떤 프로그램과 환산 기준을 썼는지 기록한다.",
      "그림에서 민지는 자신의 잔액이 목록에 들어갔는지 확인했다. 다른 고객의 채무가 빠졌는지는 원래 고객별 장부와 전체 목록을 맞춰 봐야 안다. 자산에도 조건이 붙을 수 있다. 확인 직전에 잠시 빌렸다가 갚은 자산이나 담보로 묶인 자산을 찾으려면 앞뒤의 거래와 계약을 확인해야 한다.",
      "민지의 예로 돌아가 보자. 출금 요청 한 건에 번호를 붙인다. 정책 검토와 별도 승인을 거쳐 서명한 뒤 거래를 보낸다. 거래 식별값을 받았다면 그 값으로 거래가 어느 블록에 들어갔는지 찾고 서비스가 정한 확정 기준을 충족했는지 확인한다.",
      "수수료가 없고 다른 거래도 없다고 하자. 출금이 확정되면 장부에서 0.3 BTC를 한 번 뺀다. 민지에게 돌려줄 수량은 1.7 BTC가 된다. 거래가 바뀌거나 블록에서 빠졌다면 같은 출금 번호로 기존 기록을 조회한다. 확정 여부를 다시 판단한 뒤 정정이 필요하면 원래 기록과 사유를 남긴다.",
      "민지의 한 건을 맞췄어도 다른 고객이 빠지면 전체 비율이 달라진다. 이제 그림에서 본 고객 네 명과 누락된 한 명의 채무를 차례로 분모에 넣어 보자.",
    ],
    releaseId: "custody-release",
    releaseTitle: "옛 명세를 받아도 새 절차가 대조를 끝내 버릴까?",
    releaseSummary: "같은 고객 명단과 기준 시각, 지갑과 수탁자의 내역을 준비한다. 기존 절차와 새 절차에서 명세가 늦거나 채무가 빠진 경우를 각각 시험한다. 차이를 발견하지 못하거나 출금이 두 번 반영되면 새 절차를 보류한다. 적용 후에 문제가 드러나면 영향을 받은 처리를 중지하고 검증한 버전으로 되돌린다. 이미 전송한 거래와 장부의 원본은 보존하고 복구 전후의 차이와 담당자의 판단을 기록한다.",
    stages: [
      ["고객 장부", "몇 개를 돌려줘야 할까?", "각 고객이 맡긴 수량에 입출금과 거래, 수수료를 반영한다."],
      ["보관 목록", "어느 곳에 몇 개가 있을까?", "지갑과 수탁자별로 실제 보관 수량과 사용할 권한을 확인한다."],
      ["시점 대조", "기록의 시각과 종류가 같을까?", "같은 시각과 같은 자산을 골라 장부와 보관 수량을 대조한다."],
      ["출금 확인", "한 번만 차감했을까?", "출금 번호를 따라가며 거래 확정 기록과 고객 장부의 차감 내역을 맞춘다."],
    ],
    controls: [
      ["핫 월렛", "온라인 서명을 허용한다", "평소의 소액 출금에 쓰며 건별 한도와 시간당 한도, 복구 담당자를 정한다."],
      ["웜 월렛", "이 예에서는 별도 승인을 요구한다", "정한 시간과 금액 안에서 서명을 허용하고 예외와 복구 담당자를 기록한다."],
      ["콜드 월렛", "인터넷에서 분리해 둔다", "보관 담당자와 복구 담당자가 별도 절차로 권한을 확인한다. 국내 보관 비율 계산에는 경제적 가치를 쓴다."],
      ["외부 수탁", "계약에 따라 자산을 맡긴다", "수탁자의 명세와 권한, 출금 내역을 별도로 대조한다. 지갑의 명칭과 사용 절차는 기관마다 다를 수 있다."],
    ],
    failures: [
      ["고객이 한 명 빠졌다", "원래 장부에서 빠진 채무를 찾아 분모를 고친다. 같은 고객이 두 번 들어갔는지도 확인한다.", "명단의 차이"],
      ["일시 차입이나 중복 주소가 있다", "차입과 상환을 확인하고 보관 수량을 중복으로 더하지 않았는지 조사한다.", "계약과 자금 이동"],
      ["수탁자의 명세가 늦거나 시각이 다르다", "미확인으로 기록하고 담당자에게 보고한다. 최신 명세와 독립된 거래 기록으로 다시 대조한다.", "기준 시각과 담당자"],
      ["서명 장치가 응답하지 않거나 블록이 바뀌었다", "같은 출금 번호로 서명 결과와 기존 거래를 조회한다. 다시 보내기 전에 거래 교체와 블록 확정 여부부터 확인한다.", "거래 식별값과 상태"],
      ["장부를 쓰다가 멈췄다", "기존 기록을 찾아 차감과 처리 완료 표시가 함께 남았는지 확인한다. 중복 차감을 막고 정정 이력을 남긴다.", "장부의 처리 번호"],
    ],
    question: "준비금 비율이 1.05여도 빠진 채무 20 BTC를 더하면 어떻게 될까?",
    idea: "확인한 자산은 105 BTC로 고정한다. 이번 목록의 채무는 100 BTC다. 목록에 넣지 못한 20 BTC를 분모에 더해 비율을 다시 구한다.",
    formula: "R=\\frac{A}{L}=\\frac{105}{100}=1.05",
    mobileFormula: "R=\\frac{A}{L}=\\frac{105}{100}=1.05",
    annotatedFormula: "R=\\frac{\\overbrace{A}^{\\text{확인 자산}}}{\\underbrace{L}_{\\text{포함 채무}}}=\\frac{105}{100}=1.05",
    operations: [
      {"expression": "105\\div100=1.05", "annotation": "확인한 자산을 목록에 올린 채무로 나눈 값이다."},
      {"expression": "100+20=120", "annotation": "빠진 고객에게 돌려줄 20 BTC를 더한다."},
      {"expression": "105\\div120=0.875", "annotation": "수정한 명단으로 계산하면 1보다 작아진다."},
    ],
    terms: [
      {"symbol": "A", "name": "확인 자산", "description": "비교하는 시점에 확인한 자산의 수량이다."},
      {"symbol": "L", "name": "포함 채무", "description": "같은 시점을 기준으로 목록에 넣은 고객에게 돌려줘야 할 수량이다."},
      {"symbol": "R", "name": "준비금 비율", "description": "확인 자산이 포함 채무의 몇 배인지 나타낸다."},
    ],
    assumptions: [
      "같은 시점의 BTC만 포함했고 분모는 0보다 크다.",
      "예시에서 누락한 20 BTC 외에 다른 차이는 없다고 가정한다.",
      "콜드 월렛 보관 비율은 다른 계산이다. 그 비율의 분모는 이용자 가상자산 전체의 경제적 가치다.",
    ],
    interpretation: "고객 한 명의 채무를 더하자 1.05가 0.875가 됐다. 목록에 포함한 범위가 달라지면 같은 자산으로 계산한 비율도 달라진다. 비율 하나로 회사 전체의 지급 능력과 앞으로의 출금 가능 여부, 감사의 적정성을 판단할 수 없다.",
    citations: [
      {
        id: "paper-fsc-vasp-custody",
        title: "금융위원회 가상자산이용자보호법 시행 문답",
        href: FSC_LAW,
        problem: "이용자 가상자산을 콜드 월렛에 얼마나 보관해야 하며 언제 그 비율을 계산해야 하는지 확인한다.",
        contribution: "경제적 가치를 기준으로 80% 이상을 상시 유지하고 매일 정해진 시점에 비율을 산정하는 방법을 안내한다.",
        assumptions: "적용할 때에는 가상자산업감독규정 제9조와 실제 보관 방식, 자산별 환산 기준을 함께 확인한다.",
        scope: "국내 가상자산사업자의 이용자 자산 보관 의무와 경제적 가치의 산정 범위를 설명한다.",
        notClaim: "보관 비율을 충족해도 지급 능력과 키 관리, 준비금 증명 자료의 완전성은 각각 검토해야 한다.",
      },
      {
        id: "paper-fatf-vasp-custody",
        title: "국제자금세탁방지기구 가상자산과 사업자에 관한 지침",
        href: FATF_VASP,
        problem: "외부 기관에 자산을 맡길 때 사업자가 져야 할 책임과 위험을 함께 살펴야 한다.",
        contribution: "가상자산사업자가 거래 상대와 서비스의 위험을 평가하고 그에 맞는 조치를 마련하는 원칙을 설명한다.",
        assumptions: "국내 법령과 보관 계약에서 정한 역할, 서비스가 실제로 지는 위험을 함께 고려한다.",
        scope: "가상자산사업자의 위험 평가와 자금세탁 방지를 위한 국제 지침으로 참고한다.",
        notClaim: "개별 수탁자나 지갑, 준비금 증명 상품의 안전성을 인증하지는 않는다.",
      },
    ],
    vizBeforeParagraph: { first: { 1: LedgerJoinViz, 2: ColdRatioBasisViz }, second: { 1: PorInclusionViz, 2: WithdrawalLifecycleViz } },
  },
  "vasp-wallet-security": {
    key: "vasp-wallet-security",
    eyebrow: "지갑 보관과 출금 승인",
    title: "민지가 승인한 출금이 그대로 처리됐을까?",
    lead: "민지가 0.3 BTC를 출금하려 한다. 승인한 주소와 금액이 서명 장치를 거쳐 거래 기록과 장부에 어떻게 남는지 따라간다.",
    boundary: "앞에서는 한 개씩 세 번 출금했다. 여기서는 서명과 거래 기록을 자세히 살피려고 별도의 사례를 든다. 하드웨어 보안 모듈(HSM)은 키를 쓰는 연산을 장치 안에 격리한다. 다자간 계산(MPC)은 여러 사람이 자료를 나눠 가지고 함께 계산하는 방식이다. 어느 쪽을 쓰든 고객이 어떤 출금을 요청했는지 확인할 절차가 필요하다.",
    firstId: "key-signing-boundary",
    firstTitle: "같은 세 명이라도 무엇을 맡았는지에 따라 권한이 다르다",
    firstBody: [
      "다섯 명이 하나씩 나눠 가진 키 조각 중 세 개가 있어야 서명할 수 있다고 하자. 또 다른 규정에 따라 업무 담당자 다섯 명 중 세 명의 승인도 받아야 한다. 서명 장치는 키 조각이 충분한지 확인할 수 있다. 그 조각을 낸 사람이 고객의 요청과 거래 한도를 검토했는지는 승인 기록을 봐야 안다.",
      "키를 만들 때는 참여자와 난수의 출처, 알고리즘과 설정을 기록한다. 누가 어느 조각을 보관하는지, 백업과 복구, 교체와 폐기는 누가 맡는지 정하고 권한을 회수하거나 자료를 폐기한 기록도 남긴다. 지갑마다 한 번에 보낼 수 있는 양과 일정 시간 동안 보낼 수 있는 양을 따로 정한다.",
      "이제 민지가 승인한 0.3 BTC 출금과 서명 장치가 받은 거래를 맞춰 본다. 받을 주소와 네트워크, 자산 종류, 금액과 수수료를 정해 둔 순서와 단위로 기록한다. 서비스가 쓰는 정책과 키 버전도 같은 요청에 연결한다. 이 기록을 정해진 형식으로 바꿔 해시 함수에 넣으면 두 쪽에서 비교할 수 있는 요약값이 나온다.",
      "어떤 거래 항목이 필요한지는 네트워크에 따라 달라진다. 비트코인은 이전 거래에서 아직 쓰지 않은 출력을 입력으로 지정한다. 계정 방식을 쓰는 이더리움에서는 보내는 계정의 거래 순서 번호인 논스와 실행할 명령을 담은 데이터도 확인한다. 업무 기록의 요약값과 네트워크의 서명 형식은 용도가 다르다. 서명 장치는 실제로 서명할 거래를 읽어서 승인한 항목과 대조해야 한다.",
      "요청 접수와 승인, 서명과 사후 대조를 한 사람이 모두 맡지 않게 한다. 예외가 필요하면 허용 범위와 승인 책임자, 사유와 종료 시각을 기록하고 사후에 검토한다. 평소에도 같은 예외 권한이 열려 있는지 살핀다.",
    ],
    secondId: "withdrawal-operations",
    secondTitle: "전송 결과를 모를 때는 기존 출금 번호부터 찾는다",
    secondBody: [
      "민지가 확인한 주소로 보낼 거래에 서명했다. 장부에서 언제 0.3 BTC를 빼야 할까? 서명할 수 있었던 시점과 거래가 확정된 시점을 구분해 보자.",
      "노드가 거래를 접수하면 블록에 들어가기 전 대기 목록에서 확인할 수 있다. 블록에 포함된 뒤에도 서비스가 정한 확정 기준을 충족했는지 확인한다. 대기 목록을 관찰하지 못한 채 블록에서 먼저 찾을 수도 있다. 단계마다 확인한 사실과 시각, 출금 번호와 거래 식별값을 남긴다.",
      "응답이 끊기면 기존 거래를 조회할 때까지 결과를 미확인으로 둔다. 수수료 조정으로 거래가 교체됐다면 예전 거래와 새 거래를 같은 요청에 연결한다. 블록이 바뀌어 거래가 빠지면 확정 여부를 다시 확인한다. 이미 쓴 장부를 정정할 때에는 원래 내역과 정정 사유를 함께 남긴다.",
      "장부에 출금 번호를 기록하고 같은 번호의 차감이 이미 있는지 확인한다. 한 건의 차감과 처리 완료 기록을 함께 저장하고, 어느 한쪽만 남았다면 같은 건을 다시 빼기 전에 원래 내역과 대조한다. 반복 처리해도 한 번 처리한 결과가 유지되는 성질을 멱등성이라고 한다.",
      "출금을 허용하는 시점에 미리 확인할 수 있는 것은 나중에 거래와 장부를 맞춰 볼 준비가 됐는지다. 아래 식에서 R은 이 준비 상태를 가리킨다. 거래 확정은 실제 전송 뒤 확인한다.",
    ],
    releaseId: "wallet-release",
    releaseTitle: "키를 복구한 뒤 예전 승인도 계속 통할까?",
    releaseSummary: "시험할 프로그램과 정책, 네트워크 설정, 키와 분할 자료, 승인자 명단, 기기 제어 프로그램과 복구 자료의 버전을 한 묶음으로 기록한다. 이전 버전과 새 버전에 같은 시험을 적용한다. 무단 처리와 미해결 차이가 없고 복구까지 확인되면 범위를 제한해 재개한다. 문제가 생기면 사용을 멈추고 검증한 설정으로 복구한다. 폐기한 키의 권한은 되살리지 않는다.",
    stages: [
      ["고객 요청", "무엇을 보낼까?", "민지의 출금 번호로 받을 주소와 0.3 BTC를 찾는다."],
      ["업무 승인", "누가 허용했나?", "거래 한도와 고객 확인, 별도 승인자의 판단을 기록한다."],
      ["서명과 전송", "무엇을 보냈나?", "서명한 거래 식별값으로 전송 결과와 블록 기록을 확인한다."],
      ["장부 대조", "몇 번 반영됐나?", "같은 출금 번호를 따라 고객 장부의 차감 한 건을 찾는다."],
    ],
    controls: [
      ["핫 월렛", "일상적인 소액 출금", "온라인 서명을 허용하되 건별 한도와 시간당 한도를 정한다. 관리자가 교체와 복구를 맡는다."],
      ["웜 월렛", "추가 승인이 필요한 출금", "여기서는 별도 담당자가 검토한 시간에만 서명을 허용하고 복구 담당자를 따로 둔다."],
      ["콜드 월렛", "네트워크와 분리한 보관", "평소에 온라인 서명을 허용하지 않는다. 지정한 참여자들이 별도 절차로 키 사용과 복구를 확인한다."],
      ["예시의 범위", "기관에 따라 명칭과 절차가 다르다", "운영 지침에서 실제 권한과 금액 한도를 확인한다. 보유한 주소 개수로 지갑의 권한을 판단할 수 없다."],
    ],
    failures: [
      ["화면과 실제 거래의 받을 주소가 다르다", "금액이 맞아도 서명 전에 멈춘다. 어떤 항목이 달랐는지 기록한다.", "거절 사유"],
      ["한 사람이 서로 다른 승인 역할을 겸한다", "같은 사람의 승인을 두 번 세지 않는다. 필요한 사람이 따로 승인할 때까지 보류한다.", "승인자 명단"],
      ["서명 장치나 노드가 응답하지 않는다", "어디까지 진행했는지 기존 기록을 조회한다. 결과가 불분명한 동안 새 거래를 만들지 않는다.", "출금 번호"],
      ["블록이 바뀌거나 장부의 일부만 저장됐다", "기존 거래를 찾아 확정 여부를 다시 판정하고 장부의 처리 내역과 대조한다.", "정정 기록"],
      ["키 조각을 복원하지 못하거나 옛 권한이 통한다", "운영 재개를 미룬다. 새 키와 승인자 목록을 확인하고 이전 권한을 거절하는지 다시 시험한다.", "복구 시험"],
    ],
    question: "서명 장치가 준비돼도 별도 승인이 없으면 출금을 허용할까?",
    idea: "같은 요청에서 다섯 조건을 검사한다. 확인한 조건에는 1, 충족하지 못한 조건에는 0을 넣는다. 논리곱은 모든 조건이 1일 때만 1이다.",
    formula: "W=I\\land P\\land A\\land S\\land R",
    mobileFormula: "\\begin{aligned}W&=I\\land P\\land A\\\\&\\quad\\land S\\land R\\end{aligned}",
    annotatedFormula: "W=\\underbrace{I\\land P\\land A}_{\\text{요청과 승인}}\\land\\underbrace{S\\land R}_{\\text{서명과 대조 준비}}",
    operations: [
      {"expression": "1\\land1\\land1\\land1\\land1=1", "annotation": "다섯 조건이 모두 맞으면 출금 절차를 진행할 수 있다."},
      {"expression": "1\\land1\\land0\\land1\\land1=0", "annotation": "세 번째 조건인 업무 승인이 빠지면 서명을 진행하지 않는다."},
    ],
    terms: [
      {"symbol": "I", "name": "요청 일치", "description": "고객이 확인한 네트워크와 받을 주소, 수량이 기록과 맞는다."},
      {"symbol": "P", "name": "정책 충족", "description": "금액과 빈도 한도, 허용한 주소와 거래 위험을 확인했다."},
      {"symbol": "A", "name": "업무 승인", "description": "필요한 권한을 가진 담당자가 역할을 나눠 승인했다."},
      {"symbol": "S", "name": "서명 대상 일치", "description": "서명 장치가 확인한 거래와 쓸 키의 버전이 승인 내역과 맞는다."},
      {"symbol": "R", "name": "대조 준비", "description": "같은 출금 번호를 따라 전송 결과를 확인하고 장부와 한 번씩 맞춰 볼 수 있다."},
      {"symbol": "W", "name": "진행 여부", "description": "1이면 이 절차에서 출금을 진행할 준비가 됐다."},
    ],
    assumptions: [
      "모든 값은 같은 출금 번호와 정책, 키의 버전을 기준으로 한다.",
      "서명에 필요한 키 조각과 업무 승인에 필요한 사람 수를 나눠 확인한다.",
      "확인하지 못한 조건이 있으면 보류한다.",
    ],
    interpretation: "다른 값이 모두 1이어도 A가 0이면 W는 0이다. W가 1인 경우에도 실제 거래가 확정됐는지, 고객 기기가 안전한지, 적용할 법적 의무를 충족했는지는 따로 확인한다.",
    citations: [
      {
        id: "paper-fsc-vasp-wallet",
        title: "금융위원회 가상자산이용자보호법 시행 관련 질의응답",
        href: FSC_LAW,
        problem: "이용자 자산을 어떻게 보관하고 손실에 어떻게 대비할지 확인한다.",
        contribution: "콜드 월렛 보관과 보험, 공제 또는 준비금 등 보호 조치의 기준을 설명한다.",
        assumptions: "운영 시점의 법령과 해당 사업자가 보관하는 자산의 범위를 함께 확인한다.",
        scope: "국내 가상자산사업자가 이용자 자산을 보호할 때 적용하는 기준을 다룬다.",
        notClaim: "특정 서명 장치나 키 분할 방식의 적합성은 사업자가 따로 검토해야 한다.",
      },
      {
        id: "paper-fatf-vasp-wallet",
        title: "국제자금세탁방지기구 가상자산과 사업자에 관한 지침",
        href: FATF_VASP,
        problem: "고객과 거래 상대방의 위험을 지갑 거래에서 어떻게 확인할지 살핀다.",
        contribution: "가상자산사업자가 위험에 맞는 통제를 마련하고 거래를 계속 살피는 원칙을 설명한다.",
        assumptions: "국내 법령과 사업자가 제공하는 서비스의 특성을 함께 확인한다.",
        scope: "가상자산사업자가 고객과 거래의 위험을 관리하는 일반 원칙을 다룬다.",
        notClaim: "키 생성 절차와 블록 확정 기준은 운영 환경에 맞춰 별도로 정한다.",
      },
    ],
    vizBeforeParagraph: { first: { 2: IntentDigestViz }, second: { 1: WithdrawalStatesViz } },
  },
  "vasp-unfair-trading": {
    key: "vasp-unfair-trading",
    eyebrow: "이상거래 감시와 사건 검토",
    title: "공지 20분 전에 사들인 사람이 상장 계획을 알고 있었을까?",
    lead: "상장 공지 20분 전에 매수가 체결됐다. 직원의 정보 열람과 주문 기록, 뒤늦게 들어온 취소를 따라가며 담당자가 무엇을 확인해야 하는지 살펴본다.",
    boundary: "앞에서 맞춰 본 지갑 잔액으로는 주문 과정이 보이지 않았다. 거래소에서 매수 주문 세 개 중 두 개가 체결되고 나머지 한 개가 취소됐다고 하자. 잔액이 늘어난 두 개만 보면 취소가 있었는지 모른다. 거래소가 주문과 체결, 취소를 각각 기록하는 이유다. 이제 상장 공지를 앞두고 매수가 있었던 가상의 사례를 살펴보자.",
    firstId: "information-order-boundary",
    firstTitle: "공지와 열람, 매수 시각을 한 줄에 놓는다",
    firstBody: [
      "거래소가 오후 세 시에 가상자산 X의 상장을 공지했다. 그날 오후 두 시 사십 분에 매수가 체결됐다. 거래소 직원의 계정에서 공지 전 상장 계획을 열어 본 기록도 있다. 그 계정과 매수 계정이 관련 있다는 제보가 들어왔다고 하자.",
      "먼저 문서를 만든 시각과 열람을 허용한 직무, 실제로 읽은 계정과 시각, 정보를 공개한 경로와 시각을 확인한다. 매수 계정의 명의와 자금 이동 내역, 접속 기록을 권한 범위에서 대조한다. 여럿이 같은 기기를 썼다면 접속 위치나 기기 정보가 같아도 거래한 사람이 다를 수 있다. 자료의 출처와 확인한 시점, 규칙의 버전과 불확실한 점을 함께 적는다.",
      "별도의 주문 한 건으로 기록이 늦게 도착한 경우를 보자. 거래소는 접수한 지 3초 만에 주문을 취소했다. 감시 시스템은 이 사실을 40초에 알았다. 담당자가 10초에 본 화면에는 취소가 없었다. 10초의 기록은 보존하고 취소가 도착한 뒤 정정본을 만들어 두 결과를 비교한다.",
      "주문 번호에 접수와 정정, 취소와 체결을 모은다. 처리한 시각과 감시 시스템이 받은 시각을 구분한다. 기록이 같은 시각을 가리키면 거래소가 부여한 순번도 대조한다. 일부가 체결된 주문은 남은 수량을 따로 계산한다. 시계가 어긋났거나 순번이 비면 그 구간의 선후관계를 확정하기 어렵다.",
      "이 자료에서 확인한 사실은 공지보다 매수가 20분 앞섰다는 점이다. 그 계획을 실제로 누가 알았는지, 거래 판단에 어떤 영향을 줬는지, 공개 시점이 법에서 정한 요건을 충족하는지는 추가로 확인한다.",
    ],
    secondId: "manipulation-surveillance-case",
    secondTitle: "프로그램이 낸 경보를 사람이 어떻게 검토할까?",
    secondBody: [
      "담당자는 경보가 가리키는 원래 거래부터 살핀다. 매수와 매도 계정의 실제 거래 주체가 같은지, 주문을 정정하고 취소한 시각에 반대쪽에서는 무엇이 체결됐는지 확인한다. 어느 가격대에서 주문이 보였고 당시 가격과 거래량은 어떻게 달라졌는지도 각기 기록한다.",
      "공통된 계정 정보나 빨리 취소한 주문은 검토할 단서다. 호가를 양쪽으로 내는 시장 조성자는 가격 변화에 따라 기존 주문을 자주 취소하기도 한다. 오입력이나 시장 전체에 영향을 준 뉴스가 있었는지 살핀다. 일치하는 정황과 어긋나는 자료를 함께 남겨 담당자가 판단 과정을 설명할 수 있게 한다.",
      "하루 480건의 경보가 들어오고 한 건을 보는 데 10분이 걸리면 4,800분이 필요하다. 네 명이 한 사람당 하루 360분씩 쓰면 1,440분이다. 144건만 볼 수 있어 하루에 336건이 남는다. 긴급한 건을 처리할 경로와 추가 인력을 마련하고 오래 남아 있는 경보의 대기 시간도 추적한다.",
      "국내 가상자산이용자보호법 제12조에 따라 가상자산시장을 개설해 운영하는 사업자는 이상거래를 상시 감시하고 필요한 조치를 취한다. 감시 중 제10조 위반이 의심되면 지체 없이 금융위원회와 금융감독원장에게 통보한다. 위반 혐의가 충분히 증명된 경우 등 금융위원회가 고시한 경우에는 지체 없이 수사기관에 신고하고 그 사실을 금융위원회와 금융감독원장에게 보고한다.",
      "경보가 나오면 담당자는 거래 기록과 반대 증거를 검토하고 필요한 조치를 맡은 사람에게 전달한다. 경보가 울린 때와 검토 결과, 통보나 신고가 필요하다고 판단한 때와 실제 처리 시각을 각각 적는다. 법정 의무를 미루는 일이 없도록 긴급한 사안은 일반 대기열과 별도로 처리한다. 아래 비율은 검토 인력이 충분한지 살펴보기 위한 값이다.",
    ],
    releaseId: "market-release",
    releaseTitle: "새 감시 방식이 놓친 거래와 늦어진 검토를 함께 센다",
    releaseSummary: "경보 기준을 고르는 자료와 성능을 잴 자료를 나눈다. 다른 기간과 종목을 남겨 두었다가 확인할 거래 중 몇 건을 놓쳤는지, 경보 중 몇 건이 실제 검토 대상이었는지 비교한다. 새 방식은 기존 방식과 나란히 시험하되 시험 결과가 외부에 전송되지 않게 한다. 기존 감시와 통보 절차는 계속 운영한다. 승인 후에도 적용 범위를 조금씩 넓히고 누락이나 지연이 생기면 검증한 버전으로 되돌릴 수 있게 기록한다.",
    stages: [
      ["시각 대조", "어떤 기록이 먼저일까?", "상장 문서를 만들고 열람하고 공개한 시각을 매수 주문과 체결 시각에 맞춘다."],
      ["주문 복원", "나중에 알게 된 사실은 무엇일까?", "실제 발생한 시각과 자료를 받은 시각을 나눠 최초 기록과 정정본을 만든다."],
      ["사건 검토", "다른 설명도 가능할까?", "담당자가 원거래와 계정의 관계, 당시 시장 상황과 반대 증거를 살핀다."],
      ["권한 확인", "누가 어떤 조치를 취했을까?", "내부 검토와 통보, 신고, 보고에 필요한 근거와 담당자, 처리 시각을 구분해 남긴다."],
    ],
    controls: [
      ["열람 기록", "권한과 실제 열람", "문서를 읽은 시각과 당시 계정을 확인한다. 열람 권한이 있다는 이유로 문서를 봤다고 단정하지 않는다."],
      ["계정 관계", "서로 다른 사람일 가능성", "본인 확인 자료와 자금 이동, 접속 기기 등 근거의 출처를 확인하고 반대되는 자료도 남긴다."],
      ["시장 기록", "주문과 체결은 따로 확인", "원래 주문 번호와 순번을 기준으로 정정과 취소, 체결 수량을 대조한다."],
      ["사건 기록", "경보 이후의 판단", "추가 검토와 내부 종결, 법에 따른 통보와 신고의 사유를 남긴다. 점수만으로 부당이득이나 위법 여부를 정하지 않는다."],
    ],
    failures: [
      ["취소 자료의 5%가 빠졌다", "순번이 빈 구간을 찾는다. 주문 수가 같으면 취소 비율이 낮게 보일 수 있다. 누락된 자료를 복구해 계산을 반복한다.", "최초 결과와 정정본"],
      ["관련 없는 계정을 한 사람으로 묶었다", "공용 기기를 쓴 별개의 고객과 정보 전달 기록이 있는 사례를 각각 준비한다. 연결 근거와 반대 증거를 다시 확인한다.", "계정 연결의 오류"],
      ["정상적인 시장 조성에도 경보가 울린다", "새 기준을 정하는 데 쓰지 않은 기간과 종목으로 잘못된 경보와 놓친 거래를 함께 센다.", "검토 대상과 대조한 결과"],
      ["담당자가 경보를 제때 볼 수 없다", "미처리 건수와 가장 오래 기다린 시간을 확인한다. 긴급 처리 경로와 인력, 업무 분담을 점검한다.", "대기 시간"],
      ["시험 경보가 실제 외부 전송으로 이어진다", "모의 경로를 중단하고 실제 전송 내역과 권한을 확인한다. 무단 전송이 없는지 재시험한다. 법에 따른 실제 조치는 계속한다.", "시험 전송 기록"],
    ],
    question: "경보를 모두 보려면 지금 쓸 수 있는 시간의 몇 배가 필요할까?",
    idea: "하루 경보 수에 한 건의 평균 검토 시간을 곱한다. 네 명이 그날 쓸 수 있는 시간을 합해 분모에 넣는다. 분자와 분모의 단위가 모두 분이므로 결과에는 단위가 없다.",
    formula: "Q=\\frac{A m}{H}=\\frac{480\\times10}{4\\times360}\\approx3.33",
    mobileFormula: "\\begin{gathered}Q=\\frac{A m}{H}\\\\=\\frac{480\\times10}{4\\times360}\\approx3.33\\end{gathered}",
    annotatedFormula: "Q=\\frac{\\overbrace{A m}^{\\text{필요한 시간}}}{\\underbrace{H}_{\\text{쓸 수 있는 시간}}}=\\frac{4{,}800}{1{,}440}\\approx 3.33",
    operations: [
      {"expression": "480\\times10=4{,}800", "annotation": "그날 들어온 모든 경보를 확인하는 데 필요한 시간이다."},
      {"expression": "4\\times360=1{,}440", "annotation": "네 명의 담당자가 경보 검토에 쓸 수 있는 시간을 합했다."},
      {"expression": "4{,}800\\div1{,}440\\approx3.33", "annotation": "필요한 시간을 확보한 시간으로 나눴다."},
      {"expression": "480-1{,}440\\div10=336", "annotation": "하루 검토를 마치고도 남은 경보 수다."},
    ],
    terms: [
      {"symbol": "A", "name": "하루 경보 수", "description": "하루 동안 감시 프로그램이 검토를 요청한 건수다."},
      {"symbol": "m", "name": "평균 검토 시간", "description": "한 건을 확인하는 데 걸리는 시간을 분으로 나타낸다."},
      {"symbol": "H", "name": "쓸 수 있는 시간", "description": "담당자들이 그날 경보를 보는 데 쓸 수 있는 시간을 분 단위로 모두 더한다."},
      {"symbol": "Q", "name": "시간의 비율", "description": "모든 경보를 확인하는 데 필요한 시간을 담당자들이 쓸 수 있는 시간으로 나눈 값이다."},
    ],
    assumptions: [
      "하루 경보 수와 평균 검토 시간, 담당자별로 확보한 시간은 같게 유지된다고 가정한다.",
      "첫날을 시작할 때 대기 중인 경보가 없고 담당자들은 주어진 시간을 모두 쓸 수 있다.",
      "H는 0보다 크다. 급한 사안의 처리 시한이나 검토 품질은 별도로 확인한다.",
    ],
    interpretation: "검토에 필요한 시간은 확보한 시간의 약 3.33배다. 같은 상황이 닷새 계속되면 1,680건이 쌓인다. 이 비율이 1 이하여도 놓친 거래가 있는지, 경보가 한꺼번에 몰릴 때 제때 볼 수 있는지 따로 시험한다.",
    citations: [
      {
        id: "paper-fsc-market-surveillance",
        title: "금융위원회 가상자산 이상거래 상시감시 현장점검",
        href: FSC_SURVEILLANCE,
        problem: "거래소의 감시와 예방 조치, 위반이 의심될 때의 통보와 신고 절차를 확인한다.",
        contribution: "이상거래를 가려낸 뒤 계정과 매매를 분석하고 검토 결과를 정리하는 과정을 예로 든다.",
        assumptions: "개별 사안에 적용할 때에는 가상자산이용자보호법 제12조와 하위 규정, 실제 거래 내용을 함께 확인한다.",
        scope: "국내에서 가상자산시장을 운영하는 사업자의 이상거래 감시 의무를 다룬다.",
        notClaim: "경보 한 건만으로 위반 여부를 판단하거나 고발을 결정하는 기준을 제시하지 않는다.",
      },
      {
        id: "paper-fsc-unfair-results",
        title: "금융위원회 가상자산 불공정거래 조사 2년 성과",
        href: FSC_RESULTS,
        problem: "거래소가 위반을 의심해 통보한 뒤 금융당국이 조사하고 조치하는 과정을 구분한다.",
        contribution: "2026년 7월 20일을 기준으로 국내 불공정거래 조사 현황과 주요 조치 내용을 공개했다.",
        assumptions: "집계한 시기와 조사 대상, 개별 사건의 사실관계를 나눠 읽어야 한다.",
        scope: "2024년 법 시행 이후 거래소의 감시와 혐의 통보, 금융당국의 조사와 조치를 정리한 공개 자료다.",
        notClaim: "공개된 건수나 평균값으로 개별 프로그램의 정확도나 시장 전체의 위반 비율을 추정할 수 없다.",
      },
    ],
    vizBeforeParagraph: { first: { 1: InfoAccessTimelineViz, 2: LateCancelGenerationViz }, second: { 1: SpoofReconstructionViz, 2: AlertQueueBacklogViz } },
  },
};

function FlowViz({ config }: { config: Config }) {
  return (
    <figure
      data-viz={`${config.key}-flow`}
      data-viz-canvas
      className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <figcaption className="border-b border-border/70 px-4 py-4 sm:px-5">
        <p className="text-sm font-semibold">거래를 따라가며 대조할 기록</p>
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

export default function VaspOperationsArticle({ article, ...pictures }: { article: ArticleKey } & SectionPictures) {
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
        {config.firstBody.map((paragraph, index) => {
          const Picture = config.vizBeforeParagraph?.first?.[index];
          return (
            <Fragment key={paragraph}>
              {Picture && <Picture />}
              <p className="leading-7">{paragraph}</p>
            </Fragment>
          );
        })}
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
        {config.secondBody.map((paragraph, index) => {
          const Picture = config.vizBeforeParagraph?.second?.[index];
          return (
            <Fragment key={paragraph}>
              {Picture && <Picture />}
              <p className="leading-7">{paragraph}</p>
            </Fragment>
          );
        })}
        <ExplainedFormula question={config.question} idea={config.idea} formula={config.formula} mobileFormula={config.mobileFormula} annotatedFormula={config.annotatedFormula} operations={config.operations} terms={config.terms} assumptions={config.assumptions} interpretation={config.interpretation} />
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
