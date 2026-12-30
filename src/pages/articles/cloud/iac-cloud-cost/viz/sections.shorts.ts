import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 본문 대응: overview, black-box, why-two, names, source, operations, limits, prediction-questions.
 * small-case와 trace는 NatBillViz·RegionPriceViz가 절 전체를 보이므로 그 둘을 절 머리에 둔다.
 * 숫자는 모두 본문에 있는 값이고, 객체 이름과 10TB·관문 세 개·시간당 4달러 서버는 본문의 가정이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const IAC_INCIDENT: ShortExplainerSpec = {
  id: "iac-incident",
  tag: "장부 사고",
  question: "왜 있는 것을 없다고 할까?",
  scenes: [
    {
      label: "새 기계",
      title: "새 컴퓨터에 상태 파일이 없었다",
      subtitle: "2026년 2월의 공개 글",
      diagram: {
        nodes: [N("pc", "새 컴퓨터", "도구를 실행", 0, 0, "accent"), N("led", "장부 파일", "옛 노트북에", 1, 0, "warn"), N("db", "운영 DB", "실제로 동작", 1, 1)],
        edges: [{ from: "pc", to: "led", dashed: true }],
        highlight: ["led"],
      },
      takeaway: "**장부 파일**이 없으면 도구는 아무것도 없다고 믿는다",
      narration: "한 개발자가 새 컴퓨터에서 도구를 돌렸다. 장부 파일은 옛 노트북에 남아 있었고, 도구는 운영 DB가 있는 줄 몰랐다.",
      mentions: ["새 컴퓨터", "장부 파일", "옛 노트북", "운영 DB"],
    },
    {
      label: "삭제",
      title: "이전 상태 파일을 덮어쓴 뒤 삭제가 실행됐다",
      subtitle: "운영 DB와 자동 백업",
      diagram: {
        nodes: [N("pc", "새 컴퓨터", "삭제 명령", 0, 0, "accent"), N("led", "장부 파일", "옛것으로 덮음", 1, 0, "warn"), N("db", "운영 DB", "지워짐", 1, 1, "warn"), N("bk", "자동 백업", "함께 지워짐", 0, 1, "warn")],
        edges: [{ from: "pc", to: "led" }, { from: "led", to: "db" }, { from: "db", to: "bk" }],
        pulses: [{ from: "led", to: "db", kind: "request" }],
        highlight: ["db", "bk"],
      },
      takeaway: "**삭제 명령**은 덮어쓴 **장부 파일**을 따라 움직였다",
      narration: "장부 파일을 옛것으로 덮은 상태에서 삭제 명령이 돌았고, 운영 DB와 자동 백업이 함께 지워졌다.",
      mentions: ["장부 파일", "삭제 명령", "운영 DB", "자동 백업", "옛것으로"],
    },
    {
      label: "복구",
      title: "지원팀의 남은 사본으로 되살렸다",
      subtitle: "경험담",
      diagram: {
        nodes: [N("pc", "새 컴퓨터", "삭제 명령", 0, 0), N("led", "장부 파일", "옛것으로 덮음", 1, 0), N("db", "운영 DB", "24시간 뒤 복구", 1, 1, "store"), N("bk", "자동 백업", "함께 지워짐", 0, 1, "muted"), N("cs", "지원팀", "남은 사본", 1, 2, "accent")],
        edges: [{ from: "pc", to: "led" }, { from: "cs", to: "db" }],
        pulses: [{ from: "cs", to: "db", kind: "payload" }],
        highlight: ["cs"],
      },
      takeaway: "**지원팀**이 찾은 **남은 사본**이 운 좋게 있었다",
      narration: "지원팀이 남은 사본을 찾아 24시간 뒤 복구했다. 그 복구 경로를 얻으려고 지원 등급을 올리면서 비용이 약 10% 늘었다고 한다.",
      mentions: ["지원팀", "남은 사본", "24시간 뒤 복구"],
    },
  ],
};

