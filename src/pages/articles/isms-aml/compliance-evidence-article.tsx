import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { Fragment, type ReactNode } from "react";

type ArticleKey =
  | "aml-fds-deep"
  | "isms-privacy-lifecycle"
  | "isms-privacy-policy";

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

const KISA_ISMS = "https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do";
const KOFIU_STR = "https://kofiu.go.kr/kor/policy/amls03.do";
const FATF_VASP = "https://www.fatf-gafi.org/content/dam/fatf/documents/recommendations/Updated-Guidance-VA-VASP.pdf";
const PIPA = "https://www.law.go.kr/법령/개인정보보호법";
const PRIVACY_GUIDE = "https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000257592&chrClsCd=010201";
const PIPC_BEHAVIOR = "https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=9888";

const CONFIG: Record<ArticleKey, Config> = {
  "aml-fds-deep": {
    key: "aml-fds-deep",
    eyebrow: "이상거래 탐지와 담당자의 검토",
    title: "정오에 울린 경보를 내일 다시 계산하면 같을까?",
    lead: "한울무역의 송금 기록으로 정오의 경보를 다시 확인한다. 낮 한 시에야 들어온 거래 기록도 정오에 볼 수 있었을까?",
    boundary: "이상거래 탐지 시스템(FDS)은 담당자가 검토할 거래를 찾는다. 두 가지를 시험해 보자. 정오의 경보를 그때 알 수 있었던 자료로 재현할 수 있는가? 새 기준이 찾아낸 건을 담당자가 제때 검토할 수 있는가?",
    firstId: "signal-case-pipeline",
    firstTitle: "송금한 시각과 그 기록을 받은 시각을 나란히 적는다",
    firstBody: [
      "한울무역이 대금을 보낸 곳은 지난달 한 곳에서 이번 달 세 곳으로 늘었다. 돈을 보낸 횟수는 또 다른 수치다. 같은 곳에 여러 번 보낼 수 있기 때문이다. 이번에는 정오를 기준으로 지난 24시간 동안 몇 번 보냈는지 세어 보자.",
      "정오까지 확인한 송금은 다섯 건이다. 오전 열한 시 송금 한 건은 기록이 낮 한 시에 도착했다. 송금한 시각만 보면 집계 대상이지만 정오에는 아직 알 수 없었다. 두 시각을 함께 저장하면 당시의 다섯 건과 뒤늦게 추가된 한 건을 구별할 수 있다.",
      "다음 날 정오의 판단을 다시 계산해 본다. 원거래 번호와 자료 출처, 그때 적용한 고객 정보, 집계 기간과 계산 방법, 규칙과 모형을 그대로 쓴다. 늦게 온 한 건과 정오 뒤에 발생한 거래를 추가해도 그날 정오에 센 값은 다섯 건이어야 한다.",
      "담당자는 경보 번호에서 원래 거래를 찾아 같은 목적의 지급 내역을 하나의 검토 건으로 묶는다. 세 곳 중 두 곳의 청구서가 맞으면 한 곳의 지급 근거를 더 살핀다. 자료를 대조한 사람과 검토 번호, 추가로 확인할 질문을 기록한다.",
    ],
    secondId: "rules-model-chain",
    secondTitle: "경보를 받지 못한 거래까지 살펴야 누락을 셀 수 있다",
    secondBody: [
      "규칙은 수취인 수가 달라진 것처럼 미리 정해 둔 변화에 반응한다. 통계 모형은 여러 항목을 종합해 어떤 건부터 볼지 순서를 정하는 데 쓸 수 있다. 두 결과는 적용한 기준과 함께 기록한다. 가상자산 주소에 붙은 분류는 출처와 갱신일, 신뢰도를 확인한다. 분류만으로 당사자를 확정하거나 거래를 제한할 수는 없다.",
      "평가 자료를 따로 조사했더니 검토가 꼭 필요했던 거래가 열 건이었다. 경보가 울린 열네 건 중 일곱 건이 그 열 건에 속한다. 울린 경보 중 맞은 비율인 정밀도는 7을 14로 나눈 50퍼센트다. 필요한 열 건 중 찾아낸 비율인 재현율은 7을 10으로 나눈 70퍼센트다. 경보가 없었던 세 건을 찾아야 두 번째 값을 제대로 구할 수 있다.",
      "이제 하루 업무량을 따로 계산한다. 하루 600건이 들어오고 여섯 명이 각자 360분을 검토에 쓴다. 한 건에 12분이면 하루 180건까지 검토할 수 있다. 대기 중인 건이 없던 날에도 420건이 남는다. 같은 조건이 닷새 동안 이어지면 2100건이 쌓인다.",
      "평균만 보면 오래 기다린 건을 놓칠 수 있다. 아직 대기 중인 가장 오래된 건과 검토 기한, 놓친 거래의 유형을 함께 살핀다. 업무가 밀리면 담당 인력과 우선순위를 재검토한다. 의심거래보고 의무를 업무량에 따라 바꿀 수는 없다.",
    ],
    releaseId: "fds-release",
    releaseTitle: "경보가 여덟 배로 늘어난 새 방식을 시험한다",
    releaseSummary: "기준을 정할 때 보지 않은 기간의 거래를 준비한다. 기존 방식과 새 방식에 같은 기록을 시간순으로 넣고 유형별 누락과 정밀도, 대기 시간을 비교한다. 새 방식은 외부 제출이나 거래 변경을 할 수 없게 두고 결과만 모은다. 검토자가 적용 범위를 정하고 문제가 생기면 이전 규칙과 모형을 복구한 뒤 같은 사례로 결과를 확인한다.",
    stages: [
      ["원거래", "지급 내역", "거래처별로 송금한 시각과 기록이 도착한 시각을 본다."],
      ["집계", "송금 횟수", "정오까지 들어온 기록 중 지난 하루 동안 보낸 건을 센다."],
      ["경보", "달라진 거래", "거래처 수와 송금 횟수를 구별해 근거를 남긴다."],
      ["검토", "남은 질문", "대금과 청구서를 맞춰 설명이 필요한 건을 찾는다."],
    ],
    controls: [
      ["규칙", "무엇이 달라졌나?", "거래처 수처럼 정해 둔 항목을 전과 비교한다."],
      ["통계 모형", "어디부터 볼까?", "점수에 영향을 준 항목과 적용한 모형을 기록한다."],
      ["주소 분류", "누가 언제 분류했나?", "자료의 출처와 신뢰도, 다른 해석이 가능한지 살핀다."],
      ["담당자", "근거를 확인했나?", "실제 거래와 자료를 대조하고 확인한 범위를 적는다."],
    ],
    failures: [
      ["정오의 결과가 여섯 건이다", "늦게 받은 자료가 정오 집계에 들어갔는지 확인한다. 당시 볼 수 있었던 다섯 건으로 다시 계산한다.", "수집 시각"],
      ["보고한 여섯 건만 평가했다", "경보가 울리지 않은 건까지 다시 조사해 전체 검토 대상을 정한다.", "평가 대상"],
      ["담당자가 제때 보지 못한다", "미처리 건의 대기 시간과 기한, 담당자별로 쓸 수 있는 시간을 확인한다.", "검토 여력"],
      ["시험 중 외부에 영향을 줄 수 있다", "시험을 멈추고 제출과 거래 변경 권한을 점검한다. 이전 방식으로 돌아가 재검증한다.", "복구 기록"],
    ],
    question: "경보 600건을 다 보려면 지금 확보한 시간의 몇 배가 필요할까?",
    idea: "하루에 필요한 검토 시간을 팀 전체가 쓸 수 있는 시간으로 나눈다. 분자와 분모를 모두 분 단위로 맞춘다.",
    formula: "Q=\\frac{A\\,m}{H}",
    annotatedFormula: "Q=\\frac{\\overbrace{A\\,m}^{\\text{필요한 시간}}}{\\underbrace{H}_{\\text{쓸 수 있는 시간}}}",
    operations: [
      {"expression": "600\\times12=7200", "annotation": "경보 600건에 각 12분이 든다."},
      {"expression": "6\\times360=2160", "annotation": "여섯 명이 검토에 쓸 수 있는 시간을 더한다."},
      {"expression": "Q=7200/2160\\approx3.33", "annotation": "하루에 쓸 수 있는 시간의 약 3.33배가 필요하다."},
    ],
    terms: [
      {"symbol": "A", "name": "하루 경보 수", "description": "이번 계산에서 하루에 새로 접수한 건수다."},
      {"symbol": "m", "name": "건당 검토 시간", "description": "한 건을 마칠 때까지 담당자가 쓰는 평균 시간이다."},
      {"symbol": "H", "name": "하루 가용 시간", "description": "모든 담당자가 하루에 검토에 쓸 수 있는 시간의 합이다."},
      {"symbol": "Q", "name": "시간의 비율", "description": "필요한 시간을 확보한 시간으로 나눈 값이다."},
    ],
    assumptions: [
      "모든 경보를 한 건씩 따로 검토하고 건별 시간은 같다고 가정한다.",
      "검토에 쓸 수 있는 시간은 0보다 크고 다른 업무에 쓰는 시간을 이미 뺐다.",
    ],
    interpretation: "1을 넘으면 필요한 시간이 더 많다. 여기서는 하루에 5040분이 부족하다. 이 값은 검토 인력을 배치할 때 쓴다. 개별 거래를 보고해야 하는지는 그 거래의 근거를 따로 확인한다.",
    citations: [
      {
        id: "paper-fatf-vasp-monitoring",
        title: "국제자금세탁방지기구 가상자산과 사업자에 관한 지침",
        href: FATF_VASP,
        problem: "고객의 위험과 거래 목적에 맞춰 가상자산 거래를 계속 살핀다.",
        contribution: "자동으로 보낸 경보를 사람이 검토하고 적용한 규칙이 제대로 작동하는지 확인하는 원칙을 제시한다.",
        assumptions: "국내 법령과 기관의 위험 평가, 적용 시점을 따로 확인한다.",
        scope: "가상자산사업자의 지속적인 고객확인과 거래 점검에 관한 지침이다.",
        notClaim: "특정 경보나 점수만으로 의심할 만한 근거가 충분한지 판단할 수 없다.",
      },
      {
        id: "paper-kofiu-str-fds",
        title: "KoFIU · 의심거래보고제도",
        href: KOFIU_STR,
        problem: "이상거래를 찾아내는 일과 법률에 따라 보고하는 일을 구분한다.",
        contribution: "의심할 만한 합당한 근거와 국내 보고 절차를 설명한다.",
        assumptions: "2026년 8월 14일자 거래라면 당시의 법령과 기관에서 정한 담당자의 권한을 확인한다.",
        scope: "대한민국 의심거래보고제도에 관한 공식 안내다.",
        notClaim: "경보나 보고만으로 거래가 자동으로 동결되거나 혐의가 확정되는 것은 아니다.",
      },
    ],
  },
  "isms-privacy-lifecycle": {
    key: "isms-privacy-lifecycle",
    eyebrow: "개인정보의 보유와 파기",
    title: "어제 지운 주소가 복구 뒤 다시 나타났다",
    lead: "주문서에서 배송지를 지웠지만 지난주 사본을 복원하자 옛 주소가 다시 나타났다. 주소가 어디에 남았는지, 언제 지워야 하는지, 복원할 때는 무엇을 확인해야 하는지 살핀다.",
    boundary: "개인정보 보호법 제21조에 따르면 보유 기간이 지나거나 처리 목적을 달성하는 등 개인정보가 불필요해지면 지체 없이 파기한다. 다른 법령에 따라 보존해야 하는 정보는 그 범위만 가려 다른 개인정보와 분리해 저장하고 관리한다.",
    firstId: "purpose-retention-ledger",
    firstTitle: "채용이 끝난 날부터 30일을 세면 언제일까?",
    firstBody: [
      "기간을 계산해 보기 위해 이번에는 이력서 한 건을 보자. 기준은 채용을 마친 날이고, 예시 규정은 그 다음 날부터 달력으로 30일을 센다. 실제로는 수집과 보관에 어떤 근거가 있는지 먼저 확인한다. 기간이 남았어도 목적이 끝나 더 필요하지 않은 정보라면 파기를 검토한다.",
      "채용을 8월 14일에 마쳤다고 하자. 8월 15일부터 31일까지 17일을 센 뒤 9월 1일부터 13일까지 13일을 더 센다. 어느 시간대와 달력을 썼는지, 당시 적용한 규정은 어느 판인지 남겨야 다른 담당자가 같은 날짜를 구할 수 있다.",
      "다른 법령에 따라 일부 항목을 더 보존할 의무가 있다면 근거 조항과 책임자, 필요한 항목과 접근 권한, 시작 시점과 종료 조건을 따로 적는다. 해당하지 않는 자료까지 함께 남기지 않는다. 보존 의무가 끝났을 때 다른 근거가 더 없으면 지체 없이 파기한다.",
    ],
    secondId: "deletion-derived-data",
    secondTitle: "저장한 곳마다 삭제 결과가 달라질 수 있다",
    secondBody: [
      "이력서에서 복사하거나 가공한 자료를 찾아보자. 이 사례에서는 원본, 검색 색인, 분석용 표, 모델에 쓸 특성 저장소, 백업, 상담용 파일에 자료가 남았다. 임시 저장소에도 사본이 있는지 살핀다. 같은 사람의 자료라는 사실을 확인할 수 있는 번호로 각 위치와 담당자를 연결한다.",
      "같은 삭제 요청을 다시 처리해도 결과가 달라지지 않아야 한다. 처리 결과는 삭제 완료, 대상 없음, 별도 보존, 처리 실패로 나눈다. 대상을 찾지 못했다면 조회 조건과 접근 권한부터 확인한다. 검색 화면에서 404 응답을 받거나 암호화 또는 가명 처리를 했다는 사실만으로 파기를 입증할 수는 없다.",
      "즉시 바꿀 수 없는 백업이라면 보관 근거와 만료 시점, 접근 제한, 실제 파기 방법을 함께 확인한다. 기술적 제약이 별도의 보존 근거가 되지는 않는다. 삭제 대상을 구분할 최소한의 정보와 처리 순서를 별도로 관리하고, 복원할 때는 그 기록을 먼저 반영한다. 이 표시 자체도 목적과 기간을 정해 관리한다.",
      "모델용 특성을 새로 모을 때는 수집 경로와 필요성, 정보주체가 입을 피해, 피해를 줄일 조치와 남는 위험을 살핀다. 개인정보 보호법 제33조에 따른 영향평가 대상인지는 별도로 판단한다. 특성 저장소의 자료가 사라졌더라도 이미 학습된 모델에 미친 영향까지 사라졌는지는 별도 검증이 필요하다.",
    ],
    releaseId: "lifecycle-release",
    releaseTitle: "백업을 되살린 뒤 주소가 다시 검색되는지 시험한다",
    releaseSummary: "같은 시험 자료에 기존 절차와 새 절차를 각각 적용한다. 규정의 판과 시행일, 기한, 예외 항목, 파생 자료의 처리 결과, 복원 시험과 책임자를 기록한다. 문제가 생기면 새 절차의 적용을 멈추고 확인된 이전 절차로 돌아간다. 이미 파기한 개인정보를 다시 넣어서는 안 된다.",
    stages: [
      ["목적", "무엇에 쓰는가?", "주소를 받은 목적과 보관 근거를 찾는다."],
      ["기한", "언제까지 필요한가?", "기준이 되는 사건과 보유 기간을 적는다."],
      ["파기", "어디에 남았는가?", "사본마다 담당자와 처리 결과를 확인한다."],
      ["복원", "다시 나타나는가?", "삭제한 뒤의 기록을 반영하고 검색한다."],
    ],
    controls: [
      ["목록", "누구의 정보인가?", "정보주체와 항목, 이용 목적과 법적 근거를 기록한다."],
      ["경로", "원본에서 무엇을 만들었나?", "검색 색인과 분석 자료, 외부로 내보낸 파일의 번호를 원본에 연결한다."],
      ["기준일", "기간은 언제부터 셀까?", "시작 사건과 기간, 적용한 규정과 시간대를 고정한다."],
      ["별도 보존", "누가 관리하는가?", "남길 근거와 범위, 접근을 허용한 담당자와 종료 조건을 확인한다."],
    ],
    failures: [
      ["주문서만 지운다", "같은 번호로 검색 색인을 조회한다. 주소가 나오면 담당자를 정해 다시 처리한다.", "저장 위치별 결과"],
      ["예전 백업을 복원한다", "서비스를 연결하기 전에 삭제 표시를 다시 적용한다. 주문 조회와 주소 검색에서 같은 값이 나타나는지 확인한다.", "복원 전후의 조회"],
      ["예외 항목을 빠뜨린다", "보존 의무의 최소 범위와 종료 조건을 확인한 뒤 승인한 범위만 따로 관리한다.", "예외 항목별 근거"],
      ["분석 자료가 남는다", "새 절차의 적용을 중지하고 확인한 이전 절차로 돌아간다. 남은 값은 담당자에게 넘겨 처리한다.", "조치 결과"],
    ],
    question: "예시에 정한 보유 기한을 어떻게 계산할까?",
    idea: "기준일부터 기간이 끝나는 날짜를 구한다. 별도 보존 의무가 있는 항목은 따로 확인한다.",
    formula: "D=t+T",
    annotatedFormula: "\\underbrace{D}_{\\text{기한}}=\\underbrace{t}_{\\text{기준일}}+\\underbrace{T}_{\\text{일수}}",
    operations: [
      {"expression": "t+T", "annotation": ["기준일 다음 날을 첫날로 센다.", "8월에 17일, 9월에 13일을 센다."]},
      {"expression": "17+13=30", "annotation": "예시에서 30일이 되는 날은 9월 13일이다."},
    ],
    terms: [
      {"symbol": "t", "name": "기준일", "description": "채용이 끝난 8월 14일이다."},
      {"symbol": "T", "name": "보유 일수", "description": "이 사례에서 계산에 쓴 30일이다."},
      {"symbol": "D", "name": "보유 기한", "description": "예시 규정에 따른 마지막 날이다."},
    ],
    assumptions: [
      "예시에서는 주말과 공휴일도 포함해 달력으로 센다.",
      "30일은 예시를 위해 정한 기간이다. 실제로 적용할 근거와 기간은 따로 확인한다.",
    ],
    interpretation: "8월 14일 다음 날부터 세면 9월 13일이다. 그날 별도 보존 의무가 남은 항목은 다른 정보와 나눠 관리한다. 해당 의무가 끝났다고 처음부터 30일을 다시 세지 않는다.",
    citations: [
      {
        id: "paper-pipa-lifecycle",
        title: "국가법령정보센터 · 개인정보 보호법",
        href: PIPA,
        problem: "개인정보의 이용 목적과 보유 기간, 파기 의무와 예외, 정보주체의 권리를 확인한다.",
        contribution: "법률의 조문과 시행 시기별 개정 이력을 제공한다.",
        assumptions: "이 사례는 2026년 11월 2일을 기준으로 조문을 살핀다. 실제로 파기할 때는 그 시점의 법령과 별도 보존 의무를 확인한다.",
        scope: "국내 개인정보 처리와 파기 의무를 살핀다.",
        notClaim: "예시의 30일은 모든 자료에 적용되는 법정 기간이 아니다. 분리 보관만으로 파기 의무를 다한 것도 아니다.",
      },
      {
        id: "paper-kisa-privacy-lifecycle",
        title: "KISA · ISMS-P 인증기준 안내서 2023.11",
        href: KISA_ISMS,
        problem: "보유 기간이 지난 개인정보를 안전하게 파기했는지 확인한다.",
        contribution: "보유와 파기, 분리 보관을 점검할 때의 확인 사항과 결함 사례를 제공한다.",
        assumptions: "현재 적용할 인증 기준과 법령을 실제로 자료가 이동하는 경로에 맞춰 검토한다.",
        scope: "개인정보 처리 단계에서 인증 심사에 참고할 사항을 다룬다.",
        notClaim: "원본을 지운 작업 기록만으로는 가공 자료와 백업의 파기 결과를 알 수 없다.",
      },
    ],
  },
  "isms-privacy-policy": {
    key: "isms-privacy-policy",
    eyebrow: "개인정보 처리방침과 이용자의 선택",
    title: "주소를 적은 뒤 광고 회사에 무엇이 갔을까?",
    lead: "물건을 주문하며 주소를 남겼다. 광고를 거절했는데도 광고 회사로 식별자가 갔다. 화면에 적힌 설명은 어디서부터 실제 처리와 어긋났을까?",
    boundary: "이 쇼핑몰은 이용자가 따로 허용한 경우에만 맞춤형 광고용 식별자를 전송하기로 했다. 방침에 처리 내용을 공개하는 일과 각각의 처리에 필요한 근거를 갖추는 일은 구분한다. 계약을 이행하거나 법령상 의무를 지키기 위해 필요한 처리도 있다.",
    firstId: "notice-consent-boundary",
    firstTitle: "주소를 받을 때 보인 화면과 이용자의 선택을 맞춰 본다",
    firstBody: [
      "시험 주문 한 건을 따라가 보자. 쇼핑몰은 구매자에게 받은 배송지를 주문 기록에 넣고 배송 업체에 전달한다. 이 정보가 어떤 경로로 들어왔는지, 필수인지 선택인지, 이용 목적과 근거는 무엇인지 기록한다. 보유 기간과 담당자, 정보를 받거나 처리를 맡은 곳, 국외 이전 여부도 확인한다.",
      "방침에는 목적과 항목, 보유 기간과 처리 방법을 구체적으로 밝힌다. 위탁하는 일과 제공하는 내역, 권리를 행사할 방법도 확인할 수 있게 한다. 설명마다 처리 내역의 번호를 붙여 두면 새 프로그램을 붙이거나 받는 곳을 바꿀 때 어떤 문장을 다시 살필지 찾기 쉽다.",
      "첫 화면에서 구매자가 이용 분석을 허용했다. 나중에 맞춤형 광고를 추가할 때는 달라진 목적과 시행일을 알리고 필요한 절차를 새로 밟는다. 이 사례에서는 광고를 거절해도 주문할 수 있다. 거절하기도 수락하기만큼 쉽게 만들고, 서버에 광고를 거절한 시각과 그때 보여 준 화면의 판을 남긴다.",
    ],
    secondId: "sharing-cookie-controls",
    secondTitle: "배송지와 광고 식별자가 간 곳은 서로 다르다",
    secondBody: [
      "주소로 물건을 배송하라는 지시를 받고 그 범위에서 일한다면 계약과 위탁 업무, 관리와 감독, 재위탁 내역을 확인한다. 업체가 자기 광고에 쓰려 한다면 추가 이용부터 막는다. 제3자 제공에 해당하는지 살피고 받는 곳의 목적과 항목, 보유 기간, 필요한 근거와 안내를 검토한다. 국외로 보낼 때는 받는 곳과 국가, 시기와 방법, 이전 근거와 보호조치도 확인한다.",
      "이번에는 주소 대신 방문자를 구별할 수 있는 식별자가 광고 회사로 갔다. 쿠키와 브라우저의 저장소, 모바일 광고 식별자, 앱에 넣은 외부 프로그램인 SDK를 살핀다. 누가 어떤 값을 만든 뒤 어느 도메인에서 얼마나 오래 쓰는지, 실제로 전송한 목적지는 어디인지 기록한다. 로그인 상태를 유지할 때와 광고를 보낼 때를 나눠 비교한다.",
      "저장값이 없는 시험 환경을 마련하고 선택 전, 허용, 거절, 철회 뒤에 보낸 요청을 각각 기록한다. 유효 기간이 끝난 경우도 시험한다. 이 사례에서는 동의 전 광고 전송, 거절 뒤 전송, 철회 뒤 해당 목적의 처리, 목록에 없는 외부 프로그램 실행이 모두 0건이어야 한다. 광고용 식별자를 보냈다면 받는 곳과 전송 시각을 서버 및 위탁 업체의 처리 기록에 맞춰 본다. 방침을 볼 수 있는지와 필수 항목이 있는지도 같은 판에서 점검한다.",
    ],
    releaseId: "policy-release",
    releaseTitle: "거절했는데도 광고 요청이 한 건 나갔다",
    releaseSummary: "처리 목록의 확인값과 방침의 판, 시행일, 프로그램 버전을 한데 묶는다. 각 선택을 시험한 기록과 검토자, 반영할 범위, 직전 판으로 되돌린 결과를 남긴다. 처리방침만 과거로 돌리고 새 전송을 유지하거나 이용자가 철회한 선택을 복구하지 않도록 주의한다.",
    stages: [
      ["출처", "주문서", "주소를 어디에 쓰려고 받았는지 찾는다."],
      ["안내", "처리방침", "이용자가 본 판과 실제 경로를 연결한다."],
      ["선택", "광고 거절", "선택을 저장한 서버의 응답을 확인한다."],
      ["확인", "광고 요청", "거절한 다음 전송한 내역을 검사한다."],
    ],
    controls: [
      ["처리 내역", "어떤 정보가 남았을까?", "정보 항목과 목적, 근거, 보유 기간, 정보를 받거나 처리를 맡은 곳, 쿠키와 외부 프로그램을 적는다."],
      ["안내", "그때 보인 설명은 무엇일까?", "당시 화면과 처리방침의 판, 목적과 시행일을 확인한다."],
      ["선택", "무엇에 동의했을까?", "이용자나 접속을 구분하는 값에 목적과 선택, 시각, 안내의 판과 철회 결과를 연결한다."],
      ["결과", "실제로 반영됐을까?", "거절 뒤에 전송한 요청이 있는지 찾고 서버와 위탁 업체에도 철회가 반영됐는지 확인한다."],
    ],
    failures: [
      ["거절 뒤에 광고를 보낸다", "기능 배포를 보류하고 요청을 보낸 프로그램과 받는 곳을 찾는다.", "통신 기록"],
      ["철회 뒤에도 예약이 실행된다", "같은 목적의 처리를 멈추고 위탁한 곳에도 철회가 반영됐는지와 필요한 파기 결과를 확인한다.", "접수 및 처리 시각"],
      ["목록에 없는 곳으로 보낸다", "해당 경로를 중단한다. 목적과 근거를 확인하고 목록과 안내를 고친 뒤 다시 검토한다.", "전송 목록"],
      ["설명만 이전 판으로 돌아간다", "직전 판의 프로그램과 맞는지 확인하고 최근의 거절과 철회가 유지되는지 시험한다.", "복구 시험"],
    ],
    question: "광고를 거절한 뒤 전송이 한 건 남았다면 새 기능을 배포해도 될까?",
    idea: "이 예에서 네 조건을 모두 만족할 때만 배포한다. 조건을 충족하면 1, 누락됐거나 확인할 수 없으면 0으로 표시한다.",
    formula: "P=I\\land N\\land C\\land E",
    annotatedFormula: "\\begin{aligned}P&=\\underbrace{I}_{\\text{목록}}\\land\\underbrace{N}_{\\text{안내}}\\\\&\\land\\underbrace{C}_{\\text{선택 반영}}\\land\\underbrace{E}_{\\text{기록}}\\end{aligned}",
    operations: [
      {"expression": "I\\land N\\land C\\land E", "annotation": ["네 조건을 순서대로 확인한다.", "하나라도 0이면 결괏값은 0이다."]},
      {"expression": "1\\land1\\land0\\land1=0", "annotation": "선택 반영에 실패했으므로 배포를 보류한다."},
    ],
    terms: [
      {"symbol": "I", "name": "처리 목록", "description": "정보 항목과 목적, 받는 곳과 외부 프로그램을 모두 파악했다."},
      {"symbol": "N", "name": "안내", "description": "목록에 있는 처리를 빠짐없이 읽을 수 있게 알렸다."},
      {"symbol": "C", "name": "선택 반영", "description": "동의가 필요한 목적의 거절과 철회를 실제 동작에 반영했다."},
      {"symbol": "E", "name": "시험 기록", "description": "같은 판으로 시험한 결과와 전송 내역을 확인할 수 있다."},
      {"symbol": "P", "name": "배포 판단", "description": "이 사례에서 정한 네 조건을 모두 통과했다."},
    ],
    assumptions: [
      "같은 시험 주문에 같은 판의 프로그램과 처리방침을 적용한다.",
      "이 식은 내부 시험의 예다. 실제 동의가 필요한 범위는 법령과 처리 내용에 따라 따로 검토한다.",
    ],
    interpretation: "거절 뒤 전송 기록이 있어 오류의 원인을 찾을 수 있다. 따라서 기록이 있다는 조건 E는 1이어도 선택을 반영했다는 조건 C는 0이다. 고친 뒤에는 새 기록으로 다시 시험한다.",
    citations: [
      {
        id: "paper-pipa-policy",
        title: "국가법령정보센터 · 개인정보 보호법",
        href: PIPA,
        problem: "개인정보를 처리하는 근거와 처리방침의 공개, 제공 및 위탁, 정보주체의 권리를 확인한다.",
        contribution: "각 처리 행위의 요건과 법률의 개정 이력을 확인할 수 있다.",
        assumptions: "예를 들어 2026년 8월 14일의 주문은 그날 시행한 조문과 실제 처리 내역을 대조한다.",
        scope: "국내에서 개인정보를 처리할 때 적용할 법률의 조문을 살핀다.",
        notClaim: "한 번의 동의나 처리방침의 공개가 다른 목적의 처리까지 허용하지는 않는다.",
      },
      {
        id: "paper-privacy-standard-guideline",
        title: "개인정보위 · 표준 개인정보 보호지침",
        href: PRIVACY_GUIDE,
        problem: "개인정보 처리방침을 읽는 사람이 구체적인 쓰임을 이해하도록 작성한다.",
        contribution: "처리방침의 작성과 공개에 관한 세부 기준을 확인할 수 있다.",
        assumptions: "적용할 시점의 법률과 시행령, 고시를 서비스의 실제 처리 과정에 대조한다.",
        scope: "국내 개인정보 처리방침을 작성할 때 참고하는 지침이다.",
        notClaim: "예시 문구를 옮겨 적어도 전송 결과는 직접 확인해야 한다.",
      },
      {
        id: "paper-pipc-behavior-data",
        title: "개인정보위 · 맞춤형 광고 행태정보 정책 방안",
        href: PIPC_BEHAVIOR,
        problem: "여러 활동 기록을 모아 개인을 알아보거나 관심사를 추론할 때 생기는 문제를 살핀다.",
        contribution: "행태정보를 수집하는 조건, 안내 방법과 사후 거부 수단을 다룬다.",
        assumptions: "2026년 8월 14일의 처리에는 그날의 법령을 적용한다. 후속 안내가 어느 기간과 방식에 해당하는지도 확인한다.",
        scope: "온라인 맞춤형 광고에 행태정보를 이용할 때의 정책 방향을 확인한다.",
        notClaim: "쿠키별로 적용할 요건이 다를 수 있다. 브라우저에서 전송을 막은 뒤에도 서버가 처리하는지 따로 확인한다.",
      },
    ],
  },
};

