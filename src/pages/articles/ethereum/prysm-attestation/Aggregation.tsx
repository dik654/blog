import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import SubnetGridViz from "./viz/SubnetGridViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AGG_FLOW } from "./viz/sectionHeads.shorts";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function Aggregation({ onCodeRef }: Props) {
  return (
    <section id="aggregation" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">집계 & 서브넷</h2>
      <ShortExplainer spec={AGG_FLOW} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose flex flex-wrap gap-2 mb-4">
          <CodeViewButton
            onClick={() =>
              onCodeRef("compute-subnet", codeRefs["compute-subnet"])
            }
          />
          <span className="text-xs text-muted-foreground self-center">
            서브넷 + 풀 조회
          </span>
        </div>

        {/* ── Subnet 매핑 ── */}
        <h3 className="text-xl font-semibold mt-6 mb-3">
          Attestation subnet — mainnet preset의 64개 topic
        </h3>
        <div className="not-prose space-y-3 my-4">
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              computeSubnetForAttestation
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p>
                <code>slotsSinceEpochStart = slot % SLOTS_PER_EPOCH</code>
              </p>
              <p>
                <code>
                  committeesSinceEpochStart = committeesPerSlot *
                  slotsSinceEpochStart
                </code>
              </p>
              <p>
                <code>
                  return (committeesSinceEpochStart + committeeIndex) % 64
                </code>
              </p>
            </div>
            <p className="text-xs text-foreground/60 mt-2">
              <code>ATTESTATION_SUBNET_COUNT = 64</code> (2^6 = 64 subnets)
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <p className="text-xs font-bold text-foreground/70 mb-2">
                네트워크 부하 분산
              </p>
              <div className="space-y-1 text-sm text-foreground/80">
                <p>committee vote를 subnet별 gossip topic으로 분산</p>
                <p>
                  실제 메시지 수는 활성 validator·집계율·네트워크 상태에 따라
                  변함
                </p>
                <p>validator duty와 long-lived subnet 구독을 구분</p>
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <p className="text-xs font-bold text-foreground/70 mb-2">
                Subnet 구독 규칙
              </p>
              <div className="space-y-1 text-sm text-foreground/80">
                <p>기본: 자기 committee의 subnet</p>
                <p>Aggregator: 배정된 committee/subnet에서 aggregate 생성</p>
                <p>노드는 custody·구현 정책에 맞춰 필요한 topic을 구독</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-foreground/60">
            ENR <code>attnets</code> bitfield 8 bytes (64 bits) — discv5 lookup
            시 peer 필터링
          </p>
        </div>
        <p className="leading-7">
          Attestation gossip을 64개 subnet으로 나누면 모든 노드가 모든 단일 투표를
          받지 않아도 된다. 노드는 duty와 구독 정책에 맞는 subnet을 고르고,
          ENR(노드의 접속 정보 기록)에 있는 <code>attnets</code> bitfield를 보고
          필요한 peer를 찾는다.
        </p>

        <SubnetGridViz />

        <ExplainedFormula
          question="Slot 352의 committee 2 투표는 64개 attestation subnet 중 어디로 갈까?"
          idea={
            <>
              Epoch 안에서 먼저 지나간 committee 수를 세고 현재 committee index를
              더한 다음, subnet 수로 나눈 나머지를 쓴다.
            </>
          }
          formula={String.raw`\begin{aligned}u&=c\,(s\bmod S)+j\\s_{net}&=u\bmod N\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}u&=\underbrace{c\,(s\bmod S)}_{\text{epoch 안 지난 committee}}+\underbrace{j}_{\text{이 slot의 index}}\\s_{net}&=\underbrace{u\bmod N}_{\text{64개 subnet 중 하나}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`c\,(s\bmod S)`,
              annotation: [
                "slot 352 mod 32 = 0",
                "epoch 시작 뒤 지난 committee도 0개",
              ],
            },
            {
              expression: String.raw`j`,
              annotation: ["현재 slot 안의 committee index 2", "0+2=2"],
            },
            {
              expression: String.raw`u\bmod N`,
              annotation: [
                "N=64 subnet으로 나눈 나머지 2번 topic",
                "투표 유효성은 안 바꾸고 gossip만 분산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "s",
              name: "slot",
              description: "투표 duty의 slot 번호다.",
            },
            {
              symbol: "S",
              name: "slots per epoch",
              description: "network preset이 정한 epoch당 slot 수다.",
            },
            {
              symbol: "c",
              name: "committees per slot",
              description:
                "해당 target epoch에서 slot마다 배치되는 committee 수다.",
            },
            {
              symbol: "j",
              name: "committee index",
              description: "그 slot 안에서의 committee 번호다.",
            },
            {
              symbol: "N",
              name: "attestation subnet count",
              description: "Phase 0 mainnet 설정에서 64인 subnet 수다.",
            },
          ]}
          assumptions={[
            "Phase 0 형태의 index field를 설명한다. 활성 fork가 committee_bits 등 schema와 mapping을 바꾸면 그 함수를 사용한다.",
            "예시에서 S=32, c=4, s=352, j=2, N=64이면 (4×0+2) mod 64=2다.",
          ]}
          interpretation="Slot 352의 committee 2 투표는 subnet 2로 간다. Subnet은 투표의 뜻이나 유효성을 바꾸지 않고 gossip 부하만 나눈다. 같은 AttestationData끼리만 집계할 수 있다는 조건도 그대로 남는다."
        />

        {/* ── BLS 집계 ── */}
        <h3 className="text-xl font-semibold mt-6 mb-3">
          BLS Aggregation — Aggregator 역할
        </h3>
        <div className="not-prose space-y-3 my-4">
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              isAggregator — 선정 로직
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p>
                1. <code>DOMAIN_SELECTION_PROOF</code> 도메인으로{" "}
                <code>selectionProof</code> 서명 생성
              </p>
              <p>
                2.{" "}
                <code>
                  modulo = committeeLength / TARGET_AGGREGATORS_PER_COMMITTEE
                </code>{" "}
                (평균 16)
              </p>
              <p>
                3. <code>sha256(selectionProof)[:8]</code>의 uint64 값{" "}
                <code>% modulo == 0</code> &rarr; aggregator
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              AggregateAndProof — 집계 수행
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p>1. Aggregator 자격 확인</p>
              <p>
                2.{" "}
                <code>
                  attestationsPool.GetAttestations(slot, committeeIdx)
                </code>{" "}
                — 같은 committee의 attestation 수집
              </p>
              <p>
                3. BLS signature aggregation — 각 attestation의 bit &amp; 서명을
                합침 &rarr; <code>bls.Aggregate(sigs)</code> (G2 point addition)
              </p>
              <p>
                4. <code>SignedAggregateAndProof</code> 생성 —{" "}
                <code>AggregatorIndex</code> + <code>Aggregate</code> +{" "}
                <code>SelectionProof</code>
              </p>
              <p>
                5.{" "}
                <code>pubsub.Publish("beacon_aggregate_and_proof", proof)</code>{" "}
                — 전체 공용 topic에 방송
              </p>
            </div>
          </div>
        </div>
        <p className="leading-7">
          <strong>Aggregator</strong>는 같은 committee와
          <code>AttestationData</code>를 가리키는 단일 투표를 모아 BLS aggregate signature 하나로 만든다. 프로토콜이
          committee마다 aggregator 목표 수를 두는 것은 같은 일을 하는 경로를
          여럿 확보하려는 것이다. 참여자가 늘어도 서명 필드의 크기는 고정된
          채다.
        </p>

        <ExplainedFormula
          question="Committee 크기가 달라도 평균 aggregator 수를 비슷하게 유지하려면 어떻게 고를까?"
          idea={
            <>
              Validator가 먼저 slot에 서명해 selection proof를 만들고, 그 hash를
              modulo test(나머지가 0인지 보는 검사)에 넣는다. 개인키를 모르는 다른
              참여자는 결과를 조작하기 어렵지만, proof를 받으면 자격은 검증할 수
              있다.
            </>
          }
          formula={String.raw`\begin{aligned}
m&=\max\!\left(1,\left\lfloor\frac{n}{A}\right\rfloor\right)\\
h&=\operatorname{u64}\!\left(H(\sigma)_{0:8}\right)\\
h\bmod m&=0
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
m&=\underbrace{\max\!\left(1,\left\lfloor\frac{n}{A}\right\rfloor\right)}_{\text{committee당 modulo}}\\
h&=\underbrace{\operatorname{u64}\!\left(H(\sigma)_{0:8}\right)}_{\text{proof hash 앞 8 B}}\\
\underbrace{h\bmod m}_{\text{1/m 확률 추첨}}&=0
\end{aligned}`}
          operations={[
            {
              expression: String.raw`\max\!\left(1,\left\lfloor\frac{n}{A}\right\rfloor\right)`,
              annotation: [
                "committee n=128을 목표 A=16으로 나눠 m=8",
                "작은 committee라도 최소 1",
              ],
            },
            {
              expression: String.raw`\operatorname{u64}\!\left(H(\sigma)_{0:8}\right)`,
              annotation: [
                "DOMAIN_SELECTION_PROOF로 slot에 서명한",
                "σ를 sha256한 앞 8 bytes를 정수로",
                "개인키 없이는 조작 불가, 검증은 가능",
              ],
            },
            {
              expression: String.raw`h\bmod m`,
              annotation: [
                "h가 m의 배수면 aggregator",
                "1/8 확률 × 128명 = 기대 16명",
              ],
            },
          ]}
          terms={[
            {
              symbol: "n",
              name: "committee size",
              description:
                "이 slot·committee에 배정된 validator 수이며 단위는 명이다.",
            },
            {
              symbol: "A",
              name: "target aggregators",
              description: "v1.7.0-beta.4에서는 committee당 목표가 16명이다.",
            },
            {
              symbol: "m",
              name: "selection modulo",
              description: "정수 나눗셈의 결과이며 최소 1이다.",
            },
            {
              symbol: "h",
              name: "proof hash integer",
              description:
                "Selection proof hash의 앞 8 bytes를 uint64로 읽은 값이다.",
            },
            {
              symbol: "\\sigma",
              name: "selection proof",
              description:
                "DOMAIN_SELECTION_PROOF로 slot에 서명한 96-byte BLS signature다.",
            },
          ]}
          assumptions={[
            "Hash 결과가 충분히 균등하다고 보며, selection proof의 domain·slot·public key를 검증한다.",
            "목표값은 평균이며 정확히 A명이 선택된다는 뜻은 아니다.",
          ]}
          interpretation="n=128, A=16이면 m=8이므로 각 validator는 약 1/8 확률로 선택되고, 기대 aggregator 수는 16이 된다."
        />

        <p className="text-sm border-l-2 border-amber-500/50 pl-3 mt-4">
          <strong>💡 BLS 집계</strong> — 같은 AttestationData를 가진 서명들의
          BLS 서명을 합치고, 누가 서명했는지는 participation bitlist로 나타낸다.
          선정된 aggregator는 subnet의 attestation을 모은 뒤
          <code>SubmitAggregateAndProof</code> 경로로 집계 결과를 전파한다.
        </p>
      </div>
    </section>
  );
}