const CELLS = [
  N("code", "코드", "원하는 모습", 0, 0),
  N("led", "장부 파일", "도구가 가짐", 1, 0, "store"),
  N("call", "바꾸는 요청", "생성·변경·삭제", 1, 1),
  N("real", "서버·장비", "돌아가는 것", 1, 2),
  N("bill", "청구서·알림", "몇 시간 뒤", 0, 2),
] as const;

export const IAC_FIVE_CELLS: ShortExplainerSpec = {
  id: "iac-five-cells",
  tag: "다섯 칸",
  question: "코드는 어떻게 청구서가 될까?",
  scenes: [
    {
      label: "비교",
      title: "코드와 상태 파일의 차이가 요청이 된다",
      subtitle: "첫째부터 셋째 칸",
      diagram: {
        nodes: [CELLS[0], CELLS[1], CELLS[2]],
        edges: [{ from: "code", to: "led", dir: "both" }, { from: "led", to: "call" }],
        pulses: [{ from: "led", to: "call", kind: "request" }],
        highlight: ["led", "call"],
      },
      takeaway: "**코드**와 **장부 파일**의 차이가 할 일이 된다",
      narration: "사람이 원하는 모습을 코드로 적으면, 도구는 장부 파일과 비교해 정한 일을 바꾸는 요청으로 보낸다.",
      mentions: ["코드", "장부 파일", "바꾸는 요청"],
    },
    {
      label: "요청",
      title: "요청이 닿아야 실제가 바뀐다",
      subtitle: "넷째 칸",
      diagram: {
        nodes: [CELLS[0], CELLS[1], CELLS[2], CELLS[3]],
        edges: [{ from: "code", to: "led", dir: "both" }, { from: "led", to: "call" }, { from: "call", to: "real" }],
        pulses: [{ from: "call", to: "real", kind: "request" }],
        highlight: ["real"],
      },
      takeaway: "**바꾸는 요청**이 지나야 **서버·장비**가 달라진다",
      narration: "생성·변경·삭제를 담은 바꾸는 요청이 가면 서버·장비가 실제로 생기거나 바뀐다. 도구가 실제를 직접 대조하는 것은 아니다.",
      mentions: ["바꾸는 요청", "서버·장비"],
    },
    {
      label: "청구",
      title: "청구서는 사용 뒤에 늦게 온다",
      subtitle: "다섯째 칸과 두 시차",
      diagram: {
        nodes: [...CELLS],
        edges: [{ from: "code", to: "led", dir: "both" }, { from: "led", to: "call" }, { from: "call", to: "real" }, { from: "real", to: "bill" }],
        pulses: [{ from: "real", to: "bill", kind: "payload" }],
        highlight: ["bill"],
      },
      takeaway: "**청구서·알림**은 돈이 나가는 속도보다 늦다",
      narration: "서버·장비의 사용량은 계량을 거쳐 몇 시간 뒤에야 청구서·알림이 된다. 장부 파일이 낡으면 판단도 낡는다.",
      mentions: ["서버·장비", "청구서·알림", "몇 시간 뒤", "장부 파일"],
    },
  ],
};

