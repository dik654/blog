import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "비공개 입력",
  "게스트 실행",
  "journal",
  "실행 파일",
  "receipt",
  "무결성만",
  "최종 검증",
  "보장 경계",
] as const;

const SCENES = [
  {
    question: "곱셈 예제에서 무엇을 확인할까?",
    answer: "호스트가 게스트에 17과 23을 넣는다. 두 수를 공개 기록에 쓰지 않고 계산한 곱 391만 공개하는 예다.",
    state: "private input: a=17 · b=23",
    confirmed: "실행을 식별하는 기준은 빌드한 게스트의 ImageID다. Rust 소스 문장만으로는 어떤 파일을 실행했는지 알 수 없다.",
    next: "guest가 두 수로 정확히 무엇을 하는지",
    phase: 0,
  },
  {
    question: "게스트가 입력을 받고 가장 먼저 하는 일은?",
    answer: "게스트는 두 u64 입력을 읽고 어느 쪽도 1이 아닌지 확인한다. checked_mul로 곱이 표현 범위를 넘지 않는지도 검사한다. 이 규칙을 담은 실행 파일이 ELF다.",
    state: "read(17,23) → reject 1 → checked_mul = 391",
    confirmed: "고정한 게스트에서 모든 검사와 계산을 통과해야 391을 이 실행의 결과로 인정할 수 있다.",
    next: "계산 결과 가운데 무엇이 공개되는지",
    phase: 1,
  },
  {
    question: "영수증에 17과 23도 적힐까?",
    answer: "공식 예제에서는 곱만 env::commit에 넘긴다. 공개 기록에는 391이 남고 두 입력은 쓰지 않는다.",
    state: "journal = encode_u64(391) · factors are not committed",
    confirmed: "공개 기록에 쓴 값은 영지식 증명을 사용해도 다시 숨겨지지 않는다.",
    next: "검증자가 이 계산을 한 guest인지 구별하는 방법",
    phase: 2,
  },
  {
    question: "다른 프로그램도 391을 출력하면 어떻게 구별할까?",
    answer: "빌드한 MULTIPLY_ELF의 식별자가 MULTIPLY_ID다. 검증자는 네트워크 요청에서 임의로 받은 값에 의존하지 않고 배포 시 정한 식별자를 사용한다.",
    state: "MULTIPLY_ELF → build identity → MULTIPLY_ID",
    confirmed: "같은 391을 출력해도 프로그램의 ImageID가 다르면 실행에 관한 주장도 달라진다.",
    next: "prover가 돌려주는 receipt 안의 역할 분담",
    phase: 3,
  },
  {
    question: "영수증의 세 칸에는 무엇이 담길까?",
    answer: "inner에는 증명의 종류와 실행 내역이, journal에는 공개한 바이트가 담긴다. metadata는 연동에 쓰지만 증명이 인증하지 않으므로 보안 판단의 근거가 될 수 없다.",
    state: "Receipt { inner, journal=391, metadata(untrusted for security) }",
    confirmed: "영수증에 표시된 필드 가운데 증명이 인증하는 항목을 구분한다.",
    next: "verify_integrity만 호출하면 어디까지 확인되는지",
    phase: 4,
  },
  {
    question: "증명과 공개 기록이 맞으면 바로 승인해도 될까?",
    answer: "아직 승인할 수 없다. verify_integrity는 증명에 담긴 실행 내역과 공개 기록이 맞는지 검사한다. 어떤 프로그램이 실행됐는지와 정상 종료 여부는 확인하지 않는다.",
    state: "verify_integrity: authentic seal+journal · no success/image check",
    confirmed: "무결성 검사를 통과한 영수증이라도 실패한 실행이나 다른 게스트의 기록일 수 있다.",
    next: "verify(MULTIPLY_ID)가 추가로 만드는 기대 claim",
    phase: 5,
  },
  {
    question: "마지막 verify는 무엇을 더 확인할까?",
    answer: "증명 데이터의 무결성을 검사한다. 이어서 MULTIPLY_ID와 정상 종료 Halted(0), 공개 기록의 요약값과 빈 전제 목록으로 ReceiptClaim::ok를 만들고 요약값을 대조한다.",
    state: "expected = ok(MULTIPLY_ID,H(journal=391)) · expected.digest == inner.claim.digest",
    confirmed: "ImageID, 정상 종료 여부, 391 중 하나만 달라도 기대한 실행과 달라진다.",
    next: "verify가 통과해도 애플리케이션에 남는 책임",
    phase: 6,
  },
  {
    question: "검증에 성공하면 391의 업무상 의미도 알 수 있을까?",
    answer: "입력의 출처, 391의 단위와 형식, 허용할 프로그램 버전, 영수증의 최신성과 재사용 정책은 앱이 정한다. metadata의 버전 문자열에 의존하면 안 된다.",
    state: "valid proof ≠ trusted input · schema meaning · freshness · authorization",
    confirmed: "검증은 지정한 게스트의 정상 실행을 확인한다. 업무상 허용할지는 앱이 판단한다.",
    next: "거절할 입력과 실제 비용을 살펴보는 배포 전 검사",
    phase: 7,
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) => `${LABELS[index]}. ${scene.question} ${scene.answer} ${scene.confirmed}`,
);

