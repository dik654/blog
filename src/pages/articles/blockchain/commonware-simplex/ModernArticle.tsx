import ShortExplainer from "@/components/viz/ShortExplainer";
import { KIND, CERT, SYNC, REF, QUIZ, BACK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import CommonwareSimplexLocator, { CommonwareSimplexMapReturn } from "./CommonwareSimplexLocator";
import { codeRefs } from "./codeRefs";
import { commonwareSimplexTree } from "./fileTrees";
import {
  QuorumIntersectionViz,
  SimplexFailureViz,
  SimplexFinalizationViz,
} from "./viz/ModernCommonwareSimplexViz";
import ConflictingQuorumViz from "./viz/ConflictingQuorumViz";
import CrashRecoveryViz from "./viz/CrashRecoveryViz";

const digest = "hash(encode(Random(42)))";

export default function ModernCommonwareSimplexArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <header>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">같은 블록에 지지표 세 장을 모은 뒤 언제 확정할 수 있을까?</h2>
        </header>
        <SimplexFinalizationViz />

        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">
          앞서 전체 구조를 살펴볼 때 애플리케이션은 <code>Random(42)</code> 원문을 인덱서에 보관하고 블록을 가리키는 해시 <code>{digest}</code>를 Simplex에 넘겼다. 이번에는 검증자 네 명 가운데 최대 한 명이 규칙을 어길 수 있다고 가정한다. <code>n=4, f=1</code>일 때 검증자들이 같은 해시에 어떤 표를 내고 어디에 기록하는지 따라가 보자.
        </p>

        <p className="text-lg leading-8">
          <strong>서로 다른 검증자 세 명이 지지표(notarize)를 내면 지지 증서(notarization)가 생긴다.</strong> 각 검증자는 자기 애플리케이션에 판정(certification)을 요청한다. 결과로 true를 받아야 확정표(finalize)를 낼 수 있다. 서로 다른 검증자의 확정표가 세 장 모여야 확정 증서(finalization)가 된다.
        </p>
        <p>
          Commonware Simplex v2026.9.0에서 블록을 확정하는 기본 절차와 두 가지 실패 상황을 코드로 확인한다. 배포 방식과 최적화 기법 전반은 비교하지 않는다. Stable leader, optimistic validation, forced inclusion, speculative finality는 여기서 다루지 않는다.
        </p>
        <CommonwareSimplexLocator />
        <ContentBoundary article="commonware-primitives-simplex-storage" />
      </section>

      <section id="certificate-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold"><span id="component-boundary" className="block scroll-mt-20">지지표와 건너뛰기 표, 확정표는 따로 센다</span></h2>
        <ShortExplainer spec={KIND} />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Simplex의 세 가지 표와 각 표를 모아 만든 증서">
          {([
            ["NOTARIZE", "블록 해시 지지", "세 표 → notarization"],
            ["NULLIFY", "현재 구간(term) 건너뛰기", "세 표 → nullification"],
            ["FINALIZE", "블록 해시 확정", "세 표 → finalization"],
          ] as const).map(([name, meaning, output], index) => (
            <div key={name} className={`min-w-0 bg-background p-4 ${index === 2 ? "ring-2 ring-inset ring-primary" : ""}`}>
              <span className={`font-mono text-[10px] font-black ${index === 2 ? "text-primary" : "text-muted-foreground"}`}>{name}</span>
              <strong className="mt-2 block break-keep text-sm">{meaning}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{output}</p>
            </div>
          ))}
        </div>
        <p>
          Batcher는 참여자 수를 바탕으로 <code>N3f1</code> 규칙에 따라 정족수를 계산해 검증기에 넘긴다. 검증을 마친 같은 종류의 표가 정족수만큼 모이면 해당 증서를 만든다. 건너뛰기 표(nullify) 세 장으로는 현재 구간을 건너뛸 수만 있다. 블록을 확정하려면 확정표를 따로 모아야 한다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="정족수 계산 코드" onClick={() => sidebar.open("batcher-quorum", codeRefs["batcher-quorum"])} />
          <CodeViewButton label="증서 조립 코드" onClick={() => sidebar.open("certificate-assembly", codeRefs["certificate-assembly"])} />
        </div>
      </section>

      <section id="quorum" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">검증자 네 명 중 세 명이 서명해야 하는 이유</h2>
        <QuorumIntersectionViz />

        <ExplainedFormula
          question="n=4, f=1이면 왜 증서마다 서로 다른 세 명의 서명이 필요할까?"
          idea={<>네 명 중에서 3명씩 두 집단을 고르면 최소 두 명이 양쪽에 속한다. 규칙을 어길 수 있는 비잔틴 검증자는 최대 한 명이므로 양쪽에 속하는 사람 가운데 적어도 한 명은 규칙을 지킨다.</>}
          formula={String.raw`\begin{aligned}q&=2f+1=3\\|Q_1\cap Q_2|&\ge 2q-n=2\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}q=2f+1=3\\|Q_1\cap Q_2|\\[-2pt]\ge 2q-n=2\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}q&=\underbrace{2f+1}_{\text{certificate quorum}}=3\\|Q_1\cap Q_2|&\ge\underbrace{2q-n}_{\text{교집합 하한}}=2\end{aligned}`}
          operations={[
            { expression: String.raw`q=2f+1`, annotation: ["f=1이면 지지·건너뛰기·확정 증서마다", "서로 다른 3명이 서명해야 한다."] },
            { expression: String.raw`2q-n`, annotation: ["두 집단의 인원수를 더하면 6명이다.", "검증자는 4명뿐이므로 최소 2명이 겹친다."] },
            { expression: String.raw`2-f`, annotation: ["겹치는 2명에서 비잔틴 검증자 최대 1명을 빼도", "규칙을 지키는 검증자가 최소 1명 남는다."] },
          ]}
          terms={[
            { symbol: "n", name: "participants", description: "같은 에포크에 참여하는 고정된 검증자 수다." },
            { symbol: "f", name: "fault bound", description: "비잔틴 검증자가 몇 명까지 있을 수 있는지 정한 상한이다." },
            { symbol: "q", name: "quorum", description: "증서 하나를 만드는 데 필요한 서로 다른 서명자 수다." },
            { symbol: "Q₁,Q₂", name: "two signer sets", description: "에포크와 라운드, 표의 종류가 같은 두 증서 후보의 서명자 집합이다." },
          ]}
          assumptions={[
            "인증을 마친 n=3f+1명의 검증자로 위원회를 고정한다.",
            "같은 사람의 중복 서명과 에포크, 라운드, 표의 종류가 다른 서명은 제외한다.",
            "규칙을 지키는 검증자는 같은 단계에서 서로 충돌하는 두 표를 내지 않는다.",
            "서명자가 겹친다고 해서 원문을 보관했거나 애플리케이션이 블록을 실행했다고 볼 수는 없다.",
          ]}
          interpretation="n=4, f=1이면 q=3이다. 세 명씩 두 집단을 고르면 적어도 두 명이 겹친다. 그중 한 명 이상이 규칙을 지키므로 같은 단계에서 서로 충돌하는 증서를 둘 다 만들 수 없다."
        />
        <ConflictingQuorumViz />
      </section>

      <section id="certification" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">지지 증서를 받은 검증자는 각자 판정을 요청한다</h2>
        <ShortExplainer spec={CERT} />

        <p>
          지지 증서를 받은 투표 담당자(Voter)는 <code>automaton.certify(round, payload)</code>를 호출해 제안을 보낸다. 위원회 소속 검증자들은 각자 자기 애플리케이션의 상태 기계(automaton)에서 같은 라운드와 블록 해시를 판정한다. 중앙 서버가 한 번에 판정해 주는 절차는 없다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-label="지지 증서를 받은 검증자가 자기 애플리케이션에 판정을 요청하고 확정표를 만들기까지">
          <div className="min-w-0 bg-background p-3"><span className="text-[9px] font-bold text-muted-foreground">NETWORK CERT</span><strong className="mt-2 block text-xs">Notarization</strong></div>
          <div className="hidden items-center bg-background px-1 text-primary sm:flex" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-3 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">LOCAL APP</span><strong className="mt-2 block text-xs">certify(round, digest)</strong></div>
          <div className="hidden items-center bg-background px-1 text-primary sm:flex" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-3"><span className="text-[9px] font-bold text-muted-foreground">LOCAL VOTE GATE</span><strong className="mt-2 block text-xs">true를 받아야 확정표 가능</strong></div>
        </div>
        <p>
          <code>construct_finalize</code>는 먼저 해당 검증자가 확정표나 건너뛰기 표를 이미 보냈는지 확인한다. 둘 다 보내지 않았고 제안자가 같은 라운드에 서로 다른 제안을 내지 않았어야 한다. 여기에 지지 증서와 애플리케이션의 승인까지 있어야 확정표를 만든다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="판정 요청 코드" onClick={() => sidebar.open("certification-request", codeRefs["certification-request"])} />
          <CodeViewButton label="확정표 생성 조건 코드" onClick={() => sidebar.open("finalize-gate", codeRefs["finalize-gate"])} />
        </div>
      </section>

      <section id="journal" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">표를 보내기 전에 판정과 표를 저널에 기록한다</h2>
        <ShortExplainer spec={SYNC} />

        <p>
          애플리케이션이 승인해도 투표 담당자는 바로 표를 보내지 않는다. 처리 과정을 한 번 돌 때마다 새로 얻은 판정 결과와 표를 <code>sync_journal()</code>로 저널에 반영한다. 재시작해도 기록이 남는 상태에서 <code>notify()</code>를 호출해 알린다.
        </p>
        <div className="not-prose grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-px bg-border p-px text-center text-[10px] sm:text-xs">
          <div className="min-w-0 bg-background px-2 py-3"><strong className="block text-primary">1</strong>각자 판정 수신</div>
          <div className="flex items-center bg-background px-1 text-primary" aria-hidden>→</div>
          <div className="min-w-0 bg-background px-2 py-3 ring-2 ring-inset ring-primary"><strong className="block text-primary">2</strong>journal sync</div>
          <div className="flex items-center bg-background px-1 text-primary" aria-hidden>→</div>
          <div className="min-w-0 bg-background px-2 py-3"><strong className="block text-primary">3</strong>표와 보고 전파</div>
        </div>
        <p>
          이 저널을 보면 검증자 한 명이 어떤 결과를 저장했는지 알 수 있다. 위원회 전체의 확정 여부는 확정 증서로 확인한다. 네트워크에 확정표가 보이더라도 애플리케이션이 상태 변경을 마쳤는지, 클라이언트가 성공 응답을 받았는지는 따로 확인해야 한다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="저널 기록 후 전파 코드" onClick={() => sidebar.open("durable-broadcast", codeRefs["durable-broadcast"])} />
        </div>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold"><span id="release" className="block scroll-mt-20">거절과 응답 오류를 구분해 복구한다</span></h2>
        <SimplexFailureViz />

        <p>
          애플리케이션이 실제로 <code>false</code>를 반환하거나 제한 시간이 지나면 검증자는 현재 구간을 건너뛰자는 표를 낸다. 서로 다른 검증자 세 명이 이 표를 내면 건너뛰기 증서(nullification)가 된다. 다음 구간의 시작점은 일반적으로 <code>next_term_start(v)</code>로 구한다.
        </p>
        <CrashRecoveryViz />
        <p>
          판정 결과를 보내는 채널이 끊겨 <code>RecvError</code>가 발생해도 코드는 이를 <code>false</code>로 기록하지 않는다. 코드 주석에 따르면 제안이나 검증에 실패했을 때는 제한 시간이 지나면 건너뛰기 절차를 밟을 수 있다. 반면 판정 단계에서 현재 뷰를 벗어나려면 지지 증서와 판정 결과가 모두 필요하다. 일시적인 오류를 거절로 굳히면 합의가 멈출 수 있다. 재시작하면 저널에 남은 결과를 읽어 상태를 복원하고, 기록이 없으면 다시 판정을 요청한다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="오류와 거절 처리 코드" onClick={() => sidebar.open("certification-error", codeRefs["certification-error"])} />
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">코드가 보장하는 범위와 예시의 가정</h2>
        <ShortExplainer spec={REF} />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div id="paper-commonware-simplex">
            <CitationBlock source="Commonware Simplex module docs · v2026.9.0" citeKey={1} type="code" href="https://docs.rs/commonware-consensus/2026.9.0/commonware_consensus/simplex/index.html">
              <p><strong>공개 규약</strong>은 지지표와 건너뛰기 표, 확정표가 애플리케이션의 판정과 어떻게 맞물리는지 설명한다. 최초 상태(genesis)부터 구간이 진행하는 방식과 중단 뒤의 복구 절차도 담고 있다.</p>
              <p><strong>전제</strong>는 참여자를 인증한 n=3f+1 위원회, 같은 입력에 같은 판정을 내리는 애플리케이션, 해당 릴리스의 설정이다.</p>
              <p><strong>한계</strong>가 있다. 모든 네트워크에서 걸리는 시간이 일정하다고 보장하지 않는다. 블록을 확정해도 애플리케이션이 상태 변경을 마쳤는지는 별도로 확인해야 한다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-simplex-source">
            <CitationBlock source="Commonware monorepo · v2026.9.0 · d476a236" citeKey={2} type="code" href="https://github.com/commonwarexyz/monorepo/tree/d476a2361ce6840d2b9d0aa6fb30a924429046d4/consensus/src/simplex">
              <p><strong>구현</strong>에서 N3f1 정족수와 증서 조립, certify 요청과 확정표 생성 조건을 확인했다. 알림에 앞서 저널을 기록하는 순서와 RecvError 처리도 살폈다.</p>
              <p><strong>버전</strong>은 2026-10-30에 고정한 공개 구현의 태그와 커밋을 따른다.</p>
              <p><strong>다른 버전</strong>에서도 API와 최적화 방식이 같다고 단정할 수 없다. 이 구현을 근거로 실제 배포 성능이 더 좋다고 말할 수도 없다.</p>
            </CitationBlock>
          </div>
        </div>
        <p>
          예시의 블록 <code>Random(42)</code>, 검증자 D의 지연, A·B·C의 판정 결과 <code>certify=true</code>는 한 블록을 끝까지 따라가려고 둔 가정이다. 프로토콜이 정한 고정 입력이나 실제 측정값으로 해석해서는 안 된다.
        </p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">지지 증서를 받은 뒤의 절차를 짚어 보자</h2>
        <ShortExplainer spec={QUIZ} />

        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>지지 증서를 받은 즉시 블록을 확정할 수 없는 이유는 무엇일까? <strong>각 검증자가 자기 애플리케이션의 승인을 받아야 한다. 확정표도 따로 정족수만큼 모아야 한다.</strong></li>
          <li>같은 제안을 왜 여러 곳에서 판정할까? <strong>검증자마다 자기 상태 기계에 같은 라운드와 제안 내용을 보내 판정을 요청하기 때문이다.</strong></li>
          <li><code>RecvError</code>를 <code>false</code>로 처리하면 왜 문제가 될까? <strong>일시적인 통신 오류가 영구 거절로 남으면 현재 뷰를 벗어나는 데 필요한 판정 결과를 얻지 못해 합의가 멈출 수 있다.</strong></li>
          <li>확정 증서가 생긴 뒤에도 무엇을 따로 확인해야 할까? <strong>애플리케이션의 상태 변경, 외부 저장 성공, 클라이언트의 성공 응답을 각각 확인해야 한다.</strong></li>
        </ol>
        <p className="text-sm text-muted-foreground">
          <Link to="/cs/blockchain/commonware-broadcast#overview" className="font-bold text-primary hover:underline">Commonware buffered broadcast</Link> 편에서는 한 노드가 요청을 접수한 시점과 상대 노드가 내용을 검증해 받은 시점을 구분한다.
        </p>
      </section>

      <section id="return-map" className="space-y-5 scroll-mt-20 border-y border-border py-6">
        <h2 className="break-keep text-2xl font-bold">지지 증서와 확정 증서 사이에 남는 기록을 확인한다</h2>
        <ShortExplainer spec={BACK} />

        <CommonwareSimplexMapReturn />
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ commonware: commonwareSimplexTree }}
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