export const IAC_GUARDS: ShortExplainerSpec = {
  id: "iac-guards",
  tag: "보호 장치",
  question: "어디에 장치를 둘까?",
  scenes: [
    {
      label: "장부",
      title: "상태 파일이 틀리면 계획도 틀린다",
      subtitle: "비거나 낡거나 어긋남",
      diagram: {
        nodes: [N("led", "장부", "객체 목록", 0, 0, "store"), N("plan", "계획", "생성·삭제", 1, 0, "warn"), N("real", "실제 클라우드", "비교에 안 낌", 1, 1, "muted")],
        edges: [{ from: "led", to: "plan" }],
        highlight: ["plan"],
      },
      takeaway: "**장부**의 빈칸은 **계획**에서 생성과 삭제가 된다",
      narration: "장부는 도구가 관리하는 객체 목록이고 실제 클라우드는 비교에 끼지 않는다. 비어 있으면 전부 새로 만드는 계획이 나오고, 남는 객체는 삭제 계획이 된다.",
      mentions: ["장부", "객체 목록", "계획"],
    },
    {
      label: "잠금",
      title: "동시에 쓰면 상태 파일이 손상될 수 있다",
      subtitle: "잠금은 기본이 꺼짐",
      diagram: {
        nodes: [N("led", "장부", "객체 목록", 0, 0, "store"), N("plan", "계획", "생성·삭제", 1, 0), N("real", "실제 클라우드", "비교에 안 낌", 1, 1, "muted"), N("lock", "상태 잠금", "기본 꺼짐", 0, 1, "warn"), N("sec", "비밀 값", "평문 저장", 0, 2, "warn")],
        edges: [{ from: "led", to: "plan" }, { from: "lock", to: "led" }],
        highlight: ["lock", "sec"],
      },
      takeaway: "**상태 잠금**은 직접 켜고 **비밀 값**은 금고처럼 다룬다",
      narration: "두 실행이 같은 때 쓰면 앞 기록이 덮인다. 상태 잠금은 기본 꺼짐이고, 비밀 값은 장부에 평문 저장된다.",
      mentions: ["상태 잠금", "기본 꺼짐", "비밀 값", "평문 저장", "장부"],
    },
    {
      label: "알림",
      title: "돈이 나가는 속도가 알림보다 빠르다",
      subtitle: "청구 장부의 시차",
      diagram: {
        nodes: [N("led", "장부", "객체 목록", 0, 0, "store"), N("plan", "계획", "생성·삭제", 1, 0), N("real", "실제 클라우드", "비교에 안 낌", 1, 1, "muted"), N("lock", "상태 잠금", "기본 꺼짐", 0, 1), N("sec", "비밀 값", "평문 저장", 0, 2), N("cost", "비용", "분 단위 시작", 0, 3, "warn"), N("al", "예산 알림", "8~12시간 뒤", 1, 3, "warn")],
        edges: [{ from: "led", to: "plan" }, { from: "cost", to: "al" }],
        pulses: [{ from: "cost", to: "al", kind: "payload" }],
        highlight: ["cost", "al"],
      },
      takeaway: "**예산 알림**만으로는 분 단위 **비용**을 못 막는다",
      narration: "예산 알림은 보통 8~12시간 뒤 갱신되는데, 노출된 키는 5분 안에 쓰였다. 비용은 분 단위로 쌓이기 시작한다.",
      mentions: ["예산 알림", "8~12시간 뒤", "비용", "분 단위"],
    },
  ],
};

