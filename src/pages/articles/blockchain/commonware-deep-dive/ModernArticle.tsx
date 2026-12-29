import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, OWNER, PROPOSE, FINAL, FAIL, SCOPE, CHECK, BACK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { commonwareTree } from "./fileTrees";
import CommonwareOverviewLocator, { CommonwareOverviewMapReturn } from "./CommonwareOverviewLocator";
import CommonwareOverviewFlowViz from "./viz/ModernCommonwareOverviewViz";
import BridgeWiringViz from "./viz/BridgeWiringViz";
import VerifyBranchViz from "./viz/VerifyBranchViz";

const owners = [
  ["Runtime Context", "작업과 자원의 수명", "하위 실행 환경과 연결, 난수 공급원을 만들고 실행 주체별로 범위를 나눈다."],
  ["Application actor", "블록 원문과 유효성", "블록을 만들고 해시한다. 인덱서에서 원문을 읽어 유효한지 판단한 뒤 true나 false를 반환한다."],
  ["Indexer", "블록·인증서 조회", "PutBlock과 GetBlock, PutFinalization 요청에 각각 응답한다."],
  ["Simplex", "요약값의 순서와 최종 확정", "애플리케이션이 건넨 요약값을 제안에 담는다."],
  ["Authenticated P2P", "합의 메시지 전달", "인증된 노드 사이에서 투표와 인증서, 자료 요청 처리기(resolver)의 메시지를 전달한다."],
] as const;

