import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { PoStDeadlineViz } from "./PoStDeadlineViz";
import DeadlineSlackViz from "./viz/DeadlineSlackViz";
import PartitionSplitViz from "./viz/PartitionSplitViz";

const POST_SPEC =
  "https://github.com/filecoin-project/specs/blob/a95002835b34d4042c007feda3fecf5e68e79dfa/content/algorithms/pos/post.md";
const WINDOW_POST =
  "https://github.com/filecoin-project/rust-fil-proofs/blob/d451d23ba6dcabd107e66b2f9c6531887b17fd3d/filecoin-proofs/src/api/window_post.rs";
const WINNING_POST =
  "https://github.com/filecoin-project/rust-fil-proofs/blob/d451d23ba6dcabd107e66b2f9c6531887b17fd3d/filecoin-proofs/src/api/winning_post.rs";
const LOTUS_WDPOST =
  "https://github.com/filecoin-project/lotus/blob/29d72bdf77d13e6e3e20264d7a9167feb2a41ab0/storage/wdpost/wdpost_run.go";

export default function ModernPoSt() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            같은 sealed sector snapshot을 두 가지 시간 claim으로 증명하기
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            WindowPoSt는 정기 점검이고, WinningPoSt는 이번 epoch의 추첨입니다
          </h2>
        </header>
        <p className="text-lg leading-8 text-foreground/90">
          PoRep가 “처음 replica를 만들었다”는 과거 사실을 증명해도 지금 disk에
          남아 있는지는 알 수 없습니다. 그래서 Filecoin은 새 randomness로 현재
          보관 상태를 다시 묻습니다.
        </p>
        <p className="text-lg leading-8 text-foreground/90">
          WindowPoSt는 정해진 deadline에 sector 묶음을 점검하고 chain message로
          결과를 남깁니다. WinningPoSt는 한 epoch의 block 후보 자격에 필요한
          sectors만 추첨합니다. 질문과 마지막 영수증이 모두 다릅니다.
        </p>
        <p className="text-lg leading-8 text-foreground/90">
          <a
            className="text-primary hover:underline"
            href="/cs/blockchain/pos-theory#post"
          >
            PoSt 이론 글
          </a>
          은 fresh challenge로 현재 보관을 확인하는 원리를 설명합니다. 이 글은
          <code>rust-fil-proofs</code>의 두 API와 Lotus의 Window scheduler가
          proof와 chain receipt를 어떻게 이어 가는지 다룹니다.
        </p>
        <PoStDeadlineViz />
        <ContentBoundary article="proofs-post" />
      </section>

      <section id="window-deadline" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            01 · 정기 점검 snapshot 만들기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            WindowPoSt는 어떤 sectors를 한 점검으로 묶을까요?
          </h2>
        </header>
        <p>
          Job admission에서는 WindowPoSt type, challenge epoch와 randomness,
          provider ID, 정렬된 sector ID·CommR를 기록합니다. Partition size,
          skip·fault sector와 chain tipset도 같은 snapshot에 넣습니다.
        </p>
        <p>
          API는 PoSt type을 확인한 뒤 public sector와 private replica 정보를
          같은 순서로 구성합니다. 이어서 partition별 vanilla proof와 SNARK
          proof를 만듭니다.
        </p>
        <PartitionSplitViz />
        <p>
          Sector가 2,341개이고 예제 profile의 한 partition이 2,000개를 받는다면
          partition은 두 개입니다. 2,000은 설명용 값이므로 실제 값은 registered
          profile에서 읽어야 합니다.
        </p>
        <ExplainedFormula
          question="Deadline snapshot을 몇 partitions로 나눌까?"
          idea={
            <>
              Snapshot sector 수를 profile의 partition capacity로 나누고
              올림합니다.
            </>
          }
          formula={String.raw`B=\left\lceil\frac{N}{S}\right\rceil`}
          annotatedFormula={String.raw`\underbrace{B}_{\text{partition 수}}=\left\lceil\frac{\underbrace{N}_{\text{admitted sector}}}{\underbrace{S}_{\text{partition 용량}}}\right\rceil`}
          operations={[
            {
              expression: String.raw`\left\lceil\frac{N}{S}\right\rceil`,
              annotation: [
                "sector 수를 partition 용량으로 나눠 올림",
                "2,341/2,000≈1.17 → B=2",
                "S는 같은 registered profile에서 읽음",
              ],
            },
          ]}
          terms={[
            {
              symbol: "B",
              name: "Partition count",
              description:
                "이번 WindowPoSt job이 생성해야 하는 partitions 수입니다.",
            },
            {
              symbol: "N",
              name: "Admitted sectors",
              description:
                "Fault·skip policy를 적용해 proof statement에 들어갈 sector 수입니다.",
            },
            {
              symbol: "S",
              name: "Sectors per partition",
              description:
                "Registered WindowPoSt profile이 허용하는 partition capacity입니다.",
            },
            {
              symbol: String.raw`\lceil\cdot\rceil`,
              name: "Ceiling",
              description:
                "남은 sector가 하나라도 있으면 마지막 partition 하나를 더 만듭니다.",
            },
          ]}
          assumptions={[
            "N과 S는 같은 registered proof profile과 deadline snapshot에서 얻고 S는 0보다 큽니다.",
            "Partition count만으로 sector order, challenges 또는 fault declaration이 올바르다고 판단하지 않습니다.",
          ]}
          interpretation="N=2,341, S=2,000이면 B=2입니다. 다른 profile의 S를 섞으면 proof bytes가 생성되더라도 expected statement가 달라집니다."
        />
        <div id="paper-rust-fil-proofs-window-post">
          <CitationBlock
            type="code"
            citeKey={1}
            source="rust-fil-proofs WindowPoSt API · commit d451d23"
            href={WINDOW_POST}
          >
            <p>
              <strong>문제:</strong> Deadline sectors와 replicas를 WindowPoSt
              public/private inputs와 partitions로 일관되게 변환해야 합니다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Pinned source는 PoSt type 확인, safe
              randomness/prover 처리, public sector construction, vanilla
              partition generation과 SNARK proof API를 보여 줍니다.
            </p>
            <p>
              <strong>중요 가정:</strong> commit d451d23의 registered proof
              type, ordered sector inputs, parameter cache와 replica paths를
              사용합니다.
            </p>
            <p>
              <strong>근거 범위:</strong> rust-fil-proofs의 WindowPoSt
              generation·verification orchestration에 한정합니다.
            </p>
            <p>
              <strong>일반화 금지:</strong> 이 코드는 current network deadline
              constants, Lotus inclusion 성공, fixed throughput이나 fault policy
              전체를 보장하지 않습니다.
            </p>
          </CitationBlock>
        </div>
        <div id="paper-filecoin-post-spec">
          <CitationBlock
            type="code"
            citeKey={2}
            source="Filecoin PoSt specification · commit a950028"
            href={POST_SPEC}
          >
            <p>
              <strong>문제:</strong> Fresh randomness로 challenged replicas의
              storage possession statement를 정의해야 합니다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Pinned specification은 PoSt
              challenge·partition·proof relation과 공개 입력의 의미를
              설명합니다.
            </p>
            <p>
              <strong>중요 가정:</strong> Network version에 맞는 registered
              proof parameters와 actor rules를 별도로 고정합니다.
            </p>
            <p>
              <strong>근거 범위:</strong> Filecoin PoSt protocol construction의
              source snapshot에 한정합니다.
            </p>
            <p>
              <strong>일반화 금지:</strong> PoSt 성공이 data retrieval latency,
              PDP period semantics 또는 영구적인 future availability를 뜻하지
              않습니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="winning-election" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            02 · 이번 epoch의 추첨 문제 만들기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            WinningPoSt는 WindowPoSt와 무엇이 다를까요?
          </h2>
        </header>
        <p>
          WinningPoSt도 replicas와 Merkle paths를 사용하지만 deadline 전체를
          유지한다는 claim이 아닙니다.
        </p>
        <p>
          Job에는 WinningPoSt type, epoch·tipset, randomness domain, provider
          ID, challenged sector ID·CommR의 정해진 순서와 proof bytes를 남깁니다.
          Window receipt를 재사용하거나 sector 순서만 바꾸어도 다른
          statement입니다.
        </p>
        <ExplainedFormula
          question="WinningPoSt job identity에는 무엇을 묶어야 할까?"
          idea={
            <>
              Proof kind와 epoch context, prover, ordered challenged sectors를
              하나의 statement digest로 고정합니다.
            </>
          }
          formula={String.raw`J_W=H(P_W\|e\|r\|prover\|ordered[(s_i,CommR_i)])`}
          annotatedFormula={String.raw`\underbrace{J_W}_{\text{Winning job ID}}=H(\underbrace{P_W}_{\text{Winning profile}}\|\underbrace{e\|r}_{\text{epoch·randomness}}\|prover\|\underbrace{ordered[(s_i,CommR_i)]}_{\text{정렬된 challenged sector}})`}
          operations={[
            {
              expression: String.raw`ordered[(s_i,CommR_i)]`,
              annotation: [
                "sector ID와 CommR 쌍을 verifier와",
                "같은 규칙으로 정렬",
              ],
            },
            {
              expression: String.raw`H(P_W\|e\|r\|prover\|ordered[(s_i,CommR_i)])`,
              annotation: [
                "kind·epoch·prover·sector를 digest로",
                "같은 sector도 epoch·순서 바뀌면 J_W 다름",
              ],
            },
          ]}
          terms={[
            {
              symbol: "J_W",
              name: "Winning job id",
              description:
                "한 election proof request의 canonical identity입니다.",
            },
            {
              symbol: "P_W",
              name: "Winning profile",
              description:
                "WinningPoSt registered type와 parameter/VK revision입니다.",
            },
            {
              symbol: "e",
              name: "Epoch context",
              description:
                "Proof가 유효해야 하는 chain epoch 또는 tipset identity입니다.",
            },
            {
              symbol: "r",
              name: "Election randomness",
              description:
                "해당 epoch/domain에서 얻은 challenge randomness입니다.",
            },
            {
              symbol: "prover",
              name: "Provider identity",
              description: "Election proof를 만드는 storage provider입니다.",
            },
            {
              symbol: "s_i,CommR_i",
              name: "Challenged sector",
              description: "선택된 sector ID와 replica commitment 쌍입니다.",
            },
            {
              symbol: "ordered",
              name: "Canonical order",
              description:
                "Verifier가 동일하게 재구성할 sector ordering rule입니다.",
            },
          ]}
          assumptions={[
            "Randomness는 protocol domain과 chain context를 포함해 안전하게 변환합니다.",
            "H 입력은 type·length가 고정된 canonical encoding이며 receipt digest는 proof verification을 대신하지 않습니다.",
          ]}
          interpretation="같은 sectors라도 epoch나 order가 달라지면 JW가 바뀝니다. WindowPoSt proof를 Winning profile로 decode하는 경로는 admission에서 거절합니다."
        />
        <div id="paper-rust-fil-proofs-winning-post">
          <CitationBlock
            type="code"
            citeKey={3}
            source="rust-fil-proofs WinningPoSt API · commit d451d23"
            href={WINNING_POST}
          >
            <p>
              <strong>문제:</strong> WinningPoSt challenge sectors와 replicas를
              election proof의 정확한 public/private inputs로 구성해야 합니다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Pinned source는 Winning type
              admission, challenged sector generation, vanilla proof와 SNARK
              generation·verification entrypoints를 구현합니다.
            </p>
            <p>
              <strong>중요 가정:</strong> Exact commit의 registered WinningPoSt
              profile, safe randomness, ordered sectors와 parameters를
              고정합니다.
            </p>
            <p>
              <strong>근거 범위:</strong> rust-fil-proofs WinningPoSt API
              behavior에 한정합니다.
            </p>
            <p>
              <strong>일반화 금지:</strong> Valid proof가 block
              election·inclusion을 자동 보장하거나 WindowPoSt fault를 해소한다는
              뜻은 아닙니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="submission-state" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · Proof를 chain receipt로 잇기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            Window proof가 만들어지면 점검은 끝난 걸까요?
          </h2>
        </header>
        <p>
          Lotus scheduler는 chain revert·apply를 관찰하며 deadline job을
          준비합니다. Runner는 randomness와 sector snapshot을 모아 partition과
          skip을 처리합니다.
        </p>
        <p>
          생성 전후 randomness가 그대로인지 확인한 뒤{" "}
          <code>SubmitWindowedPoSt</code>
          message를 보냅니다. 상태는 planned → generated → submitted →
          included로 기록합니다. Reorg나 replacement가 생기면 reverted·retry
          분기로 돌아갑니다.
        </p>
        <DeadlineSlackViz />
        <ExplainedFormula
          question="Deadline 안에 완료할 운영 여유는 어떻게 계산할까?"
          idea={
            <>
              Close 시점에서 queue, generation, submission, confidence와 retry
              reserve의 critical path를 뺍니다.
            </>
          }
          formula={String.raw`S_{slack}=t_{close}-t_{now}-(T_q+T_{gen}+T_{submit}+T_{conf}+R)`}
          annotatedFormula={String.raw`\underbrace{S_{slack}}_{\text{deadline slack}}=\underbrace{t_{close}-t_{now}}_{\text{남은 시간}}-(\underbrace{T_q+T_{gen}}_{\text{대기·proof 생성}}+\underbrace{T_{submit}+T_{conf}}_{\text{제출·confidence}}+\underbrace{R}_{\text{retry reserve}})`}
          operations={[
            {
              expression: String.raw`t_{close}-t_{now}`,
              annotation: [
                "actor state가 정한 deadline close까지",
                "admission 시점부터 남은 시간",
              ],
            },
            {
              expression: String.raw`(T_q+T_{gen}+T_{submit}+T_{conf}+R)`,
              annotation: [
                "queue·생성·제출·confidence·retry 합",
                "겹치는 단계는 critical path로 보정",
                "S_slack≤0이면 proof가 valid해도 release 불가",
              ],
            },
          ]}
          terms={[
            {
              symbol: "S_{slack}",
              name: "Deadline slack",
              description: "양수여야 하는 남은 완료 여유입니다.",
            },
            {
              symbol: "t_{close}",
              name: "Deadline close",
              description:
                "Pinned chain state가 정한 submission 유효 종료 시점입니다.",
            },
            {
              symbol: "t_{now}",
              name: "Admission time",
              description: "Job snapshot을 받은 현재 chain/time receipt입니다.",
            },
            {
              symbol: "T_q",
              name: "Queue time",
              description: "Compute·I/O resources를 기다리는 측정 시간입니다.",
            },
            {
              symbol: "T_{gen}",
              name: "Proof generation",
              description:
                "Replica read, vanilla와 SNARK를 포함한 wall time입니다.",
            },
            {
              symbol: "T_{submit}",
              name: "Submission",
              description: "Message 작성·전송·mempool 처리 시간입니다.",
            },
            {
              symbol: "T_{conf}",
              name: "Confidence",
              description: "요구되는 chain confidence를 기다리는 시간입니다.",
            },
            {
              symbol: "R",
              name: "Retry reserve",
              description:
                "Fault, retry, replacement와 reorg를 위한 운영 budget입니다.",
            },
          ]}
          assumptions={[
            "Epoch-to-time과 deadline close는 pinned network-version actor state에서 읽습니다.",
            "겹치는 단계는 단순 합이 아니라 실제 critical-path wall time으로 보정합니다.",
          ]}
          interpretation="S_slack이 0 이하라면 cryptographic proof가 valid해도 deadline job은 release할 수 없습니다. 고정 생성 시간 대신 동일 profile의 실측 분포를 사용합니다."
        />
        <div id="paper-lotus-windowpost">
          <CitationBlock
            type="code"
            citeKey={4}
            source="Lotus WindowPoSt runner · v1.38.3 commit 29d72bd"
            href={LOTUS_WDPOST}
          >
            <p>
              <strong>문제:</strong> WindowPoSt generation을 chain deadline,
              randomness, skipped sectors와 message submission에 연결해야
              합니다.
            </p>
            <p>
              <strong>핵심 기여:</strong> Pinned Lotus source는 deadline inputs
              수집, generation, randomness stability 확인, SubmitWindowedPoSt
              전송과 receipt handling 흐름을 보여 줍니다.
            </p>
            <p>
              <strong>중요 가정:</strong> Lotus v1.38.3 commit, 해당 network
              version, node state, wallet/message pool과 configured proof
              backend를 함께 고정합니다.
            </p>
            <p>
              <strong>근거 범위:</strong> Lotus WindowPoSt scheduler/runner의
              implementation snapshot에 한정합니다.
            </p>
            <p>
              <strong>일반화 금지:</strong> Source가 모든 reorg, network
              congestion, deadline success rate 또는 fixed latency를 보장하지
              않습니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="release-gate" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            04 · 운영에 넣기 전 확인
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            올바른 proof라도 왜 운영 완료는 아닐까요?
          </h2>
        </header>
        <p>
          Window와 Winning 모두 성공 사례만 돌리지 않습니다. 다음 두 종류의
          오답을 넣습니다.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border border-border p-4">
            <strong>Statement 오답</strong>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Proof type·randomness·provider·CommR 중 하나를 바꿉니다.
            </p>
          </li>
          <li className="rounded-lg border border-border p-4">
            <strong>구조 오답</strong>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Sector 누락·중복·순서 변경, malformed proof, partition 수 불일치를
              넣습니다.
            </p>
          </li>
        </ul>
        <p>
          Window 운영 경로에는 skip·fault sector, randomness 변경, message
          replacement, inclusion 전후 reorg와 deadline miss를 더합니다. 독립
          verifier가 expected statement를 확인하고 scheduler는 inclusion과
          confidence를 별도 receipt로 남깁니다.
        </p>
        <p>
          후보가 실패하면 이전 binary, parameter manifest, scheduler config로
          돌아갑니다. 중복 submission은 idempotency key로 막습니다.
        </p>
        <ExplainedFormula
          question="WindowPoSt release가 확인해야 하는 coverage는 무엇인가?"
          idea={
            <>
              Expected challenged sectors 가운데 verified statement에 포함된
              수를 비교하되 누락이 하나라도 있으면 승인하지 않습니다.
            </>
          }
          formula={String.raw`C=\frac{N_{verified}}{N_{expected}},\qquad release\Rightarrow C=1`}
          annotatedFormula={String.raw`\underbrace{C}_{\text{statement coverage}}=\frac{\underbrace{N_{verified}}_{\text{검증된 sector}}}{\underbrace{N_{expected}}_{\text{요구된 sector}}},\qquad \underbrace{release\Rightarrow C=1}_{\text{누락 0이 필요조건}}`}
          operations={[
            {
              expression: String.raw`\frac{N_{verified}}{N_{expected}}`,
              annotation: [
                "snapshot이 요구한 challenged sector 중",
                "ID·CommR이 일치해 검증된 비율",
              ],
            },
            {
              expression: String.raw`release\Rightarrow C=1`,
              annotation: [
                "99/100은 높은 점수가 아니라 invalid",
                "Winning과 Window count는 합치지 않음",
              ],
            },
          ]}
          terms={[
            {
              symbol: "C",
              name: "Statement coverage",
              description:
                "Expected challenged sectors가 verified proof statement에 들어간 비율입니다.",
            },
            {
              symbol: "N_{verified}",
              name: "Verified sectors",
              description:
                "Expected ID·CommR와 일치해 verifier가 승인한 sector 수입니다.",
            },
            {
              symbol: "N_{expected}",
              name: "Expected sectors",
              description:
                "Pinned deadline snapshot과 fault policy가 요구한 challenged sector 수입니다.",
            },
            {
              symbol: "release",
              name: "Release decision",
              description:
                "Proof와 operational receipt를 배포 승인하는 Boolean입니다.",
            },
          ]}
          assumptions={[
            "Expected set은 trusted chain snapshot과 pinned fault policy에서 구성합니다.",
            "C=1은 필요조건이며 verifier success, deadline inclusion과 confidence도 별도로 필요합니다.",
          ]}
          interpretation="99/100은 높은 점수가 아니라 한 sector가 빠진 invalid statement입니다. Winning과 Window의 counts를 한 coverage로 합치지 않습니다."
        />
        <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">Article-only 10/10:</strong>{" "}
          Window·Winning의 목적, partition 계산, statement identity, Lotus 상태
          전이, deadline slack, reorg/fault fixtures, independent verify와
          rollback을 이 글만으로 답할 수 있습니다.
        </aside>
      </section>
    </article>
  );
}
