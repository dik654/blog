import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import BitsMergeViz from "./viz/BitsMergeViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { POOL_FLOW } from "./viz/sectionHeads.shorts";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function PoolInclusion({ onCodeRef }: Props) {
  return (
    <section id="pool-inclusion" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">풀 관리 & 블록 포함</h2>
      <ShortExplainer spec={POOL_FLOW} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose flex flex-wrap gap-2 mb-4">
          <CodeViewButton
            onClick={() =>
              onCodeRef("attestation-pool", codeRefs["attestation-pool"])
            }
          />
          <span className="text-xs text-muted-foreground self-center">
            Pool + SaveAggregatedAttestation
          </span>
        </div>

        {/* ── Attestation pool 구조 ── */}
        <h3 className="text-xl font-semibold mt-6 mb-3">
          AttestationPool — 집계 후보 관리
        </h3>
        <div className="not-prose space-y-3 my-4">
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              Pool 구조체
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm text-foreground/80">
              <span>
                <code>aggregatedAtt: map[attestation.Id][]ethpb.Att</code> —
                집계 완료
              </span>
              <span>
                <code>unAggregatedAtt: map[attestation.Id]ethpb.Att</code>{" "}
                — 단일 validator
              </span>
              <span>
                <code>blockAtt: map[attestation.Id][]ethpb.Att</code> — 블록 포함 대기
              </span>
              <span>
                위 세 map은 각각 <code>sync.RWMutex</code>로 동시 접근을 보호
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">SaveAggregatedAttestation</p>
              <p className="text-foreground/50">집계된 것 저장</p>
            </div>
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">
                SaveUnaggregatedAttestation
              </p>
              <p className="text-foreground/50">단일 저장</p>
            </div>
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">AggregateUnaggregatedAttestations</p>
              <p className="text-foreground/50">주기적 집계</p>
            </div>
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">packAttestations</p>
              <p className="text-foreground/50">블록 포함용 선택</p>
            </div>
          </div>
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              Aggregate — 동일 data의 disjoint 집계 병합
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p>
                1. <code>HashTreeRoot()</code> 비교 — 다른{" "}
                <code>AttestationData</code>이면 병합 불가
              </p>
              <p>
                2. <code>AggregationBits.Overlaps()</code> — bit 겹침 시 병합
                불가 (정당한 집계가 아님)
              </p>
              <p>
                3. <code>AggregationBits.Or()</code>로 bit 합침 + BLS signature
                aggregation으로 서명 합침
              </p>
            </div>
          </div>
        </div>
        <p className="leading-7">
          AttestationPool은 집계 전과 후의 attestation을 나누어 보관하므로, 블록을
          제안할 때 다시 쓸 후보를 빠르게 찾을 수 있다. 병합할 때는 같은
          <code>AttestationData</code>인지 먼저 확인하고, participation bit가
          겹치지 않는 경우에만 bitlist와 BLS 서명을 합친다.
        </p>

        {/* ── 블록 포함 선택 ── */}
        <h3 className="text-xl font-semibold mt-6 mb-3">
          Block Inclusion — fork별 공간 제약
        </h3>
        <div className="not-prose space-y-3 my-4">
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              packAttestations 흐름
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p>
                1. <code>AggregatedAttestations()·UnaggregatedAttestations()</code> — pool에서 후보 수집
              </p>
              <p>
                2. 현재 fork의 inclusion window와 상태 기준으로 유효 후보 필터링
              </p>
              <p>
                3. 아직 덮지 않은 participant, 적시성, 예상 reward를 구현
                정책으로 점수화
              </p>
              <p>
                4. 중복 participation을 제거하며 현재 block schema의{" "}
                <code>MAX_ATTESTATIONS</code>까지 선택
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              보상 계산
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm text-foreground/80">
              <span>
                <span className="font-semibold">Proposer reward</span> — 포함된
                validator 수에 비례
              </span>
              <span>
                <span className="font-semibold">Attester reward</span> —
                source/target/head 적시성 flag에 따라 계산
              </span>
              <span>
                <span className="font-semibold">Inclusion delay</span> — fork별
                timely flag 조건에 반영
              </span>
              <span>
                <span className="font-semibold">Schema</span> — Electra 등에서
                attestation 표현과 상한이 달라짐
              </span>
            </div>
          </div>
        </div>
        <p className="leading-7">
          Block proposer가{" "}
          <strong>현재 fork의 operation limit 안에서 aggregate를 선택</strong>
          한다. 가장 최근 메시지를 고르기만 하는 것은 아니다. 이미 포함된
          participation과 겹치지 않으면서 새 validator를 더 많이 덮고, 적시성
          조건(제때 들어갔는지)도 만족하는 후보를 앞세운다.
        </p>

        <p className="text-sm border-l-2 border-amber-500/50 pl-3 mt-4">
          <strong>💡 포함 보상 구조</strong> — 제안자는 fork별 상한까지 집계 attestation을 선택하고, 포함이 늦어지면
          timely source/target/head 규칙과 proposer reward에 영향이 간다. 그래서
          실제 보상 흐름은 투표자가 얼마나 정확했는지와 제안자가 어떤 정책으로
          골랐는지를 함께 봐야 이해된다.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3">
          포함 관계와 겹치는 bit를 구분한다
        </h3>
        <BitsMergeViz />
        <p>
          같은 AttestationData에서 A의 bits가 <code>{`{1,4,7}`}</code>, C가
          <code>{`{1,4}`}</code>이면 A가 C를 subsume하므로(참여자를 모두 포함하므로) C는 별도 block
          후보로 남길 필요가 없다. 그러나 B가
          <code>{`{4,8}`}</code>이면 새 participant 8을 담으면서도 4가 겹친다. 두 aggregate
          signatures를 그대로 더하면 4가 중복 계산되므로, 서로 겹치지
          않는(disjoint) 원본 vote로 다시 만들 수 없다면 merge하지 않는다.
        </p>
        <p>
          Release fixture(배포 전 고정 시험 입력)에는 stale duty, wrong subnet, bad
          selection proof, invalid signature, overlapping bits, 서로 다른 target
          root와 crash/restart를 넣는다. 같은 fixture에서 accept/reject,
          aggregate bits·signature, pool에 남은 후보가 baseline과 같아야
          throughput 최적화를 채택한다.
        </p>
      </div>
    </section>
  );
}
