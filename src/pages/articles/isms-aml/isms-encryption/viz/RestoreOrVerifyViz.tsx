import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #data-password-boundary — 계좌번호는 다시 읽어야 하므로 AEAD encryption,
 * 비밀번호는 원문 복원이 필요 없으므로 salt가 있는 password hash.
 * 저장 → 다시 쓸 때 → DB·hash dump 실패 재생(기대 oracle: plaintext 0).
 */
type Lane = readonly [string, string, string];

const SCENES = [
  {
    label: "저장할 때",
    summary: "계좌번호는 암호문으로, 비밀번호는 검증용 해시로",
    account: ["계좌번호 원문", "자료용 키로 암호화", "암호문과 논스, 태그, 키 번호와 형식"] as Lane,
    password: ["비밀번호와 계정별 솔트", "Argon2id 등 전용 해시 함수", "해시, 솔트, 설정과 버전"] as Lane,
    note: "계좌번호는 승인된 경우에 다시 읽기 위해 암호화한다. 인증 태그로 자료의 변조 여부도 확인한다. 로그인 비밀번호는 전용 해시 함수로 검증에 필요한 결과만 만든다.",
  },
  {
    label: "다시 쓸 때",
    summary: "계좌번호는 복원하고 비밀번호는 확인한다",
    account: ["계좌 조회 요청", "권한 확인과 이력 기록", "계좌번호를 읽어 업무 처리"] as Lane,
    password: ["로그인할 때 입력한 값", "저장한 설정으로 확인", "일치하면 비밀번호 검사 통과"] as Lane,
    note: "계좌번호를 읽기 전에 누가 어떤 목적으로 조회하는지 확인한다. 로그인할 때는 검증된 라이브러리로 입력한 비밀번호가 맞는지 확인한다.",
  },
  {
    label: "시험용 사본을 확인할 때",
    summary: "두 사본 모두 원문을 저장한 곳은 영 건",
    account: ["시험용 암호문 사본", "키 사용과 업무 권한 확인", "원문 보관 영 건"] as Lane,
    password: ["로그인 검증용 기록", "솔트와 해시 설정 확인", "원문 보관 영 건"] as Lane,
    note: "사본에 계좌번호나 비밀번호 원문이 없어야 한다. 키와 자료를 따로 보관했는지, 비밀번호 검증 설정을 올바르게 저장했는지도 확인한다. 원문이 없어도 노출된 기록은 별도 대응이 필요하다.",
  },
] as const;

function Row({ title, tone, steps }: { title: string; tone: "blue" | "amber"; steps: Lane }) {
  const border = tone === "blue" ? "border-[#2563eb]" : "border-[#b45309]";
  const text = tone === "blue" ? "text-[#1d4ed8] dark:text-[#93c5fd]" : "text-[#92400e] dark:text-[#fcd34d]";
  return (
    <div className="min-w-0">
      <p className={`text-xs font-bold ${text}`}>{title}</p>
      <ol className="mt-2 grid min-w-0 gap-2 sm:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step} className={`flex min-w-0 items-start gap-2 rounded-lg border bg-background px-3 py-2 text-xs leading-5 ${i === 2 ? border : "border-border"}`}>
            <span className={`font-mono font-bold ${text}`}>{i + 1}</span>
            <span className="min-w-0 break-words">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function RestoreOrVerifyViz() {
  return (
    <SceneShell
      eyebrow="복원과 확인"
      title="계좌번호는 다시 읽고 비밀번호는 맞는지 확인한다"
      description="위는 급여 계좌번호, 아래는 로그인 비밀번호다. 왼쪽부터 차례로 읽는다. 색 테두리가 결과를 보여 준다."
      ariaLabel="계좌번호와 비밀번호의 저장, 사용, 사본 확인 과정"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="space-y-4">
              <Row title="급여 계좌번호 · 복원이 필요함" tone="blue" steps={scene.account} />
              <Row title="로그인 비밀번호 · 검증만 필요함" tone="amber" steps={scene.password} />
            </div>
          ))}
        />
      )}
    />
  );
}