export const IAC_NAMES: ShortExplainerSpec = {
  id: "iac-names",
  tag: "표준 이름",
  question: "칸마다 뭐라고 부를까?",
  scenes: [
    {
      label: "도구",
      title: "Terraform은 상태를 파일에 기록한다",
      subtitle: "Terraform과 OpenTofu",
      diagram: {
        nodes: [N("tool", "Terraform", "OpenTofu 포크", 0, 0, "accent"), N("st", "state 파일", "원격 백엔드", 1, 0, "store"), N("lk", "use_lockfile", "기본 false", 1, 1, "warn")],
        edges: [{ from: "tool", to: "st" }, { from: "lk", to: "st" }],
        highlight: ["st", "lk"],
      },
      takeaway: "**state 파일**은 원격에 두고 **use_lockfile**을 켠다",
      narration: "Terraform과 OpenTofu 포크는 state 파일을 읽고 쓴다. 원격 백엔드에 두고, use_lockfile은 기본 false라 직접 켠다.",
      mentions: ["Terraform", "OpenTofu 포크", "state 파일", "원격 백엔드", "use_lockfile", "기본 false"],
    },
    {
      label: "길",
      title: "관문은 NAT, 직행 길은 엔드포인트",
      subtitle: "NAT 게이트웨이와 우회",
      diagram: {
        nodes: [N("tool", "Terraform", "OpenTofu 포크", 0, 0), N("st", "state 파일", "원격 백엔드", 1, 0, "store"), N("lk", "use_lockfile", "기본 false", 1, 1), N("nat", "NAT", "시간·GB 요금", 0, 2, "warn"), N("ep", "엔드포인트", "S3·DynamoDB", 1, 2, "accent")],
        edges: [{ from: "tool", to: "st" }, { from: "lk", to: "st" }, { from: "nat", to: "ep", dashed: true, label: "우회" }],
        highlight: ["nat", "ep"],
      },
      takeaway: "**엔드포인트**로 돌리면 **NAT** 처리 요금을 뺀다",
      narration: "NAT는 시간·GB 요금을 따로 받는다. S3·DynamoDB로 가는 트래픽은 게이트웨이 엔드포인트로 우회할 수 있다.",
      mentions: ["NAT", "시간·GB 요금", "엔드포인트", "S3·DynamoDB", "우회"],
    },
    {
      label: "상한",
      title: "알림과 쿼터에도 이름이 있다",
      subtitle: "AWS Budgets와 서비스 쿼터",
      diagram: {
        nodes: [N("tool", "Terraform", "OpenTofu 포크", 0, 0), N("st", "state 파일", "원격 백엔드", 1, 0, "store"), N("lk", "use_lockfile", "기본 false", 1, 1), N("nat", "NAT", "시간·GB 요금", 0, 2), N("ep", "엔드포인트", "S3·DynamoDB", 1, 2), N("bud", "AWS Budgets", "하루 3번 갱신", 0, 1, "accent"), N("quo", "서비스 쿼터", "재고는 아님", 0, 3, "warn")],
        edges: [{ from: "tool", to: "st" }, { from: "lk", to: "st" }, { from: "nat", to: "ep", dashed: true, label: "우회" }],
        highlight: ["bud", "quo"],
      },
      takeaway: "**AWS Budgets**는 늦고 **서비스 쿼터**는 재고가 아니다",
      narration: "AWS Budgets는 하루 3번 갱신이 상한이라 이벤트 탐지를 앞에 둔다. 서비스 쿼터가 넉넉해도 가용 영역에 기계가 없으면 용량 오류가 난다.",
      mentions: ["AWS Budgets", "하루 3번 갱신", "서비스 쿼터"],
    },
  ],
};

