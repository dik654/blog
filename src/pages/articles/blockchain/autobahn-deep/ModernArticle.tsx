import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { AutobahnCommitViz, AutobahnLaneCutViz } from "./viz/ModernAutobahnViz";
import BacklogReleaseViz from "./viz/BacklogReleaseViz";
import CommitPathsViz from "./viz/CommitPathsViz";
import CommitWatermarkViz from "./viz/CommitWatermarkViz";
import EquivocationPoAViz from "./viz/EquivocationPoAViz";
import TimeoutRelayViz from "./viz/TimeoutRelayViz";

export default function ModernAutobahnArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3"><p className="text-sm font-semibold text-primary">거래를 차선별로 보내고 끝점을 합의한다</p><h2 className="break-keep text-3xl font-bold tracking-tight">Autobahn은 합의가 멈춘 동안 쌓인 거래를 어떻게 따라잡을까?</h2></header>
        <AutobahnLaneCutViz />

      <p className="text-lg font-semibold leading-8 text-foreground/90">합의가 멈춘 동안에도 각 복제본은 자기 차선에 거래 묶음을 계속 인증할 수 있다. 합의를 다시 시작하면 차선마다 최신 끝점만 담은 짧은 목록 하나를 결정한다.</p>
      <p>Alice가 Bob에게 보내는 거래를 A 차선의 두 번째 칸에 넣었다고 하자. 논문은 거래 묶음을 승객(passenger), 차선의 한 칸을 자동차(car)라고 부른다. 자동차에는 차선의 위치와 이전 자동차를 가리키는 참조, 실제 거래 묶음이 들어간다.</p>
      <p>서로 다른 복제본 <code>f+1</code>곳이 같은 자동차를 받았다는 표를 보내면 가용성 증명(Proof of Availability, PoA)이 생긴다. 각 차선은 다른 차선을 기다리지 않고 자란다. 네트워크가 잠시 불안정해도 전파가 가능한 차선은 데이터를 계속 퍼뜨릴 수 있다.</p>
      <p>합의가 다루는 대상은 각 차선에서 PoA를 얻은 최신 끝점을 모은 목록(cut)이다. 쌓인 거래 바이트를 합의 메시지에 다시 실을 필요가 없다. 각 노드는 이전 목록 뒤에 추가된 부분(suffix)을 가져와 같은 규칙으로 한 줄로 엮고 실행 단계로 넘긴다. 그래서 밀린 거래가 많아져도 합의 메시지의 크기는 늘어나지 않는다. 다만 빠진 원문을 받고 거래를 실행하는 시간은 여전히 필요하다.</p>

      <aside className="rounded-lg border border-primary/30 bg-primary/5 p-5 text-sm leading-6"><strong>세 가지 증거</strong> PoA는 데이터를 다시 받을 곳이 남았다는 증거다. 끝점 목록에 합의하면 각 차선에서 어느 위치까지 순서에 넣을지 정해진다. 실제 거래 원문을 모두 모으고 애플리케이션 상태를 바꾸는 일은 그 뒤에 따로 마쳐야 한다.</aside>
    </section>

    <section id="lanes-cut" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">01 · 자동차와 가용성 증명</p><h2 className="mt-2 break-keep text-2xl font-bold">PoA가 있는데도 왜 한 위치에 자동차가 두 대 생길 수 있을까?</h2></header>
        <EquivocationPoAViz />

      <p>논문은 복제본 <code>n=3f+1</code>개 중 최대 <code>f</code>개에서 비잔틴 장애가 일어날 수 있다고 가정한다. 자동차 하나의 PoA에는 같은 내용에 대해 서로 다른 복제본이 보낸 표 <code>f+1</code>개가 필요하다. 따라서 표를 보낸 복제본 중 적어도 한 곳은 정상이며 데이터를 다시 제공할 수 있다.</p>

      <p><code>n=4, f=1</code>이면 표 2개가 필요하고 정상 보유자는 적어도 1명이다. 비잔틴 장애가 생긴 차선 소유자가 같은 위치에 자동차 두 대를 제안하고 정상 복제본들이 각기 한 대씩에 표를 보내면 두 자동차가 모두 PoA를 얻을 수 있다. 그래서 PoA를 “갈라지지 않았다는 인증서”로 볼 수 없다. 나중에 합의를 거쳐 그 차선에서 쓸 끝점을 하나 정한다.</p>
      <ExplainedFormula question="자동차의 PoA에 서명한 정상 보유자는 최소 몇 명이고 무엇까지는 보장할 수 없을까?" idea={<>PoA에 서명한 f+1명 중 비잔틴 검증자는 최대 f명이므로 정상 보유자가 적어도 한 명 남는다. 데이터를 다시 요청할 곳을 찾을 수는 있어도 같은 위치에 자동차가 한 대뿐임을 증명할 수는 없다.</>} formula={String.raw`\begin{aligned}honest(PoA)&\ge |PoA|-f\\&=(f+1)-f=1\end{aligned}`}
      mobileFormula={String.raw`\begin{gathered}honest(PoA)\\\ge |PoA|-f\\=(f+1)-f=1\end{gathered}`}
      annotatedFormula={String.raw`\begin{aligned}honest(PoA)&\ge \underbrace{|PoA|-f}_{\text{서명자 중 최대 f명 Byzantine}}\\&=\underbrace{(f+1)-f=1}_{\text{honest holder 최소 1}}\end{aligned}`}
      operations={[
        { expression: String.raw`|PoA|-f`, annotation: ["서로 다른 복제본의 일치하는 표 수에서","비잔틴 검증자 최대 f명을 빼면","정상 투표자의 최소 인원이 나온다."] },
        { expression: String.raw`(f+1)-f=1`, annotation: ["자동차의 기준값 f+1을 대입하면 1이다.","n=4, f=1이면 2표 중 비잔틴 표는 최대 1개다.","같은 위치의 두 자동차가 모두 PoA를 얻을 수 있다."] },
      ]} terms={[{symbol:"PoA",name:"proof of availability",description:"같은 차선과 위치, 자동차의 요약값에 대해 서로 다른 복제본이 보낸 일치하는 표다."},{symbol:"f",name:"Byzantine bound",description:"n=3f+1 위원회가 허용하는 장애 복제본 수의 상한이다."},{symbol:"f+1",name:"car threshold",description:"논문의 데이터 계층에서 가용성을 전제할 때 요구하는 표 수다."},{symbol:"honest(PoA)",name:"honest holder lower bound",description:"PoA에 투표한 복제본 중 거래 묶음을 요청하면 응답할 수 있는 정상 복제본의 최소 수다."}]} assumptions={["비잔틴 장애를 일으킬 복제본은 처음부터 정해져 있다고 가정한다. 인증된 신뢰성 있는 통신 경로와 유효한 서명을 사용한다.","같은 차선과 위치, 요약값을 가리키는 표만 모으고 중복 서명자는 제외한다.","정상 투표자는 프로토콜에서 요구한 자동차 데이터를 보관한다고 가정한다.","PoA는 전체 순서나 한 위치에서의 유일성, 영구 보관 또는 애플리케이션 실행을 증명하지 않는다."]} interpretation="n=4, f=1이면 PoA의 두 표 중 비잔틴 투표자의 표는 많아야 한 개라 정상 보유자가 적어도 한 명 남는다. 그러나 비잔틴 투표자 B와 정상 투표자 H1이 자동차 x에, B와 정상 투표자 H2가 자동차 y에 투표하면 x와 y 모두 PoA를 얻을 수 있다." />
      <CommitWatermarkViz />
      <p>끝점 목록 <code>[2,2,2,3]</code>은 네 차선에서 선택한 인증된 끝점의 위치를 차례로 담는다. 이전에 확정한 목록이 <code>[1,1,1,1]</code>이었다면 새로 처리할 뒷부분은 A2, B2, C2, D2·D3이다.</p>
      <p>각 노드는 요약값과 부모 연결을 따라 빠진 자동차를 병렬로 받는다. 차선과 위치에 따라 정해진 규칙(zipper)으로 이들을 한 줄로 엮는다. 뒤의 목록에 어느 차선의 더 낮은 위치가 섞여도 그 차선에서 마지막으로 확정한 위치까지는 다시 출력하지 않는다.</p>
      <div id="paper-autobahn-lanes"><CitationBlock source="Autobahn paper §5.1 — Lanes and Cars" citeKey={1} href="https://arxiv.org/pdf/2401.10369"><p><strong>문제:</strong> 합의와 별개로 데이터를 퍼뜨리면서 긴 차선 이력을 작은 끝점 참조로 나타내야 한다.</p><p><strong>기여:</strong> 부모를 순서대로 잇는 방식과 f+1표의 PoA, 인증한 끝점과 미리 제안하는 끝점, 진행을 막지 않는 동기화의 전제를 정의했다.</p><p><strong>전제:</strong> 논문의 인증된 신뢰성 있는 통신 경로와 유효한 요약값 및 서명을 가정하며 차선과 위치에 따른 투표 규칙을 쓴다.</p><p><strong>근거 범위:</strong> Autobahn의 데이터 계층과 가용성 증명의 의미를 다룬다.</p><p><strong>말하지 않는 것:</strong> PoA는 신뢰성 있는 브로드캐스트에서 모순된 두 값을 전달하지 않는다는 보장을 주지 않는다. 전체 순서와 영구 보관, 실행 성공도 별도 문제다.</p></CitationBlock></div>
    </section>

    <section id="commit-recovery" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">02 · 준비, 확정, 주 노드 교체</p><h2 className="mt-2 break-keep text-2xl font-bold">빠른 확정과 느린 확정은 왜 서로 다른 증거를 남길까?</h2></header>
        <CommitPathsViz />

      <p>일반 뷰에서 주 노드가 끝점 목록을 제안하면 준비 표(Prep-Vote) <code>2f+1</code>개로 PrepareQC를 만든다. 느린 경로에서는 이 증거를 Confirm 메시지로 알린 뒤 확인 응답(Confirm-Ack) <code>2f+1</code>개를 모아 CommitQC를 만든다. 여러 정상 노드가 PrepareQC를 저장하므로 주 노드가 바뀌어도 결정 후보를 복구할 수 있다.</p>
      <p>복제본 <code>n</code>개가 모두 준비 표를 보내면 빠른 경로로 들어가 Confirm 단계를 생략한다. <code>n=4, f=1</code>이면 PrepareQC에는 준비 표 3개가 필요하다. 느린 CommitQC에는 확인 응답 3개, 빠른 CommitQC에는 준비 표 4개가 필요하다. 이 증거를 모두 <code>ready=true</code>로만 기록하면 다음 뷰가 무엇을 반드시 이어받아야 하는지 알 수 없다.</p>
      <AutobahnCommitViz />
      <TimeoutRelayViz />
      <p>진행이 멈추면 먼저 시간 초과 메시지(Timeout) <code>f+1</code>개를 모은다. 그중 적어도 하나는 정상 복제본이 보낸 것이므로 다른 복제본도 같은 뷰의 Timeout을 퍼뜨린다. <code>2f+1</code>개가 모이면 시간 초과 인증서(Timeout Certificate, TC)가 생기고 이를 근거로 다음 뷰를 연다.</p>
      <p>새 주 노드는 TC에서 가장 높은 PrepareQC를 찾고 <code>f+1</code>개 보고에 반복해서 나타난 제안 중 가장 높은 것도 찾는다. 둘을 비교해 논문이 정한 우선순위로 안전한 후보를 고른다. 특정 타임아웃 값이나 BLS 서명은 프로토콜의 필수 전제가 아니므로 실제 배포에서 따로 정하고 측정해야 한다.</p>
      <div id="paper-autobahn-consensus"><CitationBlock source="Autobahn paper §5.2–5.4 — Cut consensus and view change" citeKey={2} href="https://arxiv.org/pdf/2401.10369"><p><strong>문제:</strong> 밀린 거래를 가리키는 끝점 목록을 빠르게 합의해 확정하고, 뷰를 바꿀 때 빠른 경로와 느린 경로의 증거를 모두 보존해야 한다.</p><p><strong>기여:</strong> 준비와 확인(Prepare/Confirm), 모든 노드가 참여하는 빠른 확정, TC를 통한 복구, 차선을 항상 같은 순서로 엮는 규칙과 병렬 합의 자리를 정의했다.</p><p><strong>전제:</strong> 논문이 각 정족수에 정한 정확한 적용 범위와 차선 이력 동기화, 동시에 진행하는 합의 수를 제한하는 정책을 따른다.</p><p><strong>근거 범위:</strong> Autobahn의 끝점 목록 합의와 뷰 변경, 처리 알고리즘과 정확성 증명을 다룬다.</p><p><strong>말하지 않는 것:</strong> 끝점 목록을 확정해도 원문 동기화와 실행이 끝나지 않았을 수 있다. 어떤 부하에서나 밀린 작업의 여파가 사라진다는 뜻도 아니다.</p></CitationBlock></div>
    </section>

    <section id="release" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">03 · 통신 지연과 회복</p><h2 className="mt-2 break-keep text-2xl font-bold">끝점 목록 하나로 따라잡는데도 왜 복구 시간은 0초가 아닐까?</h2></header>
        <BacklogReleaseViz />

      <p>합의가 3초 동안 멈췄고 네 차선마다 자동차가 20개씩 늘었다고 하자. 통신을 회복한 뒤 끝점 목록 하나로 새로 쌓인 자동차 80개를 한꺼번에 가리킬 수 있다. 합의 메시지가 자동차 80개에 비례해 커지지는 않는다.</p>
      <p>느린 노드는 자신에게 빠진 차선의 뒷부분을 받아야 한다. 해시와 부모 연결을 확인하고 정해진 순서대로 실행해야 한다. 들어오는 부하가 네트워크와 디스크, 실행기의 처리 용량을 넘으면 밀린 거래가 계속 쌓인다. 끝점 목록을 빨리 확정했어도 밀린 작업의 여파가 모두 사라진 것은 아니다.</p>
      <p>안전성을 확인하려면 네트워크 속도와 무관하게 충돌하는 끝점 목록이나 출력 순서가 없는지 본다. 진행성과 회복을 검사할 때는 논문이 말하는 좋은 구간에서 주 노드가 정상이고 부하가 처리 용량보다 낮을 때 목록이 다시 확정되고 밀린 거래가 줄어드는지 본다. 통신이 끊겨 처리가 멈출 수는 있어도 서로 다른 결과를 확정해서는 안 된다. 메시지 전달 시간의 상한이 회복된 뒤에도 계속 확정하지 못하면 진행성에 문제가 있다.</p>
      <p>출시 전에 한 차선의 같은 위치에 PoA 두 개가 생기거나 빠른 경로의 후보가 나온 직후 주 노드가 바뀌는 경우를 재현한다. 이전보다 낮은 위치가 포함된 목록과 여러 합의 자리(slot)가 함께 움직이는 경우도 시험한다. 차선마다 확정한 위치까지는 제외한다. 자리 순서와 뒷부분을 엮는 규칙, 중복 제거를 적용한 뒤 정상 노드들의 상태 요약값이 일치하는지 확인한다.</p>
      <p>고객에게 성공을 알릴 때는 끝점 목록 인증서와 함께 원문 해시 검증, 거래의 순서 확정, 애플리케이션 상태 변경 영수증까지 확인해야 한다. 실패하면 아직 확정하지 않은 로컬 제안과 캐시만 되돌린다.</p>
      <div id="paper-autobahn"><CitationBlock source="Autobahn: Seamless high speed BFT" citeKey={3} href="https://arxiv.org/abs/2401.10369"><p><strong>문제:</strong> 부분 동기 환경에서 짧은 통신 장애 뒤 기존 BFT에 남는 지연과 DAG 기반 BFT가 통신이 안정된 구간에서 보이는 지연을 함께 줄여야 한다.</p><p><strong>기여:</strong> 연결된 차선과 자동차의 f+1표 PoA, 인증한 끝점을 담은 목록, 뷰를 이용해 지연을 줄인 합의를 결합했다.</p><p><strong>전제:</strong> 인증된 복제본 n=3f+1대에서 비잔틴 장애를 일으킬 복제본이 고정돼 있다고 가정한다. 안전성에는 동기성이 필요 없지만 진행성에는 통신 상태가 좋은 구간이 필요하다.</p><p><strong>근거 범위:</strong> Autobahn 프로토콜과 정확성 및 원활한 복구의 정의, 논문에서 시행한 평가에 한정한다.</p><p><strong>말하지 않는 것:</strong> 예전의 특정 타임아웃 값이나 BLS, 초당 처리량(TPS) 수치와 다른 배포 환경의 속도 개선을 보편적인 값으로 주장하지 않는다.</p></CitationBlock></div>
      <h3 className="text-xl font-semibold">이 글만으로 확인할 10가지</h3><p>기초 6문제는 차선과 자동차, 승객, PoA와 끝점, 정상 보유자 하한, 목록 뒤의 새 구간, 느린 경로와 빠른 경로의 기준, 시간 초과 중계와 TC, 목록 확정과 실행의 차이를 다룬다. 심화 4문제에서는 같은 위치의 두 PoA와 빠른 경로의 뷰 복구를 시험한다. 위치가 낮아져도 중복 출력하지 않는지, 통신 장애 뒤 밀린 거래를 어떻게 처리하는지도 검증한다.</p>
    </section>
  </article>;
}
