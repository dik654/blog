import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "블록 자료",
  "포크 적용",
  "공개 입력",
  "청크",
  "배치",
  "번들",
  "EVM 검증",
  "L1 확정",
] as const;

const SCENES = [
  {
    question: "Scroll 증명 한 건은 어디서 시작할까?",
    answer: "예시 청크에는 블록을 재현할 자료와 이전 상태 루트 S₀, 거래와 상태, 코드, 이전 L1 메시지 대기열 해시 Q₀, 포크 이름이 들어 있다.",
    state: "ChunkWitness { blocks, prev_msg_queue_hash=Q₀, fork=GalileoV2, ... }",
    confirmed: "증명자는 상태 변화를 다시 계산할 자료를 받는다.",
    next: "어떤 EVM 규칙을 적용할까?",
    phase: 0,
  },
  {
    question: "같은 블록이라면 어떤 EVM 규칙을 써도 될까?",
    answer: "버전 바이트가 정한 포크와 fork_name이 일치하는지 확인한다. 이어 GalileoV2처럼 선택한 하드 포크의 규칙으로 sbv 검증기를 실행한다.",
    state: "run(blocks, chain_spec(GalileoV2)) → S₀, S₁, withdraw root",
    confirmed: "연산 코드별 Halo2 회로가 맡던 일을 이제 지정한 포크의 Rust 코드가 수행한다.",
    next: "검증자는 어떤 실행 결과를 볼까?",
    phase: 1,
  },
  {
    question: "실행 자료를 모두 체인에 공개할까?",
    answer: "게스트는 체인과 실행 전후 루트, 출금 루트, 거래 요약값, 대기열 해시, 첫 블록 번호와 각 블록 정보를 순서대로 직렬화한다. Keccak-256으로 구한 H₁만 공개한다.",
    state: "H₁ = Keccak256(version ∥ chain ∥ S₀ ∥ S₁ ∥ W ∥ txDigest ∥ Q₀ ∥ Q₁ ∥ n₀ ∥ blockCtxs)",
    confirmed: "H₁은 포크와 상태 루트, 거래와 대기열, 블록 정보까지 묶은 32바이트 공개 입력 해시다.",
    next: "어느 프로그램이 H₁을 냈을까?",
    phase: 2,
  },
  {
    question: "H₁만으로 청크 실행을 확인할 수 있을까?",
    answer: "OpenVM의 STARK 증명으로 지정한 청크 프로그램의 RISC-V 실행과 H₁을 확인한다. EXE와 VM 식별값도 증명에 연결된다.",
    state: "chunk STARK: guest identity + valid execution + public H₁",
    confirmed: "공개값이 같아도 프로그램이나 VM 설정이 다르면 같은 청크의 증명으로 인정할 수 없다.",
    next: "여러 청크를 한 배치로 모으려면 무엇이 필요할까?",
    phase: 3,
  },
  {
    question: "유효한 청크를 모으면 언제나 유효한 배치가 될까?",
    answer: "각 하위 증명의 EXE와 VM 식별값을 대조한다. Sᵢ의 끝과 Sᵢ₊₁의 시작, 대기열 Qᵢ가 이어지는지 살피고 Hᵢ가 ChunkInfo의 해시와 일치하는지 확인한다.",
    state: "프로그램 일치 ∧ Sᵢ.post=Sᵢ₊₁.prev ∧ Qᵢ.post=Qᵢ₊₁.prev ∧ H(자료ᵢ)=증명ᵢ.PI",
    confirmed: "각 증명도 유효해야 하고 증명끼리도 같은 체인에서 이어져야 한다.",
    next: "배치 위에 번들을 두는 이유는 무엇일까?",
    phase: 4,
  },
  {
    question: "배치 증명 하나를 바로 L1에 올릴 수 있을까?",
    answer: "그런 설계도 가능하지만 Scroll은 여러 배치를 번들로 모은다. 첫 배치에서 이전 상태와 배치 해시를, 마지막 배치에서 최종 상태와 배치 해시를 가져와 한 번에 확정한다.",
    state: "BundleInfo { first.parent roots, last.post roots, num_batches, withdraw root, Qfinal }",
    confirmed: "번들을 쓰면 여러 배치가 L1에서의 확정 비용을 나눠 부담한다.",
    next: "OpenVM의 최상위 증명을 EVM에서 직접 검사할까?",
    phase: 5,
  },
  {
    question: "이더리움 계약은 OpenVM STARK를 그대로 검증할까?",
    answer: "번들의 최상위 증명을 EVM이 검사할 수 있는 SNARK로 바꾼다. 검증기는 앱의 EXE와 VM 식별값을 신뢰하는 검증 키(VK)에 기록한 값과 대조한 뒤 바이트코드를 실행한다.",
    state: "bundle root proof → Halo2 SNARK wrapper → app commitments check → EVM verifier",
    confirmed: "최종 변환에 쓰는 Halo2 SNARK는 과거 EVM 연산 코드별 Halo2 회로와 역할이 다르다.",
    next: "검증하면 어느 상태가 확정될까?",
    phase: 6,
  },
  {
    question: "온체인 검증을 통과하면 무엇이 확정될까?",
    answer: "계약은 번들이 제시한 이전 상태와 마지막으로 확정한 상태가 같은지 살핀다. 이어 검증한 최종 상태와 배치, 메시지의 식별값을 반영한다. 데이터 가용성과 시퀀서의 지속적인 동작, 거래의 비밀은 별개다.",
    state: "trusted verifier + expected public input → finalize S₁ and bundle commitments",
    confirmed: "Scroll 증명은 지정한 코드와 포크 규칙에 따른 상태 변화를 확인한다. 데이터 제공과 서비스 지속성은 따로 살펴야 한다.",
    next: "배포 전에 포크, 파일, 검증 키가 맞는지 어떻게 확인할까?",
    phase: 7,
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) => `${LABELS[index]}. ${scene.question} ${scene.answer} ${scene.confirmed}`,
);