export const IAC_SOURCES: ShortExplainerSpec = {
  id: "iac-sources",
  tag: "원문",
  question: "누가 무엇을 정할까?",
  scenes: [
    {
      label: "도구",
      title: "기본값은 도구 문서가 정한다",
      subtitle: "잠금과 비밀",
      diagram: {
        nodes: [N("doc", "도구 문서", "HashiCorp", 0, 0, "accent"), N("v", "잠금·비밀", "opt-in·평문", 0, 1, "warn")],
        edges: [{ from: "doc", to: "v" }],
        highlight: ["v"],
      },
      takeaway: "**도구 문서**는 잠금이 **opt-in·평문**이라 적는다",
      narration: "도구 문서는 state 잠금이 opt-in 기능이고 sensitive 값이 state와 plan 파일에 평문으로 남는다고 적는다. 잠금·비밀은 여기서 확인한다.",
      mentions: ["도구 문서", "opt-in", "잠금·비밀", "평문"],
    },
    {
      label: "요금",
      title: "지연과 단가는 클라우드가 정한다",
      subtitle: "예산 문서와 요금표",
      diagram: {
        nodes: [N("doc", "도구 문서", "HashiCorp", 0, 0), N("v", "잠금·비밀", "opt-in·평문", 0, 1), N("cl", "클라우드 문서", "예산 알림", 1, 0, "accent"), N("p", "지연·단가", "하루 3번", 1, 1, "warn")],
        edges: [{ from: "doc", to: "v" }, { from: "cl", to: "p" }],
        highlight: ["cl", "p"],
      },
      takeaway: "**지연·단가**는 문서와 요금표에서 읽는다",
      narration: "클라우드 문서는 예산 알림이 하루 3번까지 갱신된다고 적고, 요금표는 NAT 처리 요금과 송신 요금이 따로 붙는다고 적는다. 지연·단가를 여기서 확인한다.",
      mentions: ["클라우드 문서", "예산 알림", "하루 3번", "지연·단가"],
    },
    {
      label: "정부",
      title: "공공 진입 조건은 정부가 정한다",
      subtitle: "국정원 지침과 보도자료",
      diagram: {
        nodes: [N("doc", "도구 문서", "HashiCorp", 0, 0), N("v", "잠금·비밀", "opt-in·평문", 0, 1), N("cl", "클라우드 문서", "예산 알림", 1, 0), N("p", "지연·단가", "하루 3번", 1, 1), N("gov", "정부 문서", "2026-05-01", 0, 2, "accent"), N("e", "공공 진입", "N2SF·단일검증", 1, 2, "warn")],
        edges: [{ from: "doc", to: "v" }, { from: "cl", to: "p" }, { from: "gov", to: "e" }],
        highlight: ["gov", "e"],
      },
      takeaway: "**정부 문서**의 **공공 진입** 조건은 시점까지 확인한다",
      narration: "정부 문서를 보면 국정원 지침은 2026-05-01부터 시행이고, 단일 검증은 2027년 하반기 전면 시행 예정이다. 이것이 공공 진입의 조건이다.",
      mentions: ["정부 문서", "2026-05-01", "공공 진입", "단일 검증"],
    },
  ],
};

export const IAC_OPERATIONS: ShortExplainerSpec = {
  id: "iac-ops",
  tag: "운영",
  question: "무엇을 켜고 앞에 둘까?",
  scenes: [
    {
      label: "설정",
      title: "잠금을 켜고 직행 길을 놓는다",
      subtitle: "버전 관리 버킷",
      diagram: {
        nodes: [N("st", "state 버킷", "버전 관리", 0, 0, "store"), N("lk", "잠금 켜기", "use_lockfile", 1, 0, "accent"), N("ep", "직행 길", "S3 엔드포인트", 1, 1, "accent")],
        edges: [{ from: "lk", to: "st" }],
        highlight: ["lk", "ep"],
      },
      takeaway: "**잠금 켜기**와 **직행 길**이 첫 설정이다",
      narration: "state 버킷은 버전 관리를 켜고 use_lockfile로 잠금 켜기를 설정한다. 백업은 직행 길인 S3 엔드포인트로 보낸다.",
      mentions: ["state 버킷", "버전 관리", "잠금 켜기", "use_lockfile", "직행 길", "S3 엔드포인트"],
    },
    {
      label: "점검",
      title: "매일 plan을 실행해 차이를 확인한다",
      subtitle: "종료 코드 2면 알림",
      diagram: {
        nodes: [N("st", "state 버킷", "버전 관리", 0, 0, "store"), N("lk", "잠금 켜기", "use_lockfile", 1, 0), N("pl", "매일 plan", "코드 0 또는 2", 0, 1, "accent"), N("ep", "직행 길", "S3 엔드포인트", 1, 1), N("al", "알림", "코드 2", 0, 2, "warn")],
        edges: [{ from: "lk", to: "st" }, { from: "st", to: "pl" }, { from: "pl", to: "al" }],
        pulses: [{ from: "pl", to: "al", kind: "request" }],
        highlight: ["pl", "al"],
      },
      takeaway: "**매일 plan**의 코드 2는 멈추고 확인하라는 신호다",
      narration: "매일 plan을 돌려 종료 코드 0이면 맞고, 코드 2면 알림이 간다. 장부 없이 돌린 3개 생성 계획은 apply하지 않는다.",
      mentions: ["매일 plan", "코드 2", "알림"],
    },
    {
      label: "탐지",
      title: "늦는 예산 알림 앞에 눈을 둔다",
      subtitle: "이벤트와 삭제 보호",
      diagram: {
        nodes: [N("st", "state 버킷", "삭제 보호", 0, 0, "store"), N("lk", "잠금 켜기", "use_lockfile", 1, 0), N("pl", "매일 plan", "코드 0 또는 2", 0, 1), N("ep", "직행 길", "S3 엔드포인트", 1, 1), N("al", "알림", "코드 2", 0, 2), N("det", "이벤트 탐지", "CloudTrail", 1, 2, "accent"), N("bud", "예산 알림", "보조 장치", 1, 3, "muted")],
        edges: [{ from: "lk", to: "st" }, { from: "st", to: "pl" }, { from: "pl", to: "al" }, { from: "bud", to: "det", dashed: true, dir: "none" }],
        highlight: ["det", "st"],
      },
      takeaway: "**이벤트 탐지**를 앞에, **예산 알림**은 뒤에 둔다",
      narration: "큰 서버 생성과 낯선 리전은 CloudTrail 기반 이벤트 탐지가 먼저 잡고, 예산 알림은 보조 장치다. 지워지면 끝인 리소스에는 삭제 보호를 건다.",
      mentions: ["이벤트 탐지", "CloudTrail", "예산 알림", "보조 장치", "삭제 보호"],
    },
  ],
};