const PATH = ["17 · 23", "guest ELF", "391", "Receipt", "verify"] as const;

export function Risc0ReceiptViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9000, { loop: false });
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="공식 hello-world · 17×23"
      title="비공개 두 수로 곱 391을 증명하는 과정"
      description="곱셈 게스트가 어떤 값을 공개하는지 본다. 그다음 ImageID와 영수증의 무결성, 검증자가 기대하는 실행을 차례로 확인한다."
      note="수치와 API는 RISC Zero의 main 커밋 164c64bb에 있는 hello-world와 receipt.rs를 따른다. 비공개 입력은 게스트가 공개 기록에 쓰지 않은 값이다. 호스트와 증명자의 운영 환경까지 자동으로 보호되지는 않는다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        aria-label="RISC Zero receipt 여덟 장면 탐색기"
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div data-viz-live-only className="space-y-4">
          <div data-viz-scene-stage className="space-y-4 [overflow-wrap:anywhere]">
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`min-w-0 border px-1 py-2 text-center text-xs font-black ${
                    index === scenes.active
                      ? "border-primary bg-primary/10"
                      : index < scenes.active
                        ? "border-foreground/25 bg-background"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.4fr)_minmax(15rem,0.6fr)]">
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-black text-primary">확인할 질문 · {LABELS[scenes.active]}</p>
                <StableSceneStack active={scenes.active} scenes={SCENES.map((item) => <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">{item.question}</h4>)} />
                <StableSceneStack active={scenes.active} scenes={SCENES.map((item) => <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{item.answer}</p>)} />
              </article>
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">이 장면의 상태</p>
                <StableSceneStack active={scenes.active} scenes={SCENES.map((item) => <p className="mt-2 break-words font-mono text-xs font-black leading-5">{item.state}</p>)} />
              </article>
            </div>

            <div className="bg-border p-px">
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-primary">한 요청의 실제 이동 경로</p>
                <div className="mt-3 grid grid-cols-5 items-stretch gap-1.5">
                  {PATH.map((item, index) => (
                    <div key={item} className="min-w-0">
                      <div className={`grid h-full min-h-14 place-items-center border px-1 text-center text-xs font-black leading-4 sm:text-xs ${index <= Math.min(scene.phase, 4) ? "border-primary/55 bg-primary/[0.06]" : "border-border text-muted-foreground"}`}>
                        <span className="break-words">{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">
                  왼쪽에서 오른쪽으로 host 입력→guest 계산→journal→receipt→검증 순서이다.
                </p>
              </article>
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-3">
              {[
                ["비공개", "17 · 23", "guest 입력이지만 journal에는 쓰지 않음"],
                ["공개", "391", "env::commit으로 journal에 기록"],
                ["검증자 고정", "MULTIPLY_ID", "허용한 guest의 method identity"],
              ].map(([kind, value, note], index) => (
                <article key={kind} className={`min-w-0 bg-background p-4 ${scene.phase >= index * 2 ? "opacity-100" : "opacity-55"}`}>
                  <p className="text-xs font-bold text-primary">{kind}</p>
                  <p className="mt-2 break-words font-mono text-sm font-black">{value}</p>
                  <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{note}</p>
                </article>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-300">verify_integrity</p>
                <ul className="mt-3 space-y-1.5 text-xs leading-5">
                  <li className={scene.phase >= 5 ? "font-bold" : "text-muted-foreground"}>✓ seal이 claim을 인증</li>
                  <li className={scene.phase >= 5 ? "font-bold" : "text-muted-foreground"}>✓ journal digest가 output에 결속</li>
                  <li className="text-rose-700 dark:text-rose-300">× 성공 종료와 expected ImageID는 확인하지 않음</li>
                </ul>
              </article>
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">verify(MULTIPLY_ID)</p>
                <ul className="mt-3 space-y-1.5 text-xs leading-5">
                  <li className={scene.phase >= 6 ? "font-bold" : "text-muted-foreground"}>✓ seal 무결성</li>
                  <li className={scene.phase >= 6 ? "font-bold" : "text-muted-foreground"}>✓ Halted(0) · ImageID · H(journal)</li>
                  <li className="text-rose-700 dark:text-rose-300">× 입력 출처·최신성·권한은 앱에서 확인</li>
                </ul>
              </article>
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-primary">새로 확정된 결과</p>
                <StableSceneStack active={scenes.active} scenes={SCENES.map((item) => <p className="mt-2 break-keep text-xs font-semibold leading-5">{item.confirmed}</p>)} />
              </article>
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-300">이어서 볼 내용</p>
                <StableSceneStack active={scenes.active} scenes={SCENES.map((item) => <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{item.next}</p>)} />
              </article>
            </div>
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="RISC Zero receipt 경로 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
