import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { ecTree } from "./fileTrees";
import {
  BlockValidationViz,
  ExpectedConsensusTraceViz,
  HeadChangeTraceViz,
  SortitionDistributionViz,
  TipsetCompatibilityViz,
} from "./viz/ModernExpectedConsensusViz";
import NullEpochGapViz from "./viz/NullEpochGapViz";

const LOTUS_COMMIT = "29d72bdf77d13e6e3e20264d7a9167feb2a41ab0";
const LOTUS_SOURCE = `https://github.com/filecoin-project/lotus/tree/${LOTUS_COMMIT}`;
const ELECTION_SOURCE = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/chain/types/electionproof.go`;
const TIPSET_SOURCE = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/chain/types/tipset.go`;
const VALIDATION_SOURCE = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/chain/consensus/filcns/filecoin.go`;
const WEIGHT_SOURCE = `https://github.com/filecoin-project/lotus/blob/${LOTUS_COMMIT}/chain/consensus/filcns/weight.go`;
const EC_SPEC = "https://spec.filecoin.io/algorithms/expected_consensus/";
const FIP_0086 = "https://github.com/filecoin-project/FIPs/blob/c856d99b126cb52a0436c4838da55ec84495cfa7/FIPS/fip-0086.md";
const GO_F3 = "https://github.com/filecoin-project/go-f3/blob/v0.8.15/README.md";

