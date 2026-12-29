import { Fragment, type ReactNode } from "react";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";

type ArticleKey =
  | "isms-backup-recovery"
  | "isms-incident-response"
  | "isms-dev-security"
  | "isms-security-infra";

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

const KISA_GUIDE =
  "https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do";

const CONFIG: Record<ArticleKey, Config> = {
  "isms-backup-recovery": {
    key: "isms-backup-recovery",
    eyebrow: "업무 연속성 · 급여 복구 훈련",
    title: "백업이 있어도 정오에 멈춘 급여 업무를 바로 열 수 없는 이유",
    lead:
      "급여를 지급하는 날 정오에 데이터베이스가 멈췄다. 마지막으로 복원해 확인한 기록은 오전 11시 50분 것이다. 그 뒤 10분 동안 들어온 지급 요청을 다시 찾고, 복원한 원장과 명세서의 금액을 대조해야 한다. 정산 기관이 이미 접수한 요청을 다시 보내면 같은 급여가 두 번 나갈 수도 있다.",
    boundary:
      "백업할 때는 시점별로 사본을 남긴다. 복원할 때는 그 사본으로 자료와 프로그램을 되살린다. 여기서 한 걸음 더 나아가 급여 담당자가 실제로 업무를 재개할 수 있는지까지 확인하는 과정이 복구다. 이 훈련에서는 오후 1시 20분에 업무 재개를 승인했다고 가정한다.",
    firstId: "bia-rpo-rto",
    firstTitle: "얼마만큼 잃어도 되고, 얼마나 오래 멈춰도 될까?",
    firstBody: [
      "업무 영향 분석(BIA)에서는 급여 지급 기한과 제때 받지 못할 인원, 그 영향을 살핀다. 앞뒤로 연결된 회계 업무와 은행 정산 일정도 확인한다. 업무 책임자와 복구 담당자는 이를 바탕으로 어느 시점까지 자료를 되살려야 하는지와 얼마 안에 업무를 재개해야 하는지를 정한다. 앞의 기준이 복구 시점 목표(RPO), 뒤의 기준이 복구 시간 목표(RTO)다. 목표를 10분으로 정해도 실제로 복원할 수 있는 마지막 시점이 30분 전이라면 공백은 30분이다.",
      "흔히 말하는 3-2-1 원칙을 따라 원본을 포함해 세 벌을 두고 두 종류의 매체에 나눠 그중 한 벌은 먼 곳에 보관했다고 하자. 세 벌을 모두 지울 수 있는 계정이 하나라면 한 번의 실수로 전부 잃을 수 있다. 같은 장애나 실수로 함께 영향을 받는 범위를 장애 영역이라 한다. 별도 계정과 지역에 둔 사본을 운영 계정으로 지울 수 없는지, 보존 기간을 마음대로 줄일 수 없는지도 시험한다.",
      "암호화된 사본은 열 수 있는 키가 있어야 쓸 수 있다. 사본의 시점과 변경 기록의 순서, 명세서 파일, 키 관리 서비스(KMS)의 키 버전, 데이터 구조, 실행 파일을 한 목록에 남긴다. 사본과 키의 관리 권한은 나누고 승인된 복구 절차로 필요한 버전을 쓸 수 있는지 확인한다. 키를 교체한 뒤에도 보존 대상인 이전 사본을 복구할 수 있어야 한다.",
    ],
    secondId: "backup-restore",
    secondTitle: "원장이 가리키는 명세서와 복원한 파일을 맞춘다",
    secondBody: [
      "운영 환경에서 분리한 곳에서 백업 목록과 검사값, 보존 상태를 확인한다. 데이터베이스의 기준 사본에 변경 기록을 순서대로 반영한다. 오전 11시 50분의 급여 원장이 명세서 7판을 가리키는데 최신 파일인 8판을 열면 금액이 다를 수 있다. 원장과 맞는 판을 찾고 그 시점에 처리한 대기열의 위치와 키 버전, 프로그램이 요구하는 데이터 구조도 맞춘다.",
      "기술 점검에서는 행 수와 행 사이의 관계, 파일 검사값, 데이터 구조를 확인한다. 업무 시험에서는 모의 급여 한 건의 지급 금액과 명세서가 일치하는지, 권한 있는 사람만 처리할 수 있는지, 중복 지급이 없는지 확인한다. 외부 정산 결과가 비어 있으면 같은 요청 번호로 접수 내역을 먼저 조회한다. 실제 지급 여부가 불분명한 건은 보류하고 담당자가 확인한다.",
      "같은 훈련 자료로 기존 절차와 새 절차를 시험한다. 한 번에 한 가지씩 자료 삭제와 사본 손상, 지역 장애, 키 사용 거절을 가정한다. 각 경우에 어디까지 복구했고 얼마나 걸렸는지 기록한다. 업무 책임자가 승인하면 일부 요청부터 전환하고 금액과 오류를 관찰한다. 문제가 생기면 전환을 중지하고 검증한 이전 상태로 돌아간다. 이미 처리한 외부 지급 건은 따로 대조한다.",
    ],
    releaseId: "recovery-release",
    releaseTitle: "복원한 원장에 결과가 없는 지급 요청을 어떻게 처리할까?",
    stages: [
      ["범위", "급여 업무 중단", "지급 기한과 원장, 명세서, 접근 권한, 외부 정산이 어떻게 연결되는지 살핀다."],
      ["보관", "서로 맞는 사본", "시점별 사본과 기록, 파일, 키, 프로그램의 버전을 확인하고 보관 환경을 나눈다."],
      ["복원", "격리 환경의 시험", "순서대로 복원한 뒤 기술 점검과 업무 시험을 진행한다."],
      ["재개", "일부 요청부터 전환", "담당자의 승인과 관찰 결과를 기록하고 문제가 생기면 이전 상태로 돌아간다."],
    ],
    controls: [
      ["RPO", "어디까지 되살려야 할까?", "허용한 공백과 검증한 마지막 복구 지점에서 장애까지의 시간을 대조한다."],
      ["RTO", "얼마 안에 업무를 재개해야 할까?", "프로그램이 켜져도 업무 시험과 재개 승인이 남았다. 이 예에서는 승인 시각까지 잰다."],
      ["일관성", "서로 맞는 복구 자료", "원장이 가리키는 명세서와 필요한 키, 데이터 구조와 프로그램이 서로 맞아야 한다."],
      ["승인", "업무와 권한 점검", "복원 명령이 성공한 뒤 금액과 중복 지급 여부, 접근 권한을 확인한다."],
    ],
    failures: [
      ["가장 최근의 사본이 손상됐다", "검증한 이전 묶음으로 복원한다. 자료의 공백이 얼마나 늘었고 빠진 거래가 무엇인지 남긴다.", "공백과 누락 내역"],
      ["키 사용이 거절됐다", "전환을 멈추고 승인된 비상 접근과 키 복구 절차를 시험한다. 평문을 별도로 꺼내 우회하지 않는다.", "승인과 복구 기록"],
      ["급여 원장과 명세서의 판이 다르다", "업무 시험이 실패하면 전환을 멈춘다. 서로 맞는 사본을 고른 뒤 금액을 다시 대조한다.", "판과 금액 대조"],
      ["전환 뒤에도 외부 정산 결과가 비어 있다", "요청 번호로 정산 기관의 처리 결과를 조회한다. 확인할 때까지 같은 거래를 다시 보내지 않는다.", "접수증과 원장"],
    ],
    question: "자료의 공백과 업무 중단 시간은 어느 시점부터 잴까?",
    idea:
      "장애 시각에서 뒤로 재면 마지막 복구 지점까지의 간격이 나오고, 앞으로 재면 업무 재개까지 걸린 시간이 나온다. 여기서 아래첨자 real은 훈련에서 실제로 잰 값이라는 뜻이다.",
    formula: String.raw`\begin{aligned}\mathrm{RPO}_{real}&=t_f-t_r\\\mathrm{RTO}_{real}&=t_a-t_f\end{aligned}`,
    annotatedFormula: String.raw`\begin{aligned}\mathrm{RPO}_{real}&=\underbrace{t_f-t_r}_{\text{자료의 공백}}\\[5pt]\mathrm{RTO}_{real}&=\underbrace{t_a-t_f}_{\text{업무 중단 시간}}\end{aligned}`,
    operations: [
      { expression: String.raw`t_f-t_r`, annotation: ["장애와 마지막 복구 지점의 차이", "12:00 − 11:50 = 10분", "목표 5분을 5분 넘겼다."] },
      { expression: String.raw`t_a-t_f`, annotation: ["장애부터 업무 재개 승인까지", "13:20 − 12:00 = 80분", "목표 60분을 20분 넘겼다."] },
    ],
    terms: [
      { symbol: "t_f", name: "장애 시각", description: "급여 업무를 정상적으로 처리할 수 없게 된 시각이다." },
      { symbol: "t_r", name: "마지막 복구 지점", description: "실제로 복원해 서로 맞는 자료를 갖췄다고 확인한 가장 늦은 시점이다." },
      { symbol: "t_a", name: "업무 재개 승인 시각", description: "권한과 업무 결과를 확인하고 담당자가 재개를 승인한 시각이다." },
      { symbol: String.raw`\mathrm{RPO}_{real}`, name: "자료의 공백", description: "마지막 복구 지점부터 장애까지의 간격이다. 이 구간의 요청은 다른 기록과 대조해 얼마나 빠졌는지 확인한다." },
      { symbol: String.raw`\mathrm{RTO}_{real}`, name: "업무 중단 시간", description: "이 예에서 장애가 난 뒤 담당자가 업무 재개를 승인할 때까지 걸린 시간이다." },
    ],
    assumptions: [
      "시계 오차를 확인하고 모든 시각을 같은 시간대로 맞춘다.",
      "사본이 있는 시점 가운데 복원과 일관성 시험을 통과한 시점만 복구 지점으로 인정한다.",
      "외부 지급처럼 내부 자료만 되돌려서는 취소할 수 없는 일은 별도 접수 기록과 대조한다.",
    ],
    interpretation:
      "정오에 멈춰 오전 11시 50분까지 복원했다. 그 사이 10분 동안 들어온 요청은 따로 확인해야 한다. 오후 1시 20분에 업무 재개를 승인했으므로 중단 시간은 80분이다. 자료 공백을 5분, 업무 중단을 60분 이내로 정했다면 각각 5분과 20분을 초과했다. 복구에는 성공했지만 두 목표에는 모두 미치지 못했다.",
    citations: [
      {
        id: "paper-nist-contingency-planning",
        title: "NIST SP 800-34 Rev. 1 · Contingency Planning Guide",
        href: "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final",
        problem: "정보시스템의 중단에 대비해 업무 영향 분석부터 복구와 시험까지 일관된 계획을 세워야 한다.",
        contribution: "업무 영향 분석과 예방 조치, 복구 전략, 계획 수립, 시험과 훈련, 유지 관리의 관계를 설명한다.",
        assumptions: "조직이 현재 쓰는 시스템 구조와 적용할 법적 의무, 클라우드 사업자와 나눈 책임, 위험 평가를 함께 고려한다.",
        scope: "미국 연방 정보시스템을 위한 비상계획 지침이다.",
        notClaim: "모든 조직에 똑같은 복구 시간이나 제품, 사본 수를 정해 주지 않는다.",
      },
      {
        id: "paper-kisa-isms-guide-backup",
        title: "KISA ISMS-P 인증기준 안내서 · 백업 및 복구",
        href: KISA_GUIDE,
        problem: "실제 백업과 복구 절차, 훈련 기록을 인증기준의 점검 항목과 연결한다.",
        contribution: "업무 연속성, 백업, 복구 절차와 훈련에 관한 주요 확인 사항과 결함 사례를 제시한다.",
        assumptions: "적용 시점의 법령과 고시, 조직의 인증 범위와 위험 평가를 확인한다.",
        scope: "국내 ISMS-P 인증 준비와 심사에서 어떤 기록을 살필지 정할 때 참고한다.",
        notClaim: "백업 제품과 주기, 문서 형식은 조직의 여건에 맞게 정한다.",
      },
    ],
  },
  "isms-incident-response": {
    key: "isms-incident-response",
    eyebrow: "사고 대응 · 새벽의 급여 파일 반출 경보",
    title: "급여 파일을 대량으로 내려받았다는 경보가 울리면 무엇부터 확인할까?",
    lead:
      "새벽 2시 10분, 급여 파일을 내보내는 서비스에서 대량 내려받기 경보가 울렸다. 월말 정산을 맡은 직원이 예약해 둔 작업일 수도 있고, 승인받지 않은 요청일 수도 있다. 해당 계정의 업무 요청서와 서비스가 실제로 보낸 자료를 대조하면 두 경우를 가릴 단서를 얻는다.",
    boundary:
      "서비스에서 관측한 일을 기록하고, 규칙에 맞는 징후가 보이면 경보를 낸다. 그중 피해가 발생했거나 우려돼 조직이 대응해야 하는 일을 사고로 분류한다. 신고나 통지가 필요한지는 적용할 법령과 계약, 확인한 사실을 토대로 담당자가 따로 판단한다. 제품에 표시된 경보 등급만으로 행위자나 피해 규모를 단정할 수 없다.",
    firstId: "triage-containment",
    firstTitle: "반출 범위를 확인하고 추가 피해를 막는다",
    firstBody: [
      "경보를 만든 규칙과 버전, 원본 기록, 해당 자산과 계정, 관련 자료를 찾는다. 마지막으로 정상임을 확인한 시각, 이상 징후를 처음 관측한 시각, 경보가 울린 시각을 같은 시간대로 맞춘다. 요청은 몇 건이고 그중 실제 전송은 몇 건인가? 급여 내역에 어떤 항목이 있었는가? 확인한 사실과 추정한 내용을 구분해 기록하고, 피해 규모와 확산 가능성에 따라 심각도를 정한다. 대응 책임자와 다음 보고 시점도 정한다.",
      "지금도 급여 파일이 빠져나간다면 우선 막는다. 노출된 토큰을 취소하거나 계정 사용을 중지할 수 있다. 시스템을 네트워크에서 격리하거나 특정 경로만 막을 수도 있고, 파일 내보내기 기능을 잠시 끌 수도 있다. 각 방법이 중단시킬 업무와 증거에 미칠 영향을 따진다. 전원을 끄면 메모리에 있던 정보가 사라진다. 피해가 더 커질 위험과 수집에 걸릴 시간을 비교해 승인된 범위에서 수집 여부와 순서를 정한다.",
      "원본 기록과 저장 장치의 복제본, 클라우드 감사 기록에는 출처와 수집 시각, 사용한 도구와 버전, 시계 오차, 보관 책임자를 적는다. 수집할 때 구한 해시값을 따로 보관하고 조사용 사본을 만들 때 대조한다. 원본의 접근 권한을 제한하고 누가 언제 무엇을 넘겨받고 열었는지 기록한다. 이 기록으로 자료를 다룬 경위는 확인할 수 있다. 원본에 적힌 내용이 사실인지 알려면 다른 출처의 기록과 대조해야 한다.",
    ],
    secondId: "evidence-recovery",
    secondTitle: "프로그램을 고친 뒤에도 기존 토큰이 작동하면 복구를 보류한다",
    secondBody: [
      "파일을 내보낸 경로가 어디서 시작했고 다른 계정이나 서비스까지 영향을 받았는지 조사한다. 허가 없이 바뀐 프로그램과 설정, 새로 생긴 접근 권한을 확인하고 원인을 제거한다. 비밀번호를 바꿔도 기존 세션이나 토큰이 계속 작동할 수 있다. 노출된 계정에서 발급한 접근 수단과 그로부터 새로 발급된 수단까지 추적해 취소하고, 필요한 권한만 다시 부여한다.",
      "이 예에서는 네 가지를 확인한다. 문제의 원인을 제거했는가? 노출된 접근 수단이 더는 통하지 않는가? 검증한 버전으로 급여 자료를 복원해 정당한 조회를 허용하고 권한 없는 요청을 거절하는가? 같은 징후가 나타나면 담당자에게 경보가 전달되는가? 제한된 범위에서 동작을 확인한 뒤 승인한 범위만큼 서비스를 다시 연다.",
      "경보 시각과 대응 시각, 영향을 받은 자료, 탐지가 늦어진 이유를 시간순으로 적는다. 예를 들어 갱신 토큰을 빠뜨렸다면 발급 기록을 대조하고 취소 절차를 고칠 담당자와 기한을 정한다. 이전과 같은 모의 요청에서 접근을 거절하고 전송한 급여 자료가 0건인지 확인한다. 고친 절차와 시험 결과를 한 사건 번호에 연결한다.",
    ],
    releaseId: "incident-release",
    releaseTitle: "똑같은 경보가 다시 울리면 무엇이 달라져야 할까?",
    stages: [
      ["조사", "경보의 범위", "해당 자산과 계정, 자료를 확인하고 대응 책임자를 정한다."],
      ["제한", "추가 반출 방지", "토큰을 취소하거나 기능을 제한한 뒤 실제 전송이 멈췄는지 확인한다."],
      ["제거", "남은 접근 수단", "원인이 된 문제와 그 결과로 생긴 접근 권한을 찾아 정리한다."],
      ["복구", "제한부터 풀기까지", "자료와 업무 기능, 접근 권한, 경보를 점검하고 단계별로 적용 범위를 넓힌다."],
    ],
    controls: [
      ["경보", "관측한 사실", "탐지 규칙과 원본 기록을 남기고 원인과 행위자는 조사 결과에 따라 판단한다."],
      ["결정", "피해를 줄이는 조치", "책임자와 근거, 기한, 승인받은 조치와 결과를 기록한다."],
      ["증거", "원본과 조사용 사본", "해시값과 시각, 출처, 인수인계 기록을 보존하고 접근을 제한한다."],
      ["복구", "정상화와 감시", "정상 응답과 함께 노출된 접근 수단, 원인의 제거 여부, 자료의 무결성을 점검한다."],
    ],
    failures: [
      ["오경보로 처리한 뒤에도 자료가 나간다", "조사를 다시 연다. 원본과 탐지 기준값을 대조해 어떤 반출을 놓쳤는지 찾고 검토자를 정한다.", "놓친 반출 내역"],
      ["전원을 끄자 메모리에 있던 증거가 사라졌다", "피해가 커지는 속도와 증거의 가치를 고려해 수집과 격리의 순서와 승인 기준을 보완한다.", "조치 근거와 시각"],
      ["비밀번호를 바꿨는데 토큰은 작동한다", "같은 계정에서 발급한 세션과 갱신 토큰, API 키, 서비스 인증 정보까지 취소 여부를 확인한다.", "접근 수단별 시험"],
      ["복구한 뒤에도 금지한 요청이 성공한다", "다시 접근을 제한하고 탐지 규칙과 권한 검사, 수정한 프로그램을 점검한다.", "정상화 보류"],
    ],
    question: "정상 운영을 재개하려면 어떤 확인이 끝나야 할까?",
    idea:
      "원인 제거, 접근 수단 정리, 서비스 검증, 재발 감시를 모두 확인했을 때만 정상화를 승인하는 예다.",
    formula: String.raw`A=E\land I\land V\land M`,
    annotatedFormula: String.raw`\begin{aligned}A&=\underbrace{E}_{\text{원인 제거}}\land\underbrace{I}_{\text{접근 수단 정리}}\\[4pt]&\quad\land\underbrace{V}_{\text{서비스 검증}}\land\underbrace{M}_{\text{재발 감시}}\end{aligned}`,
    operations: [
          { expression: String.raw`E\land I\land V\land M`, annotation: ["원인과 권한, 서비스와 감시 중", "하나라도 0이면 제한을 유지한다."] },
        ],
    terms: [
      { symbol: "E", name: "원인 제거", description: "문제를 일으킨 경로와 재발할 수 있는 설정, 허가 없이 들어온 프로그램을 제거했는지 확인한다." },
      { symbol: "I", name: "접근 수단 정리", description: "노출된 계정과 토큰, 키를 더는 쓸 수 없고 필요한 권한만 다시 발급했는지 확인한다." },
      { symbol: "V", name: "서비스 검증", description: "검증한 버전에서 자료의 무결성을 대조하고 정상 업무와 거절해야 할 요청을 시험한다." },
      { symbol: "M", name: "재발 감시", description: "같거나 비슷한 징후를 감지해 담당자에게 전달할 수 있는지 확인한다." },
      { symbol: "A", name: "복구 승인", description: "네 가지를 확인하고 정해진 범위에서 정상 운영을 재개할 수 있으면 1이다." },
    ],
    assumptions: [
      "모든 결과는 같은 사건 번호, 자산의 같은 시점, 동일한 정책과 프로그램 버전을 대상으로 한다. 각 결과에서 근거 자료를 찾을 수 있어야 한다.",
      "근거가 없거나 결과를 모르면 통과로 처리하지 않는다.",
      "업무 책임자의 정상화 승인과 법무 검토, 기관 및 고객에 대한 통지는 각각 기록한다.",
    ],
    interpretation:
      "프로그램을 고쳐 E=1이다. 정상 업무가 가능하고 경보도 전달돼 V=1, M=1이다. 하지만 이전 갱신 토큰이 작동해 I=0이다. 따라서 A=0이고 제한을 유지한다. 토큰을 취소한 뒤에는 같은 조건에서 실제로 거절되는지 다시 확인한다.",
    citations: [
      {
        id: "paper-nist-incident-response",
        title: "NIST SP 800-61 Rev. 3 · Incident Response Recommendations",
        href: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
        problem: "사고를 준비하고 대응하는 일을 조직 전체의 위험 관리에 포함할 방법을 다룬다.",
        contribution: "2025년 개정판은 사고 대응을 사이버 보안 프레임워크(CSF) 2.0의 관리 체계 수립, 식별, 보호, 탐지, 대응, 복구와 연결한다.",
        assumptions: "통지 의무와 업종별 대응 절차, 서비스 구조, 알려진 위협에 관한 정보를 함께 확인한다.",
        scope: "조직이 사고에 대비하고 대응 체계를 운영할 때 참고하는 NIST 권고다.",
        notClaim: "모든 사고에 적용할 등급, 차단 순서, 조사 도구나 종료 시각을 정하지 않는다.",
      },
      {
        id: "paper-kisa-isms-guide-incident",
        title: "KISA ISMS-P 인증기준 안내서 · 사고 예방 및 대응",
        href: KISA_GUIDE,
        problem: "사고 대응 절차가 실제로 작동하는지 탐지와 보고, 복구, 재발 방지 기록을 통해 점검한다.",
        contribution: "사고 예방과 대응 체계, 보고와 조사, 복구와 재발 방지의 주요 확인 사항을 제시한다.",
        assumptions: "적용 시점의 법령과 고시, 조직의 사고 분류 기준과 통지 의무를 별도로 확인한다.",
        scope: "국내 ISMS-P 인증 준비와 심사에 필요한 근거 자료를 살펴볼 때 참고한다.",
        notClaim: "법적 판단이나 행위자에 관한 수사는 별도로 진행하며, 대응 도구는 조직의 여건에 맞게 정한다.",
      },
    ],
  },
  "isms-dev-security": {
    key: "isms-dev-security",
    eyebrow: "개발 보안 · 급여 API 변경",
    title: "다른 직원의 급여가 보였다. 고친 버전을 어떻게 확인할까?",
    lead:
      "급여를 조회하는 직원의 권한을 확인하는 코드가 빠졌다. 한 개발자가 수정을 제안했다. 검토자는 먼저 어떤 요청을 허용하고 어떤 요청을 거절해야 하는지 적는다. 필요한 부분만 고쳤는지 확인한 뒤 함수 하나와 서비스 전체에서 각각 시험한다. 마지막으로 시험한 파일과 실제로 배포한 파일이 같은지 확인한다.",
    boundary:
      "코드와 의존성, 인증 정보, 실행 중인 서비스에 대한 검사는 관찰하는 대상이 다르다. 각 검사가 무엇을 확인했는지 따로 적는다. 변경 요청부터 실제 배포와 복구까지 어느 기록을 따라가야 하는지 살펴보자.",
    firstId: "secure-development",
    firstTitle: "같은 계정으로 본인 급여와 다른 직원의 급여를 요청한다",
    firstBody: [
      "일반 직원이 자신의 인증 정보로 다른 직원의 급여를 요청했다. 이 예에서는 403으로 거절하고, 급여 자료가 보이거나 바뀌거나 정상 열람 이력이 생기면 안 된다. 보안 점검에 필요한 거절 이력은 따로 남긴다. 이렇게 사용자와 대상 자료, 요청 조건, 금지할 결과, 정답으로 인정할 응답과 기록을 적는다. 설계를 볼 때는 어디에서 자료가 오가고 누가 권한을 확인하는지 짚는다. 코드에서는 정상 처리와 오류 처리 양쪽을 검토한다.",
      "정적 분석(SAST)은 코드를 실행하기 전에 원본 코드나 중간 표현에서 자료 흐름과 위험한 형태를 살핀다. 동적 분석(DAST)은 별도로 마련한 시험 환경에서 실행한 프로그램의 동작을 본다. 구성 요소 분석(SCA)은 의존하는 소프트웨어의 이름과 버전, 공개된 권고 사항과 이용 조건을 확인한다. 비밀 정보 검사는 인증 정보가 코드에 섞였는지 살핀다. 발견한 문제마다 재현 조건, 실제로 쓰이는 경로인지, 문제가 발생할 전제와 담당자를 적는다.",
      "잘못된 경보는 예외 기록에 규칙과 버전, 코드 위치, 판단 근거, 검토자, 만료일과 재검 조건을 남긴다. 실제로 문제가 있지만 바로 고칠 수 없는 경우에는 심각도와 자산이 노출된 정도, 임시 보호 조치, 처리 기한과 승인자를 기록한다. 실행 중에는 사용자가 요청할 때마다 서비스가 계정과 권한 정책을 확인해야 한다.",
    ],
    secondId: "build-deploy-gate",
    secondTitle: "시험한 파일을 그대로 옮기고 실제 배포 기록과 대조한다",
    secondBody: [
      "코드의 커밋 번호와 의존성 버전을 고정한 잠금 파일, 빌드에 쓴 이미지와 도구, 시험과 검사 결과를 기록한다. 이렇게 만든 파일의 내용에서 계산한 식별값을 다이제스트라고 한다. 구성 요소와 버전을 적은 소프트웨어 구성 명세(SBOM)와 서명도 함께 보관한다. 운영 환경에서 파일을 새로 만들면 시험한 파일과 달라질 수 있다. 같은 파일을 옮기고 환경별 설정과 비밀 정보만 따로 공급한다. 코드 작성자와 배포를 실행하는 계정의 권한도 나눈다.",
      "기능 시험, 보안 검토, 파일 출처 확인이 끝나면 일부 요청만 새 버전으로 보내 결과를 살핀다. 이를 카나리 배포라고 한다. 남은 문제는 심각도와 실제로 쓰이는 경로인지, 인터넷에 노출된 정도, 자료의 민감도, 임시 보호 조치와 수정 가능성을 함께 검토한다. 긴급 변경도 적용 범위와 승인, 짧은 만료 기한, 사후 검토와 복구할 버전을 정해 둔다.",
      "제한 배포에서는 권한 없는 요청을 제대로 거절하는지 먼저 본다. 오류율과 응답 시간, 보안 경보, 항상 지켜야 하는 업무 조건을 기존 버전과 비교한다. 되돌릴 때는 이전 실행 파일과 함께 호환되는 데이터 구조와 설정, 기능을 켜고 끄는 값, 인증 정보 버전을 확인한다. 이미 외부에 보낸 알림이나 결제 요청은 프로그램을 되돌려도 사라지지 않는다. 같은 요청을 식별하는 번호와 외부 처리 기록을 대조해 중복을 막는다.",
    ],
    releaseId: "change-release",
    releaseTitle: "오류율이 낮아도 배포를 멈출 때가 있다",
    stages: [
      ["설계", "어떤 결과를 막을까?", "누가 어떤 자료를 요청하는지 적고 허용할 결과와 거절할 결과를 정한다."],
      ["검토", "무엇을 확인했나?", "같은 조건에서 답이 정해진 시험을 하고 정적·동적 분석과 구성 요소 분석 결과를 각각 대조한다."],
      ["빌드", "어떤 파일을 만들었나?", "코드와 의존성, 도구를 배포 파일의 식별값과 구성 명세, 검사 기록에 연결한다."],
      ["배포", "적용 범위를 늘려도 될까?", "시험한 파일을 일부에 적용하고 권한 검사와 서비스 동작을 확인한 뒤 확대할지 되돌릴지 결정한다."],
    ],
    controls: [
      ["코드 검토", "변경 목적과 권한", "자동 검사에서 놓칠 수 있는 업무 권한과 오류 처리 경로를 살핀다."],
      ["정적 분석과 구성 요소 검사", "코드와 의존성, 비밀 정보", "발견한 문제의 재현 조건과 실제 실행 경로, 규칙 버전을 확인한다."],
      ["동적 분석과 통합 시험", "실제로 일어난 결과", "시험 환경과 계정을 고정하고 금지한 동작이 한 건도 없었는지 본다."],
      ["출처 확인", "검토한 파일과 실제 배포 파일", "코드와 빌드 주체, 구성 명세, 서명, 식별값을 배포 기록과 연결한다."],
    ],
    failures: [
      ["정적 분석은 통과했지만 타인의 자료를 읽었다", "접근 권한 검사가 실패했으므로 배포를 멈춘다.", "접근 권한"],
      ["구성 명세는 같은데 파일 식별값이 다르다", "왜 다른 파일이 나왔는지와 누가 어떤 환경에서 만들었는지 확인할 때까지 배포를 보류한다.", "파일 대조"],
      ["긴급 배포 뒤에 데이터 구조를 되돌릴 수 없다", "구조를 확장해 두 버전을 모두 지원하고 이전 구조는 나중에 없앤다. 그사이에 복구할 수 있는지 미리 시험한다.", "복구 연습"],
      ["제한 배포에서 오류율은 낮지만 403이어야 할 응답이 200이다", "요청을 기존 버전으로 돌리고 권한 정책과 캐시, 적용된 버전의 관계를 점검한다.", "배포 중단"],
    ],
    question: "어떤 조건을 모두 만족해야 배포를 확대할 수 있을까?",
    idea:
      "기능, 보안, 파일의 출처, 제한 배포 결과를 따로 확인한다. 이 예에서는 네 항목 중 하나라도 통과하지 못하면 적용 범위를 넓히지 않는다.",
    formula: String.raw`A=T\land S\land P\land C`,
    annotatedFormula: String.raw`\begin{aligned}A&=\underbrace{T}_{\text{기능 시험}}\land\underbrace{S}_{\text{보안 점검}}\\[4pt]&\quad\land\underbrace{P}_{\text{출처 확인}}\land\underbrace{C}_{\text{제한 배포}}\end{aligned}`,
    operations: [
          { expression: String.raw`T\land S\land P\land C`, annotation: ["기능과 보안, 파일 출처와 제한 배포를", "모두 통과해야 확대할 수 있다", "남의 급여가 보이면 C가 0이므로 A도 0이다"] },
        ],
    terms: [
      { symbol: "T", name: "기능 시험", description: "기존 기능과 변경한 동작, 권한 없는 요청의 거절 여부가 모두 기대한 결과와 맞는다." },
      { symbol: "S", name: "보안 점검", description: "위험에 맞게 검토하고 정적·동적 분석과 구성 요소 검사에서 발견된 문제를 승인 기준에 따라 처리했다." },
      { symbol: "P", name: "파일 출처", description: "코드와 의존성, 빌드 환경, 구성 명세, 서명과 식별값을 실제 배포 파일까지 추적할 수 있다." },
      { symbol: "C", name: "제한 배포", description: "일부 요청을 보냈을 때도 서비스의 상태가 양호하고 보안 기준과 업무 규칙이 지켜진다." },
      { symbol: "A", name: "적용 판단", description: "다음 환경으로 옮기거나 운영 환경에 더 넓게 배포할 수 있으면 1이다." },
    ],
    assumptions: [
      "모든 검사 결과가 같은 커밋과 파일 식별값, 정책, 시험 자료를 가리켜야 한다.",
      "예외는 담당자와 근거, 범위, 기한, 임시 보호 조치를 기록하고 만료 시점에 자동으로 끝나게 한다.",
      "통과했다는 판단은 검사한 범위에만 적용한다. 확인하지 못한 결함이 남아 있을 수 있다.",
    ],
    interpretation:
      "기능과 보안, 파일 출처 검사가 모두 통과했어도 일부에 적용했을 때 다른 직원의 급여가 보였다면 C가 0이다. 따라서 A도 0이다. 두 요청이 모두 200으로 끝나 오류율이 낮아 보여도 급여 열람 규칙은 어겼다.",
    citations: [
      {
        id: "paper-nist-ssdf",
        title: "NIST SP 800-218 · Secure Software Development Framework 1.1",
        href: "https://csrc.nist.gov/pubs/sp/800/218/final",
        problem: "개발 전 과정에서 반복해 확인할 수 있는 보안 활동이 필요하다.",
        contribution: "조직의 준비, 소프트웨어 보호, 안전한 소프트웨어 제작, 문제 대응으로 나누어 목표와 세부 작업을 제시한다.",
        assumptions: "2022년에 나온 1.1 최종본을 기준으로 삼았다. 구체적인 적용 방법은 조직의 기술과 위험, 계약 조건에 맞춘다.",
        scope: "특정 기술에 한정하지 않고 개발 과정에서 달성할 보안 목표를 제시한다.",
        notClaim: "특정 검사 도구나 통합 환경을 지정하지 않는다. 결함이 없는지, 공급망을 보호하는지, 규정을 지키는지는 따로 확인한다.",
      },
      {
        id: "paper-owasp-asvs",
        title: "OWASP Application Security Verification Standard",
        href: "https://owasp.org/www-project-application-security-verification-standard/",
        problem: "응용 프로그램이 지킬 보안 요구와 시험 결과를 같은 기준으로 기술해야 한다.",
        contribution: "구조와 인증, 접근 통제, 입력값 확인, 암호 사용 등 기술적으로 검증할 수 있는 항목을 제시한다.",
        assumptions: "적용한 ASVS의 버전과 검증 수준, 제외 항목, 제품의 사용 환경을 기록한다.",
        scope: "웹 응용 프로그램에 필요한 기술적 보안 요구와 확인 방법을 찾을 때 쓴다.",
        notClaim: "점검을 마쳐도 업무 규칙과 운영 설정, 서버와 통신망의 전체 보안은 따로 확인한다.",
      },
      {
        id: "paper-kisa-isms-guide-dev",
        title: "KISA ISMS-P 인증기준 안내서 · 개발 및 변경관리",
        href: KISA_GUIDE,
        problem: "개발 및 변경 절차를 실제 배포 기록과 연결해 심사에서 보여 줘야 한다.",
        contribution: "보안 요구, 구현과 시험, 변경 관리, 운영 부서에 넘길 때 확인할 사항을 제시한다.",
        assumptions: "적용할 때의 법령과 고시, 조직의 개발 절차, 외주 업체와 클라우드 사업자의 책임을 함께 확인한다.",
        scope: "ISMS-P에서 개발 보안과 변경 관리를 점검할 때 참고한다.",
        notClaim: "특정 개발 방법이나 모든 변경에 똑같은 도구와 승인 단계를 요구하지 않는다.",
      },
    ],
  },
  "isms-security-infra": {
    key: "isms-security-infra",
    eyebrow: "보안 인프라 · 급여 조회 한 건",
    title: "방화벽이 허용했는데 급여 조회는 왜 거절됐을까?",
    lead:
      "한 직원이 인터넷에서 급여 화면을 열었다. 요청이 웹 방화벽(WAF)을 지나 급여 서비스에 도착했다. 여기서 다른 직원의 급여를 요청하면 어떻게 될까? 급여 서비스는 이용자의 열람 권한을 확인한 뒤에야 데이터베이스(DB)에 급여를 요청한다. 방화벽에 남은 ‘허용’ 한 줄만으로는 급여를 읽었는지 알 수 없다.",
    boundary:
      "요청을 받은 구간마다 누가 무엇을 결정했는지 살펴본다. 연결을 허용한 곳, 이상 징후를 감지한 곳, 실제로 요청을 막은 곳을 기록에서 하나씩 찾는다.",
    firstId: "zone-flow-policy",
    firstTitle: "화면에서 API로, API에서 데이터베이스로 가는 규칙을 적는다",
    firstBody: [
      "통신 구역은 같은 정책을 적용할 자산을 묶은 단위다. 이 예에서 급여 화면은 API의 443번 포트에, 급여 API를 실행하는 계정은 데이터베이스의 5432번 포트에 연결할 수 있다. 규칙마다 출발지, 목적지, 통신 규약과 서비스, 접속 주체, 목적, 담당자와 만료 시점을 적는다. 내부망 전체에 연결을 허용하면 한 곳의 사고가 더 넓게 번질 수 있다. 필요한 연결만 허용하고 나머지는 기본 규칙에서 거절됐는지 확인한다.",
      "방화벽은 주소와 포트 등 네트워크·전송 계층(L3·L4)의 정보로 연결을 판정한다. 제품에 따라 응용 프로그램까지 구별한다. 웹 방화벽은 해석할 수 있는 HTTP 요청에서 규칙에 맞는 내용을 찾는다. 급여를 볼 권한을 확인하고, 질의문과 입력값을 분리하고, 화면에 내보낼 값을 안전하게 변환하는 일은 여전히 서비스가 맡는다. 가상 사설망(VPN)으로 접속할 때도 마찬가지다. 터널을 연결한 상대를 확인했어도 급여 담당자 권한은 따로 확인해야 한다.",
      "연결을 요청한 문서에 목적과 대상, 서비스, 담당자와 검토자를 남긴다. 승인한 규칙의 버전과 배포 위치, 만료일, 실제 적용 기록을 연결한다. 앞선 규칙에 가려진 규칙, 중복되거나 쓰이지 않는 규칙은 다른 업무가 의존하는지 확인하고 복구할 방법을 마련한 뒤에 지운다. 긴급 허용에는 짧은 만료 기한을 두고 적용 뒤 다시 검토한다.",
    ],
    secondId: "detect-enforce-observe",
    secondTitle: "경보가 울린 시각과 실제로 막은 지점을 대조한다",
    secondBody: [
      "침입 탐지 시스템(IDS)은 패킷, 통신 흐름, 단말 기록에서 알려진 특징이나 평소와 다른 움직임을 찾는다. 침입 방지 시스템(IPS)은 통신 경로에서 패킷을 버리거나 연결을 끊거나 전송량을 제한할 수 있다. 경보만으로 사고를 확정할 수 없고 한 번의 차단으로 피해가 끝났다고 판단하기도 어렵다. 감지한 구간과 지나치지 않은 구간, 암호화로 볼 수 없는 내용, 장치 고장 때의 허용·거부 방식, 오경보와 패킷 손실을 기록한다.",
      "보안 정보 및 이벤트 관리 시스템(SIEM)은 방화벽, 웹 방화벽, IDS와 IPS, VPN, 계정 관리 시스템과 급여 서비스가 남긴 기록을 모은다. 사용자와 자산, 요청 또는 세션 번호, 시각을 맞춰 원본 한 줄이 어느 경보와 조사 건, 대응으로 이어졌는지 따라간다. 기록이 들어와도 형식을 못 읽거나 늦게 또는 두 번 도착할 수 있다. 수집 여부와 탐지 규칙의 동작을 따로 확인하고 보관 기간과 열람 권한을 정한다.",
      "시험 환경에서는 정상 급여 조회, 금지한 구간의 연결, 권한 없는 조회, 기존에 수집한 공격 표본을 각각 시험한다. 감지 장치가 멈추거나 기록이 밀릴 때의 결과도 본다. 기존 정책과 새 정책에 같은 요청을 보내고 정상 요청이 처리되는지, 금지한 연결이 한 건도 없는지 확인한다. 경보와 실제 조치가 담당자에게 전달됐다는 기록을 찾고 이전 정책으로 되돌리는 시험도 한다.",
    ],
    releaseId: "infra-release",
    releaseTitle: "새 규칙이 정상적인 급여 파일까지 막으면 어떻게 할까?",
    stages: [
      ["경로", "누구의 요청인가", "출발지, 목적지, 서비스와 담당자를 기록한다."],
      ["판정", "어디서 막을 수 있나", "방화벽과 웹 방화벽, IPS의 허용·차단 조건과 고장 때의 동작을 적는다."],
      ["기록", "어떤 일이 있었나", "사용자와 자산, 요청 번호, 시각으로 경보와 원본 기록, 조사 건을 연결한다."],
      ["비교", "무엇이 달라졌나", "같은 정상·금지 요청과 모의 공격, 장치 장애에 대해 판정과 복구 결과를 비교한다."],
    ],
    controls: [
      ["방화벽", "연결 허용과 거절", "출발지와 목적지, 서비스로 통신을 제한한다. 사용자의 급여 열람 권한은 급여 서비스가 판단한다."],
      ["웹 방화벽", "HTTP 요청 검사", "해석할 수 있는 요청을 규칙에 비춰 본다. 서비스에서도 입력과 출력을 안전하게 다뤄야 한다."],
      ["IDS와 IPS", "이상 징후와 실제 차단", "경보와 패킷 폐기, 연결 중단을 나눠 적는다. 장치를 지나지 않은 구간과 전송 중 손실도 표시한다."],
      ["SIEM", "사건별 기록 대조", "기록을 모은 뒤에 빠진 원본이나 시계 오차가 있는지, 필요한 탐지 규칙이 있는지 확인한다."],
    ],
    failures: [
      ["방화벽이 통신을 허용했지만 열람 권한이 없다", "급여 서비스가 403으로 거절한다. 급여를 읽은 질의와 바뀐 자료는 모두 영 건이다.", "열람 권한"],
      ["IDS 경보는 있으나 패킷이 IPS를 지나지 않았다", "실제 경로와 차단 기록을 확인한다. 감시가 닿지 않은 구간을 표시한다.", "경보와 차단"],
      ["SIEM에 보낼 기록이 밀려 40분 늦게 도착했다", "대기 건수와 기록 손실, 탐지 지연과 당직자에게 전달된 시각을 각각 잰다.", "전달 지연"],
      ["새 웹 방화벽 규칙이 정상 급여 파일을 막았다", "일부에만 적용한 환경에서 오차단을 확인하고 기존 규칙으로 복구한다.", "정책 복구"],
    ],
    question: "급여 API로 가는 연결을 허용하려면 어떤 조건이 필요할까?",
    idea:
      "이 예에서는 통신 구역, 승인한 경로, 접속 주체, 현재 적용한 규칙이 모두 맞아야 연결을 허용한다. 이어서 급여 서비스가 조회 권한을 확인한다.",
    formula: String.raw`A_{net}=Z\land F\land I\land P`,
    annotatedFormula: String.raw`\begin{aligned}A_{net}&=\underbrace{Z}_{\text{구역 배치}}\land\underbrace{F}_{\text{승인 경로}}\\[4pt]&\quad\land\underbrace{I}_{\text{접속 주체}}\land\underbrace{P}_{\text{현재 정책}}\end{aligned}`,
    operations: [
          { expression: String.raw`Z\land F\land I\land P`, annotation: ["네 조건이 모두 참일 때만", "연결을 허용한다", "분실 신고로 기기 승인이 취소되면 I가 0이므로 결과도 0이다"] },
          { expression: String.raw`A_{net}`, annotation: ["네 조건이 모두 1이면 통신을 허용한다", "급여 열람은 서비스가 따로 판단한다"] },
        ],
    terms: [
      { symbol: "Z", name: "구역 배치", description: "출발지와 목적지 자산이 목록에 적힌 현재 구역에 있어야 한다." },
      { symbol: "F", name: "통신 경로", description: "통신 규약과 포트, 방향, 목적지가 승인한 업무 경로와 일치해야 한다." },
      { symbol: "I", name: "접속 주체", description: "이 지점에서 확인할 수 있는 서비스, 사용자 또는 기기가 승인된 대상이어야 한다." },
      { symbol: "P", name: "규칙 버전", description: "승인을 받았고 아직 유효한 규칙을 지정한 곳에 적용해야 한다." },
      { symbol: "A_{net}", name: "연결 판정", description: "이 지점에서 해당 연결을 통과시키면 1, 거절하면 0이다." },
    ],
    assumptions: [
      "주소 변환 장비(NAT)와 프록시, 부하 분산 장치 뒤에서도 실제 출발지를 확인한다. IPv4와 IPv6 경로를 자산 목록에 반영한다.",
      "목록에 없는 자산, 만료된 규칙, 정책 불일치는 기본적으로 거절하거나 검토 대상으로 남긴다.",
      "연결을 허용한 뒤에도 로그인과 열람 권한, 자료의 유효성, 거래가 최종 확정됐는지 여부는 별도로 확인한다.",
    ],
    interpretation:
      "누군가 도난 신고로 승인이 취소된 기기에서 접속했다. 구역과 경로, 규칙이 맞아도 접속 주체 조건 I가 0이므로 연결을 거절한다. 반대로 네 값이 모두 1이어도 다른 직원의 급여를 볼 수 있는지는 급여 서비스가 따로 판정한다.",
    citations: [
      {
        id: "paper-nist-firewall-policy",
        title: "NIST SP 800-41 Rev. 1 · Guidelines on Firewalls and Firewall Policy",
        href: "https://csrc.nist.gov/pubs/sp/800/41/r1/final",
        problem: "조직의 통신 정책에 맞춰 방화벽을 배치하고 규칙을 정해야 한다.",
        contribution: "방화벽 기술과 정책, 계획부터 구현·관리·시험까지의 절차를 설명한다.",
        assumptions: "2009년에 든 제품 예시는 현재의 클라우드와 IPv6, 제로 트러스트 환경에 맞춰 검토한다.",
        scope: "방화벽 정책을 정하고 운영하는 일반 원칙을 참고한다.",
        notClaim: "개별 서비스의 권한 검사, 단말 보호, 암호화된 내용의 검사와 실제 침해 예방 효과는 별도 검증이 필요하다.",
      },
      {
        id: "paper-nist-log-management",
        title: "NIST SP 800-92 · Guide to Computer Security Log Management",
        href: "https://csrc.nist.gov/pubs/sp/800/92/final",
        problem: "여러 장치에서 나온 보안 기록을 누가 수집하고 보관하고 분석할지 정해야 한다.",
        contribution: "기록을 모으는 설비와 정책, 운영 절차를 설명한다.",
        assumptions: "2006년 지침이다. 현재의 클라우드 기록 수집 방식, 개인정보 보호, 보관 기간, 탐지 절차를 함께 검토한다.",
        scope: "조직의 보안 기록 관리 체계를 설계하고 운영할 때 참고한다.",
        notClaim: "수집한 뒤에도 사건 탐지 여부, 원본의 무결성, 시계의 정확도, 법적 증거로 사용할 수 있는지를 확인한다.",
      },
      {
        id: "paper-kisa-isms-guide-infra",
        title: "KISA ISMS-P 인증기준 안내서 · 네트워크 및 보안시스템",
        href: KISA_GUIDE,
        problem: "통신망과 보안 시스템을 어떻게 관리했는지 실제 규칙과 운영 기록, 점검 결과로 보여 줘야 한다.",
        contribution: "통신망 접근, 정보 시스템 보호, 보안 시스템 운영과 기록 점검에서 확인할 항목을 제시한다.",
        assumptions: "이 예시는 2026년 11월 2일을 기준으로 작성했다. 적용할 때의 법령과 고시, 조직의 시스템 구성, 수탁자와 클라우드 사업자가 맡은 범위를 따로 확인한다.",
        scope: "국내 ISMS-P 인증 준비와 심사에서 확인할 항목을 찾을 때 쓴다.",
        notClaim: "특정 통합 위협 관리 장비나 웹 방화벽, SIEM을 사거나 모든 조직이 동일한 통신망을 구성하도록 요구하지 않는다.",
      },
    ],
  },
};

