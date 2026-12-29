import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { NarwhalBatchTraceViz, NarwhalFailureViz, NarwhalStateViz, NarwhalVerificationPseudocodeViz } from "./viz/ModernNarwhalViz";
import ParentQuorumDagViz from "./viz/ParentQuorumDagViz";

function BoundaryNote({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-muted-foreground">{children}</div>
    </div>
  );
}

export default function ModernNarwhalArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Narwhal 상세</p>
          <h2 className="text-3xl font-bold tracking-tight">원문을 다시 보내지 않고도 나중에 찾을 수 있음을 어떻게 증명할까?</h2>
        </header>
        <NarwhalBatchTraceViz />

        <p className="text-lg leading-8 text-foreground/90">
          <a className="font-semibold text-primary underline-offset-4 hover:underline" href="/cs/blockchain/dag-consensus#narwhal">앞선 DAG 합의 지도</a>에서 거래 T1이 인증을 거쳐 실행 순서를 얻고 처리되는 과정을 살펴봤다. 이번에는 데이터를 인증하는 구간에 집중한다. 검증자 A·B·C·D와 거래 묶음 d7을 따라가며 작업자(worker)가 저장을 확인하는 일과 대표(primary)가 투표하는 일을 왜 나누는지 알아본다.
        </p>
        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>원문을 찾는 근거</strong> Narwhal은 먼저 여러 작업자에게 거래 원문을 맡긴다. 그 위치와 부모를 적은 작은 헤더가 별도 투표에서 정족수를 채우면 나중에 원문을 되찾을 근거가 생긴다.
        </aside>



        <p>
          Narwhal에서는 거래 원문이 오가는 경로와 합의에 쓰는 작은 메타데이터의 경로를 나눈다. 작업자는 거래 묶음의 바이트를 저장하고 전파한다. 대표는 <code>(batch digest, worker id)</code> 쌍과 이전 라운드의 인증서를 헤더에 담는다. 충분한 검증자가 같은 헤더를 확인하고 투표하면 그 헤더를 인증하는 증서가 생긴다.
        </p>
        <p>
          인증서는 “d7을 나중에 다시 가져올 정상 보관자가 남아 있다”는 근거다. d7이 몇 번째로 실행될지, 거래가 유효한지, Bob의 잔액이 바뀌었는지는 알 수 없다. 순서는 Bullshark 같은 별도 합의가 정한다. 상태를 바꾸는 일은 애플리케이션 실행기가 맡는다.
        </p>
      </section>

      <section id="worker-header" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">01 · 바이트와 헤더</p>
          <h2 className="text-2xl font-bold">작업자는 d7을 보관하고 대표는 그 위치를 기록한다</h2>
        </header>
        <NarwhalVerificationPseudocodeViz />

        <div className="grid gap-4 md:grid-cols-2">
          <BoundaryNote title="작업자가 저장을 확인하는 과정">
            <p>작업자는 T1이 든 묶음 d7을 해시하고 저장한다. 같은 번호의 다른 작업자들에게 원문을 보낸다. 저장을 확인한 쪽의 투표권이 정족수를 채우면 자기 쪽 대표에게 <code>(d7, worker 0)</code>을 보낸다.</p>
          </BoundaryNote>
          <BoundaryNote title="대표가 헤더를 만드는 과정">
            <p>대표는 시기(epoch)와 라운드, 작성자, 원문의 위치와 직전 라운드의 부모를 헤더 H8에 적고 서명한다. H8에는 d7 원문을 넣지 않는다. 대신 d7을 찾고 검증할 식별 정보를 담는다.</p>
          </BoundaryNote>
        </div>

        <p>
          보관된 구현의 <code>Processor</code>는 거래 묶음 원문을 해시해 저장한 뒤 요약값을 내보낸다. <code>QuorumWaiter</code>는 응답한 동료 작업자들의 투표권에 자기 투표권을 더해 위원회의 정족수를 채운 뒤에야 묶음을 다음 단계로 넘긴다. 따라서 대표가 요약값을 받았다면 “로컬 파일 생성”보다 더 많은 일을 확인한 셈이다. 그래도 아직 대표들의 헤더 투표에서 정족수를 얻은 것은 아니다.
        </p>



        <div id="paper-narwhal-worker-e67">
          <CitationBlock
            source="MystenLabs/narwhal commit e67f915 — worker quorum_waiter.rs"
            citeKey={1}
            type="code"
            href="https://github.com/MystenLabs/narwhal/blob/e67f91530e6bd4ef7808e42f548f07e58764ec5b/worker/src/quorum_waiter.rs"
          >
            <p><strong>문제:</strong> 한 작업자가 만든 묶음을 다른 검증자들의 작업자도 보관해야 한다. 저장 확인이 충분히 모이기 전에 대표에게 넘겨서는 안 된다.</p>
            <p><strong>구현:</strong> 묶음을 전파한 뒤 각 응답자의 지분을 더해 <code>committee.quorum_threshold()</code>에 이르면 묶음을 다음 채널로 전달한다.</p>
            <p><strong>근거 범위:</strong> 보관 처리된 저장소의 커밋 e67f915에서 작업자들이 전파하고 저장을 확인하는 경로를 살폈다.</p>
            <p><strong>말하지 않는 것:</strong> 이 저장 확인만으로는 대표들의 헤더 인증이나 전체 순서, 영구 보관을 보장할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="certificate-dag" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">02 · 투표와 인증서</p>
          <h2 className="text-2xl font-bold">같은 H8에 서로 다른 검증자의 유효한 표가 모여야 DAG의 꼭짓점이 된다</h2>
        </header>
        <ParentQuorumDagViz />



        <p>
          H8을 받은 대표는 작성자의 서명과 시기부터 확인한다. 작성자가 위원회 구성원인지, 원문을 찾을 작업자 번호가 유효한지, 직전 라운드의 부모들이 정족수만큼 투표권을 갖췄는지도 살핀다. 자기 쪽 작업자에게 <code>(d7, worker 0)</code>이 실제로 있는지 확인한다. 부모나 원문이 빠졌다면 헤더 처리를 멈추고 자료를 가져온다.
        </p>

        <ExplainedFormula
          question="인증서에 서명한 2f+1명 중 정상 보관자는 최소 몇 명일까?"
          idea={<>비잔틴 검증자는 최대 f명이다. 정족수 q=2f+1에서 f명을 전부 빼도 정상 검증자가 f+1명 남는다.</>}
          formula={String.raw`q-f=(2f+1)-f=f+1`}
          annotatedFormula={String.raw`\underbrace{q}_{\text{서명 정족수}}-\underbrace{f}_{\text{장애 상한}}=\underbrace{f+1}_{\text{정상 하한}}`}
          operations={[
            { expression: String.raw`q=2f+1`, annotation: ["인증서에 필요한 정족수", "n=4, f=1이면 q=3", "A·B·C의 서로 다른 투표"] },
            { expression: String.raw`q-f`, annotation: ["최악에는 f명이 바이트를 숨길 수 있음", "그 f명을 모두 제외", "정상 보관자 f+1명은 남음"] },
          ]}
          terms={[
            { symbol: "q", name: "인증서 정족수", description: "같은 유효한 헤더에 투표한 검증자들의 투표권을 중복 없이 더한 값이다." },
            { symbol: "f", name: "비잔틴 장애 한도", description: "악의적으로 행동하거나 임의로 고장 날 수 있는 검증자의 투표권을 프로토콜이 어디까지 허용하는지 나타낸다." },
          ]}
          assumptions={[
            "n=3f+1이고 인증서의 정족수는 q=2f+1인 논문 모델을 따른다.",
            "정상 검증자는 헤더를 검증하고 해당 묶음을 보관한 뒤에만 투표한다.",
            "검증자별로 가중치가 다른 위원회에서는 각자의 투표권을 기준으로 똑같이 계산한다.",
            "정상 보관자가 존재해도 즉시 원문을 받는 일이나 영구 보관, 전체 순서까지 보장되지는 않는다.",
          ]}
          interpretation="n=4, f=1이면 서명자 A·B·C 중 한 명이 비잔틴 검증자여도 정상 보관자가 두 명 남는다. D는 이들 중 응답할 수 있는 곳에서 d7을 받아 요약값을 검증할 수 있다."
        />

        <p>
          고정한 구현에서 투표자는 헤더 식별자와 라운드, 시기와 원작성자(origin)를 함께 해시한 값에 서명한다. 인증서에는 H8 전체와 서명자 비트맵, 집계 서명이 들어간다. 같은 서명자는 한 번만 센다. 같은 작성자가 같은 라운드에 보낸 다른 헤더에 이미 투표했다면 두 번째 투표를 거부한다.
        </p>

        <div id="paper-narwhal-tusk">
          <CitationBlock source="Narwhal and Tusk v4" citeKey={2} href="https://arxiv.org/abs/2105.11827v4">
            <p><strong>문제:</strong> 순서를 정하는 리더의 대역폭과 가용성에 거래 전파가 제약받지 않도록 두 작업을 나눠야 한다.</p>
            <p><strong>기여:</strong> 작업자 수를 늘려 확장하는 구조와 서명 2f+1개로 만드는 가용성 인증서, 이전 라운드의 인증서를 참조해 인과관계를 나타내는 DAG를 제시했다.</p>
            <p><strong>전제:</strong> 인증된 위원회에 검증자가 n=3f+1명이고 비잔틴 장애가 최대 f개라고 가정한다. 논문의 네트워크와 저장 모델을 따른다.</p>
            <p><strong>근거 범위:</strong> Narwhal/Tusk v4에서 프로토콜을 구성하고 안전성을 설명하는 원리를 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 논문 수치를 현재 Sui의 고정 성능이나 다른 장비의 성능으로 볼 수는 없다.</p>
          </CitationBlock>
        </div>

        <div id="paper-narwhal-types-e67">
          <CitationBlock
            source="MystenLabs/narwhal commit e67f915 — primary types"
            citeKey={3}
            type="code"
            href="https://github.com/MystenLabs/narwhal/blob/e67f91530e6bd4ef7808e42f548f07e58764ec5b/types/src/primary.rs"
          >
            <p><strong>문제:</strong> Header와 Vote, Certificate에서 무엇에 서명하고 어느 위원회가 검증하는지 코드로 확인해야 한다.</p>
            <p><strong>구현:</strong> Header는 작성자와 라운드, 시기와 원문 위치, 부모 참조를 하나의 요약값으로 묶는다. Certificate는 중복을 제거한 서명자 비트맵과 집계 서명을 검증한다.</p>
            <p><strong>근거 범위:</strong> 고정한 커밋의 메시지 구조와 검증 함수를 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 이 자료로 현재 유지보수 중인 Sui 합의 코드나 애플리케이션의 실행 정확성까지 설명할 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">03 · 누락과 상태 경계</p>
          <h2 className="text-2xl font-bold">자료가 빠지면 투표를 멈추고 원문과 부모를 검증해 다시 처리한다</h2>
        </header>
        <NarwhalFailureViz />



        <p>
          고정한 구현의 <code>Synchronizer</code>는 헤더가 가리키는 부모 인증서와 원문 위치를 로컬 저장소에서 확인한다. 요약값만 보지 않고 <code>(digest, worker id)</code> 쌍을 검사하는 이유가 있다. 작업자 번호를 거짓으로 적은 헤더에 투표하면 나중에 다른 노드가 존재하지 않는 곳으로 계속 요청을 보낼 수 있다.
        </p>
        <p>
          자료가 없으면 실패로 단정하거나 추측으로 투표하지 않는다. 다른 대표에게서 빠진 부모를 받고 작업자에게서 빠진 원문을 가져와 같은 헤더를 다시 처리한다. 받은 바이트의 해시가 d7과 다르면 버린다. 다른 경로에서도 검증할 수 있는 원문을 찾지 못하면 인증 이후 단계로 넘어가지 않는다.
        </p>

        <div id="paper-narwhal-sync-e67">
          <CitationBlock
            source="MystenLabs/narwhal commit e67f915 — primary synchronizer"
            citeKey={4}
            type="code"
            href="https://github.com/MystenLabs/narwhal/blob/e67f91530e6bd4ef7808e42f548f07e58764ec5b/primary/src/synchronizer.rs"
          >
            <p><strong>문제:</strong> 헤더가 먼저 오고 부모 인증서나 묶음의 바이트가 늦게 와도 검증을 마치기 전에 투표해서는 안 된다.</p>
            <p><strong>구현:</strong> 빠진 부모와 <code>(BatchDigest, WorkerId)</code> 쌍이 가리키는 원문을 따로 찾는다. 대기 처리기(waiter)에 동기화를 요청한 뒤 처리를 재개한다.</p>
            <p><strong>근거 범위:</strong> 보관 처리된 커밋 e67f915에서 대표 쪽의 동기화 경로를 살폈다.</p>
            <p><strong>말하지 않는 것:</strong> 네트워크 지연이 어떻든 원문을 가져올 시각이나 영구 보관을 보장한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>

        <NarwhalStateViz />

        <p>
          d7 수신과 작업자 저장 정족수 충족, H8 인증은 각각 다른 증거로 확인한다. 별도의 합의로 d7의 순서가 정해졌는지, 애플리케이션이 이를 실행했는지도 따로 살핀다. 외부 API가 “완료”라고 답하려면 서비스가 약속한 마지막 상태의 영수증을 확인해야 한다. Cert(H8)만 보고 Bob의 잔액이 바뀌었다고 알리면 데이터를 가져올 수 있다는 사실을 실행 성공으로 오인한 셈이다.
        </p>
      </section>
    </article>
  );
}
