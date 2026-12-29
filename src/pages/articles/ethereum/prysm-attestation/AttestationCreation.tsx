import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import DutyTimingViz from "./viz/DutyTimingViz";
import SlashingIntervalViz from "./viz/SlashingIntervalViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SIGN_FLOW } from "./viz/sectionHeads.shorts";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function AttestationCreation({ onCodeRef }: Props) {
  return (
    <section id="attestation-creation" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">생성 & 서명</h2>
      <ShortExplainer spec={SIGN_FLOW} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose flex flex-wrap gap-2 mb-4">
          <CodeViewButton
            onClick={() =>
              onCodeRef("submit-attestation", codeRefs["submit-attestation"])
            }
          />
          <span className="text-xs text-muted-foreground self-center">
            SubmitAttestation()
          </span>
        </div>

        {/* ── validator attestation 생성 ── */}
        <h3 className="text-xl font-semibold mt-6 mb-3">
          Validator 측 — attestation 생성
        </h3>
        <div className="not-prose space-y-3 my-4">
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              SubmitAttestation 흐름 (attest.go)
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p className="break-words">
                1. <code>v.duty(pubKey)</code> — 미리 받아 둔 duty에서 committee 정보를 읽는다
              </p>
              <p className="break-words">
                2. <code>GetAttestationData(slot, committeeIndex)</code> — head + source/target checkpoint 결정
              </p>
              <p className="break-words">
                3. <code>signAtt()</code> — signing root를 만들고 <code>km.Sign()</code>으로 BLS 서명을 만든다
              </p>
              <p className="break-words">
                4. <code>db.SlashableAttestationCheck(ctx, indexedAtt, pubKey, signingRoot, …)</code> — slashing 위험이 있으면 제출하지 않고, 통과하면 이력을 저장한다
              </p>
              <p className="break-words">
                5. Electra부터 <code>SingleAttestation&#123;CommitteeId, AttesterIndex, Data, Signature&#125;</code>를 만든다
              </p>
              <p className="break-words">
                6. Electra 전에는 <code>bitfield.NewBitlist(committeeLength)</code>에서 자기 위치의 bit만 켠 <code>Attestation</code>을 만든다
              </p>
              <p className="break-words">
                7. <code>ProposeAttestationElectra()</code>(Electra 전에는 <code>ProposeAttestation()</code>) — beacon node에 제출한다
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">slot clock</p>
              <p className="text-foreground/50">genesis 기준 계산</p>
            </div>
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">
                attest interval
              </p>
              <p className="text-foreground/50">block 전파 대기</p>
            </div>
            <div className="rounded border border-border/40 p-2">
              <p className="text-foreground/70 font-semibold">deadline</p>
              <p className="text-foreground/50">preset·클라이언트 설정</p>
            </div>
          </div>
        </div>
        <p className="leading-7">
          Validator는 배정된 duty slot에 attestation을 만든다. Electra부터는 자기
          validator index와 committee 번호를 적은 <code>SingleAttestation</code>을
          보내고, 그 전에는{" "}
          <strong>committee 안의 자기 bit만 set</strong>한다.
        </p>
        <p className="leading-7">
          BLS 서명을 먼저
          만들고, slashing protection DB 검사를 통과한 것만 beacon node에
          제출한다. 언제 실행할지는 slot duration과
          intervals-per-slot 설정을 기준으로 계산한다.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3">
          고정 사례: reorg와 늦은 block이 겹친 slot
        </h3>
        <DutyTimingViz />
        <p className="leading-7">
          Dependent root(duty 배정이 기대고 있는 chain의 root) D1에서 validator
          17이 slot 352, committee 2, position 17 duty를 받았다고 하자. 서명
          전에 dependent root가 D2로 바뀌면 D1의 duty와 bit position을 버리고,
          D2에서 assignment와 head·source·target을 다시 구한다. 같은 epoch라는
          이유로 D1 기준 cache를 다시 쓰면 안 된다.
        </p>
        <p className="leading-7">
          기다리던 block이 protocol due time(정해진 마감 시각) 전에 도착하면
          그때의 head를 관찰한다. 그렇지 않으면 due time 시점에 보이는 view를
          가지고 한 번 서명한 뒤, slashing check를 통과하면 이력을 저장하고
          제출한다. 뒤늦게 더 좋은 head를 받았더라도 같은 target epoch의
          conflicting attestation에 다시 서명하지는 않는다.
        </p>

        {/* ── Slashing protection DB ── */}
        <h3 className="text-xl font-semibold mt-6 mb-3">
          Slashing Protection — EIP-3076
        </h3>
        <SlashingIntervalViz />
        <div className="not-prose space-y-3 my-4">
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              Slashing 조건 (attestation)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-foreground/80">
              <div>
                <span className="font-semibold">Double vote</span> — 같은 target
                epoch에 두 번 서명
              </div>
              <div>
                <span className="font-semibold">Surround vote</span> —{" "}
                <code>source_a &lt; source_b AND target_b &lt; target_a</code>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-bold text-foreground/70 mb-2">
              SlashableAttestationCheck 흐름
            </p>
            <p className="text-sm text-foreground/80 mb-2">
              <code>kv.Store</code> — <code>db: *bolt.DB</code>{" "}
              (validator 전용 독립 DB)
            </p>
            <div className="space-y-1 text-sm text-foreground/80">
              <p>
                1. <code>LowestSignedSourceEpoch</code>·<code>SigningRootAtTargetEpoch</code>·<code>LowestSignedTargetEpoch</code> — 과거 기록 조회
              </p>
              <p>
                2. <span className="font-semibold">Double-vote 체크</span> —
                같은 <code>TargetEpoch</code>에 다른 <code>SigningRoot</code>{" "}
                &rarr; <code>ErrDoubleVote</code>
              </p>
              <p>
                3. <span className="font-semibold">Surrounded vote 체크</span> —
                과거 표가 현재를 감쌈 &rarr; <code>ErrSurroundedVote</code> /
                현재가 과거 표를 감쌈 &rarr; <code>ErrSurroundingVote</code>
              </p>
              <p>
                4. 모두 통과 &rarr; <code>SaveAttestationForPubKey</code>로 저장한 뒤 <code>nil</code>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <p className="text-xs font-bold text-foreground/70 mb-2">
                EIP-3076 Import/Export
              </p>
              <div className="space-y-1 text-sm text-foreground/80">
                <p>JSON 형식으로 다른 클라이언트에 옮김</p>
                <p>
                  pubkey별 <code>min_source_epoch</code>,{" "}
                  <code>max_target_epoch</code> 저장
                </p>
                <p>client를 바꿀 때 이 DB만 옮기면 안전</p>
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <p className="text-xs font-bold text-foreground/70 mb-2">
                중요성
              </p>
              <div className="space-y-1 text-sm text-foreground/80">
                <p>
                  slashing에는 초기 penalty, 상관 패널티, 강제 exit가 포함되며 금액은 상태·fork 규칙에 따라 달라짐
                </p>
                <p>Protection DB 손실 &rarr; validator 재시작 위험</p>
                <p>항상 백업 유지 필수</p>
              </div>
            </div>
          </div>
        </div>
        <p className="leading-7">
          <strong>Slashing protection DB</strong>는 double vote와 surround
          vote가 제출되기 전에 막는 validator의 핵심 안전장치다. EIP-3076 형식으로
          내보내고 가져올 수 있어서, client를 바꿔도 그동안의 서명 이력이
          이어진다.
        </p>

        <p className="text-sm border-l-2 border-amber-500/50 pl-3 mt-4">
          <strong>💡 3중 투표 구조</strong> — Source(이전 justified),
          Target(현재 epoch), Head(선택한 head block)를 함께 담는다. 서명
          도메인은 <code>DOMAIN_BEACON_ATTESTER</code>를 사용하며, 제출 전에 DB를
          조회해 이중 투표와 서라운드 투표를 막는다.
        </p>
      </div>
    </section>
  );
}