function FlowViz({ config }: { config: Config }) {
  return (
    <figure
      data-viz={`${config.key}-topdown`}
      data-viz-canvas
      className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <figcaption className="border-b border-border/70 px-4 py-4 sm:px-5">
        <p className="text-sm font-semibold">이 사례에서 확인할 네 가지</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          어느 단계에서 어떤 기록으로 다음 결정을 내리는지 살펴보자.
        </p>
      </figcaption>
      <div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {config.stages.map(([tag, title, body], index) => (
          <div key={tag} className="min-w-0 bg-background p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[11px] font-bold tracking-[.1em] text-muted-foreground">{tag}</span>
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
        <p><strong>다루는 문제</strong> {item.problem}</p>
        <p><strong>주요 내용</strong> {item.contribution}</p>
        <p><strong>적용 조건</strong> {item.assumptions}</p>
        <p><strong>적용 범위</strong> {item.scope}</p>
        <p><strong>해석할 때 유의할 점</strong> {item.notClaim}</p>
      </CitationBlock>
    </div>
  );
}

/** 절과 문단 순서로 본문 앞에 둘 그림을 지정한다. */
type VizBefore = Partial<Record<`${"first" | "second"}:${number}`, ReactNode>>;

type Props = {
  article: ArticleKey;
  overviewViz: ReactNode;
  releaseViz: ReactNode;
  vizBefore: VizBefore;
};

export default function IsmsOperationsArticle({ article, overviewViz, releaseViz, vizBefore }: Props) {
  const config = CONFIG[article];

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">{config.eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight">{config.title}</h2>
        </header>
        {overviewViz}
        <p className="text-lg leading-8 text-foreground/90">{config.lead}</p>
        <aside className="rounded-lg border border-border p-4 text-sm leading-6">{config.boundary}</aside>
        <FlowViz config={config} />
        <ContentBoundary article={config.key} />
      </section>

      <section id={config.firstId} className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 먼저 확인할 기록</p>
          <h2 className="mt-2 text-2xl font-bold">{config.firstTitle}</h2>
        </header>
        {config.firstBody.map((paragraph, index) => (
          <Fragment key={paragraph}>
            {vizBefore[`first:${index}`]}
            <p className="leading-7">{paragraph}</p>
          </Fragment>
        ))}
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
        <header>
          <p className="text-sm font-semibold text-primary">02 · 판단과 근거</p>
          <h2 className="mt-2 text-2xl font-bold">{config.secondTitle}</h2>
        </header>
        {config.secondBody.map((paragraph, index) => (
          <Fragment key={paragraph}>
            {vizBefore[`second:${index}`]}
            <p className="leading-7">{paragraph}</p>
          </Fragment>
        ))}
        <ExplainedFormula
          question={config.question}
          idea={config.idea}
          formula={config.formula}
          annotatedFormula={config.annotatedFormula}
          operations={config.operations}
          terms={config.terms}
          assumptions={config.assumptions}
          interpretation={config.interpretation}
        />
        {config.citations.map((item, index) => <Evidence key={item.id} item={item} index={index} />)}
      </section>

      <section id={config.releaseId} className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 문제가 생겼을 때</p>
          <h2 className="mt-2 text-2xl font-bold">{config.releaseTitle}</h2>
        </header>
        {releaseViz}
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] gap-3 bg-muted/40 px-4 py-3 text-xs font-semibold">
            <span>시험 상황</span><span>기대하는 결과와 근거</span>
          </div>
          {config.failures.map(([fault, oracle, receipt]) => (
            <div key={fault} className="grid grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] gap-3 border-t border-border px-4 py-3 text-sm">
              <span className="font-medium">{fault}</span>
              <span className="min-w-0 break-words text-muted-foreground">{oracle} <strong className="text-foreground">[{receipt}]</strong></span>
            </div>
          ))}
        </div>
        <p className="leading-7">
          기존 절차와 새 절차에 같은 시험 자료를 쓴다. 계정과 통신 설정, 시각, 자료의 초기 상태를 맞추고 외부 서비스의 응답도 같은 조건으로 모사한다.
          처리하면 안 되는 요청이 한 건도 성공하지 않았는지 확인한다. 각 시도에 번호를 붙이고 판정 이유와 결과, 적용한 정책과 파일 버전, 담당자와 복구 시간을 남긴다.
        </p>
        <p className="leading-7">
          시험이 실패하면 적용을 멈추고 검증한 이전 버전과 설정으로 돌아간다. 이미 외부에 보낸 요청은 같은 요청 번호로 처리 내역을 확인한다.
          내부 파일을 되돌려도 외부에서 처리한 일이 저절로 취소되지는 않는다.
        </p>
        <h3 className="text-xl font-semibold">복습 문제를 풀 때 확인할 기록</h3>
        <p className="leading-7">
          기초 여섯 문제에서는 누가 무엇을 확인했는지 짚고 수치가 나오면 직접 계산해 본다.
          심화 네 문제에서는 예상과 다른 결과가 나올 조건을 하나씩 바꿔 본다. 무엇을 근거로 멈출지, 어떻게 이전 상태로 돌아갈지도 적는다.
        </p>
      </section>
    </article>
  );
}