const PATH = [
  ["01", "자료", "블록 · S₀ · Q₀"],
  ["02", "실행", "포크 규칙 · S₁"],
  ["03", "청크", "H₁ · STARK"],
  ["04", "배치", "청크 연결"],
  ["05", "번들", "확정 범위"],
  ["06", "L1", "SNARK 검사"],
] as const;

export function ScrollProofViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10500, { loop: false });

  return (
    <VizFrame
      eyebrow="OpenVM으로 청크 하나 따라가기"
      title="한 청크의 상태 변화가 L1에서 확정되는 과정"
      description="블록을 재현할 자료와 포크 규칙, 공개 입력을 살피고 청크·배치·번들 증명을 거쳐 EVM 검증기까지 따라간다."
      note="구조와 필드 이름은 Scroll zkvm-prover v0.9.1의 커밋 bf887150에서 프로그램과 자료형, 검증기를 확인했다. S₀, S₁, Q₀, Q₁은 실행 전후를 표시하는 기호다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        aria-label="Scroll OpenVM 증명 과정을 소개하는 여덟 장면"
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div data-viz-live-only className="space-y-4">
          <StableSceneStack
            active={scenes.active}
            scenes={SCENES.map((scene, activeIndex) => (
              <div key={scene.phase} className="min-w-0 space-y-4 [overflow-wrap:anywhere]">
            <div className="grid grid-cols-4 gap-1.5 lg:grid-cols-8">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`min-w-0 border px-1 py-2 text-center text-xs font-black leading-4 ${
                    index === activeIndex
                      ? "border-primary bg-primary/10"
                      : index < activeIndex
                        ? "border-foreground/25 bg-background"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)]">
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-black text-primary">질문 · {LABELS[activeIndex]}</p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                  {scene.question}
                </h4>
                <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">
                  {scene.answer}
                </p>
              </article>
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">확인할 값</p>
                <p className="mt-2 break-words font-mono text-xs font-black leading-5">
                  {scene.state}
                </p>
              </article>
            </div>

            <article className="border border-border bg-background p-4">
              <p className="text-xs font-bold text-primary">같은 요청을 처리하는 여섯 단계</p>
              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
                {PATH.map(([number, title, detail], index) => (
                  <div
                    key={number}
                    className={`min-w-0 border p-2.5 ${
                      index <= [0, 1, 2, 2, 3, 4, 5, 5][scene.phase]
                        ? "border-primary/55 bg-primary/[0.06]"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <p className="text-xs font-black text-primary">{number}</p>
                    <p className="mt-1 break-words text-xs font-black">{title}</p>
                    <p className="mt-1 break-keep text-xs leading-4">{detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">
                번호를 따라가면 앞 단계의 결과가 다음에 어디로 들어가는지 알 수 있다.
              </p>
            </article>

            <div className="grid gap-px bg-border p-px sm:grid-cols-3">
              {[
                ["실행 전", "S₀ · Q₀", "이전 상태 루트와 메시지 대기열 해시"],
                ["실행 후", "S₁ · Q₁", "같은 포크 규칙으로 계산한 상태와 대기열"],
                ["공개 요약값", "H₁", "루트와 거래, 대기열, 블록 정보의 해시"],
              ].map(([kind, value, note], index) => (
                <article
                  key={kind}
                  className={`min-w-0 bg-background p-4 ${scene.phase >= index ? "opacity-100" : "opacity-55"}`}
                >
                  <p className="text-xs font-bold text-primary">{kind}</p>
                  <p className="mt-2 break-words font-mono text-sm font-black">{value}</p>
                  <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{note}</p>
                </article>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">증명 안에서 확인</p>
                <ul className="mt-3 space-y-1.5 text-xs leading-5">
                  <li>✓ 포크와 게스트 프로그램의 식별값</li>
                  <li>✓ EVM 상태 전이와 공개 입력 해시</li>
                  <li>✓ 하위 증명의 식별값과 연결, 해시</li>
                </ul>
              </article>
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-rose-700 dark:text-rose-300">증명 바깥의 별도 질문</p>
                <ul className="mt-3 space-y-1.5 text-xs leading-5">
                  <li>× 사용자가 거래 자료를 제때 얻는가</li>
                  <li>× 시퀀서와 증명자가 계속 동작하는가</li>
                  <li>× 거래 내용이 비공개인가</li>
                </ul>
              </article>
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-primary">새로 확정된 결과</p>
                <p className="mt-2 break-keep text-xs font-semibold leading-5">{scene.confirmed}</p>
              </article>
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-300">다음 질문</p>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{scene.next}</p>
              </article>
            </div>
              </div>
            ))}
          />

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="Scroll 증명 과정 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
