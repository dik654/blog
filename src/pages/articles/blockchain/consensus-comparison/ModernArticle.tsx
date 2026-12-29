import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  ConsensusFamilyMatrixViz,
  ConsensusFaultTraceViz,
  ConsensusLatencyPathViz,
  ConsensusRequestTraceViz,
  ConsensusSelectionFlowViz,
} from "./viz/ModernConsensusComparisonViz";
import CriticalPathOverlapViz from "./viz/CriticalPathOverlapViz";
import PowForkReorgViz from "./viz/PowForkReorgViz";
import QuorumIntersectionViz from "./viz/QuorumIntersectionViz";
import SamplingPollViz from "./viz/SamplingPollViz";

export default function ModernConsensusComparisonArticle() {
  return <article className="min-w-0 space-y-14 wrap-anywhere">
    <section id="overview" className="scroll-mt-24 space-y-6">
        <p className="text-sm font-semibold text-primary">같은 송금 요청을 처리하는 네 방식</p>
        <h2 className="text-3xl font-bold tracking-tight">잔액에서 10을 보냈다면 어느 기록을 보고 완료라고 할까?</h2>
      <ConsensusRequestTraceViz />
      <p className="text-lg font-semibold leading-8 text-foreground">
        초당 거래 수(TPS)를 비교하려면 먼저 <strong>누가 결정에 영향을 미치고, 어떤 장애를 견디며, 무슨 기록을 완료의 근거로 삼는지</strong> 확인해야 한다.
      </p>
      <p className="text-lg leading-8 text-foreground/90">
        사용자가 잔액에서 10을 보내 달라고 요청했다. 전통적 비잔틴 장애 허용 방식(Classical BFT)은 검증자의 표를 모은다. DAG-BFT는 자료를 보관했다는 인증서와 순서를 정한 근거를 모은다. 나카모토 작업 증명(PoW)은 누적 작업량을 비교한다. 표본 조사 방식은 여러 차례 뽑은 표본에서 어느 쪽을 선호하는지 확인한다. 네 방식 모두 거래 이력을 하나로 정하려 하지만 참가 자격과 완료를 확인하는 기록이 다르다.
      </p>
      <p>
        <strong>어떻게 비교해야 서비스의 안전성과 대기 시간을 잘못 해석하지 않을까?</strong> 먼저 참가 자격과 영향력, 장애와 통신 지연에 관한 가정을 확인한다. 다음으로 결정의 근거와 확정의 의미를 구분한다. 마지막으로 사용자가 어떤 응답을 받을 때까지 얼마나 기다렸는지 살핀다.
      </p>
      <aside className="border-l-2 border-primary pl-5 text-sm leading-6 text-muted-foreground">
        <strong>안전성</strong>은 서로 충돌하는 결정을 내리지 않는다는 뜻이다. <strong>진행성</strong>은 정해진 조건을 만족하면 결국 새 결정을 내린다는 뜻이다. 거래 순서에 합의한 뒤에도 각 노드가 같은 규칙으로 거래를 실행하는 일과 사용자에게 결과를 알리는 일은 따로 남는다. 자세한 정의는 <a className="text-primary underline-offset-4 hover:underline" href="/cs/blockchain/distributed-systems#overview">분산 시스템</a>과 <a className="text-primary underline-offset-4 hover:underline" href="/cs/blockchain/smr-theory#overview">상태 머신 복제</a>에서 확인할 수 있다.
      </aside>
    </section>

    <section id="evidence" className="scroll-mt-24 space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 증거</p>
        <h2 className="mt-2 text-2xl font-bold">검증자의 한 표와 작업 증명의 계산 능력은 어떻게 다를까?</h2>
      <ConsensusFamilyMatrixViz />
      <QuorumIntersectionViz />
      <p>
        전통적 BFT는 고정된 검증자 명부에서 서명한 표를 모은다. 이 명부는 일정 기간(에포크)마다 바뀔 수 있다. 필요한 표가 모였다는 기록을 정족수 인증서(QC)라고 한다. 잠금과 리더 교체 절차는 프로토콜마다 다르다. 같은 차례(슬롯)에 서로 충돌하는 인증서가 생기지 않도록 두 정족수에 공통으로 참여하는 검증자가 있어야 한다.
      </p>
      <p>
        DAG-BFT에서는 실제 거래 자료를 전달하는 과정과 순서를 정하는 과정을 분리하는 경우가 많다. 여러 노드가 거래 묶음을 보관했다는 자료 인증서와, 순서의 기준이 되는 지점(앵커)을 확정했다는 근거를 구분한다. 자료 인증서가 있어도 실행 순서까지 정해진 것은 아니다.
      </p>
      <SamplingPollViz />
      <p>
        나카모토 작업 증명에서는 누구나 참여할 수 있다. 영향력은 노드 수보다 투입한 계산 능력(해시 파워)에 달려 있다. 유효한 체인끼리 누적 작업량을 비교해 더 큰 쪽을 고른다. 표본 조사 방식은 소수의 다른 노드를 반복해서 뽑아 선호와 신뢰도를 갱신한다. 몇 명에게 물었는지, 몇 명이 동의해야 하는지, 몇 번 연속 성공해야 하는지와 표본에 관한 가정을 함께 본다.
      </p>
      <p>
        어떤 방식에서도 요청을 받았다는 사실만으로는 완료를 확인할 수 없다. BFT의 표는 적용 범위와 서명을 확인한다. DAG에서는 각 꼭짓점이 가리키는 부모와 실제 자료를 구할 수 있는지 확인한다. 작업 증명 블록에서는 헤더·거래·작업량을 확인한다. 표본 조사에서는 누구에게 물었고 그 노드가 지금 무엇을 선호하는지 확인한 뒤 다음 단계로 넘어간다.
      </p>
    </section>

    <section id="security" className="scroll-mt-24 space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 장애</p>
        <h2 className="mt-2 text-2xl font-bold">통신이 끊겼다 돌아오면 무엇을 다시 확인할까?</h2>
      <ConsensusFaultTraceViz />
      <p>
        고정 명부를 쓰는 BFT에서는 통신이 끊겨 어느 쪽도 정족수를 채우지 못할 때 멈추는 것이 정상일 수 있다. 새 결정을 내리지 못하면 진행성이 떨어진다. 하지만 주어진 전제 안에서 충돌하는 인증서가 없다면 멈췄다는 사실만으로 안전성이 깨졌다고 볼 수 없다.
      </p>
      <p>
        DLS 논문은 통신이 일정 조건에서 시간 제한을 지키는 부분 동기성을 두 모형으로 나눈다. 하나는 메시지 지연에 상한이 있지만 그 값을 모르는 경우다. 다른 하나는 상한을 알지만 언제부터 그 상한이 지켜질지 모르는 경우다. 논문이 실제 인터넷의 안정화 시점(GST)이나 응답을 기다릴 제한 시간을 정해 주지는 않는다.
      </p>
      <PowForkReorgViz />
      <p>
        PoW network가 갈라지면 양쪽 branch에 work가 쌓일 수 있습니다. 연결이 돌아온 뒤 더 큰 누적 work를 가진 유효한 chain을 채택하면서 다른 branch의 낮은 깊이 거래가 되돌아갈 수 있습니다. Sampling 계열의 오류 확률은 반복 표본과 adversary model에서 나오므로, PoW의 attacker catch-up 확률과 같은 식이나 같은 “99.9% finality” 열에 넣으면 안 됩니다.
      </p>
      <div id="paper-dls-comparison"><CitationBlock source="Dwork·Lynch·Stockmeyer — Consensus in the Presence of Partial Synchrony" citeKey={1} href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm88.pdf">
        <p><strong>문제</strong> 완전한 동기식 통신과 완전한 비동기식 통신 사이에서 합의가 가능한 조건을 밝힌다.</p>
        <p><strong>기여</strong> 지연 상한을 모르는 경우와 안정화 시점을 모르는 경우를 구분하고 장애 유형별로 견딜 수 있는 범위를 제시한다.</p>
        <p><strong>전제와 범위</strong> 논문에서 정한 프로세스·인증·장애 모형에 관한 이론적 결과다.</p>
        <p><strong>한계</strong> 실제 서비스의 안정화 시점(GST), 응답 제한 시간이나 관측한 p99를 제시하지 않는다.</p>
      </CitationBlock></div>
      <div id="paper-bitcoin-comparison"><CitationBlock source="Nakamoto — Bitcoin: A Peer-to-Peer Electronic Cash System" citeKey={2} href="https://bitcoin.org/bitcoin.pdf">
        <p><strong>문제:</strong> 중앙 운영자 없이 double spend에 저항하는 거래 history를 만듭니다.</p>
        <p><strong>기여:</strong> Hash-based proof-of-work chain, 누적 work 선택과 attacker catch-up model을 결합합니다.</p>
        <p><strong>전제와 범위:</strong> 원문의 hash-power·network·confirmation model입니다.</p>
        <p><strong>말하지 않는 것:</strong> 현대 mining pool·relay·fee 정책이나 다른 PoW chain의 reorg 확률을 자동으로 설명하지 않습니다.</p>
      </CitationBlock></div>
      <div id="paper-avalanche-comparison"><CitationBlock source="Team Rocket et al. — Snow protocol family · arXiv v2" citeKey={3} href="https://arxiv.org/abs/1906.08936v2">
        <p><strong>문제:</strong> 전체 참가자를 매번 모으지 않고 반복적인 network subsampling으로 선호를 수렴시킵니다.</p>
        <p><strong>기여:</strong> Metastable sampling을 사용하는 Snow family와 그 probabilistic safety model을 제시합니다.</p>
        <p><strong>전제와 범위:</strong> 논문의 sampling·Byzantine adversary·parameter와 평가 환경입니다.</p>
        <p><strong>말하지 않는 것:</strong> 한 번의 poll, 임의 peer discovery나 현재 모든 Avalanche 구현의 network finality를 대신하지 않습니다.</p>
      </CitationBlock></div>
    </section>

    <section id="performance" className="scroll-mt-24 space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 대기</p>
        <h2 className="mt-2 text-2xl font-bold">같은 240ms인데 왜 오래 걸리는 구간이 다를까?</h2>
      <ConsensusLatencyPathViz />
      <CriticalPathOverlapViz />
      <ExplainedFormula
        question="사용자가 기다린 시간을 어떻게 나누면 병목을 찾을 수 있을까?"
        idea={<>거래를 묶는 대기 시간, 자료 전달과 순서 결정에 실제로 걸린 시간, 정해진 규칙대로 실행한 시간, 확정 정책에 따른 추가 대기와 대기열에서 보낸 시간을 나눈다. 자료 전달과 순서 결정이 동시에 시작해 완전히 겹치면 더 오래 걸린 쪽만 센다.</>}
        formula={String.raw`L_{client}=L_{batch}+L_{critical}+L_{exec}+L_{policy}+L_{queue}`}
        mobileFormula={String.raw`\begin{aligned}L_{client}&=L_{batch}\\&+L_{critical}\\&+L_{exec}\\&+L_{policy}\\&+L_{queue}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}L_{client}&=\underbrace{L_{batch}}_{\text{묶음 대기}}+\underbrace{L_{critical}}_{\text{전달과 순서 결정}}\\&+\underbrace{L_{exec}}_{\text{실행}}+\underbrace{L_{policy}}_{\text{확정 정책}}+\underbrace{L_{queue}}_{\text{대기열}}\end{aligned}`}
        operations={[
          { expression: String.raw`\begin{gathered}10+120+2\times40+30\\=240\text{ ms}\end{gathered}`, annotation: ["후보 A는 묶음 대기 10ms, 자료 전달 120ms다.", "순서 결정 두 단계에 80ms, 실행에 30ms가 걸린다.", "자료 전달이 가장 길다."] },
          { expression: String.raw`\begin{gathered}60+50+3\times40+10\\=240\text{ ms}\end{gathered}`, annotation: ["후보 B는 묶음 대기 60ms, 자료 전달 50ms다.", "순서 결정 세 단계에 120ms, 실행에 10ms가 걸린다.", "묶음 대기와 순서 결정이 길다."] },
          { expression: String.raw`\begin{gathered}L_{critical}\\=\max(L_{data},L_{order})\end{gathered}`, annotation: ["두 작업이 완전히 겹친다고 가정한다.", "겹치지 않으면 순서대로 걸린 시간을 더한다.", "실제 처리 기록을 보고 어느 경우인지 확인한다."] },
        ]}
        terms={[
          { symbol: "Lclient", name: "사용자 대기 시간", description: "요청을 보낸 뒤 완료의 근거로 정한 기록을 받을 때까지 걸린 시간이다." },
          { symbol: "Lcritical", name: "자료 전달과 순서 결정", description: "다음 작업을 시작하기까지 반드시 거치는 경로의 시간이다. 겹친 시간은 한 번만 센다." },
          { symbol: "Lpolicy", name: "확정 정책에 따른 대기", description: "서비스가 정한 확인 깊이에 이르거나 별도 확정 지점이 생길 때까지 더 기다리는 시간이다." },
          { symbol: "Lqueue", name: "대기열 지연", description: "들어오는 요청이 처리량을 넘어 앞선 요청이 끝날 때까지 기다리는 시간이다." },
        ]}
        assumptions={[
          "사용자 위치, 거래의 바이트 수, 묶음 정책과 들어오는 부하를 같게 맞춰 후보를 측정한다.",
          "요청을 추적하는 식별자와 뒤로 가지 않는 단조 시계로 각 구간을 재고, 겹친 시간을 두 번 더하지 않는다.",
          "평균과 함께 p50·p95·p99를 보고 장애 뒤 밀린 요청을 다 처리하는 데 걸린 시간도 확인한다.",
          "논문에서 계산한 통신 단계 수만으로 실제 네트워크 지연이나 서비스 수준 협약(SLA)을 판단하지 않는다.",
        ]}
        interpretation="합계가 같아도 A에서는 자료 전파, 저장과 한 번에 전달할 노드 수를 먼저 본다. B에서는 묶음 대기와 통신 단계 수, 응답 제한 시간을 먼저 본다. 대기열에서 500ms를 보낸다면 합의 통신을 한 단계 줄여도 사용자가 느끼는 차이는 작을 수 있다."
      />
      <p>
        처리량을 비교할 때는 거래 수와 함께 초당 확정한 유효 바이트 수, 자료 크기와 묶음 크기, 검증자 수와 지역, 사용자가 보내는 부하를 기록한다. 서명과 해시 처리에 쓴 CPU 시간, 노드별 수신량과 송신량도 본다. 서로 다른 논문의 최고 TPS만으로 몇 배 빠르다고 하면 작업의 종류와 장비 차이를 놓친다.
      </p>
      <div id="paper-narwhal-comparison"><CitationBlock source="Danezis et al. — Narwhal and Tusk · arXiv v4" citeKey={4} href="https://arxiv.org/abs/2105.11827v4">
        <p><strong>문제</strong> 거래를 안정적으로 전달하는 과정과 순서 결정 과정을 분리해 BFT에서 자료 전달이 늦어지는 문제를 줄인다.</p>
        <p><strong>기여</strong> 인과관계에 따라 이력을 저장하는 Narwhal과 이를 HotStuff·Tusk의 순서 결정 과정에 연결하는 구조를 제시한다.</p>
        <p><strong>전제와 범위</strong> 논문의 참가자 인증 방식, 작업 노드 배치, 전송할 자료와 광역 네트워크(WAN) 평가 조건을 따른다.</p>
        <p><strong>한계</strong> 논문의 TPS가 다른 장비·거래·프로토콜의 처리량 상한을 뜻하지는 않는다. 자료 보관 인증서가 있어도 거래 실행까지 확정된 것은 아니다.</p>
      </CitationBlock></div>
    </section>

    <section id="use-cases" className="scroll-mt-24 space-y-6">
        <p className="text-sm font-semibold text-primary">04 · 선택</p>
        <h2 className="mt-2 text-2xl font-bold">합의 방식을 고르기 전에 어떤 조건을 정해야 할까?</h2>
      <ConsensusSelectionFlowViz />
      <p>
        조직이 검증자와 키 교체를 관리하고 결정이 충돌할 때의 비용이 크다면, 고정 명부를 쓰는 BFT에서 한 번에 장애가 날 수 있는 범위와 감수할 수 있는 정지 시간을 먼저 적는다. 누구나 참여하는 원장에서는 한 사람이 여러 신원으로 얻는 영향력을 어떤 자원으로 제한하는지, 그 자원이 얼마나 집중됐는지부터 확인한다.
      </p>
      <p>
        큰 거래 자료를 전달하는 데 오래 걸린다면 DAG를 쓰거나 자료 전달을 분리하는 방식을 검토할 수 있다. 전파 경로를 분리해도 순서 결정과 실행, 저장에서 생긴 병목이 저절로 사라지지는 않는다.
      </p>
      <p>
        비교할 때는 실행 파일, 참가자 명부, 키와 첫 블록을 고정한다. 거래의 바이트 수와 요청이 들어온 시각을 맞추고 통신 장애가 생기는 시점과 기간도 모든 후보에 똑같이 적용한다.
      </p>
      <p>
        정상 부하의 기록 외에도 서로 다른 내용을 보낸 경우, 메시지가 빠진 경우, 네트워크가 소수와 다수로 나뉜 경우를 본다. 리더가 꺼지거나 오래된 기록이 도착하거나 노드가 재시작했을 때도 확인한다. 먼저 충돌하는 결정이 0건인지, 모든 정상 노드의 상태 해시가 같은지 확인한다. 이 조건을 통과한 후보만 사용자 대기 시간 p99, 초당 유효 바이트 수, 노드별 통신량, CPU·메모리 사용량, 밀린 요청과 복구 시간으로 비교한다.
      </p>
      <p>
        여기서는 각 방식의 완료 근거를 구분하고 같은 조건에서 무엇을 시험할지 정한다. 특정 프로토콜의 채택을 권하지 않는다. 각 프로토콜의 잠금과 정족수, DAG의 순서를 정하는 과정, 표본 조사 상태는 연결된 글에서 요청 하나를 따라가며 살펴본다.
      </p>
    </section>
  </article>;
}
