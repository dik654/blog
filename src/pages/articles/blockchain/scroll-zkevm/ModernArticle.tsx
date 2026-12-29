import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_4, SECTION_5, SECTION_6, SECTION_7, SECTION_9, SECTION_11, SECTION_12, SECTION_13, SECTION_14 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  currentCodeRefs,
  SCROLL_ZKVM_COMMIT,
  SCROLL_ZKVM_VERSION,
} from "./currentCodeRefs";
import { currentScrollTree } from "./currentFileTree";
import { ScrollProofViz } from "./ScrollProofViz";
import BatchChecksViz from "./viz/BatchChecksViz";
import BundleScopeViz from "./viz/BundleScopeViz";

const SOURCE = `https://github.com/scroll-tech/zkvm-prover/tree/${SCROLL_ZKVM_COMMIT}`;
const CHUNK_SOURCE = `https://github.com/scroll-tech/zkvm-prover/blob/${SCROLL_ZKVM_COMMIT}/crates/types/chunk/src/scroll/execute.rs`;
const VERIFIER_SOURCE = `https://github.com/scroll-tech/zkvm-prover/blob/${SCROLL_ZKVM_COMMIT}/crates/verifier/src/verifier.rs`;
const DOCS = "https://docs.scroll.io/en/technology/zkevm/intro-to-zkevm/";
const EUCLID = "https://docs.scroll.io/en/technology/overview/scroll-upgrades/euclid-upgrade/";
const COORDINATOR = "https://github.com/scroll-tech/scroll/blob/develop/docs/prover-coordinator-overview.md";
const ARCHIVED = "https://github.com/scroll-tech/zkevm-circuits";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  const openSource = (key: string) => sidebar.open(key, currentCodeRefs[key]);

  return (
    <>
      <article className="space-y-14 [overflow-wrap:anywhere]">
        <section id="overview" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">거래 한 묶음이 바꾼 상태</p>
          <h2 className="max-w-4xl break-keep text-3xl font-bold tracking-tight">Scroll은 상태가 바뀐 과정을 증명해 L1에 보낸다</h2>
          <ScrollProofViz />
          <p className="text-lg leading-8 text-foreground/90">
            Scroll은 거래가 바꾼 상태를 이더리움에 보고한다. 블록을 모아 실행하는 단위를 청크(chunk)라 한다. 실행 전 상태를 <code>S₀</code>, 실행 후 상태를 <code>S₁</code>이라 하자. 청크 프로그램은 블록을 재현할 자료를 받아 정해진 하드 포크 규칙으로 <code>S₀→S₁</code>을 계산한다.
          </p>
          <p>
            프로그램은 상태 루트, 거래 자료, L1 메시지 대기열과 블록 정보를 함께 요약해 공개한다. OpenVM은 이 프로그램의 실행을 증명한다. 여러 청크의 증명을 배치(batch)로 모으고 여러 배치의 증명을 번들(bundle)로 묶는다. 최종 번들의 증명은 이더리움 계약이 확인할 수 있는 SNARK로 바뀐다.
          </p>
          <p>
            전체 과정을 따라가려면 <strong>어떤 실행을 공개했는지, 각 증명을 만든 프로그램이 맞는지, 앞뒤 상태가 이어지는지</strong> 확인해야 한다. ADD 한 줄을 Halo2 게이트에서 검사하는 설명만으로는 이 과정을 알 수 없다.
          </p>

          <ContentBoundary article="scroll-zkevm" />

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
            {[
              ["실행 입력", "ChunkWitness", "블록과 대기열의 이전 해시, 포크와 실행에 쓸 상태·코드 자료"],
              ["공개할 내용", "32바이트 PI 해시", "상태 루트와 자료, 대기열, 블록 정보를 버전별 순서로 요약"],
              ["최종 검증", "번들의 EVM 증명", "허용한 프로그램과 가상 머신의 식별값, 번들의 공개 입력을 L1에서 검사"],
            ].map(([eyebrow, title, body]) => (
              <article key={eyebrow} className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">{eyebrow}</p>
                <h3 className="mt-2 break-words font-mono text-sm font-black">{title}</h3>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="migration" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">01 · 실행 방식의 변화</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">Euclid 이후 블록 실행 검증을 OpenVM이 맡는다</h2>
          <ShortExplainer spec={SECTION_2} />
          <p>
            2021–2024년에 Scroll은 EVM 연산 코드마다 전용 회로와 표를 만든 Halo2 기반 zkEVM을 썼다. 이 시기의 실행을 알려면 덧셈 명령인 ADD가 있는 행, 읽기·쓰기 표와 바이트코드 조회를 따라가면 된다.
          </p>
          <p>
            2025년 Euclid 업그레이드에서 Scroll은 이 회로의 사용을 중단하고 범용 RISC-V 가상 머신인 OpenVM 기반 증명기로 옮겼다. 이전 <code>zkevm-circuits</code> 저장소는 2025년 4월에 읽기 전용으로 전환됐고 새 저장소로 가는 안내를 제공한다.
          </p>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">구분</th><th className="p-1.5 sm:p-3">전용 zkEVM</th><th className="p-1.5 sm:p-3">OpenVM 증명기</th></tr>
              </thead>
              <tbody>
                {[
                  ["실행 규칙", "연산 코드별 Halo2 회로와 표", "Rust로 작성한 검증 코드를 RISC-V 게스트로 실행"],
                  ["한 단계", "ADD 게이트와 읽기·쓰기 표 조회", "sbv 검증기가 선택한 규칙에 따라 블록 재실행"],
                  ["제약 크기", "회로 용량 검사 필요", "일반 프로그램을 실행해 복잡한 거래 처리"],
                  ["기준 소스", "읽기 전용으로 전환한 옛 소스", `${SCROLL_ZKVM_VERSION} · ${SCROLL_ZKVM_COMMIT.slice(0, 8)} 고정본`],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            고정한 소스에서도 마지막 EVM 증명은 OpenVM 최상위 증명을 감싼 Halo2 SNARK다. 앞서 쓰던 <em>연산 코드별 Halo2 회로</em>와 지금 쓰는 <em>온체인 검증용 SNARK 변환 단계</em>에서 Halo2가 맡는 일은 다르다.
          </p>
        </section>

        <section id="black-box" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">02 · 입력과 공개 결과</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">청크 프로그램은 블록을 다시 실행해 요약값을 공개한다</h2>
          <ShortExplainer spec={SECTION_3} />
          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">주체</th><th className="p-1.5 sm:p-3">받는 것</th><th className="p-1.5 sm:p-3">확인하거나 내놓는 것</th></tr>
              </thead>
              <tbody>
                {[
                  ["조정자", "롤업 DB의 청크·배치·번들 작업", "포크와 검증 키, 식별자를 붙인 증명 작업"],
                  ["청크 프로그램", "블록과 상태, 코드, 포크, 대기열 해시", "재실행 결과인 ChunkInfo와 PI 해시"],
                  ["배치 프로그램", "청크 증명과 청크 정보", "하위 프로그램, 연결 관계와 PI 해시를 확인한 배치 증명"],
                  ["번들 프로그램", "배치 증명과 배치 정보", "맨 처음 상태부터 마지막 상태까지의 번들 증명"],
                  ["L1 검증자", "EVM 증명, 신뢰하는 검증기와 검증 키, 공개 입력", "검증에 성공하면 번들의 상태 변화 확정"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            실행을 재현할 자료(witness)에는 블록과 상태, 코드가 들어간다. 반면 청크 증명의 공개 입력은 실행 결과인 <code>ChunkInfo</code>를 포크마다 정한 순서로 바이트로 바꿔 얻은 32바이트 해시다. 이 값을 PI 해시라고 부른다.
          </p>
        </section>

        <section id="case" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">03 · 한 청크의 실행</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">한 청크를 처리하면 S₀와 Q₀가 S₁과 Q₁로 바뀐다</h2>
          <ShortExplainer spec={SECTION_4} />
          <p>
            예시 청크에 L2 블록이 하나 이상 있고 계정 잔액이나 계약의 저장값을 바꾸는 거래가 들어 있다고 하자. <code>S₀</code>는 첫 블록을 실행하기 전 머클 패트리샤 트라이(MPT)의 루트다. 모든 블록을 처리하고 나면 루트는 <code>S₁</code>이다. <code>Q₀</code>와 <code>Q₁</code>은 청크 처리 전후에 L1 메시지 대기열의 이력을 나타내는 누적 해시다.
          </p>

          <AlgorithmBlock
            title="한 청크의 실행 자료에서 공개 입력 해시 H₁을 구하는 과정"
            input={[
              "블록과 상태, 코드, 압축 정보를 담은 ChunkWitness",
              "블록 재현 자료에 담긴 prev_state_root S₀",
              "prev_msg_queue_hash Q₀",
              "버전 바이트와 fork_name",
            ]}
            steps={[
              { code: "version ← Version::from(witness.version)", note: "버전이 정한 포크가 witness.fork_name과 다르면 거절한다." },
              { code: "chain_spec ← hardfork(witness.fork_name)", note: "GalileoV2를 예로 들면 해당 포크의 EVM 규칙을 선택한다." },
              { code: "result ← verifier::run(blocks, chain_spec, compression_infos)", note: "블록을 다시 실행해 S₀와 S₁, 출금 루트를 구한다." },
              { code: "Dtx, Q₁, blockCtxs ← derive(executed blocks)", note: "L2 거래의 요약값과 L1 메시지 대기열, 블록 정보를 구한다." },
              { code: "H₁ ← Keccak256(encode_versioned(ChunkInfo))", note: "약속한 순서로 필드를 배열하고 요약값만 OpenVM에 공개한다." },
            ]}
            output="청크 STARK가 인증하는 공개값 H₁"
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="청크의 입력과 검증, 공개" onClick={() => openSource("scroll-chunk-guest")} />
            <CodeViewButton label="버전과 포크 확인 후 ChunkInfo 생성" onClick={() => openSource("scroll-chunk-validate")} />
          </div>
        </section>

        <section id="chunk-execution" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">04 · 실행 결과 대조</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">sbv 검증기가 포크 규칙에 따라 실행 전후 상태를 구한다</h2>
          <ShortExplainer spec={SECTION_5} />
          <p>
            <code>ChunkInfo::try_from(witness)</code>는 자료형을 바꾸면서 <code>execute</code>를 호출한다. 입력에 적힌 포크 이름을 Euclid, Feynman, Galileo 계열의 하드 포크 규칙과 연결하고 <code>verifier::run</code>으로 블록을 실행한다. 실행에 실패하면 공개 입력을 만들 수 없다.
          </p>

          <p>
            거래 바이트를 요약한 값과 이전 방식의 데이터 해시를 포함할지 여부, 메시지 대기열의 누적 해시도 포크와 실행한 블록에서 결정된다. <code>S₁</code>이나 <code>Q₁</code>은 요청자가 적은 값을 그대로 쓰지 않는다. 지정한 프로그램이 입력에서 다시 계산해야 공개할 내용에 들어간다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="포크 선택과 블록 재실행" onClick={() => openSource("scroll-chunk-execute")} />
          </div>
        </section>

        <section id="public-input" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">05 · 공개 입력의 구성</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">H₁에 상태와 거래, 대기열, 블록 정보가 함께 담긴다</h2>
          <ShortExplainer spec={SECTION_6} />
          <ExplainedFormula
            question="Galileo 계열 청크의 공개값 H₁은 무엇을 담을까?"
            idea="실행 결과를 버전별로 정해진 순서에 따라 직렬화하고 Keccak-256을 적용한다. 아래 기호는 실제 pi_galileo의 여러 필드를 묶어 나타낸다."
            formula={String.raw`H_1=\operatorname{Keccak256}(v\|c\|S_0\|S_1\|W\|D_{tx}\|Q_0\|Q_1\|n_0\|B_1\|\cdots\|B_k)`}
            mobileFormula={String.raw`\begin{aligned}H_1={}&\operatorname{Keccak256}(\\&v\|c\|S_0\|S_1\|W\\&\|D_{tx}\|Q_0\|Q_1\\&\|n_0\|B_1\|\cdots\|B_k)\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}H_1={}&\operatorname{Keccak256}(\\&\underbrace{v\|c}_{\text{버전과 체인}}\\&\|\underbrace{S_0\|S_1\|W}_{\text{상태와 출금 루트}}\\&\|\underbrace{D_{tx}}_{\text{거래 요약값}}\\&\|\underbrace{Q_0\|Q_1}_{\text{메시지 대기열}}\\&\|\underbrace{n_0\|B_1\|\cdots\|B_k}_{\text{첫 블록 번호와 블록 정보}})\end{aligned}`}
            operations={[
              { expression: String.raw`v\|c\|S_0\|S_1`, annotation: ["루트가 같아도 포크 버전이나 체인이 다르면 바이트가 달라짐", "필드의 순서도 검증할 대상"] },
              { expression: String.raw`D_{tx}\|Q_0\|Q_1`, annotation: ["실행한 L2 거래 데이터", "청크 전후의 L1 메시지 대기열 연결"] },
              { expression: String.raw`n_0\|B_1\|\cdots\|B_k`, annotation: ["첫 블록 번호", "각 블록의 시각과 기본 수수료, 가스 한도, 거래 수"] },
              { expression: String.raw`\operatorname{Keccak256}(\cdot)`, annotation: ["OpenVM에 공개하는 값은 32바이트", "원래 필드는 실행 자료와 조정자가 함께 보관"] },
            ]}
            terms={[
              { symbol: "v,c", name: "버전과 체인", description: "증명한 포크의 자료 형식과 EIP-155 체인을 정한다." },
              { symbol: "S₀,S₁,W", name: "상태 루트와 출금 루트", description: "실행 전후의 상태와 마지막 출금 기록을 나타낸다." },
              { symbol: "D_tx", name: "거래 요약값", description: "모든 L2 거래의 바이트로 계산한다." },
              { symbol: "Q₀,Q₁", name: "메시지 대기열 해시", description: "청크 전후에 L1 메시지가 어디까지 처리됐는지 이어 준다." },
              { symbol: "Bᵢ", name: "BlockContextV2", description: "시각과 기본 수수료, 가스 한도, 전체 거래 수와 L1 메시지 거래 수를 담는다." },
            ]}
            assumptions={[
              "고정본에서 Galileo와 GalileoV2에 적용하는 인코딩이다. EuclidV1, EuclidV2, Validium은 각자 필드 구성이 다르다.",
              "연결 기호는 바이트를 이어 붙인다는 뜻이다. 정수와 루트의 바이트 순서와 길이는 소스가 정한다.",
              "해시의 충돌 저항성만으로는 각 필드의 의미를 검증할 수 없다. 게스트 실행과 버전별 자료 형식이 필드의 의미를 정한다.",
            ]}
            interpretation="S₁이 바뀌면 H₁도 달라진다. 거래나 Q₁, 블록 정보가 다를 때도 확인할 내용이 바뀐다. 이 공개값이 담는 범위는 실행 후의 상태 루트보다 넓다."
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="ChunkInfo와 Galileo 직렬화" onClick={() => openSource("scroll-chunk-public-input")} />
          </div>
        </section>

        <section id="chunk-proof" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">06 · 같은 공개값을 낸 프로그램 구별</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">청크 증명에는 공개값과 실행 프로그램, 가상 머신 설정이 연결된다</h2>
          <ShortExplainer spec={SECTION_7} />
          <p>
            OpenVM은 실행 프로그램을 두 가지 값으로 식별한다. <code>EXE commitment</code>는 가상 머신에서 실행한 게스트 프로그램을, <code>VM commitment</code>는 해당 가상 머신의 설정을 가리킨다. 상위 집계 프로그램과 최종 검증자는 두 기댓값을 고정해 H₁이 같은 다른 프로그램의 증명과 구별한다.
          </p>

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
            {[
              ["H₁", "무엇을 공개했는가", "루트와 거래, 대기열, 블록 정보를 묶은 요약값"],
              ["EXE commit", "어떤 프로그램인가", "청크·배치·번들 프로그램의 실행 파일 식별값"],
              ["VM commit", "어떤 가상 머신 설정인가", "OpenVM 실행 환경과 설정을 가리키는 값"],
            ].map(([title, question, answer]) => (
              <article key={title} className="min-w-0 bg-background p-4">
                <p className="font-mono text-xs font-black text-primary">{title}</p>
                <p className="mt-2 break-keep text-xs font-bold">{question}</p>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="batch-aggregation" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">07 · 청크에서 배치로</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">배치에서는 실행 주체와 청크 사이의 연결, 공개값을 확인한다</h2>
          <BatchChecksViz />
          <p>
            청크 A와 B의 증명이 각각 유효해도 A는 체인 X에, B는 체인 Y에 속한다면 한 배치에 담을 수 없다. A의 마지막 상태와 B의 시작 상태가 다를 때도 마찬가지다.
          </p>
          <p>
            <code>AggCircuit</code>은 먼저 하위 프로그램의 EXE와 VM 식별값을 확인한다. 빈 목록을 거절하고 이웃한 <code>ChunkInfo</code>가 이어지는지 살핀다. 이어 각 <code>ChunkInfo</code>의 해시를 해당 증명이 공개한 32바이트와 대조한다.
          </p>

          <AlgorithmBlock
            title="여러 청크의 증명을 배치 증명 하나로 모으는 과정"
            input={[
              "청크 증명 P₁…Pₙ",
              "각 증명에 해당하는 ChunkInfo I₁…Iₙ",
              "빌드 때 고정한 청크의 EXE_COMMIT과 VM_COMMIT",
            ]}
            steps={[
              { code: "assert n ≥ 1", note: "빈 목록으로는 상태 변화를 확인할 수 없다." },
              { code: "for Pᵢ: assert Pᵢ.commitment == expected_chunk_commitment", note: "다른 프로그램이나 가상 머신의 증명은 유효해도 거절한다." },
              { code: "for adjacent Iᵢ,Iᵢ₊₁: validate(Iᵢ₊₁, Iᵢ)", note: "체인 ID와 종료·시작 상태 루트, 메시지 대기열이 이어져야 한다." },
              { code: "for i: assert H(Iᵢ) == Pᵢ.public_values", note: "입력 자료의 설명과 각 청크 증명의 공개값이 맞는지 대조한다." },
              { code: "BatchInfo ← build(blob, chunk_infos, reference_header)", note: "DA 블롭과 배치 헤더를 대조해 직전 배치에서 이번 배치까지 공개할 내용을 구한다." },
              { code: "reveal H(BatchInfo)", note: "직전 배치에서 이번 배치까지의 공개 입력 해시를 공개한다." },
            ]}
            output="지정한 배치 프로그램의 STARK 증명과 BatchInfo 해시"
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="하위 프로그램과 PI 해시 확인" onClick={() => openSource("scroll-batch-circuit")} />
            <CodeViewButton label="청크 사이의 연결 확인" onClick={() => openSource("scroll-aggregation-checks")} />
          </div>
        </section>

        <section id="continuity" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">08 · 두 청크가 만나는 곳</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">유효한 청크끼리도 끝과 시작이 맞아야 한다</h2>
          <ShortExplainer spec={SECTION_9} />
          <ExplainedFormula
            question="청크 A와 B를 같은 배치에 넣으려면 무엇이 같아야 할까?"
            idea="A와 B가 각각 유효해야 하고 A가 끝난 상태에서 B가 시작해야 한다. 메시지 대기열도 이어져야 한다."
            formula={String.raw`c_A=c_B,\qquad S_A^{post}=S_B^{prev},\qquad Q_A^{post}=Q_B^{prev}`}
            mobileFormula={String.raw`\begin{aligned}c_A&=c_B\\S_A^{post}&=S_B^{prev}\\Q_A^{post}&=Q_B^{prev}\end{aligned}`}
            annotatedFormula={String.raw`\begin{gathered}\underbrace{c_A=c_B}_{\text{같은 체인}}\\\land\ \underbrace{S_A^{post}=S_B^{prev}}_{\text{상태 연결}}\\\land\ \underbrace{Q_A^{post}=Q_B^{prev}}_{\text{L1 메시지 대기열 연결}}\end{gathered}`}
            operations={[
              { expression: String.raw`c_A=c_B`, annotation: ["서로 다른 체인의 유효한 증명을 섞지 않음"] },
              { expression: String.raw`S_A^{post}=S_B^{prev}`, annotation: ["A가 끝난 상태에서 B가 시작", "루트 하나가 달라도 거절"] },
              { expression: String.raw`Q_A^{post}=Q_B^{prev}`, annotation: ["L1 메시지를 빠뜨리거나 두 번 처리하지 않음"] },
            ]}
            terms={[
              { symbol: "c", name: "체인 ID", description: "청크의 모든 거래가 속한 EIP-155 체인이다." },
              { symbol: "S", name: "상태 루트", description: "실행 전후에 EVM의 전체 상태를 담은 MPT의 루트다." },
              { symbol: "Q", name: "메시지 대기열 해시", description: "L1에서 L2로 보낸 메시지를 어디까지 처리했는지 누적한다." },
            ]}
            assumptions={[
              "하위 증명마다 STARK 검증과 예상 프로그램 식별값 대조를 통과해야 한다.",
              "처음부터 끝까지 같은 버전 바이트를 쓴다.",
              "Validium에서는 블록 해시와 암호화 키에 관한 연결 조건도 확인한다.",
            ]}
            interpretation="A와 B의 증명이 모두 유효해도 A.post≠B.prev이면 두 상태가 이어지지 않는다. 집계할 때는 증명을 모으면서 이 연결 관계도 검사한다."
          />
        </section>

        <section id="bundle" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">09 · 배치에서 번들로</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">번들은 첫 배치의 시작과 마지막 배치의 끝을 묶는다</h2>
          <BundleScopeViz />
          <p>
            여러 청크와 데이터 가용성(DA)을 위한 블롭 하나를 배치로 묶는다. 이어 여러 배치의 증명을 번들로 모아 L1에서 한 번에 확정한다. <code>BundleInfo::from</code>은 첫 배치의 <code>parent_state_root</code>와 <code>parent_batch_hash</code>, 마지막 배치의 <code>state_root</code>와 <code>batch_hash</code>, 마지막 출금 루트와 메시지 대기열의 최종값을 가져온다.
          </p>

          <p>
            배치 여러 개가 한 번의 최종 확정 거래에 드는 검증 비용을 나눠 부담한다. 이때도 배치 프로그램의 식별값과 각 배치의 PI 해시를 확인한다. 서로 이웃한 배치의 상태, 배치 해시와 메시지 대기열이 이어지는지도 다시 살핀다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="첫 배치에서 마지막 배치까지" onClick={() => openSource("scroll-bundle-info")} />
          </div>
        </section>

        <section id="onchain-verifier" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">10 · 마지막 검증</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">EVM 검증기는 먼저 허용한 앱인지 확인한다</h2>
          <ShortExplainer spec={SECTION_11} />
          <p>
            마지막 번들의 증명은 EVM에서 검증할 수 있는 SNARK로 바뀐다. 검증자는 어떤 게스트와 OpenVM 설정을 썼는지도 알아야 한다. <code>UniversalVerifier::verify_evm_proof</code>는 증명에 든 <code>app_exe_commit</code>과 <code>app_vm_commit</code>을 신뢰하는 검증 키 <code>vk</code>에서 복원한 값과 먼저 대조한다.
          </p>

          <p>
            두 값이 모두 일치하면 EVM 검증기의 바이트코드를 실행한다. 검증 키와 바이트코드는 증명 제출자가 고르게 해서는 안 된다. 운영 주체가 승인해 배포한 회로와 온체인 검증기가 같은 프로그램과 설정을 가리켜야 한다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="EVM 증명의 EXE와 VM 식별값" onClick={() => openSource("scroll-verifier-binding")} />
          </div>
        </section>

        <section id="runtime" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">11 · 작업 배분과 처리</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">조정자는 작업을 나누고 증명자는 실행 결과를 제출한다</h2>
          <ShortExplainer spec={SECTION_12} />
          <p>
            롤업 서비스는 블록을 청크, 배치, 번들로 묶어 PostgreSQL에 작업을 기록한다. Go로 작성한 조정자가 대기 중인 작업을 증명자에게 배분한다.
          </p>
          <p>
            Rust로 작성한 증명기는 포크와 작업 유형에 맞는 회로 파일과 검증 키(VK)를 가져와 OpenVM 증명을 만들어 제출한다. 조정자는 <code>libzkp</code>로 증명을 다시 검사한 뒤에야 작업을 완료로 표시한다.
          </p>

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
            {[
              ["01", "롤업 DB", "블록에서 청크와 배치, 번들 작업 생성"],
              ["02", "조정자", "대기 작업을 포크와 유형에 따라 배분"],
              ["03", "증명자", "파일 다운로드와 OpenVM 증명 생성"],
              ["04", "조정자와 libzkp", "제출한 증명을 재검증한 뒤 완료"],
            ].map(([number, title, body]) => (
              <article key={number} className="min-w-0 bg-background p-4">
                <p className="text-xs font-black text-primary">{number}</p>
                <p className="mt-2 break-words text-xs font-black">{title}</p>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>

          <p>
            포크 이름 <code>fork_name</code>, 검증 키 <code>vk</code>, 작업 식별자 <code>identifier</code>는 이 과정을 맞추는 기준이다. 증명자와 조정자가 zkVM이나 Plonky3의 다른 버전, 다른 포크의 파일을 쓰면 같은 작업을 다르게 해석할 수 있다. 회로를 배포할 때 포크와 증명 유형, 검증 키도 함께 고정한다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="조정자와 증명자가 주고받는 작업" onClick={() => openSource("scroll-proving-task")} />
          </div>
        </section>

        <section id="boundary" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">12 · 별도로 확인할 운영 조건</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">상태 전이 검증과 데이터 제공, 서비스 지속성, 거래 비밀은 별개다</h2>
          <ShortExplainer spec={SECTION_13} />
          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">질문</th><th className="p-1.5 sm:p-3">증명이 확인하는 내용</th><th className="p-1.5 sm:p-3">별도 시스템 책임</th></tr>
              </thead>
              <tbody>
                {[
                  ["상태 전이가 맞는가", "지정한 포크와 프로그램의 S₀→S₁ 실행", "증명이 직접 확인"],
                  ["거래 데이터를 얻는가", "거래 요약값과 배치·블롭의 관계", "이더리움의 데이터 가용성과 데이터 조회"],
                  ["서비스가 계속 진행하는가", "작업이 생성됐을 때의 실행 정확성", "시퀀서, 조정자, 증명자의 지속적인 동작과 비상 경로"],
                  ["거래가 비공개인가", "Validium의 암호화 입력 조건 일부", "일반 Scroll 거래의 비밀 보장"],
                  ["검증기 교체가 안전한가", "승인한 식별값과 증명의 일치", "승인 절차와 대기 시간, 배포본의 출처"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="release" className="space-y-6 scroll-mt-20">
          <p className="text-sm font-semibold text-primary">13 · 배포 전에 확인한 범위</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">배포 전에는 네 단계에서 잘못된 입력을 거절하는지 본다</h2>
          <ShortExplainer spec={SECTION_14} />
          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["실행", "잘못된 포크와 블록, 누락된 상태나 코드", "청크 프로그램이 거절"],
              ["공개 입력", "S₁이나 Dtx, Q₁, 블록 정보가 다름", "PI 해시 불일치"],
              ["집계", "하위 EXE나 VM이 다르거나 루트와 대기열이 끊김", "배치·번들 프로그램이 거절"],
              ["검증", "검증 키와 검증기 바이트코드, 공개 입력 불일치", "식별값 대조 또는 SNARK 검증 실패"],
            ].map(([area, mutation, expected]) => (
              <article key={area} className="min-w-0 bg-background p-4">
                <p className="text-xs font-black text-primary">{area}</p>
                <p className="mt-2 break-keep text-xs font-bold leading-5">{mutation}</p>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">→ {expected}</p>
              </article>
            ))}
          </div>

          <p>
            시간과 비용은 단계별로 잰다. 청크 실행과 STARK 생성, 하위 증명의 검증을 미루는 단계, 배치와 번들의 집계, SNARK 변환에 걸린 시간과 마지막 검증에 쓴 가스를 구분한다.
          </p>
          <p>
            처음 파일을 내려받을 때와 캐시에 있는 파일을 쓸 때도 구분한다. CPU나 GPU 중 어느 장치를 썼는지, 증명의 보안 설정과 포크, 블록 수와 거래 가스, 하위 항목 수가 같은지 맞춰 본다.
          </p>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">2026-11-01 로컬 확인</th><th className="p-1.5 sm:p-3">결과</th><th className="p-1.5 sm:p-3">해석 범위</th></tr>
              </thead>
              <tbody>
                {[
                  ["공식 verify_bundle_info_pi", "1/1 통과", "고정한 BundleInfo로 공식 Euclid 해시 예제 재현"],
                  ["PublicInputs::validate 시험", "4/4 통과", "정상 연결은 받아들이고 상태, 대기열, 버전 중 하나가 다르면 각각 panic 발생"],
                  ["청크부터 배치, 번들까지 전체 증명", "이때는 실행하지 않음", "app.vmexe, 배포용 검증 키와 매개변수, 긴 실행 시간이 필요해 통과 여부 미확인"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-muted-foreground">
            원문에 기록한 두 시험은 저장소에서 지정한 <code>nightly-2025-11-20</code>과 해당 소스로 실행했다. 첫 실행에서 빌드 도구와 의존성을 내려받아 컴파일했다. 연속성을 확인한 로컬 시험에서는 <code>PublicInputs::validate</code>만 호출했다. 실제 서비스의 증명이나 온체인 배포를 검증한 결과로 확대할 수 없다.
          </p>

          <div id="paper-scroll-current-docs">
            <CitationBlock source="Scroll Intro to zkEVM · current OpenVM architecture" citeKey={1} href={DOCS}>
              <p><strong>문제</strong>는 Scroll이 전용 Halo2 회로에서 OpenVM으로 옮긴 뒤 어떤 단위로 증명을 모으느냐다.</p>
              <p><strong>직접 적용한 내용</strong>은 2025년부터 OpenVM이 청크, 배치, 번들을 거쳐 EVM에서 검증할 SNARK를 만드는 과정이다.</p>
              <p><strong>근거 범위</strong>는 Scroll의 공식 문서가 설명하는 증명 구조다.</p>
              <p><strong>한계</strong>가 있다. 각 소스 버전이 메인넷에 배포한 실행 파일과 같은지는 별도 확인이 필요하다.</p>
            </CitationBlock>
          </div>

          <div id="paper-scroll-euclid">
            <CitationBlock source="Scroll Euclid Upgrade" citeKey={2} href={EUCLID}>
              <p><strong>문제</strong>는 Euclid가 연산 코드별 Halo2 회로에서 OpenVM과 MPT로 바뀐 이유다.</p>
              <p><strong>직접 적용한 내용</strong>은 업그레이드 전 실행 기록과 표를 쓰던 방식의 구분이다.</p>
              <p><strong>근거 범위</strong>는 2025년 Scroll이 발표한 업그레이드 이유와 일정, 구성 요소의 버전이다.</p>
              <p><strong>한계</strong>가 있다. 마지막 SNARK를 만들 때는 여전히 Halo2를 쓸 수 있다.</p>
            </CitationBlock>
          </div>

          <div id="paper-scroll-source">
            <CitationBlock source={`scroll-tech/zkvm-prover ${SCROLL_ZKVM_VERSION} · ${SCROLL_ZKVM_COMMIT.slice(0, 8)}`} citeKey={3} type="code" href={SOURCE}>
              <p><strong>문제</strong>는 청크 실행과 버전별 공개 입력, 하위 증명 집계와 EVM 검증이 각각 어디까지 담당하느냐다.</p>
              <p><strong>직접 적용한 내용</strong>은 <code>ChunkWitness→ChunkInfo→pi_hash</code>, 하위 EXE와 VM의 식별값, 공개 입력의 연속성과 마지막 검증 순서다.</p>
              <p><strong>근거 범위</strong>는 {SCROLL_ZKVM_VERSION} 태그가 가리키는 커밋 {SCROLL_ZKVM_COMMIT}의 Rust 소스다.</p>
              <p><strong>한계</strong>가 있다. 로컬 소스 검토만으로 전체 증명 생성, 운영 키, 메인넷 배포 이력을 확인할 수는 없다.</p>
            </CitationBlock>
          </div>

          <div id="paper-scroll-coordinator">
            <CitationBlock source="Scroll Prover-Coordinator System Overview" citeKey={4} href={COORDINATOR}>
              <p><strong>문제</strong>는 롤업 데이터베이스와 Go 조정자, Rust 증명기, libzkp가 작업을 주고받는 방식이다.</p>
              <p><strong>직접 적용한 내용</strong>은 회로 구조와 실행 관리를 나눠 포크, ZK 버전, 작업 유형, 파일 호환성을 확인하는 절차다.</p>
              <p><strong>근거 범위</strong>는 Scroll 통합 저장소의 develop 문서에서 설명한 조정자와 증명기의 연동이다.</p>
              <p><strong>한계</strong>가 있다. 운영자마다 실제 배포한 환경은 문서에 나온 구성과 다를 수 있다.</p>
            </CitationBlock>
          </div>

          <p className="text-sm text-muted-foreground">
            기준은 {SCROLL_ZKVM_VERSION}의 커밋 <code>{SCROLL_ZKVM_COMMIT.slice(0, 12)}</code>이다. 메인넷에 배포된 코드의 출처는 따로 확인해야 한다.
          </p>
          <p className="text-sm text-muted-foreground">
            배포 기록에는 zkvm-prover, OpenVM, Plonky3의 정확한 커밋과 Cargo.lock, 포크, 청크·배치·번들의 파일, EXE와 VM 식별값, 최상위 검증 키와 바이트코드를 남긴다. 공개 입력 형식과 조정자, libzkp의 버전도 같은 기록에 적는다.
          </p>
          <p className="text-sm text-muted-foreground">
            이전 구조는 읽기 전용인 <a href={ARCHIVED}>옛 저장소</a>에서 확인할 수 있다.
          </p>

          <p className="text-xs text-muted-foreground">
            <a href={CHUNK_SOURCE}>청크 실행 코드</a>와 <a href={VERIFIER_SOURCE}>최종 검증 코드</a>를 대조할 수 있다.
          </p>
        </section>
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={currentCodeRefs}
        fileTrees={{ scroll: currentScrollTree }}
        projectMetas={{
          scroll: {
            id: "scroll",
            label: `Scroll zkVM · Rust · ${SCROLL_ZKVM_VERSION} ${SCROLL_ZKVM_COMMIT.slice(0, 8)}`,
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </>
  );
}