function FlowViz({ config }: { config: Config }) {
  return (
    <figure data-viz={`${config.key}-evidence-flow`} data-viz-canvas className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card">
      <figcaption className="border-b border-border/70 px-4 py-4 sm:px-5">
        <p className="text-sm font-semibold">처리 내역을 확인하는 순서</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">처음 받은 정보가 어디로 가고 각 단계에서 어떤 기록이 남는지 살핀다.</p>
      </figcaption>
      <div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {config.stages.map(([tag, title, body], index) => (
          <div key={tag} className="min-w-0 bg-background p-4 sm:p-5">
            <div className="flex items-center gap-2"><span className="text-[11px] font-bold text-primary">{String(index + 1).padStart(2, "0")}</span><span className="text-[11px] font-bold tracking-[.08em] text-muted-foreground">{tag}</span></div>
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
        <p><strong className="block">확인할 문제</strong> {item.problem}</p><p><strong className="block">자료가 알려 주는 점</strong> {item.contribution}</p><p><strong className="block">적용 조건</strong> {item.assumptions}</p><p><strong className="block">다루는 범위</strong> {item.scope}</p><p><strong className="block">추가로 확인할 점</strong> {item.notClaim}</p>
      </CitationBlock>
    </div>
  );
}

/** 절 안의 특정 문단 앞에 넣을 그림을 지정한다. */
type VizBefore = Partial<Record<string, ReactNode>>;

type SectionPictures = {
  overviewViz: ReactNode;
  firstViz: ReactNode;
  secondViz: ReactNode;
  releaseViz: ReactNode;
};

export default function ComplianceEvidenceArticle({ article, vizBefore, ...pictures }: { article: ArticleKey; vizBefore?: VizBefore } & SectionPictures) {
  const config = CONFIG[article];
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">{config.eyebrow}</p><h2 className="text-3xl font-bold tracking-tight">{config.title}</h2></header>
        {pictures.overviewViz}
        <p className="text-lg leading-8 text-foreground/90">{config.lead}</p>
        <aside className="rounded-lg border border-border p-4 text-sm leading-6">{config.boundary}</aside>
        <FlowViz config={config} />
        <ContentBoundary article={config.key} />
      </section>

      <section id={config.firstId} className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">01 · 판단에 필요한 정보</p><h2 className="mt-2 text-2xl font-bold">{config.firstTitle}</h2></header>
        {pictures.firstViz}
        {config.firstBody.map((paragraph, index) => <Fragment key={paragraph}>{vizBefore?.[`first-${index}`]}<p className="leading-7">{paragraph}</p></Fragment>)}
        <div className="grid gap-3 md:grid-cols-2">{config.controls.map(([tag, title, body]) => <div key={tag} className="min-w-0 rounded-lg border border-border p-4"><p className="text-xs font-bold tracking-[.08em] text-primary">{tag}</p><p className="mt-2 font-semibold">{title}</p><p className="mt-2 break-words text-sm leading-6 text-muted-foreground">{body}</p></div>)}</div>
      </section>

      <section id={config.secondId} className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">02 · 사례와 계산</p><h2 className="mt-2 text-2xl font-bold">{config.secondTitle}</h2></header>
        {pictures.secondViz}
        {config.secondBody.map((paragraph, index) => <Fragment key={paragraph}>{vizBefore?.[`second-${index}`]}<p className="leading-7">{paragraph}</p></Fragment>)}
        <ExplainedFormula question={config.question} idea={config.idea} formula={config.formula} annotatedFormula={config.annotatedFormula} operations={config.operations} terms={config.terms} assumptions={config.assumptions} interpretation={config.interpretation} />
        {config.citations.map((item, index) => <Evidence key={item.id} item={item} index={index} />)}
      </section>

      <section id={config.releaseId} className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">03 · 다시 시험하기</p><h2 className="mt-2 text-2xl font-bold">{config.releaseTitle}</h2></header>
        {pictures.releaseViz}
        <div className="overflow-hidden rounded-lg border border-border"><div className="grid grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] gap-3 bg-muted/40 px-4 py-3 text-xs font-semibold"><span>시험 상황</span><span>기대 결과</span></div>{config.failures.map(([fault, oracle, receipt]) => <div key={fault} className="grid grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] gap-3 border-t border-border px-4 py-3 text-sm"><span className="min-w-0 break-words font-medium">{fault}</span><span className="min-w-0 break-words text-muted-foreground">{oracle} <strong className="text-foreground">[{receipt}]</strong></span></div>)}</div>
        <p className="leading-7">{config.releaseSummary}</p>
        <h3 className="text-xl font-semibold">열 가지 문제로 복습하기</h3>
        <p className="leading-7">앞의 여섯 문제는 사례를 따라 용어와 계산을 확인한다. 뒤의 네 문제는 조건을 하나씩 바꾸고 어떤 기록이 있어야 판단을 다시 내릴 수 있는지 묻는다.</p>
      </section>
    </article>
  );
}