export default function ModernExpectedConsensusArticle() {
  const sidebar = useCodeSidebar();

  return <>
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-24 space-y-6">
        <h2 className="break-keep text-3xl font-bold tracking-tight">5 FIL 송금이 기록에 보이면 확정된 걸까?</h2>
        <ExpectedConsensusTraceViz />
        <p className="text-lg leading-8 text-foreground/90">
          Alice가 Bob에게 5 FIL을 보냈다. 노드가 송금 메시지 M5를 접수했고, 잠시 뒤 Bob의 화면에 송금 결과가 보였다.
          그런데 다른 노드가 송금이 빠진 기록을 보내왔다. Bob의 화면에서도 송금이 사라질 수 있을까?
        </p>
        <p>
          아직 확정되지 않았다면 그럴 수 있다. 노드가 지금 따르는 기록의 끝과 이미 확정한 지점은 다르다.
          예를 들어 송금이 든 묶음 T101을 선택했지만 확정된 기록은 T96까지라고 하자(가정).
          T96을 이어 가는 다른 갈래가 선택되면 T101의 송금도 빠질 수 있다.
        </p>
        <p>
          파일코인의 합의 방식인 Expected Consensus(EC)에서는 저장 제공자가 블록을 제안할 자격을 추첨으로 얻는다.
          한 차례에 여러 제공자가 뽑히면 노드는 함께 실행할 수 있는 블록들을 묶는다.
          각 블록을 검증한 뒤 유효한 갈래마다 점수를 매긴다. 이 점수를 누적 무게라고 한다.
          노드가 지금 따르는 체인의 끝(EC head)은 더 무거운 갈래로 옮겨 갈 수 있다.
        </p>
        <p>
          M5가 이 갈래에 실렸는지, 실행에 성공했는지, 빠른 확정 절차인 F3가 어느 지점까지 확정했는지는 각각 따로 확인한다.
          첫 그림에서는 T101까지 확정되는 경우를, 마지막 절에서는 그 전에 갈래가 바뀌는 경우를 살핀다.
        </p>
        <ContentBoundary article="expected-consensus" />
      </section>

      <section id="sortition" className="scroll-mt-24 space-y-6">
        <h2 className="break-keep text-2xl font-bold">저장 기여도가 10%이면 몇 번 당첨될까?</h2>
        <SortitionDistributionViz />
        <p>
          체인의 시간을 나눈 한 구간을 에포크(epoch)라고 한다. 에포크마다 누가 블록을 제안할지 추첨한다.
          저장 용량에 품질을 반영한 기여도(quality-adjusted power, QAP)가 전체의 10%인 제공자를 생각해 보자.
          열 에포크마다 한 번씩 돌아오는 순번은 없다. 한 번도 뽑히지 않을 수도 있고 한 에포크에 여러 번 뽑힐 수도 있다.
        </p>
        <p>
          네트워크 전체에서 에포크마다 평균 5번 당첨된다고 가정하면 이 제공자는 평균 0.5번 당첨된다.
          평균에 따라 0회, 1회, 2회 등의 확률이 달라지는 포아송 분포로 이번 결과를 읽는다.
        </p>
        <p>
          다른 노드도 추첨 결과를 확인할 수 있도록 제공자는 검증 가능한 난수 함수(VRF)를 쓴다.
          Lotus는 VRF 증명을 해시한 256비트 값이 어느 구간에 드는지 역누적분포 함수로 찾아 정수 당첨 횟수(<code>WinCount</code>)를 얻는다.
        </p>
        <ExplainedFormula
          question="전체에서 차지하는 지분이 p/P일 때 한 에포크에 j번 당첨될 확률은 얼마일까?"
          idea={<>전체 기대 당첨 수 E에 이 제공자의 지분 p/P를 곱해 평균 λ를 구한다. 그 평균으로 각 횟수의 확률을 정하고, VRF 결과로 같은 추첨 결과를 재현한다.</>}
          formula={String.raw`\lambda=E\frac{p}{P},\qquad \Pr[J=j]=e^{-\lambda}\frac{\lambda^j}{j!}`}
          annotatedFormula={String.raw`\lambda=\underbrace{E\frac{p}{P}}_{\text{전체 기대 횟수}\times\text{지분}},\qquad \Pr[J=j]=\underbrace{e^{-\lambda}\frac{\lambda^j}{j!}}_{\text{j회 당첨 확률}}`}
          mobileFormula={String.raw`\begin{gathered}\lambda=\underbrace{E\frac{p}{P}}_{\text{전체 기대 횟수}\times\text{지분}}\\[8pt]\Pr[J=j]=\underbrace{e^{-\lambda}\frac{\lambda^j}{j!}}_{\text{j회 당첨 확률}}\end{gathered}`}
          operations={[
            { expression: String.raw`E\frac{p}{P}`, annotation: ["같은 시점에서 p와 P를 읽는다.", "E=5, p/P=0.1이면 λ=0.5다."] },
            { expression: String.raw`e^{-\lambda}`, annotation: ["j=0이면 이 항만 남는다.", "e의 −0.5제곱은 약 0.6065다."] },
            { expression: String.raw`e^{-\lambda}\frac{\lambda^j}{j!}`, annotation: ["λ=0.5에서 1회는 약 0.3033, 2회는 약 0.0758이다.", "VRF 해시값으로 당첨 구간을 찾는다."] },
          ]}
          terms={[
            { symbol: "E", name: "전체 기대 당첨 수", description: "네트워크에서 한 에포크에 기대하는 전체 당첨 횟수다." },
            { symbol: "p", name: "제공자의 QAP", description: "선출에 쓰는 과거 기준 상태에서 이 제공자의 유효 저장 기여도를 읽는다." },
            { symbol: "P", name: "전체 QAP", description: "같은 기준 상태에서 자격을 갖춘 제공자들의 유효 저장 기여도를 더한 값이다." },
            { symbol: "J", name: "당첨 횟수", description: "선출 증명에 적힌 정수 WinCount다. 검증 노드도 같은 입력으로 다시 구한다." },
          ]}
          assumptions={[
            "과거 기준 상태(lookback state)는 p와 P에 공통으로 쓰며 P는 0보다 크다.",
            "난수의 용도 구분값과 채굴자 주소, 에포크에 맞는 VRF 증명을 확인한다.",
            "확률은 설명용 실수 근삿값이다. 합의에는 Lotus의 Q.256 고정소수점 정수 연산을 쓴다.",
            "WinCount가 1 이상이어도 블록의 유효성과 체인 포함 여부는 따로 확인한다.",
          ]}
          interpretation="E=5이고 지분이 10%이면 λ=0.5다. 0회 당첨될 확률이 약 60.65%로 가장 높다. 지분만으로 당첨될 에포크를 정할 수 없다."
        />
        <p>
          첫 그림에서 제공자 A는 한 번 뽑혔다(가정). 부모 묶음 T100을 잇는 블록 A에 M5를 넣어 제안한다.
          두 번 당첨된 제공자는 블록 하나에 당첨 횟수 2를 적는다. 그래서 블록 수와 당첨 횟수는 다를 수 있다.
        </p>
        <p>
          계산을 확인할 때는 Lotus v1.38.3의 <code>ComputeWinCount</code>에 같은 VRF 증명 바이트와 같은 기준 상태의 기여도를 넣는다.
          네트워크의 기대 당첨 수와 난수의 용도 구분값을 고정하고, 당첨 구간의 양쪽에서 정수 결과가 기대한 j와 맞는지 본다.
          상한 <code>MaxWinCount</code>는 <code>BlocksPerEpoch</code>의 3배다.
        </p>
        <div className="not-prose flex flex-wrap gap-3">
          <CodeViewButton label="ComputeWinCount · Q.256 추첨" onClick={() => sidebar.open("ec-compute-win-count", codeRefs["ec-compute-win-count"])} />
          <CodeViewButton label="winnerCheck · 당첨 횟수 확인" onClick={() => sidebar.open("ec-winner", codeRefs["ec-winner"])} />
          <CodeViewButton label="CreateBlock · 블록 제안" onClick={() => sidebar.open("ec-create", codeRefs["ec-create"])} />
        </div>
        <div id="paper-lotus-election-v1383">
          <CitationBlock source="Lotus v1.38.3 · electionproof.go" citeKey={1} type="code" href={ELECTION_SOURCE}>
            <p>각 노드는 같은 VRF 증명과 저장 기여도에서 같은 정수 당첨 횟수를 얻어야 한다.</p>
            <p>Lotus는 BLAKE2b로 VRF 증명을 해시한 뒤 Q.256 포아송 역누적분포와 <code>MaxWinCount</code> 상한을 적용한다.</p>
            <p>근거는 Lotus v1.38.3 커밋 29d72bd의 당첨 횟수 계산 코드다. 기여도의 기준 상태와 <code>BlocksPerEpoch</code>가 같아야 한다.</p>
            <p>난수 비컨을 이용할 수 있는지, 제공자가 자격을 갖췄는지, 저장 증명(WinningPoSt)과 블록 전체가 유효한지는 별도로 확인한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="tipset-weight" className="scroll-mt-24 space-y-6">
        <h2 className="break-keep text-2xl font-bold">어떤 블록을 묶고 어느 갈래를 고를까?</h2>
        <TipsetCompatibilityViz />
        <p>
          에포크 101에 블록 A와 B는 T100을 부모로 가리키고 C는 T100′을 가리킨다.
          같은 부모 상태에서 함께 실행할 수 있는 블록 묶음을 팁셋(tipset)이라고 한다.
          A와 B는 T101의 후보가 되지만, C는 출발점이 달라 별도 갈래로 둔다.
        </p>
        <p>
          Lotus v1.38.3의 <code>NewTipSet</code>은 빈 목록과 티켓이 없는 블록을 거절한다.
          블록의 티켓 값으로 정렬하되 값이 같으면 블록 식별자(CID)로 순서를 정한다. 그런 다음 높이와 부모 목록이 일치하는지 확인한다.
          어느 노드에서나 같은 블록들을 같은 순서로 묶을 수 있다.
        </p>
        <p>
          생성자가 이 구조를 확인해도 부모의 상태 루트와 실행 영수증 루트가 맞는지는 아직 모른다.
          증명과 메시지를 포함한 전체 검증에는 실제 부모 상태가 필요하다.
        </p>
        <div className="not-prose flex flex-wrap gap-3">
          <CodeViewButton label="NewTipSet · 높이와 부모 목록" onClick={() => sidebar.open("ec-tipset-constructor", codeRefs["ec-tipset-constructor"])} />
        </div>

        <BlockValidationViz />
        <p>
          <code>ValidateBlock</code>은 수신한 블록의 기본 형식과 부모 팁셋을 확인한다.
          자격 판정에 쓰는 과거 기준 상태와 난수 비컨을 읽고 높이와 시각을 대조한다.
          채굴자 검사를 시작하고 부모 팁셋의 무게를 다시 계산해 헤더에 적힌 값과 맞는지 확인한다.
        </p>
        <p>
          이어서 선출 증명과 블록 서명을 확인한다.
          비컨 값과 티켓, 저장 증명인 WinningPoSt도 검사한다. 블록과 메시지에 공통으로 적용하는 검사도 같은 부모 상태를 기준으로 삼는다.
          <code>RunAsyncChecks</code>는 병렬로 실행한 검사가 모두 끝날 때까지 기다린다.
        </p>
        <p>
          서명이나 WinningPoSt가 맞아도 부모 무게나 당첨 횟수가 틀리면 그 블록은 탈락한다.
          A와 B가 모두 통과하면 T101의 중복 메시지를 걸러 내고 같은 부모 상태에서 순서대로 실행한다.
          그 결과로 상태 루트와 영수증 루트를 얻는다. M5의 송금이 성공했는지는 이때 실행 영수증에서 확인한다.
        </p>
        <div className="not-prose flex flex-wrap gap-3">
          <CodeViewButton label="ValidateBlock · 부모 상태 확인" onClick={() => sidebar.open("ec-validate", codeRefs["ec-validate"])} />
          <CodeViewButton label="증명과 메시지 병렬 검사" onClick={() => sidebar.open("ec-async", codeRefs["ec-async"])} />
          <CodeViewButton label="Weight · 정수로 무게 계산" onClick={() => sidebar.open("ec-weight", codeRefs["ec-weight"])} />
        </div>

        <p>
          유효한 갈래가 두 개라면 블록이 몇 개인지만 세어서는 고를 수 없다.
          부모까지 쌓인 무게에 전체 저장 기여도와 이번 묶음의 당첨 횟수가 각각 얼마나 더해졌는지 살핀다.
        </p>
        <ExplainedFormula
          question="검증을 통과한 두 갈래 중에서 현재 체인의 끝은 어떻게 정할까?"
          idea={<>부모 무게에 전체 QAP의 로그 항을 더하고, 팁셋 전체의 당첨 횟수에 따른 증가분을 더한다. 노드마다 같은 결과를 내도록 Lotus의 정수 연산 순서를 지킨다.</>}
          formula={String.raw`W(T)=W(parent)+(\lfloor\log_2 P\rfloor\ll8)+\frac{(\lfloor\log_2P\rfloor\,r_n\ll8)J_T}{E\,r_d}`}
          annotatedFormula={String.raw`W(T)=\underbrace{W(parent)}_{\text{부모 누적값}}+\underbrace{(\lfloor\log_2 P\rfloor\ll8)}_{\text{전체 QAP 항}}+\underbrace{\frac{(\lfloor\log_2P\rfloor r_n\ll8)J_T}{E r_d}}_{\text{당첨 횟수 증가분}}`}
          mobileFormula={String.raw`\begin{aligned}W(T)&=\underbrace{W(parent)}_{\text{부모 누적값}}\\[7pt]&+\underbrace{(\lfloor\log_2 P\rfloor\ll8)}_{\text{전체 QAP 항}}\\[7pt]&+\underbrace{\frac{(\lfloor\log_2P\rfloor r_n\ll8)J_T}{E r_d}}_{\text{당첨 횟수 증가분}}\end{aligned}`}
          operations={[
            { expression: String.raw`W(parent)`, annotation: ["부모 갈래까지의 누적 무게다.", "검증 때 헤더의 값과 다시 계산한 값을 대조한다."] },
            { expression: String.raw`\lfloor\log_2 P\rfloor\ll8`, annotation: ["부모 상태의 전체 QAP에서 BitLen−1을 구한다.", "왼쪽으로 8비트 옮겨 정수 단위를 맞춘다."] },
            { expression: String.raw`\frac{(\lfloor\log_2P\rfloor r_n\ll8)J_T}{E r_d}`, annotation: ["각 블록의 WinCount를 더한 값이 J_T다.", "빌드 상수의 비율을 적용하고 마지막에 정수 나눗셈을 한다."] },
          ]}
          terms={[
            { symbol: "W(T)", name: "팁셋 무게", description: "팁셋 T까지 누적한 무게로 노드가 어느 갈래를 따를지 정한다." },
            { symbol: "P", name: "전체 QAP", description: "팁셋의 부모 상태에서 읽은 전체 유효 저장 기여도다." },
            { symbol: "J_T", name: "팁셋의 총 당첨 횟수", description: "검증을 통과한 블록마다 ElectionProof.WinCount를 읽어 더한다." },
            { symbol: "E", name: "기대 당첨 수", description: "한 에포크에 네트워크 전체에서 기대하는 당첨 횟수다." },
            { symbol: "r_n/r_d", name: "무게를 정하는 비율", description: "Lotus를 빌드할 때 고정한 분자와 분모를 쓴다." },
          ]}
          assumptions={[
            "비교할 블록이 모두 검증을 통과했고 부모 상태의 전체 QAP는 0보다 크다.",
            "높이와 부모가 같은 블록을 팁셋 안에서 일정한 순서로 정렬했다.",
            "부모 상태와 빌드 상수, Lotus 버전을 함께 고정한다.",
            "무게는 EC가 지금 따를 끝을 정하는 값이다. F3 확정에는 별도 인증서가 필요하다.",
          ]}
          interpretation="유효한 갈래 Y가 X보다 무거워지면 노드는 Y를 따를 수 있다. 무게가 더 커도 Y가 유효하지 않거나 F3로 이미 확정한 구간과 충돌하면 후보에서 제외한다."
        />
        <p>
          T101이 든 X를 선택하면 이 노드의 현재 체인에 M5가 보인다.
          선택을 재현할 때는 두 갈래의 부모와 빌드 상수, 블록별 당첨 횟수를 고정한다.
          무게가 같다면 이 식만으로 승자를 정할 수 없다. 해당 버전의 동률 처리 규칙과 실제 선택 기록을 따로 대조한다.
        </p>

        <div id="paper-filecoin-ec-spec">
          <CitationBlock source="Filecoin Specification · Expected Consensus" citeKey={2} href={EC_SPEC}>
            <p>저장 제공자가 자유롭게 참여하는 환경에서 기여도를 블록 제안자 선출과 가장 무거운 체인의 선택에 반영한다.</p>
            <p>명세는 선출 증명과 팁셋의 구성 조건, 블록 검증과 갈래 선택 규칙을 정의한다.</p>
            <p>난수와 기여도 상태, 증명과 블록의 의미는 해당 네트워크 버전의 규칙을 따른다.</p>
            <p>이 명세만으로 현재 Lotus API나 고정된 확인 시간, F3 인증서의 확정 여부를 알 수 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-lotus-tipset-v1383">
          <CitationBlock source="Lotus v1.38.3 · tipset.go" citeKey={3} type="code" href={TIPSET_SOURCE}>
            <p>같은 블록 헤더를 받은 노드들은 같은 순서로 묶음을 만들어야 한다.</p>
            <p>빈 목록과 티켓 누락을 거절하고 높이와 부모를 확인한다. 티켓과 CID로 정렬한다.</p>
            <p>이 근거는 Lotus v1.38.3의 <code>NewTipSet</code> 생성자가 직접 하는 검사에 한정된다.</p>
            <p>블록을 묶은 뒤에도 전체 합의 검증에서 증명과 메시지, 헤더에 적힌 상태 루트를 확인한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-lotus-validation-v1383">
          <CitationBlock source="Lotus v1.38.3 · FilecoinEC validation" citeKey={4} type="code" href={VALIDATION_SOURCE}>
            <p>블록의 부모와 채굴 자격, 난수와 증명, 서명과 메시지를 같은 기준 상태에서 확인한다.</p>
            <p>빠른 동기 검사를 먼저 하고 독립적인 비동기 검사가 모두 성공해야 블록을 인정한다.</p>
            <p>ChainStore와 StateManager, 비컨과 증명 검증기가 같은 부모와 과거 기준 상태를 참조한다고 가정한다.</p>
            <p>근거는 커밋 29d72bd의 <code>ValidateBlock</code>이다. 검증에 성공해도 현재 체인에 포함되는지, 송금이 성공하거나 확정되는지는 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-lotus-weight-v1383">
          <CitationBlock source="Lotus v1.38.3 · filcns/weight.go" citeKey={5} type="code" href={WEIGHT_SOURCE}>
            <p>노드가 유효한 팁셋의 갈래들을 같은 정수 값으로 비교해야 한다.</p>
            <p>부모 무게에 전체 QAP의 밑이 2인 로그 항과 총 당첨 횟수에 따른 증가분을 더한다.</p>
            <p>Lotus v1.38.3의 상태 트리와 빌드 상수, 검증된 팁셋을 고정했을 때의 EC 체인 무게 계산을 보여 준다.</p>
            <p><strong>일반화 금지:</strong> Weight 값은 irreversible finality, 경제적 공격 비용이나 F3 certificate를 대신하지 않습니다.</p>
          </CitationBlock>
        </div>

      </section>

      <section id="release" className="scroll-mt-24 space-y-6">
        <h2 className="break-keep text-2xl font-bold">선택이 바뀌면 송금 기록은 어떻게 될까?</h2>
        <HeadChangeTraceViz />
        <p>
          이번에는 F3가 T98까지 확정했고 송금 M5가 X의 T101에만 실렸다고 하자(가정).
          유효한 갈래 Y가 T102′를 더해 X보다 무거워졌다.
          노드는 공통 조상 뒤의 X 팁셋을 취소하고(revert) Y 팁셋을 순서대로 적용한다(apply).
          이 과정이 체인 재구성(reorg)이다.
        </p>
        <p>
          Y에는 M5가 없으므로 새 체인에서 조회한 잔액과 실행 영수증에 그 송금 결과가 남지 않는다.
          사용자 API에서도 접수(<code>received</code>)와 검증(<code>validated</code>)을 구분한다.
          현재 체인에 포함된 상태(<code>EC head included</code>)와 F3가 확정한 상태(<code>F3 finalized</code>)도 따로 표시한다.
        </p>
        <NullEpochGapViz />
        <p>
          에포크 103에 당첨자가 없으면 블록이 없는 빈 에포크(null epoch)가 된다.
          이때 빈 팁셋은 만들지 않는다. 높이 102의 다음 묶음이 104라면 팁셋은 하나 늘고 높이는 2만큼 오른다.
          블록 시각을 대조하고 가상 머신에서 주기 작업(cron)과 상태 변화를 재현할 때도 건너뛴 에포크를 반영한다.
        </p>
        <p>
          FIP-0086은 EC가 현재 선택한 체인과 F3가 앞서 확정한 기준 체인을 구분해 F3의 입력으로 삼는다.
          F3 인증서가 T102′까지 확정하면 이후에는 그 구간을 그대로 잇는 갈래만 선택할 수 있다.
          F3가 잠시 멈춰도 EC는 새 블록을 만들 수 있다. 그동안 확정 지점을 앞당겨 표시해서는 안 된다.
        </p>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            ["검증 결과", "무게를 비교하기 전에 유효하지 않은 블록이 빠졌는지 확인한다."],
            ["선택 변경 기록", "어느 묶음을 취소하고 어느 묶음을 적용했는지 읽는다."],
            ["F3 인증서", "되돌릴 수 없는 구간의 마지막 묶음을 찾는다."],
          ].map(([title, detail]) => <div key={title} className="border-t py-3"><dt className="font-semibold">{title}</dt><dd className="mt-2 text-sm leading-6">{detail}</dd></div>)}
        </dl>
        <p>
          운영 기록을 다시 읽을 때는 Lotus v1.38.3 커밋과 네트워크 버전, 빌드 상수를 함께 적는다.
          부모 팁셋 키에 VRF 증명 바이트와 기여도의 기준 상태, 각 검사 결과를 연결한다.
          병렬 검사의 순서가 달라져도 부모 키와 과거 기준 상태가 같은지, 모두 끝나면 판정과 거절 사유가 같은지 확인한다.
        </p>
        <p>
          선출 증명이 틀린 경우와 부모가 다른 경우, 부모 무게가 맞지 않는 경우를 각각 확인한다.
          빈 에포크와 유효한 갈래의 교체, F3 확정 지점의 제약도 따로 점검한다.
          같은 기록을 다시 실행했는데 상태 루트나 영수증 루트가 다르면 배포를 멈추고 이전 버전으로 돌아가 결과를 대조한다.
        </p>
        <div id="paper-fip0086-ec-boundary">
          <CitationBlock source="FIP-0086 · EC/F3 interface" citeKey={6} href={FIP_0086}>
            <p>EC가 체인을 재구성할 수 있는 동안 F3는 비잔틴 장애를 고려해 앞선 구간을 빠르게 확정한다.</p>
            <p>FIP-0086은 EC의 제안과 이전 확정 기준, 기여도 표와 출력 인증서가 두 절차를 어떻게 잇는지 정의한다.</p>
            <p>최종안(Final) c856d99는 비잔틴 참여자의 영향력을 기여도로 가중해 본다. EC 호환 조건과 인증서 검증 규칙도 전제로 한다.</p>
            <p>“수십 초”는 설계 목표다. 모든 네트워크 상황에서 이 시간을 보장하지는 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-gof3-v0815-status">
          <CitationBlock source="go-f3 v0.8.15 · README" citeKey={7} type="code" href={GO_F3}>
            <p>F3 구현 방식과 메인넷 활성화 시점은 EC의 규칙과 구분해서 확인한다.</p>
            <p>go-f3 v0.8.15 README는 GPBFT와 인증서, EC 연동을 설명한다. 메인넷 활성화 시점은 2025-04-29 에포크 4920480이다.</p>
            <p>이 근거는 해당 태그에 적힌 기능과 공개된 활성화 상태에 한정된다. 배포한 노드의 Lotus와 F3 연동 설정은 별도로 확인한다.</p>
            <p>현재 노드가 인증서를 얼마나 늦게 받는지, 계속 작동하는지, 확정에 몇 초가 걸리는지는 이 기록만으로 알 수 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-lotus-source-v1383">
          <CitationBlock source="Lotus source · v1.38.3 commit 29d72bd" citeKey={8} type="code" href={LOTUS_SOURCE}>
            <p>선출부터 팁셋 구성, 블록 검증과 무게 비교까지 같은 클라이언트 버전에서 확인한다.</p>
            <p>근거는 Lotus v1.38.3 커밋 29d72bd의 소스 트리와 의존성에 한정된다.</p>
            <p>네트워크 설정과 액터 묶음, 증명 매개변수와 빌드 설정이 같아야 동작을 비교할 수 있다.</p>
            <p>실서비스의 가용성이나 처리량, 이후 네트워크 버전의 동작은 이 코드만으로 보장할 수 없다.</p>
          </CitationBlock>
        </div>
        <p>
          M5의 실행 영수증을 확인했다면 다음으로 볼 기록은 <Link to="/cs/blockchain/filecoin-f3">F3 인증서가 가리키는 확정 지점</Link>이다.
          그 지점까지의 기록에 M5가 남아 있어야 송금이 포함된 구간이 확정됐다고 말할 수 있다.
        </p>
        <ul>
          <li>저장 기여도가 10%이면 다음 에포크의 당첨이 보장될까? (답: 2절)</li>
          <li>C의 높이가 A와 같아도 함께 묶을 수 없는 이유는 무엇일까? (답: 3절)</li>
          <li>T101이 바뀌기 전에 T98까지 확정됐다면 M5는 어떻게 될까? (답: 4절)</li>
        </ul>
      </section>
    </article>

    <CodeSidebar
      codeRefKey={sidebar.codeRefKey}
      codeRef={sidebar.codeRef}
      onClose={sidebar.close}
      onNavigate={sidebar.navigate}
      codeRefs={codeRefs}
      fileTrees={{ lotus: ecTree }}
      projectMetas={{
        lotus: {
          id: "lotus",
          label: "Lotus v1.38.3 · Go",
          badgeClass: "border-blue-500 bg-blue-500/10 text-blue-700",
        },
      }}
    />
  </>;
}
