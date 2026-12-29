import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAS_HEAD } from "./viz/sectionHeads.shorts";
import {
  GasContextViz,
  LotusMpoolFlowViz,
  MpoolAdmissionViz,
  MpoolRecoveryViz,
  NoncePackageViz,
} from "./LotusMpoolFlowViz";

const LOTUS_COMMIT = "29d72bdf77d13e6e3e20264d7a9167feb2a41ab0";
const LOTUS_MPOOL = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/chain/messagepool/messagepool.go`;
const LOTUS_SELECTION = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/chain/messagepool/selection.go`;
const LOTUS_GAS = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/node/impl/full/gas.go`;
const FIP_0054 = "https://github.com/filecoin-project/FIPs/blob/04872b3795256e9846d3483981070c8d00a0aa1c/FIPS/fip-0054.md";

export default function ModernLotusMpool() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3"><p className="text-sm font-semibold text-primary">Alice의 nonce 9가 7·8보다 먼저 오면 무엇을 실행할 수 있을까</p><h2 className="text-3xl font-bold tracking-tight">Head가 바뀌면 Mpool은 nonce chain을 다시 만든다</h2></header>
      <LotusMpoolFlowViz />
      <p className="text-lg leading-8 text-foreground/90"><strong>노드가 메시지를 받아 두는 일과 블록에 담는 일은 서로 다른 판단이다.</strong> 블록에 담기기 전의 메시지를 모아 두는 곳을 message pool(mpool)이라 하고, 계정(actor)이 다음에 실행할 메시지의 순번을 nonce라 한다. Alice의 actor nonce가 7이면 nonce 9가 먼저 도착해 보관되더라도 7·8보다 앞서 실행할 수는 없다. 그래서 Lotus는 현재 가장 무거운 블록 묶음(heaviest tipset)에서 actor nonce와 잔액, network version을 읽어 메시지를 검사하고, 보낸 계정(sender)별로 끊기지 않은 chain을 만든다.</p>
      <p>후보를 고를 때는 블록의 gas(실행에 드는 계산량) 한도와 메시지 수 한도, 수수료 순서를 함께 본다. 그런데 기준이 되는 최신 블록 묶음(head)은 계속 바뀌므로, 이미 적용된 메시지는 대기 목록(pending set)에서 빼고 되돌아온 메시지는 새 actor state에서 다시 검사한다.</p>
      <p>FVM(Filecoin의 실행 환경)이 메시지를 실행할 때 쓰는 초기 state와 chain context는 <a className="text-primary hover:underline" href="/cs/blockchain/filecoin-fvm#machine-context">FVM Machine context</a>에서, 노드가 자기 대기 목록(mempool)에 거래를 받는 일반적인 과정은 <a className="text-primary hover:underline" href="/cs/blockchain/cometbft#mempool">CometBFT mempool</a>에서 이어 볼 수 있다. 여기서 따라가는 것은 Lotus v1.38.3의 Mpool 동작뿐이다.</p>
      <ContentBoundary article="lotus-mpool" />
      <div id="paper-lotus-mpool-source"><CitationBlock type="code" citeKey={1} source="Lotus messagepool.go · v1.38.3 commit 29d72bd" href={LOTUS_MPOOL}><p><strong>문제:</strong> 믿을 수 없는 경로로 들어온 서명된 메시지를 현재 chain head와 실행 정책에 맞춰 검증하고, sender별 pending state와 head 변경에도 어긋남 없이 반영해야 한다.</p><p><strong>핵심 기여:</strong> 판본을 고정한 소스에 접수 검사(admission checks), push/add 경로, nonce·replacement 정책, pending 조회, apply/revert에 맞춘 정리가 구현돼 있다.</p><p><strong>중요 가정:</strong> Lotus v1.38.3 commit 29d72bd의 network version, actor state, mpool 설정, 지갑·서명 규칙과 heaviest tipset을 함께 고정한다.</p><p><strong>근거 범위:</strong> 이 판본의 Lotus가 노드 안 message pool에서 보이는 동작과 상태 전이까지다.</p><p><strong>일반화 금지:</strong> 노드가 접수했다는 사실(local acceptance)을 block inclusion·execution success·economic optimality·finality로 넓혀 읽지 않는다. replacement 비율이나 queue 한도 역시 모든 Lotus version에 공통인 상수로 옮기지 않는다.</p></CitationBlock></div>
    </section>

    <section id="admission" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">01 · 현재 head에서 접수</p><h2 className="mt-2 text-2xl font-bold">같은 메시지라도 어느 head에서 판단했는지 남긴다</h2></header>
      <MpoolAdmissionViz />
      <p>
            Alice의 actor nonce가 7이라면 nonce 7인 메시지는 곧바로 실행 후보가 되지만, nonce 9만 먼저 도착하면 8이 올 때까지
            빈 번호(gap) 뒤에 머문다.
          </p><p>
            접수(admission) 검사는 서명과 메시지 식별값(CID)에서 끝나지 않는다. sender의 protocol과 network version에 따라 정해지는 메시지
            크기·gas 제약을 확인하고, 현재 잔액과 필요한 금액(required funds), nonce 범위를 본 다음 중복 여부와 같은 nonce를 바꿔 넣는 정책까지
            따진다. head가 움직이면 바이트가 똑같은 메시지라도 판단이 달라질 수 있어서, 당시 기준 tipset의 key와 height를 확인 기록에 남긴다.
          </p>
      <ExplainedFormula question="같은 메시지를 어느 chain context에서 접수했는지 어떻게 재현할까?" idea={<>서명된 메시지의 식별값에 당시 head와 검증 정책을 함께 묶는다.</>} formula={String.raw`A=H(C_{msg}\|K_H\|h\|N_V\|P_{mpool})`}
      annotatedFormula={String.raw`\underbrace{A}_{\text{접수 확인값}}=H(\underbrace{C_{msg}}_{\text{signed message}}\|\underbrace{K_H\|h}_{\text{판단 시점 head}}\|\underbrace{N_V}_{\text{network version}}\|\underbrace{P_{mpool}}_{\text{local policy}})`}
      operations={[
          { expression: String.raw`H(C_{msg}\|K_H\|h\|N_V\|P_{mpool})`, annotation: ["메시지에 당시 head·policy를","함께 묶어 노드의 판단을 재현","CID 같아도 head·config 바뀌면 A 다름"] },
        ]} terms={[{symbol:"A",name:"Admission digest",description:"노드 한 곳의 접수 판단 하나를 재현하는 확인값이다."},{symbol:"H",name:"Cryptographic hash",description:"정해진 방식으로 직렬화한 값에 적용한 hash다."},{symbol:"C_{msg}",name:"Signed-message CID",description:"From, To, Nonce, Value, Gas fields, method parameters와 signature를 식별한다."},{symbol:"K_H",name:"Head tipset key",description:"접수 때 actor state를 읽은 바로 그 heaviest tipset이다."},{symbol:"h",name:"Head height",description:"network version과 base fee를 해석할 때 기준이 되는 epoch다."},{symbol:"N_V",name:"Network version",description:"메시지 유효성 규칙과 actor 동작을 정하는 version이다."},{symbol:"P_{mpool}",name:"Mpool policy",description:"replacement 비율, queue 한도, 노드 설정을 그 시점 그대로 담은 값이다."}]} assumptions={["각 항목은 Filecoin의 message/CID 규칙을 따르고, 정책은 언제나 같은 결과가 나오게 인코딩한다.","A는 어느 문맥에서 판단했는지 남기는 값일 뿐, 이후 head에서도 메시지가 유효하거나 블록에 담긴다는 증명은 아니다."]} interpretation="서명된 메시지의 CID가 같아도 head나 mpool 설정이 바뀌면 A가 달라지므로, 낡은 판단을 새 head에 다시 쓰지 않는다." />
      <p>
            sender와 nonce가 같은 새 메시지가 왔다고 곧장 바꿔 넣지는 않는다. 새 fee가 교체 기준(replace-by-fee)을 넘고 뒤따르는 nonce
            chain을 깨지 않아야 통과한다. 정확한 기준값은 이 글이 고정한 판본의 설정 파일에서 확인할 일이며, 임의의 퍼센트를 Lotus 전체의
            규칙처럼 적용하지 않는다.
          </p>
    </section>

    <section id="nonce-packages" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">02 · Nonce chain과 block 후보</p><h2 className="mt-2 text-2xl font-bold">actor nonce부터 끊기지 않은 앞부분만 실행된다</h2></header>
      <NoncePackageViz />
      <p>
            Filecoin actor는 sender별 nonce 순서대로 메시지를 실행한다. Alice의 state nonce가 7이고 대기 목록에 7·9만 있으면, 9의 fee가
            아무리 높아도 8 없이 먼저 실행하지 못한다. 그래서 Lotus의 선택 과정(selection)은 sender마다 7→8→9처럼 번호가 끊기지 않은 묶음(package)을
            만든다.
          </p><p>
            묶음이 생기면 base fee(네트워크가 gas당 정하는 기본 요금)를 뺀 뒤 실제로 남는 effective premium과 gas reward를 계산하고,
            block gas limit과 메시지 수도 함께 본다. 다만 이 선택은 각 노드가 자기 대기 목록에서 하는 일이라서, consensus가 모든 노드에 같은
            후보 순서를 강제하지는 않는다.
          </p>
      <ExplainedFormula question="sender의 대기 메시지 가운데 어디까지가 실행 가능한 chain일까?" idea={<>chain에 기록된 actor nonce에서 시작해 정확히 1씩 늘어나는 앞부분만 고른다.</>} formula={String.raw`n_i=n_{state}+i,\quad i=0,\ldots,k-1`}
      annotatedFormula={String.raw`\underbrace{n_i}_{\text{i번째 nonce}}=\underbrace{n_{state}}_{\text{on-chain 다음 nonce}}+\underbrace{i}_{\text{prefix 안 위치}},\quad \underbrace{i=0,\ldots,k-1}_{\text{gap 전까지 k개}}`}
      operations={[
          { expression: String.raw`n_{state}+i`, annotation: ["on-chain nonce에서 정확히 1씩 증가","n_state=7이면 7·8·9가 k=3 package"] },
          { expression: String.raw`i=0,\ldots,k-1`, annotation: ["빈 nonce가 나오면 prefix가 끊김","7·9면 7까지만, 9는 8을 기다림"] },
        ]} terms={[{symbol:"n_i",name:"Message nonce",description:"묶음 안에서 i번째 서명 메시지의 nonce다."},{symbol:"n_{state}",name:"Actor state nonce",description:"선택의 기준 tipset에서 읽은, sender가 다음에 써야 하는 nonce다."},{symbol:"i",name:"Chain offset",description:"끊기지 않은 앞부분 안에서 0부터 센 위치다."},{symbol:"k",name:"Package length",description:"빈 번호, 무효 메시지, gas 예산의 경계를 만나기 전까지 이어지는 메시지 수다."}]} assumptions={["모든 메시지의 sender가 같고, 기준 tipset에서 접수 검사를 통과했다.","교체 메시지가 있으면 같은 nonce에서 남길 것을 먼저 정한 뒤 끊기지 않은 chain을 만든다."]} interpretation="n_state=7일 때 7·8·9는 k=3인 묶음이 되지만, 7·9만 있으면 실행 가능한 것은 7까지이고 9는 nonce 8을 기다린다." />
      <div id="paper-lotus-selection"><CitationBlock type="code" citeKey={2} source="Lotus selection.go · v1.38.3 commit 29d72bd" href={LOTUS_SELECTION}><p><strong>문제:</strong> sender의 nonce 의존 관계를 지키면서 block gas·메시지 한도와 수수료 유인 안에서 대기 메시지를 골라야 한다.</p><p><strong>핵심 기여:</strong> 판본을 고정한 소스는 actor nonce부터 sender별 chain을 만들고, gas reward·performance를 계산해 블록 후보를 고른다.</p><p><strong>중요 가정:</strong> 기준 tipset, actor nonce, base fee, block gas limit, 대기 목록, Lotus v1.38.3의 알고리즘·설정을 똑같이 고정한다.</p><p><strong>근거 범위:</strong> commit 29d72bd 선택 구현이 묶음을 만들고 순서를 매기는 동작까지다.</p><p><strong>일반화 금지:</strong> 선택 순서를 global consensus, guaranteed inclusion, MEV-free ordering 또는 모든 workload의 최적 packing으로 해석하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="gas-estimate" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">03 · Gas 값을 해석하는 문맥</p><h2 className="mt-2 text-2xl font-bold">GasLimit·Premium·FeeCap, 답하는 질문이 다르다</h2></header>
      <ShortExplainer spec={GAS_HEAD} />
      <GasContextViz />
      <p><code>GasEstimateGasLimit</code>은 actor 호출을 시험 실행해 보고 설정된 여유분을 더하되 block gas limit은 넘지 않게 잡는다. 나머지 두 값은 가격 쪽인데, <code>GasEstimateGasPremium</code>은 얼마나 빨리 담기게 할지를, <code>GasEstimateFeeCap</code>은 앞으로 base fee가 오를 위험을 다룬다.</p><p>값을 구한 뒤 head가 바뀌면 actor state와 base fee도 달라질 수 있다. 그래서 확인 기록에는 tipset key와 height, network version을 남기고 추정기(estimator) 판본, 여유분 배수(overestimation multiplier), 관측한 base fee까지 같은 기록에 묶는다.</p>
      <ExplainedFormula question="블록 후보를 고를 때 메시지의 실제 우선순위 몫은 어떻게 비교할까?" idea={<>적어 낸 premium을 그대로 믿지 않고, fee cap에서 base fee를 내고 남는 폭과 비교해 작은 쪽을 effective premium으로 쓴다.</>} formula={String.raw`p_{eff}=\min\!\left(p,\max(f-b,0)\right),\qquad R=p_{eff}G`}
      annotatedFormula={String.raw`p_{eff}=\min\!\left(\underbrace{p}_{\text{제시한 premium}},\underbrace{\max(f-b,0)}_{\text{base fee 뒤 남는 폭}}\right),\qquad R=\underbrace{p_{eff}G}_{\text{gas limit만큼의 보상}}`}
      operations={[
          { expression: String.raw`\max(f-b,0)`, annotation: ["fee cap에서 base fee를 내고 남는","gas당 한도이며 음수면 0"] },
          { expression: String.raw`\min\!\left(p,\max(f-b,0)\right)`, annotation: ["제시한 premium과 남는 폭 중","작은 값이 실제 몫: min(3, 12−10)=2"] },
          { expression: String.raw`p_{eff}G`, annotation: ["gas당 effective premium에 GasLimit을","곱해 묶음 비교 점수로 쓴다"] },
        ]} terms={[{symbol:"p_{eff}",name:"Effective gas premium",description:"base fee를 고려한 gas당 토큰 단위의 우선순위 몫이다."},{symbol:"p",name:"GasPremium",description:"sender가 miner에게 주겠다고 제시한 gas당 premium이다."},{symbol:"f",name:"GasFeeCap",description:"base fee와 premium을 합쳐 sender가 허용한 gas당 최고 가격이다."},{symbol:"b",name:"Base fee",description:"선택의 기준 tipset에서 본 network base fee다."},{symbol:"R",name:"Gas reward score",description:"판본을 고정한 선택 코드가 묶음을 비교할 때 쓰는 effective premium×gas limit 값이다."},{symbol:"G",name:"GasLimit",description:"메시지가 블록에서 예약하는 gas 양이다."}]} assumptions={["FIP-0054의 의미와 판본을 고정한 Lotus 선택 코드를 따르며, 모든 fee 항목의 단위는 gas당 토큰으로 같다.","R은 실제로 쓴 gas나 miner가 보장받는 지급액이 아니라, 선택하는 시점의 비교 값이다."]} interpretation="p=3, f=12, b=10이면 p_eff=min(3,2)=2다. premium을 3이라고 적었어도 fee cap에 남는 폭이 2라서 우선순위 몫은 gas당 2에 그친다." />
      <div id="paper-lotus-gas-api"><CitationBlock type="code" citeKey={3} source="Lotus gas.go · v1.38.3 commit 29d72bd" href={LOTUS_GAS}><p><strong>문제:</strong> client는 시험 실행, premium, 앞으로의 base fee 위험을 서로 다른 추정기로 계산해 메시지 항목에 넣어야 한다.</p><p><strong>핵심 기여:</strong> 판본을 고정한 소스에 GasLimit의 시험 실행·여유분·상한, premium 표본 추출, fee cap 추정 API의 정확한 경로가 구현돼 있다.</p><p><strong>중요 가정:</strong> Lotus v1.38.3의 추정 코드, 기준 tipset, actor state, mpool 대기 목록, network 정책, 호출자가 준 overestimation 값을 고정한다.</p><p><strong>근거 범위:</strong> commit 29d72bd full node의 gas 추정 동작과 오류 경계까지다.</p><p><strong>일반화 금지:</strong> 추정값을 future execution receipt, fixed latency/fee, inclusion guarantee 또는 adversarial base-fee movement의 upper bound로 해석하지 않는다.</p></CitationBlock></div>
      <div id="paper-filecoin-fip54"><CitationBlock type="paper" citeKey={4} source="FIP-0054 · revision 04872b3" href={FIP_0054}><p><strong>문제:</strong> 예전 선택 방식은 fee cap과 base fee의 관계를 충분히 반영하지 못해, miner가 실제로 받는 보상과 메시지 순위가 어긋날 수 있었다.</p><p><strong>핵심 기여:</strong> FIP-0054는 effective gas premium을 fee cap에 남는 폭 이내로 묶어 블록 선택의 보상 계산을 고친다.</p><p><strong>중요 가정:</strong> FIP revision 04872b3, 해당 network upgrade의 활성화, 호환되는 Lotus 구현을 전제로 한다.</p><p><strong>근거 범위:</strong> Filecoin 블록 선택에서 effective premium이 뜻하는 것과 그렇게 옮긴 이유까지다.</p><p><strong>일반화 금지:</strong> 이 순위 규칙이 fee predictability, fair ordering, inclusion이나 globally optimal block construction을 보장한다고 주장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">04 · Head 변경과 복구</p><h2 className="mt-2 text-2xl font-bold">되돌아온 메시지는 새 head에서 다시 검사한다</h2></header>
      <MpoolRecoveryViz />
      <p>head에 담긴 메시지는 대기 목록에서 빠진다. 그 head가 취소(revert)되면 메시지를 후보로 돌려놓지만, 예전 판단까지 베껴 오지는 않는다. 새 actor nonce와 잔액으로 먼저 검사하고 base fee와 network 정책을 다시 적용해야 현재 head에서 실행할 수 있는 대기 목록이 된다.</p><p>프로세스를 다시 시작할 때도 남겨 둔 기록(journal)만 믿지 않는다. 복구한 항목을 현재 head와 대조해 중복과 누락을 걸러낸 뒤 같은 검사를 거치게 하며, 유효한지 확인할 수 없는 항목은 실행 후보로 내보내지 않는다. 검사에 실패했을 때 이렇게 동작하는 셈이다.</p>
      <ExplainedFormula question="head가 바뀐 뒤 대기 목록은 어떻게 다시 만들까?" idea={<>남아 있던 메시지, 되돌아온 메시지, 재시작 journal을 모은 뒤 새 head의 상태로 모두 다시 검사한다.</>} formula={String.raw`P_{new}=V_{H_{new}}((P_{old}\setminus A)\cup R\cup J)`}
      annotatedFormula={String.raw`\underbrace{P_{new}}_{\text{새 pending set}}=\underbrace{V_{H_{new}}}_{\text{새 head에서 재검사}}(\underbrace{P_{old}\setminus A}_{\text{적용된 메시지 제거}}\cup\underbrace{R}_{\text{revert로 돌아온 메시지}}\cup\underbrace{J}_{\text{재시작 journal}})`}
      operations={[
          { expression: String.raw`P_{old}\setminus A`, annotation: ["새 head에 적용된 메시지를 pending에서 제거","이미 실행된 nonce를 다시 후보로 내지 않음"] },
          { expression: String.raw`(P_{old}\setminus A)\cup R\cup J`, annotation: ["남은 항목과 되돌아온 항목, journal을 합침","이 합집합은 아직 실행 가능한 집합이 아님"] },
          { expression: String.raw`V_{H_{new}}(\cdot)`, annotation: ["새 nonce·balance·base fee·policy로 재검사","통과한 항목만 P_new에 남김"] },
        ]} terms={[{symbol:"P_{new}",name:"새 pending set",description:"새 head에서 다시 검사해 실행 후보로 남은 메시지의 집합이다."},{symbol:"P_{old}",name:"이전 pending set",description:"head가 바뀌기 전에 Mpool이 보관하던 메시지의 집합이다."},{symbol:"A",name:"적용된 메시지",description:"새 head의 블록에 담겨 대기 목록에서 지울 메시지의 집합이다."},{symbol:"R",name:"되돌아온 메시지",description:"취소된 head에 담겨 있었기 때문에 다시 후보가 될 수 있는 메시지의 집합이다."},{symbol:"J",name:"재시작 journal",description:"프로세스를 다시 시작한 뒤 복구한 노드 안의 메시지 기록이다."},{symbol:"V_{H_{new}}",name:"새 head 검증",description:"현재 actor state와 network 정책으로 각 항목을 다시 검사하는 함수다."}]} assumptions={["이 식은 apply·revert·restart 동작을 한눈에 보려는 설명 모형이며, Lotus 소스의 함수를 그대로 옮긴 것은 아니다.","실제 구현은 head 변경 순서, local/untrusted 경로, 설정에 따라 검사를 더 한다."]} interpretation="되돌아온 메시지나 journal 항목은 합집합에 들었다는 이유만으로 실행 후보가 되지 않는다. 새 head의 검사를 통과해야 P_new에 남는다." />
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">이 글을 읽은 뒤 확인할 것:</strong> 노드의 접수와 블록 포함은 무엇이 다른지, nonce 9는 왜 7·8을 기다리는지, gas 항목 셋과 effective premium은 어떻게 이어지는지, head를 적용하거나 취소한 뒤 대기 목록이 어떻게 달라지는지 설명해 보자.</aside>
    </section>
  </article>;
}