export const IAC_LIMITS: ShortExplainerSpec = {
  id: "iac-limits",
  tag: "경계",
  question: "어디까지 믿을 수 있나?",
  scenes: [
    {
      label: "단가",
      title: "가격표는 그날의 값이다",
      subtitle: "2026-12-11 열람",
      diagram: {
        nodes: [N("pr", "공개 단가", "2026-12-11", 0, 0, "accent"), N("bill", "내 청구서", "할인·약정", 1, 0), N("re", "다시 계산", "입력값 교체", 1, 1, "accent")],
        edges: [{ from: "pr", to: "bill", dashed: true, label: "다름" }, { from: "bill", to: "re" }],
        highlight: ["bill", "re"],
      },
      takeaway: "**공개 단가**는 결론이 아니라 계산의 입력값이다",
      narration: "이 글의 공개 단가는 2026-12-11에 열어 본 값이다. 할인·약정이 붙은 내 청구서와는 다름을 전제로 다시 셈한다.",
      mentions: ["공개 단가", "2026-12-11", "할인·약정", "내 청구서", "다름"],
    },
    {
      label: "국내",
      title: "공공 리전 값은 공공기관용이다",
      subtitle: "표기 기준도 다름",
      diagram: {
        nodes: [N("pr", "공개 단가", "2026-12-11", 0, 0), N("bill", "내 청구서", "할인·약정", 1, 0), N("re", "다시 계산", "입력값 교체", 1, 1), N("pub", "공공 리전", "VAT 별도", 0, 2, "warn"), N("civ", "민간 리전", "확인 못 함", 1, 2, "muted")],
        edges: [{ from: "pr", to: "bill", dashed: true, label: "다름" }, { from: "bill", to: "re" }, { from: "pub", to: "civ", dashed: true, dir: "none" }],
        highlight: ["pub", "civ"],
      },
      takeaway: "**공공 리전** 값을 **민간 리전** 견적에 쓰지 않는다",
      narration: "국내 값은 공공 리전의 VAT 별도 단가이고, 민간 리전의 공식 단가는 확인 못 했다.",
      mentions: ["공공 리전", "VAT 별도", "민간 리전", "확인 못"],
    },
    {
      label: "제도",
      title: "제도 시점은 아직 움직인다",
      subtitle: "N2SF와 단일 검증",
      diagram: {
        nodes: [N("pr", "공개 단가", "2026-12-11", 0, 0, "muted"), N("bill", "내 청구서", "할인·약정", 1, 0, "muted"), N("re", "다시 계산", "입력값 교체", 1, 1, "muted"), N("pub", "공공 리전", "VAT 별도", 0, 2, "muted"), N("civ", "민간 리전", "확인 못 함", 1, 2, "muted"), N("sf", "N2SF", "2026-05-01", 0, 3, "store"), N("one", "단일 검증", "2027 하반기", 1, 3, "warn")],
        edges: [{ from: "sf", to: "one", dashed: true }],
        highlight: ["sf", "one"],
      },
      takeaway: "**단일 검증**의 유예 기준일은 아직 확정 전이다",
      narration: "N2SF는 2026-05-01부터 시행 중이고, 단일 검증은 2027 하반기 전면 시행 예정이다. 개정 가이드라인 공개본이 없어 기준일이 정해지지 않았다.",
      mentions: ["N2SF", "2026-05-01", "단일 검증", "2027 하반기"],
    },
  ],
};