const failures = [
  ["PutBlock → Success(false)", "블록 보관 확인 실패", "Simplex에 제안할 요약값을 넘기지 않음"],
  ["GetBlock → Success(false)", "요약값에 해당하는 원문 없음", "애플리케이션이 검증 결과로 false를 반환"],
  ["인덱서와 통신 중 전송 또는 수신 실패", "외부 보관 서비스 연결", "예제는 expect에서 중단하며 별도 복구 정책이 없음"],
  ["PutFinalization → Success(false)", "인증서 기록 확인 실패", "예제는 false를 기록하고 재시도하거나 보상하지 않음"],
  ["Simplex에서 최종 확정", "합의 순서 확정", "앱 상태 반영이나 클라이언트 요청 성공은 별도 확인"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <header>
          <p className="text-xs font-bold text-primary">Commonware의 브리지 예제</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">블록 원문과 요약값, 최종 확정 기록은 어디에서 만날까?</h2>
        </header>
        <CommonwareOverviewFlowViz />
        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">
          분산 시스템에 필요한 일을 한 프레임워크가 모두 맡으면 시작은 쉽지만 합의나 통신, 저장 방식을 바꿀 때 각 기능이 어디까지 책임지는지 모호해질 수 있다. Commonware에서는 여러 기본 부품을 조립한다. 이때 누가 블록 원문을 보관하고 누가 요약값에 합의할까? 원문과 합의가 연결된 사실을 무엇으로 확인할 수 있을까?
        </p>
        <p className="text-lg leading-8">
          Commonware v2026.9.0의 브리지(bridge) 예제에서는 <strong>애플리케이션이 인덱서에 블록 원문을 먼저 보내고 Success(true)를 받아야 요약값을 Simplex에 넘긴다.</strong> 검증할 때는 이 요약값으로 원문을 다시 읽는다. 최종 확정 인증서도 별도 요청으로 인덱서에 저장한다. 합의 엔진이 블록 원문과 저장 상태까지 자동으로 관리하지는 않는다.
        </p>
        <p>
          여기서는 Commonware의 수많은 패키지 중 실행 환경(Runtime)과 애플리케이션(Application), 인덱서(Indexer), Simplex와 인증 P2P가 만나는 브리지 경로 하나를 살핀다. Simplex 내부의 투표와 인증서는 <Link to="/cs/blockchain/commonware-simplex#overview">Simplex 편</Link>에서 자세히 다룬다.
        </p>
        <CommonwareOverviewLocator />
        <ContentBoundary article="commonware-primitives-simplex-storage" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">숫자 42가 든 블록 하나</h2>
        <ShortExplainer spec={CASE} />

        <p>
          애플리케이션이 임의의 숫자를 담는 분기를 선택했고 그 값이 42였다고 하자. 42는 설명을 위해 가정한 수다. 실제 코드에서는 실행 환경(Runtime Context)의 난수 공급원에서 값을 얻는다. 애플리케이션은 <code>Random(42)</code>를 인코딩하고 그 바이트 배열의 해시를 계산한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="예시로 든 Random 블록과 실제 코드 필드의 관계">
          <div className="min-w-0 bg-background p-4">
            <span className="font-mono text-[9px] font-black text-muted-foreground">블록 원문</span>
            <strong className="mt-2 block break-keep text-sm">Random(42)</strong>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">인덱서가 보관하고 GetBlock 요청에 돌려주는 원문이다.</p>
          </div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary">
            <span className="font-mono text-[9px] font-black text-primary">PAYLOAD</span>
            <strong className="mt-2 block break-keep text-sm">hash(encode(Random(42)))</strong>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">Simplex가 제안에 넣는 고정 길이 요약값(digest)이다.</p>
          </div>
          <div className="min-w-0 bg-background p-4">
            <span className="font-mono text-[9px] font-black text-muted-foreground">FINALIZATION</span>
            <strong className="mt-2 block break-keep text-sm">요약값을 가리키는 인증서</strong>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">Simplex가 만들고 애플리케이션의 보고 처리기(reporter)가 받는다.</p>
          </div>
        </div>
        <p>
          이 세 가지를 모두 “블록”이라고 부르면 어디까지 처리했는지 알기 어렵다. 원문이 있는지, 요약값이 제안에 들어갔는지, 인증서가 생겼는지는 서로 다른 시점에 확인한다.
        </p>
      </section>

      <section id="owners" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">다섯 구성 요소가 각각 어떤 상태를 관리할까?</h2>
        <ShortExplainer spec={OWNER} />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-3" aria-label="Commonware 브리지 예제에서 구성 요소가 관리하는 상태">
          {owners.map(([name, role, detail], index) => (
            <div key={name} className={`min-w-0 bg-background p-4 ${index === 1 ? "ring-2 ring-inset ring-primary" : ""}`}>
              <span className={`text-[9px] font-bold ${index === 1 ? "text-primary" : "text-muted-foreground"}`}>{name}</span>
              <strong className="mt-2 block break-keep text-sm leading-6">{role}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          여기서 “조립한다”는 말은 한 실행 주체가 모든 상태를 맡는다는 뜻이 아니다. Runtime Context가 실행 자원을 제공한다. 애플리케이션은 메시지 수신함(mailbox)으로 Simplex가 요구하는 propose·verify·report 인터페이스를 구현한다. 인덱서는 별도 스트림으로 연결하며 인증 P2P는 합의 메시지만 전달한다.
        </p>
      </section>

      <section id="assembly" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 실행 환경에서 애플리케이션과 합의 엔진을 연결한다</h2>
        <BridgeWiringViz />

        <p>
          검증자는 인덱서에 먼저 연결한 뒤 인증 P2P 네트워크를 만든다. 채널 0에는 투표, 1에는 인증서, 2에는 자료 요청 처리기의 메시지를 등록한다. 애플리케이션을 만들 때 받은 수신함 하나를 Simplex 설정의 <code>automaton</code>과 <code>relay</code>, <code>reporter</code> 세 자리에 넣는다.
        </p>
        <p>
          같은 수신함으로 들어온 요청도 세 역할이 다르다. propose는 새 요약값을 내주고 verify는 요약값에 해당하는 블록을 확인한다. report는 공증(notarization)이나 최종 확정(finalization) 같은 합의 활동을 애플리케이션에 알린다. 하위 실행 환경에서 각 주체가 쓰는 이름 공간과 수명을 구분한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="브리지 연결 코드" onClick={() => sidebar.open("bridge-wiring", codeRefs["bridge-wiring"])} />
        </div>
      </section>

      <section id="proposal" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록 원문을 보관한 뒤에만 요약값을 넘긴다</h2>
        <ShortExplainer spec={PROPOSE} />

        <p>
          애플리케이션은 <code>Random(42)</code>를 인코딩해 요약값을 계산한다. 그 값을 Simplex에 넘기기 전에 <code>PutBlock</code>에 네트워크 식별 정보와 블록 원문을 담아 인덱서로 보낸 뒤 응답을 해석한다.
        </p>
        <div className="not-prose grid grid-cols-1 gap-px bg-border p-px md:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-label="PutBlock 응답을 확인한 뒤 요약값을 합의 단계로 넘기는 순서">
          <div className="min-w-0 bg-background p-3"><span className="text-[9px] font-bold text-muted-foreground">APPLICATION</span><strong className="mt-2 block break-keep text-xs leading-5">PutBlock(Random(42))</strong></div>
          <div className="flex items-center justify-center bg-background px-1 text-primary" aria-hidden><span className="rotate-90 md:rotate-0">→</span></div>
          <div className="min-w-0 bg-background p-3 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">INDEXER</span><strong className="mt-2 block break-keep text-xs leading-5">Success(true)</strong></div>
          <div className="flex items-center justify-center bg-background px-1 text-primary" aria-hidden><span className="rotate-90 md:rotate-0">→</span></div>
          <div className="min-w-0 bg-background p-3"><span className="text-[9px] font-bold text-muted-foreground">SIMPLEX</span><strong className="mt-2 block break-keep text-xs leading-5">요약값 수신</strong></div>
        </div>
        <p>
          응답으로 <code>Success(false)</code>를 받으면 <code>continue</code>를 실행해 이번 제안을 끝낸다. 따라서 이 예제에서 Simplex가 요약값을 받았다면 앞에서 애플리케이션이 PutBlock에 대한 true 응답을 확인했다는 뜻이다. 그 응답이 디스크 기록을 어디까지 보장하는지는 인덱서의 구현과 계약을 따로 확인해야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Propose·PutBlock 코드" onClick={() => sidebar.open("bridge-propose", codeRefs["bridge-propose"])} />
        </div>
      </section>

      <section id="verification" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">요약값으로 블록을 다시 읽어 유효성을 확인한다</h2>
        <VerifyBranchViz />

        <p>
          다른 검증자가 받는 제안에는 요약값만 있다. 애플리케이션은 검증(verify) 단계에서 인덱서에 <code>GetBlock(digest)</code>를 보내 원문을 찾는다. 원문이 없으면 false를, <code>Random</code> 블록을 찾으면 true를 반환한다.
        </p>
        <p>
          Bridge 블록에는 다른 네트워크의 최종 확정 인증서가 들어 있다. 이 경우 블록을 찾았다고 곧바로 true를 반환하지 않는다. 다른 네트워크가 쓰는 방식으로 인증서를 검증해 그 결과를 반환한다. 요약값으로 블록을 조회하고 나서도 애플리케이션이 유효성을 따져야 하는 이유다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="GetBlock·검증 코드" onClick={() => sidebar.open("bridge-verify-report", codeRefs["bridge-verify-report"])} />
        </div>
      </section>

      <section id="finalization" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">최종 확정 인증서는 따로 기록한다</h2>
        <ShortExplainer spec={FINAL} />

        <p>
          Simplex가 제안에 담긴 요약값을 최종 확정하면 reporter 역할을 하는 애플리케이션 수신함에 <code>Activity::Finalization</code>이 도착한다. 애플리케이션은 인증서를 <code>PutFinalization</code>으로 인덱서에 보내고 <code>Success</code> 응답을 해석한다.
        </p>
        <p>
          이 인증서는 위원회가 해당 요약값을 확정했다는 합의의 증거다. 브리지 예제에는 Alice와 Bob의 잔액을 바꾸거나 애플리케이션의 상태 루트를 확정하는 코드가 없다. 따라서 최종 확정만으로는 앱이 상태를 반영했거나 클라이언트 요청이 성공했다고 판단할 수 없다.
        </p>
        <p>
          예제에서는 <code>Success(false)</code>를 기록할 뿐 재시도나 재조정, 보상 절차를 구현하지 않는다. 그래서 “Finalization이 생김”과 “외부 indexer가 certificate를 보관했다고 확인함”을 따로 관찰해야 한다.
        </p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어느 요청에서 처리가 멈췄을까?</h2>
        <ShortExplainer spec={FAIL} />

        <ResponsiveVizTable
          className="not-prose"
          columns={["관찰값", "확인한 실패", "다음 동작 또는 한계"]}
          rows={failures}
          desktopMinWidthClassName="min-w-[760px]"
          firstColumnClassName="font-mono text-xs text-primary"
        />
        <p>
          이 예제만으로 장애 복구 방식을 설계하거나 제품 채택 여부를 결정할 수는 없다. 운영 전에 인덱서가 응답하기까지 어느 수준으로 저장하는지 따로 시험해야 한다. 스트림 재연결과 제안 재시도, 인증서 기록 재조정, 키 보관과 버전 이전도 마찬가지다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 코드에서 어디까지 확인할 수 있을까?</h2>
        <ShortExplainer spec={SCOPE} />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <a id="paper-commonware-runtime" href="https://github.com/commonwarexyz/monorepo/tree/d476a2361ce6840d2b9d0aa6fb30a924429046d4" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · 공식 코드</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Commonware v2026.9.0 · d476a236</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">공개한 기본 부품 목록과 안정성 단계, 지원 플랫폼과 브리지 예제 코드를 이 버전에서 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 해당 릴리스의 저장소와 코드 동작을 다룬다. 조립을 마친 애플리케이션의 안전성과 성능을 보장하지 않는다.</p>
          </a>
          <a id="paper-commonware-bridge" href="https://github.com/commonwarexyz/monorepo/tree/d476a2361ce6840d2b9d0aa6fb30a924429046d4/examples/bridge" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · ALPHA EXAMPLE</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Bridge validator·Application actor</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">실행 환경과 인증 P2P, Simplex와 애플리케이션, 인덱서가 어디에서 연결되고 어떤 메시지를 주고받는지 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 공식 README는 모든 예제를 ALPHA로 분류하고 운영 환경에 직접 쓰지 말라고 밝힌다.</p>
          </a>
        </div>
        <p>
          Commonware는 actor·broadcast·codec·consensus·cryptography·P2P·runtime·storage 등 여러 기본 부품을 제공한다. 한 앱에 이들을 모두 배치할 필요는 없다. 부품별 안정성 단계와 실제 연결은 릴리스마다 확인해야 한다. v2026.9.0에서 ALPHA는 호환성을 깨는 변경이 생길 수 있고 버전 이전 경로가 없을 수도 있다는 뜻이다. 모든 예제도 ALPHA로 분류된다.
        </p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">저장과 검증, 확정을 구분하는 세 가지 질문</h2>
        <ShortExplainer spec={CHECK} />

        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>왜 <code>hash(encode(Random(42)))</code>를 계산한 직후에는 Simplex에 보내지 않을까? <strong>PutBlock의 Success(true)를 먼저 받아야 블록 원문을 다시 조회할 경로가 있음을 확인할 수 있다.</strong></li>
          <li><code>GetBlock</code>이 원문을 돌려주면 블록은 모두 유효할까? <strong>Random 블록이면 true를 반환한다. Bridge 블록이면 그 안에 든 외부 네트워크의 최종 확정 인증서를 따로 검증한다.</strong></li>
          <li>Simplex가 최종 확정을 마쳐도 왜 앱 상태가 바뀌었다고 할 수 없을까? <strong>예제는 요약값에 대한 인증서와 인덱서 기록만 다룬다. 별도 상태 전이와 상태 루트, 클라이언트의 성공 처리는 구현하지 않았다.</strong></li>
        </ol>
      </section>

      <section id="return-map" className="space-y-5 scroll-mt-20 border-y border-border py-6">
        <h2 className="break-keep text-2xl font-bold">인덱서에 남은 블록과 확정 기록을 대조한다</h2>
        <ShortExplainer spec={BACK} />

        <CommonwareOverviewMapReturn />
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ commonware: commonwareTree }}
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
