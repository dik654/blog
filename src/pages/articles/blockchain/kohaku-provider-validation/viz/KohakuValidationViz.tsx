import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

const STEPS = [
  {
    label: "설정 고정",
    summary: "현재 설정과 후보",
    note: "지금 쓰는 설정을 기준으로 삼는다. 후보와 나란히 놓고 패키지와 의존 버전, 각 서버의 역할, 연결 설정 가운데 무엇이 달라지는지 기록한다.",
    values: ["현재 설정", "후보 설정", "비교 조건 기록"],
  },
  {
    label: "입력 고정",
    summary: "같은 블록 17",
    note: "logs-17의 체인과 블록 식별값, 주소와 조회 조건을 고정한다. 영수증 시험에는 이미 있는 같은 거래의 식별값을 쓴다.",
    values: ["블록 17", "블록 17", "입력 일치"],
  },
  {
    label: "출처 기록",
    summary: "응답한 곳",
    note: "첫째는 Helios, 둘째는 실행 RPC에서 로그를 받았다고 하자. 두 줄에 실제 응답 출처를 각각 적어 둔다.",
    values: ["Helios", "실행 RPC", "출처가 다름"],
  },
  {
    label: "값 비교",
    summary: "로그 한 건",
    note: "두 화면의 숫자와 로그 내용은 모두 같다. 이 예에서는 Helios에서 확인한 값만 쓰기로 했으므로 후보의 응답은 조건에 맞지 않는다.",
    values: ["17 · 한 건", "17 · 한 건", "값 일치 · 경로 불일치"],
  },
  {
    label: "오류 비교",
    summary: "별도 대기 시험",
    note: "이번에는 영수증 조회에 응답이 늦은 기록을 본다. 제한 시간이 지나도 거래가 실패했다거나 진행 중인 조회가 취소됐다고 표시하면 안 된다.",
    values: ["시간 초과", "시간 초과", "결과 미확인"],
  },
  {
    label: "채택 판단",
    summary: "복구도 확인",
    note: "경로가 기준과 다르면 시험을 멈추고 이전 설정으로 돌아간다. 이 화면은 예시다. 대상 환경의 측정 결과가 없는 지금은 제안 단계다.",
    values: ["이전 설정 보존", "채택 보류", "실제 측정 전"],
  },
] as const;

export default function KohakuValidationViz() {
  return (
    <SceneShell
      overview
      eyebrow="logs-17 비교 시험 · 가정"
      title="조회 결과 옆에 응답한 곳을 적는다"
      description="각 줄에서 왼쪽은 기준으로 삼은 설정, 오른쪽은 바꾼 설정이다. 두 설정의 같은 항목을 비교한다."
      ariaLabel="블록 17에서 받은 로그의 값과 출처를 비교하는 시험 화면"
      scenes={STEPS}
      render={(active) => (
        <div data-kohaku-validation-scene={active} className="min-w-0 text-center text-sm leading-5 [overflow-wrap:anywhere]">
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-muted-foreground">
            <span>기준 설정</span>
            <span>후보 설정</span>
          </div>
          <StableSceneStack
            active={active}
            className="mt-2"
            scenes={STEPS.map(({ label, values: [base, candidate, result] }) => (
              <div key={label}>
                <div className="grid grid-cols-2 gap-2">
                  <strong className="rounded-lg border border-border p-3">{base}</strong>
                  <strong className="rounded-lg border border-primary/50 bg-primary/5 p-3">{candidate}</strong>
                </div>
                <div aria-hidden="true" className="my-2 flex justify-center gap-8 text-primary"><span>↘</span><span>↙</span></div>
                <p className="border-y border-border py-2 font-semibold">{result}</p>
              </div>
            ))}
          />
        </div>
      )}
    />
  );
}