export const IAC_REVIEW: ShortExplainerSpec = {
  id: "iac-review",
  tag: "복습",
  question: "조건을 바꾸면 어떨까?",
  scenes: [
    {
      label: "직행",
      title: "백업만 직행 길로 돌린다면",
      subtitle: "관문 세 개는 그대로",
      diagram: {
        nodes: [N("bk", "백업 10TB", "직행 길로", 0, 0, "accent"), N("nat", "NAT 세 개", "그대로 둠", 1, 0), N("q", "남는 요금", "어느 칸?", 1, 1, "warn")],
        edges: [{ from: "nat", to: "q" }],
        highlight: ["q"],
      },
      takeaway: "**직행 길로** 옮긴 뒤 **남는 요금**을 먼저 적어 본다",
      narration: "백업 10TB를 직행 길로 돌리고 NAT 세 개를 그대로 두면, 남는 요금은 어느 칸일까? 답은 3절과 7절에 있다.",
      mentions: ["백업 10TB", "직행 길로", "NAT 세 개", "그대로", "남는 요금", "어느 칸"],
    },
    {
      label: "이사",
      title: "처리 요금 칸이 없는 곳으로 옮기면",
      subtitle: "6절의 계산을 다시",
      diagram: {
        nodes: [N("bk", "인터넷 10TB", "송신", 0, 0, "accent"), N("nat", "처리 요금", "칸이 없음", 1, 0, "warn"), N("q", "사라지는 항", "남는 비교?", 1, 1, "warn")],
        edges: [{ from: "nat", to: "q" }],
        highlight: ["q"],
      },
      takeaway: "**사라지는 항**이 있어도 비교는 남는다",
      narration: "인터넷 10TB를 처리 요금 칸이 없는 공공 리전으로 옮기면, 사라지는 항은 무엇이고 남는 비교는 무엇일까?",
      mentions: ["인터넷 10TB", "처리 요금", "칸이 없", "사라지는 항", "남는 비교"],
    },
    {
      label: "동시",
      title: "잠금 없이 두 사람이 apply했다면",
      subtitle: "버전 관리만 켠 버킷",
      diagram: {
        nodes: [N("bk", "첫째 사람", "apply", 0, 0, "accent"), N("nat", "둘째 사람", "apply", 1, 0, "accent"), N("st", "state", "버전 관리만", 0, 1, "warn"), N("q", "깨지는 것", "어디까지 복구?", 1, 1, "warn")],
        edges: [{ from: "bk", to: "st" }, { from: "st", to: "q" }],
        highlight: ["st", "q"],
      },
      takeaway: "**버전 관리만**으로 동시 쓰기를 막을 수는 없다",
      narration: "첫째 사람과 둘째 사람이 같은 때 apply했고 state 버킷은 버전 관리만 켰다. 깨지는 것은 무엇이고 어디까지 복구할 수 있을까?",
      mentions: ["첫째 사람", "둘째 사람", "버전 관리만", "깨지는 것", "어디까지 복구"],
    },
  ],
};
