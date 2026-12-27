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
    eyebrow: "고객 주소 조회",
    title: "상담 담당자에게 주소 한 건을 보여 주기까지",
    description: "등록한 계정과 접속한 기기를 확인한다. 읽을 수 있는 자료와 내려받을 수 있는 범위는 업무에 따라 정한다.",
    rows: [
      ["01", "본인 확인", "요청한 사람을 확인하고 프로그램에 발급한 계정과 구별한다.", "상담 직원"],
      ["02", "접속 경로", "회사에서 관리하는 기기로 허용한 시간에 접속했는지 확인한다.", "업무 단말"],
      ["03", "권한 판단", "담당하는 주문과 요청한 동작을 보고 허용할 범위를 정한다.", "주소 한 건"],
      ["04", "실제 처리", "업무 프로그램과 데이터베이스가 같은 결정에 따라 조회 범위를 제한한다.", "전체 반출 거절"],
      ["05", "기록과 회수", "누가 무엇을 읽었는지 남긴다. 업무가 바뀌면 권한을 거둔다.", "처리 결과"],
    ],
    note: "비상시에 쓰는 권한은 별도로 승인한다. 사용할 수 있는 시간을 제한하고 기록은 다른 담당자가 검토한다.",
  },
  "identity-lifecycle": {
    eyebrow: "인사 기록과 계정",
    title: "어제까지 고객 주소를 보던 직원이 오늘 교육팀으로 옮겼다",
    description: "같은 사람이 로그인해도 업무가 달라지면 필요한 자료와 권한이 달라진다. 계정 상태와 인증 수단, 실제 권한을 각각 확인한다.",
    rows: [
      ["01", "입사", "본인임을 확인하고 개인 계정을 발급한다. 인증 수단을 등록한다.", "상담 담당"],
      ["02", "이동", "상담 권한을 거둔 뒤 새 업무에 필요한 권한을 준다. 서로 충돌하는 역할도 확인한다.", "교육 담당"],
      ["03", "사용", "요청할 때마다 현재 역할과 접속 상태를 자료의 접근 조건과 대조한다.", "주소 조회 거절"],
      ["04", "점검", "인사 명단과 실제 권한, 가장 최근에 쓴 내역을 함께 본다.", "권한 대조"],
      ["05", "퇴직", "기한 안에 접속을 끝내고 토큰과 키, 연동한 서비스의 권한을 거둔다.", "회수 확인"],
    ],
    note: "계정을 정지한 다음에는 이미 발급한 API 키와 갱신 토큰, VPN 인증서, 데이터베이스 권한도 사용할 수 없는지 확인한다.",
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
