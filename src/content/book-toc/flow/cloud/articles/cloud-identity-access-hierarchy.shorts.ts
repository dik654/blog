// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/cloud-identity-access-hierarchy. 장 그림(cl-ch-boundaries)의 "권한 판정" 칸(C0·R1)을 확대한다.
 * 주인공은 장 층과 같은 "요청 하나"(C0·R0)이고 role만 바뀐다. 숫자(403·12·36·3)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_ch1_contract.md
 */
const ZOOM = { path: ["Cloud", "책임과 경로", "권한 판정"], origin: { x: 66, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cl-identity",
  tag: "권한 판정",
  question: "왜 403이 났을까?",
  scenes: [
    {
      label: "403",
      title: "로그인은 됐는데 객체 하나를 못 읽는다",
      subtitle: "역할 이름은 Admin",
      diagram: {
        nodes: [REQ("객체 읽기 403"), N("authn", "신원 확인", "로그인 성공", C[1], R[1])],
        edges: [{ from: "req", to: "authn" }],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**는 로그인에 성공하고도 거부됐다",
      narration: "(가정) 역할 이름에 Admin이 들어 있어도 객체를 읽는 요청 하나가 403을 받았다. 신원 확인에 성공했다는 사실만으로는 원인을 알 수 없다.",
      mentions: ["요청 하나", "403", "신원 확인"],
    },
    {
      label: "관문",
      title: "신원 확인 뒤에 판정과 기록이 이어진다",
      subtitle: "세 관문",
      diagram: {
        nodes: [REQ("세 관문 통과"), N("authn", "신원 확인", "누구인지", C[1], R[0]), N("authz", "권한 판정", "허용·거절", C[1], R[1], "accent"), N("log", "감사 기록", "결과를 남김", C[1], R[2], "store")],
        edges: [{ from: "req", to: "authn" }, { from: "authn", to: "authz" }, { from: "authz", to: "log" }],
        pulses: [{ from: "authn", to: "authz", kind: "request" }],
        zoom: ZOOM,
        highlight: ["authz", "log"],
      },
      takeaway: "로그인 뒤에 **권한 판정**과 **감사 기록**이 남아 있다",
      narration: "신원 확인을 지난 요청은 권한 판정에서 행동과 대상 자원을 정책에 넣어 보고, 결과는 감사 기록에 남는다.",
      mentions: ["신원 확인", "권한 판정", "감사 기록"],
    },
    {
      label: "묶음",
      title: "36개 결정을 역할 세 개로 묶는다",
      subtitle: "3명 × 행동 12개",
      diagram: {
        nodes: [REQ("개발자의 요청"), N("acts", "행동 12개", "36개 결정", C[0], R[1], "muted"), N("roles", "역할 묶음", "3개", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "acts" }, { from: "acts", to: "roles" }],
        pulses: [{ from: "acts", to: "roles", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["roles"],
      },
      takeaway: "개발자마다 고르던 **행동 12개**를 **역할 묶음**으로 바꾼다",
      narration: "(가정) 3명에게 행동 12개를 따로 붙이면 36개 결정이 된다. 읽기·배포·감사 역할 묶음 3개를 두면 역할 소속만 관리하면 된다.",
      mentions: ["행동 12개", "역할 묶음", "36"],
    },
    {
      label: "범위",
      title: "묶음을 어느 상자에 붙이느냐가 범위다",
      subtitle: "위에 붙일수록 넓다",
      diagram: {
        nodes: [REQ("객체 읽기"), N("roles", "역할 묶음", "붙일 곳 고름", C[1], R[1]), N("org", "조직 상자", "넓게 닿음", C[0], R[1], "accent"), N("res", "자원 객체", "가장 아래", C[0], R[2], "store")],
        edges: [{ from: "roles", to: "org" }, { from: "org", to: "res" }],
        pulses: [{ from: "org", to: "res", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["org", "res"],
      },
      takeaway: "**조직 상자**에 붙인 정책은 **자원 객체**까지 내려갈 수 있다",
      narration: "역할 묶음을 조직 상자처럼 위에 붙이면 아래 자원 객체까지 넓게 닿는다. 편한 만큼 실수의 범위도 커진다.",
      mentions: ["역할 묶음", "조직 상자", "자원 객체"],
    },
    {
      label: "수명",
      title: "사람과 프로그램은 짧은 자격을 다르게 받는다",
      subtitle: "오래 사는 키를 줄인다",
      diagram: {
        nodes: [REQ("자격을 들고 옴"), N("human", "사람", "MFA 뒤 역할", C[0], R[1]), N("app", "프로그램", "실행 위치 신원", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "human" }],
        zoom: ZOOM,
        highlight: ["human", "app"],
      },
      takeaway: "**프로그램**에는 비밀 키 대신 짧은 자격을 준다",
      narration: "사람은 MFA를 거쳐 역할을 고르고, 프로그램은 실행 위치에 연결된 신원으로 짧은 자격을 받는다. 짧아도 권한은 함께 좁혀야 한다.",
      mentions: ["사람", "프로그램"],
    },
    {
      label: "이름",
      title: "확인은 인증, 판정은 인가라고 부른다",
      subtitle: "필요한 만큼만 연다",
      diagram: {
        nodes: [REQ("객체 읽기"), N("authn", "인증", "주체 확인", C[1], R[0]), N("authz", "인가", "행동 판정", C[1], R[1]), N("least", "최소 권한", "필요한 만큼", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "authn" }, { from: "authn", to: "authz" }, { from: "authz", to: "least" }],
        zoom: ZOOM,
        highlight: ["least"],
      },
      takeaway: "**인증**에 성공해도 **인가**는 따로 통과해야 한다",
      narration: "주체를 확인하는 일이 인증, 그 행동을 해도 되는지 판정하는 일이 인가다. 최소 권한은 업무에 필요한 행동과 자원만 열어 둔다.",
      mentions: ["인증", "인가", "최소 권한"],
    },
    {
      label: "순서",
      title: "거부를 먼저 보고, 허용이 없으면 닫는다",
      subtitle: "민수의 삭제 요청",
      diagram: {
        nodes: [REQ("저장소 삭제"), N("deny", "명시적 거부", "먼저 본다", C[1], R[0], "warn"), N("allow", "명시적 허용", "없으면 거절", C[1], R[1], "accent"), N("log", "감사 기록", "결과를 남김", C[1], R[2], "store")],
        edges: [{ from: "req", to: "deny" }, { from: "deny", to: "allow" }, { from: "allow", to: "log" }],
        pulses: [{ from: "deny", to: "allow", kind: "request" }],
        zoom: ZOOM,
        highlight: ["deny", "allow"],
      },
      takeaway: "**명시적 거부**가 없어도 **명시적 허용**이 없으면 거절이다",
      narration: "민수의 삭제 요청은 로그인과 MFA 상태를 확인한 뒤 명시적 거부부터 본다. 명시적 허용이 없으면 거절하고, 결과는 감사 기록에 남긴다.",
      mentions: ["명시적 거부", "명시적 허용", "감사 기록"],
    },
    {
      label: "AWS",
      title: "AWS에서는 상위 정책과 역할이 일을 나눈다",
      subtitle: "계정이 강한 경계",
      diagram: {
        nodes: [REQ("AWS 계정 안"), N("scp", "상위 정책", "최대 범위", C[1], R[0]), N("iam", "IAM 역할", "실제 허용", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "scp" }, { from: "scp", to: "iam" }],
        pulses: [{ from: "scp", to: "iam", kind: "request" }],
        zoom: ZOOM,
        highlight: ["scp", "iam"],
      },
      takeaway: "**상위 정책**은 범위를 줄이고 **IAM 역할**이 허용한다",
      narration: "조직의 상위 정책은 허용 가능한 최대 범위를 제한할 뿐 권한을 주지 않는다. 실제 요청을 허용하는 것은 IAM 역할의 정책이다.",
      mentions: ["상위 정책", "IAM 역할"],
    },
    {
      label: "Azure",
      title: "Azure에서는 신원과 자원 범위를 겹쳐 본다",
      subtitle: "테넌트와 구독은 다르다",
      diagram: {
        nodes: [REQ("Azure 자원"), N("tenant", "테넌트", "신원 경계", C[1], R[0], "accent"), N("sub", "구독", "자원·청구", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "tenant" }, { from: "sub", to: "tenant" }],
        zoom: ZOOM,
        highlight: ["tenant", "sub"],
      },
      takeaway: "**테넌트**는 신원, **구독**은 자원의 경계다",
      narration: "Microsoft Entra 테넌트는 신원 디렉터리 경계다. 구독은 자원·청구·할당량의 경계이며 한 테넌트와 연결된다.",
      mentions: ["테넌트", "구독"],
    },
    {
      label: "한계",
      title: "역할 수를 줄여도 권한은 줄지 않는다",
      subtitle: "직무와 사용 기록으로",
      diagram: {
        nodes: [REQ("허용할 일인가"), N("one", "관리자 하나", "위험이 커짐", C[0], R[1], "warn"), N("many", "행동마다", "검토가 어려움", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "one" }],
        zoom: ZOOM,
        highlight: ["one", "many"],
      },
      takeaway: "**관리자 하나**도 **행동마다** 역할도 답이 아니다",
      narration: "모두를 관리자 하나에 넣으면 위험이 커지고, 행동마다 역할을 만들면 변경과 검토가 어려워진다. 실제 직무를 기준으로 묶는다.",
      mentions: ["관리자 하나", "행동마다"],
    },
  ],
};
