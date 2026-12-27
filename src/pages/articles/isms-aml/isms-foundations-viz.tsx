import VizFrame from "@/components/viz/VizFrame";

type Mode = "management-loop" | "evidence-chain" | "access-path" | "identity-lifecycle";

const FLOW = {
  "management-loop": {
    eyebrow: "정보보호 관리체계",
    title: "퇴사 기록에서 시작해 권한이 사라졌는지 확인한다",
    description: "심사에서 빠진 계정을 발견하면 그 원인을 다음 위험 평가와 운영 계획에 반영한다.",
    rows: [
      ["01", "범위", "인사팀과 자료실, 서버가 있는 장소와 운영을 맡은 외부 업체를 찾는다.", "범위 정의서"],
      ["02", "위험", "퇴사한 사람에게 남은 권한으로 어떤 정보가 보일지 확인한다.", "위험등록부"],
      ["03", "대책", "위험을 피하거나 줄이고, 다른 주체와 나누거나 수용할 책임자와 기한을 정한다.", "위험처리계획"],
      ["04", "검증", "실제로 처리한 기록을 표본으로 뽑아 권한 회수 기한을 지켰는지 확인한다.", "운영 기록"],
      ["05", "보완", "빠진 원인을 찾아 고치고 처음 확인한 계정과 같은 경로를 쓴 다른 계정을 다시 본다.", "종결 기록"],
    ],
    note: "인증서가 유효해도 새 서비스가 생기거나 조직이 바뀌거나 사고가 나면 위험을 다시 살핀다.",
  },
  "evidence-chain": {
    eyebrow: "보호대책과 확인 자료",
    title: "출금 요청을 한 건 골라 결정한 근거를 찾는다",
    description: "어느 기간의 어떤 자산을 다뤘는지 확인한다. 같은 통제 번호로 문서와 설정, 로그에서 담당자를 찾는다.",
    rows: [
      ["01", "요구사항", "서비스 범위를 정하고 출금 과정에서 줄여야 할 위험을 적는다.", "통제 번호"],
      ["02", "설계", "누가 언제 승인하고 예외나 실패를 어떻게 처리할지 정한다.", "정책과 절차"],
      ["03", "구현", "계정과 권한을 관리하는 시스템(IAM), 방화벽, DB에서 규칙을 적용한다.", "당시 설정"],
      ["04", "운영", "담당자가 정한 시점에 검토하고 요청 번호와 실행 기록을 남긴다.", "작업 기록"],
      ["05", "검토", "전체 명단과 표본을 대조해 예외와 누락, 같은 문제의 재발 여부를 확인한다.", "검토 결과"],
    ],
    note: "화면을 찍은 사진에는 그 순간만 남는다. 조회 조건과 원본 위치, 추출 시각, 담당자, 승인과 결과를 적으면 같은 결정을 다시 살필 수 있다.",
  },
  "access-path": {
    eyebrow: "Access decision path",
    title: "네트워크 연결 허용과 업무 권한 허용을 서로 다른 단계에서 검사합니다",
    description: "망분리만으로 사용자의 업무 권한이 정당해지지 않으며, 애플리케이션 RBAC만으로 우회 DB 접속이 막히지도 않습니다.",
    rows: [
      ["01", "주체 확인", "사람·서비스 계정을 고유하게 식별하고 강한 인증을 적용합니다.", "identity"],
      ["02", "접속 경로", "관리 단말·VPN·bastion·허용 시간과 source network를 제한합니다.", "session"],
      ["03", "권한 결정", "업무 역할·자원·행위·조건·승인 상태로 allow 또는 deny를 계산합니다.", "decision"],
      ["04", "실행 지점", "API gateway·OS·DB가 같은 정책 revision을 실제 요청에 강제합니다.", "enforcement"],
      ["05", "감사·회수", "행위와 결과를 남기고 만료·직무변경·퇴직 시 권한을 제거합니다.", "receipt"],
    ],
    note: "긴급 권한은 영구 예외가 아니라 별도 승인·짧은 만료·세션 기록·사후 검토가 있는 break-glass 경로로 설계합니다.",
  },
  "identity-lifecycle": {
    eyebrow: "Identity lifecycle",
    title: "인증수단과 권한은 입사·이동·퇴직 event에 맞춰 함께 바뀌어야 합니다",
    description: "로그인 성공은 현재 업무 권한의 정당성을 뜻하지 않습니다. 계정 상태, authenticator 상태, entitlement를 각각 추적합니다.",
    rows: [
      ["01", "Joiner", "고유 계정을 만들고 신원을 확인한 뒤 최소 역할과 인증수단을 결속합니다.", "issued"],
      ["02", "Mover", "새 역할을 부여하기 전에 기존 역할과 충돌·불필요 권한을 제거합니다.", "changed"],
      ["03", "Use", "MFA·session·위험 신호와 resource policy를 요청마다 검사합니다.", "active"],
      ["04", "Review", "인사 원장과 계정·권한·최근 사용을 대조해 소유자와 필요성을 재확인합니다.", "attested"],
      ["05", "Leaver", "세션·token·key·shared secret과 하위 시스템 권한을 정해진 SLA 안에 폐기합니다.", "revoked"],
    ],
    note: "계정 하나를 disabled로 바꿔도 이미 발급된 API key·refresh token·VPN certificate·DB role이 남아 있으면 퇴직 처리가 끝난 것이 아닙니다.",
  },
} as const;

export default function IsmsFoundationsViz({ mode }: { mode: Mode }) {
  const flow = FLOW[mode];

  return (
    <VizFrame
      eyebrow={flow.eyebrow}
      title={flow.title}
      description={flow.description}
      note={flow.note}
      canvasClassName="bg-background"
    >
      <div className="border-y border-border/80">
        {flow.rows.map(([step, name, action, artifact]) => (
          <div
            key={step}
            className="grid min-w-0 gap-2 border-b border-border/70 py-5 last:border-b-0 sm:grid-cols-[3rem_7.5rem_minmax(0,1fr)_7rem] sm:items-start sm:gap-5"
          >
            <span className="text-xs font-semibold tracking-wide text-muted-foreground">{step}</span>
            <strong className="text-sm leading-6 text-foreground">{name}</strong>
            <span className="min-w-0 text-sm leading-6 text-foreground/75">{action}</span>
            <span className="w-fit rounded-md border border-border/80 px-2 py-1 text-xs font-medium text-muted-foreground">
              {artifact}
            </span>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
