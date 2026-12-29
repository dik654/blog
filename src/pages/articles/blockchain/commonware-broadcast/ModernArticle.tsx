import ShortExplainer from "@/components/viz/ShortExplainer";
import { JOIN, ENGINE, SOURCE, ASK, BACK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import CommonwareBroadcastLocator, { CommonwareBroadcastMapReturn } from "./CommonwareBroadcastLocator";
import { codeRefs } from "./codeRefs";
import { commonwareBroadcastTree } from "./fileTrees";
import {
  BroadcastBoundaryViz,
  BroadcastCacheViz,
  BroadcastFlowViz,
} from "./viz/ModernCommonwareBroadcastViz";
import CacheLifecycleViz from "./viz/CacheLifecycleViz";

export default function ModernCommonwareBroadcastArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <header>
          <p className="text-xs font-bold text-primary">Commonware의 메시지 전파</p>
          <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">
            Alice의 요청이 접수된 뒤 Bob은 언제 같은 항목을 받을까?
          </h2>
        </header>
        <BroadcastFlowViz />

        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">
          Alice가 Bob에게 설명자(descriptor) 하나를 보낸다고 하자. 그 바이트에서 구한 요약값을 여기서는 <code>d7</code>이라고 부른다. Bob은 <code>d7</code>을 미리 구독해 둔다. 이제 Alice가 같은 설명자를 전파하면 요청이 접수되고 네트워크로 전송된다. 그다음 Bob이 메시지를 해석하고 대기 중인 구독자가 응답을 받는 과정, 캐시에 항목이 남는 조건까지 이 요약값으로 따라간다.
        </p>

        <p className="text-lg leading-8">
          <strong>Broadcaster가 수락했다는 응답(Feedback)은 Alice의 노드가 요청을 처리한다는 뜻이다. Bob 쪽에서 <code>subscribe(d7)</code>이 성공하면 그 프로세스가 정해진 자료형의 항목을 받았음을 확인할 수 있다.</strong> 그사이 엔진이 대기열에서 요청을 꺼내 전송하고 Bob 쪽에서 받아 해석해야 한다.
        </p>
        <p>
          Commonware <code>v2026.9.0</code>의 버퍼를 이용한 전파(buffered broadcast)를 다룬다. 전체 순서와 최종 확정은 Simplex 같은 합의 계층이 맡는다. 장애 뒤 복구할 수 있는 저장 상태는 저장 계층이 맡는다. <code>subscribe</code> 반환값에는 발신자가 따로 들어 있지 않다. 발신 권한을 확인해야 한다면 메시지의 서명이나 별도의 앱 정보가 필요하다.
        </p>
        <CommonwareBroadcastLocator />
        <ContentBoundary article="commonware-buffered-broadcast" />
      </section>

      <section id="broadcast-subscribe" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Feedback으로는 Alice의 노드가 요청을 접수했는지 알 수 있다</h2>
        <ShortExplainer spec={JOIN} />

        <p>
          <code>Broadcaster::broadcast</code>는 수신자 목록과 <code>Codec</code> 메시지를 받아 즉시 <code>Feedback</code>을 반환한다. 트레이트 문서에 따르면 이 값으로 알 수 있는 것은 자기 노드가 전파 요청을 받아들였는지까지다. 수신자가 메시지를 받았는지는 알 수 없다.
        </p>
        <p>
          <code>Feedback::Ok</code>는 설정한 용량 안에서 요청을 받아들였다는 뜻이다. <code>Backoff</code>는 용량을 넘었어도 초과분 처리 규칙에 따라 요청을 보관했다는 뜻이다. 그래서 두 경우 모두 <code>accepted()</code>가 참이다. <code>Closed</code>일 때만 요청을 받을 곳이 닫혀 더 처리할 수 없다. Backoff는 자기 노드의 부하를 알려 준다. 원격 수신이 실패했다는 뜻은 아니다.
        </p>
        <p>
          Bob의 <code>subscribe(d7)</code>은 캐시에 d7이 있으면 바로 응답한다. 없으면 한 번만 응답할 통로를 대기 목록에 남긴다. <code>get(d7)</code>은 지금 캐시를 한 번만 조회하고 <code>Some(item)</code> 또는 <code>None</code>으로 끝난다. 현재 있는 값만 확인하려면 get을, 이후에 도착할 때까지 기다리려면 subscribe를 쓴다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Feedback과 Broadcaster 코드" onClick={() => sidebar.open("broadcast-contract", codeRefs["broadcast-contract"])} />
          <CodeViewButton label="수신함의 subscribe와 get 코드" onClick={() => sidebar.open("buffered-ingress", codeRefs["buffered-ingress"])} />
        </div>
      </section>

      <section id="engine-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">엔진은 한 반복문에서 세 종류의 입력을 처리한다</h2>
        <ShortExplainer spec={ENGINE} />

        <p>
          엔진은 연결 상대 목록의 최신 변경 사항과 로컬 수신함 명령, 네트워크 수신을 <code>select_loop!</code> 하나에서 처리한다. Alice의 Broadcast 명령을 꺼내면 자기 메시지를 캐시 처리 경로에 먼저 넣고 <code>send_ref</code>로 네트워크 전송을 시도한다. 이 함수는 Bob의 앱이 확인 응답을 보낼 때까지 기다리지 않는다.
        </p>
        <p>
          Bob 쪽은 상대 노드와 프레임 정보를 받은 뒤 <code>Codec</code>으로 메시지를 해석한다. 해석에 실패하면 해당 프레임을 Invalid로 기록하고 다음 이벤트로 넘어간다. 성공하면 메시지에서 요약값을 다시 계산한다. 같은 요약값을 기다리던 구독자가 있으면 <code>Arc&lt;Message&gt;</code>를 보내 응답한다.
        </p>
        <p>
          구독자가 받은 항목은 자료형이 정해져 있지만 발신자의 공개키가 함께 오지는 않는다. 엔진은 수신할 때 확인한 상대 정보를 캐시에 보관할 수 있는지 판단할 때 쓴다. 따라서 “d7을 받았다”와 “업무상 허용된 Alice가 보냈다”를 같은 사실로 기록하면 안 된다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="엔진의 이벤트 반복문 코드" onClick={() => sidebar.open("buffered-engine", codeRefs["buffered-engine"])} />
        </div>
      </section>

      <section id="cache-eligibility" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">구독자가 응답을 받아도 캐시에 항목이 남지 않을 수 있다</h2>
        <BroadcastCacheViz />

        <p>
          네트워크로 메시지가 오면 엔진은 같은 요약값으로 대기하던 구독자들을 먼저 꺼내 응답한다. 그러고 나서 발신자가 <code>latest.primary</code>에 있는지 검사한다. 이 집합 밖의 노드가 보낸 항목도 이미 기다리던 구독자에게는 전달되지만 캐시에는 남지 않는다.
        </p>
        <p>
          캐시에 기록할 수 있는 상대마다 양끝에서 값을 넣고 뺄 수 있는 큐(deque)가 있다. 최신 요약값을 <code>deque_size</code>개까지 보관한다. 노드 전체가 쓰는 <code>items</code> 맵에는 요약값마다 원문 하나만 둔다. 그 요약값을 참조하는 상대의 큐가 몇 개인지 <code>counts</code>에 기록한다.
        </p>

        <ExplainedFormula
          question="여러 큐가 참조하는 d7은 언제 캐시에서 빠질까?"
          idea={<>보관이 허용된 상대 중 d7을 큐에 둔 곳이 몇 곳인지 센다. 한 곳에서 d7이 밀려나도 다른 곳에서 참조하면 원문을 유지한다. 마지막 참조가 없어질 때만 지운다.</>}
          formula={String.raw`c(d)=\sum_{p\in P_{primary}}\mathbf 1[d\in Q_p],\qquad d\in Items\iff c(d)>0`}
          mobileFormula={String.raw`\begin{gathered}c(d)\\=\sum_{p\in P_{primary}}\mathbf 1[d\in Q_p],\\\qquad d\in Items\\\iff c(d)>0\end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}c(d)=\sum_{p\in P_{primary}}\underbrace{\mathbf 1[d\in Q_p]}_{\text{peer deque에 있으면 1}},\\\qquad \underbrace{d\in Items\iff c(d)>0}_{\text{참조가 남아야 보존}}\end{gathered}`}
          operations={[
            { expression: String.raw`\sum_{p\in P_{primary}}`, annotation: ["최신 primary 집합이 캐시 보관을 허용한", "모든 상대 노드를 센다."] },
            { expression: String.raw`\mathbf 1[d\in Q_p]`, annotation: ["A와 B의 큐에 d7이 있으면", "각각 1씩 가리키므로 참조 수는 2다."] },
            { expression: String.raw`d\in Items\iff c(d)>0`, annotation: ["A에서 빠져도 참조 수가 1이라 유지하고", "B에서도 빠져 0이 되면 제거한다."] },
          ]}
          terms={[
            { symbol: "P_{primary}", name: "cache-eligible peers", description: "상대 노드 정보를 제공하는 쪽의 latest.primary에 속하는 집합이다." },
            { symbol: "Q_p", name: "peer digest deque", description: "상대 노드 p가 보낸 최신 요약값을 deque_size개까지 보관한다." },
            { symbol: "c(d)", name: "digest reference count", description: "캐시 보관이 허용된 큐 중 요약값 d를 참조하는 큐의 수다." },
            { symbol: "Items", name: "shared item map", description: "요약값마다 Arc로 공유하는 메시지 하나를 두는 노드 내부 캐시다." },
          ]}
          assumptions={[
            "한 상대의 큐에 같은 요약값은 하나만 있다.",
            "중복해서 받은 요약값은 큐의 맨 앞으로 옮긴다. 참조 수는 늘지 않는다.",
            "최신 primary 집합의 갱신과 큐에서 오래된 값을 밀어내는 일은 같은 엔진의 반복문에서 처리한다.",
            "캐시 참조 수로는 수신자 정족수나 영구 사본 수, 합의 투표수를 알 수 없다.",
          ]}
          interpretation="A와 B가 d7을 참조하면 참조 수는 2다. A에서 d7이 밀려나도 참조가 1개 남아 항목은 유지된다. B에서도 빠져 0이 되면 counts와 items에서 함께 제거한다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="구독자 응답과 캐시 코드" onClick={() => sidebar.open("buffered-cache", codeRefs["buffered-cache"])} />
        </div>
      </section>

      <section id="release" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어디까지 처리했는지 확인하면 실패 원인이 보인다</h2>
        <BroadcastBoundaryViz />

        <p>
          <code>Closed</code>는 로컬 요청을 받을 곳이 닫힌 상태다. <code>Backoff</code>는 용량을 넘겼지만 정해진 규칙에 따라 요청을 보관한 상태다. 네트워크 수신기 자체에 오류가 나면 엔진의 반복문이 끝날 수 있다. 한 프레임의 해석 오류라면 그 프레임만 버리고 계속한다. 구독자가 응답을 받을 통로를 버리면 대기 항목도 정리 대상이 된다.
        </p>
        <CacheLifecycleViz />
        <p>
          구독자가 항목을 받아도 캐시에는 남지 않을 수 있다. 발신자가 latest.primary 밖이면 대기 중인 구독자는 응답을 받지만 캐시 삽입 결과는 <code>Ineligible</code>이다. 같은 상대가 보낸 중복 요약값은 큐의 앞으로 옮긴다. 상대가 primary 집합에서 빠지면 그 상대의 참조를 모두 줄인다.
        </p>
        <p>
          이 패키지는 Bob의 원격 확인 응답이나 전체 순서, 디스크 기록과 앱 동작의 성공을 보장하지 않는다. 재시도와 제한 시간 정책을 정하려면 로컬 Feedback과 구독 완료 여부, 앱의 작업 ID를 따로 기록해야 한다. 여기서 다룬 내용은 현재 API에서 확인할 수 있는 실패 지점이다. 제품 채택이나 운영 절차는 별도 문제다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">이 버전의 코드에서 무엇을 확인했을까?</h2>
        <ShortExplainer spec={SOURCE} />

        <div className="not-prose grid gap-px bg-border p-px lg:grid-cols-3">
          <div id="paper-commonware-broadcaster-v2026">
            <CitationBlock source="Commonware Broadcaster trait · v2026.9.0" citeKey={1} type="code" href="https://docs.rs/commonware-broadcast/2026.9.0/commonware_broadcast/trait.Broadcaster.html">
              <p><strong>확인한 것:</strong> Codec 메시지와 수신자 목록을 받은 뒤 로컬 Feedback으로 어디까지 확인할 수 있는지 살폈다.</p>
              <p><strong>말하지 않는 것:</strong> 수신자가 메시지를 받았는지, 전체 순서와 저장 내구성, 앱의 승인은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-mailbox-v2026">
            <CitationBlock source="Commonware buffered module · v2026.9.0" citeKey={2} type="code" href="https://docs.rs/commonware-broadcast/2026.9.0/commonware_broadcast/buffered/index.html">
              <p><strong>확인한 것:</strong> 요약값을 이용한 subscribe와 get, 상대별 용량이 정해진 큐와 최신 primary 집합의 보관 자격, 공유 항목 캐시를 확인했다.</p>
              <p><strong>말하지 않는 것:</strong> 캐시에 남은 항목만으로 발신 권한이나 정족수 충족, 영구 보관을 입증할 수 없다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-engine-v2026">
            <CitationBlock source="Commonware broadcast source · v2026.9.0 · d476a236" citeKey={3} type="code" href="https://github.com/commonwarexyz/monorepo/tree/d476a2361ce6840d2b9d0aa6fb30a924429046d4/broadcast/src">
              <p><strong>확인한 것:</strong> 수신함과 엔진의 이벤트 반복문, 대기 중인 구독자 알림과 보관 자격, 참조 수에 따른 제거 절차를 확인했다.</p>
              <p><strong>범위:</strong> 2026-10-30에 고정한 태그와 커밋의 공개 구현을 다룬다.</p>
            </CitationBlock>
          </div>
        </div>
        <p>
          설명자와 <code>d7</code>, Alice와 Bob은 한 경로를 따라가기 위한 예시다. 이전 글에서 썼던 <code>Response=Vec&lt;Peer&gt;</code> 예시는 지금의 Broadcaster API와 맞지 않아 사용하지 않는다. Ordered broadcast와 DSMR, ZODA도 현재의 buffered broadcast와 한 처리 과정으로 묶지 않는다.
        </p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">전파 과정을 다시 짚는 네 가지 질문</h2>
        <ShortExplainer spec={ASK} />

        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li><code>Feedback::Ok</code>를 받아도 Bob의 수신을 확신할 수 없는 이유는 무엇일까? <strong>Ok는 Alice의 수신함이 용량 안에서 요청을 받았다는 뜻이다. 엔진이 전송하고 상대가 받아 해석한 뒤 Bob 쪽 대기 요청에 응답해야 한다.</strong></li>
          <li><code>subscribe(d7)</code>과 <code>get(d7)</code>의 차이는 무엇일까? <strong>subscribe는 캐시에 있으면 바로 받고 없으면 도착할 때까지 기다린다. get은 현재 캐시를 한 번만 확인하고 끝난다.</strong></li>
          <li>primary 밖에서 보낸 d7이 대기 중인 구독자에게 도착해도 캐시에 남지 않을 수 있는 이유는 무엇일까? <strong>구독자에게 먼저 응답하고 latest.primary에 속하는지 검사한다. 집합 밖의 상대가 보냈다면 캐시 삽입은 Ineligible로 끝난다.</strong></li>
          <li>A와 B의 큐에 모두 d7이 있을 때 A에서 d7을 빼도 원문을 유지하는 이유는 무엇일까? <strong>참조 수가 2에서 1로 줄어도 B가 여전히 유효한 참조를 갖고 있기 때문이다.</strong></li>
        </ol>
        <p className="text-sm text-muted-foreground">
          <Link to="/cs/blockchain/commonware-storage#overview" className="font-bold text-primary hover:underline">Commonware Storage</Link> 편에서는 앱이 만든 변경 사항이 후보 루트에 들어간 뒤 조회할 수 있는 상태와 장애 뒤에도 복구할 수 있는 상태로 바뀌는 과정을 살펴본다.
        </p>
      </section>

      <section id="return-map" className="space-y-5 scroll-mt-20 border-y border-border py-6">
        <h2 className="break-keep text-2xl font-bold">한 항목의 접수와 수신, 보관을 따로 확인한다</h2>
        <ShortExplainer spec={BACK} />

        <CommonwareBroadcastMapReturn />
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ commonware: commonwareBroadcastTree }}
        projectMetas={{
          commonware: {
            id: "commonware",
            label: "Commonware v2026.9.0 · Rust",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </article>
  );
}
