import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, ROLES, BUILDER_API, VALIDATION, SELECTION, FAILURE_BOUNDARY, PRIVATE_ORDERFLOW, EVIDENCE, SELF_CHECK } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { rethMevTree, rbuilderTree } from "./fileTree";
import RethMevLocator, { RethMevMapReturn } from "./RethMevLocator";
import BlindedCommitViz from "./viz/BlindedCommitViz";
import RethMevFlowViz from "./viz/RethMevFlowViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">Reth가 만든 블록과 외부에서 온 제안은 어디서 만날까?</h2>
        <RethMevFlowViz />
        <p className="text-lg leading-8">
          <Label>A</Label>한 번의 블록 제안에 주어진 시간을 슬롯이라고 한다. 같은 슬롯에 두 곳에서 후보를 준비한다. 합의 클라이언트가 요청하면 실행 클라이언트인 Reth가 노드 안에서 거래를 묶는다. 이렇게 만든 실행 본문을 페이로드라고 한다. 외부 빌더는 따로 페이로드를 만들어 중계자(relay)에게 제안을 보낸다.
        </p>
        <RethMevLocator />
        <p>
          제안자 쪽에서 <code>mev-boost</code>가 중계자의 응답을 모으고 합의 클라이언트가 두 경로를 조정한다. 외부 제안에서 먼저 받는 것은 본문의 요약 정보인 헤더와 제안값이다. 값을 확인한 시점과 그 헤더에 맞는 본문을 받은 시점은 따로 기록해야 한다.
        </p>
        <p>
          <Link to="/cs/blockchain/reth-payload-builder#overview">Reth의 블록 조립 과정</Link>에서 준비한 후보가 외부 후보와 만나는 지점까지 따라가 보자. 외부 빌더인 rbuilder는 Reth의 코드 묶음인 크레이트를 재사용하지만 별도 프로그램으로 동작한다. 중계자를 고르는 정책과 실제 결정 시각, 수익 비교, 배포 계획은 이 예로 정할 수 없다.
        </p>
        <ContentBoundary article="reth-mev" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">부모 블록 P를 지정하면 값이 9인 B는 왜 빠질까?</h2>
        <ShortExplainer spec={CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Reth와 MEV 설명에 사용할 네 후보">
          {[
            ["로컬 L", "값 4", "부모 P · 준비됨"],
            ["외부 A", "값 5", "부모 P · 유효"],
            ["외부 B", "값 9", "부모 Q · 조건 불일치"],
            ["외부 C", "값 7", "부모 P · 유효"],
          ].map(([title, value, condition]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{value}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{condition}</span>
            </div>
          ))}
        </div>
        <p>
          네 값은 순서를 설명하려고 붙인 임의의 수다. 실제 수익이나 제안값의 분포를 측정한 자료가 아니다. 같은 슬롯과 부모 블록 P, 같은 제안자 공개키를 요구한다고 하자. 외부 제안 B의 값은 9로 가장 크지만 부모가 Q다. A와 C가 기한 안에 검사를 마쳤다면 두 제안 중 값이 큰 C(7)를 고른다. Reth가 직접 만든 L은 별도로 준비한 후보다.
        </p>
      </section>

      <section id="roles" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록을 조립하는 쪽과 최종 제안하는 쪽을 구분한다</h2>
        <ShortExplainer spec={ROLES} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">주체</th><th className="px-3 py-3">맡은 일</th><th className="px-3 py-3">이 주체가 정하거나 보장할 수 없는 일</th></tr></thead>
            <tbody>
              {[
                ["Reth의 로컬 빌더", "Engine API로 받은 조립 작업과 로컬 후보", "외부 제안과 서명할 헤더의 선택"],
                ["외부 빌더", "거래 실행, 페이로드와 서명한 제안 준비", "검증자의 최종 서명"],
                ["중계자", "빌더의 제안 접수와 헤더·본문 전달", "중립성과 매번 제때 전달된다는 보장"],
                ["mev-boost", "설정한 중계자 조회와 외부 후보 취합", "Reth의 거래 대기열과 로컬 조립 상태"],
                ["합의 클라이언트와 제안자", "슬롯의 제안 임무, 헤더를 담은 블록에 서명하고 제안", "외부 빌더의 거래 실행 정책"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3 align-top">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <p>
          거래 묶음을 제출하는 검색자(searcher)는 외부 빌더나 중계자에게 비공개로 묶음을 보낼 수 있다. 제안자가 중계자에게 블록 후보를 요청하는 Builder API와는 호출자가 다르다. 인증과 공개 범위, 실패했을 때 영향을 받는 대상도 구분한다.
        </p>
      </section>

      <section id="builder-api" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">외부 응답을 기다리는 동안 Reth도 후보 L을 준비한다</h2>
        <ShortExplainer spec={BUILDER_API} />
        <p>
          합의 클라이언트가 Reth에 <code>forkchoiceUpdated</code>와 페이로드 속성을 보내면 로컬 조립 작업이 시작된다. Reth는 거래 대기열의 후보를 실행해 L을 갱신하고 <code>getPayload</code> 요청에 답할 준비를 한다. 자세한 순서는 <Link to="/cs/blockchain/reth-payload-builder#overview">Reth 블록 조립 글</Link>에서 볼 수 있다.
        </p>
        <p>
          같은 시간에 외부 빌더는 공개 거래와 비공개로 들어온 거래를 실행한다. 페이로드와 제안(bid)을 만들어 중계자에게 제출한다. rbuilder의 <code className="break-all">StateProviderFactoryFromRethProvider</code>는 Reth의 공급자 인터페이스를 요구하고 대부분의 메서드를 그 공급자에게 맡긴다. 코드를 함께 써도 두 프로그램은 각각 자신의 조립 상태를 관리한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("rbuilder-reth-provider", codeRefs["rbuilder-reth-provider"])} />
          <span className="text-xs text-muted-foreground">rbuilder가 Reth의 공급자를 재사용하는 부분</span>
        </div>
        <p>
          외부 응답을 기다리는 동안 로컬 작업을 멈추면 제안이 없거나 잘못됐거나 늦었을 때 대신 쓸 후보가 사라진다. 반대로 끝없이 기다리면 검사와 서명, 본문 수신과 블록 제안에 쓸 시간이 줄어든다. 두 작업을 함께 진행하되 결정 시각에는 한 경로를 고른다.
        </p>
      </section>

      <section id="flashbots" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">헤더를 고르고 서명한 다음 본문을 받는다</h2>
        <BlindedCommitViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="제안자 쪽에서 본 Builder API의 네 단계">
          {[
            ["01", "등록", "수수료 수령인과 가스 한도를 서명한 등록 정보로 전달"],
            ["02", "getHeader", "슬롯·부모·제안자에 맞는 서명된 제안을 요청"],
            ["03", "서명", "선택한 실행 헤더를 담은 블록에 서명"],
            ["04", "getPayload", "서명한 헤더에 대응하는 전체 페이로드 수신"],
          ].map(([number, title, body]) => (
            <div key={number} className="relative min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{number}</span>
              <strong className="mt-1 block break-keep text-xs">{title}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          제안자는 실행 페이로드의 본문 대신 헤더를 담은 비콘 블록(blinded block)에 서명한다. 그 뒤 중계자가 본문을 돌려준다. 본문의 블록 해시와 해당 포크가 요구하는 항목을 서명한 헤더와 대조해야 한다. 헤더 요청의 성공과 본문 전달의 성공을 나눠 적는 이유다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("get-payload-timeout", codeRefs["get-payload-timeout"])} />
          <span className="text-xs text-muted-foreground">여러 중계자에게 본문을 요청하고 제한 시간 안에 온 첫 유효 응답을 확인하는 부분</span>
        </div>
      </section>

      <section id="validation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">요청 조건에 맞고 제때 도착한 제안만 비교한다</h2>
        <ShortExplainer spec={VALIDATION} />
        <p>
          먼저 요청한 슬롯과 부모, 제안자, 포크별 형식에 맞는지 본다. 빌더의 신원과 서명, 블록 해시와 값의 표기 방식도 확인한다. 이 글이 참조한 mev-boost 버전의 <code>processBid</code>는 블록 해시가 비었는지, 공개키와 서명, 부모 해시가 맞는지, 제안값이 0인지, 운영자가 둔 최소값을 충족하는지 검사한다. 이 검사를 거친 뒤에만 최댓값을 갱신한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("process-bid", codeRefs["process-bid"])} />
          <span className="text-xs text-muted-foreground">검사를 마친 제안끼리 값을 비교하는 부분</span>
        </div>
        <ExplainedFormula
          question="로컬 L과 외부 제안 5·9·7에서 어떤 제안을 비교할까?"
          idea="기한 전에 요청 조건과 서명, 포크별 형식을 확인한 외부 제안만 모은다. 로컬 L은 이 집합 밖에서 따로 준비한다."
          formula={String.raw`b^*=\arg\max_{b\in\mathcal V(t<t_d)} v(b)`}
          annotatedFormula={String.raw`b^*=\underbrace{\arg\max_{b\in\mathcal V(t<t_d)}}_{\text{기한 안에 검증한 제안}}\ \underbrace{v(b)}_{\text{제안값}}`}
          operations={[
            { expression: String.raw`\mathcal V(t<t_d)`, annotation: ["부모 P·서명·포크·기한을 확인한다", "B=9는 부모가 Q여서 제외한다", "A=5와 C=7이 남는다"] },
            { expression: String.raw`\arg\max v(b)`, annotation: ["검사를 통과한 제안의 값을 비교한다", "max(5, 7)=7이므로 C를 고른다", "본문 전달은 별도로 확인한다"] },
          ]}
          terms={[
            { symbol: "b", name: "외부 빌더의 제안", description: "서명한 실행 헤더와 제안값을 함께 보낸다." },
            { symbol: String.raw`\mathcal V`, name: "유효한 외부 제안 집합", description: "시각 t에 요청 조건과 서명, 포크별 항목과 정책을 확인한 외부 제안만 남긴다." },
            { symbol: "t_d", name: "결정 시각", description: "검사와 서명, 본문 수신과 블록 제안에 쓸 시간을 남겨 두려고 정한 시각이다." },
            { symbol: "v(b)", name: "제안값", description: "빌더가 제안한 값이다. 본문 전달과 실제 지급 여부는 별도로 확인해야 한다." },
          ]}
          assumptions={["각 제안을 같은 슬롯·부모·제안자 조건과 대조한다.", "이 예에서는 정한 시각 전에 검사를 마친 제안만 비교한다.", "로컬 후보가 준비됐는지는 외부 후보 집합과 따로 확인한다."]}
          interpretation="부모가 Q인 B는 값이 9여도 제외한다. 부모가 P인 A와 C의 값 5와 7을 비교하면 C가 남는다. 이후 블록에 서명하고 헤더와 맞는 본문을 받아야 제안할 수 있다."
        />
      </section>

      <section id="selection" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">서명하기 전과 뒤에는 남은 선택지가 다르다</h2>
        <ShortExplainer spec={SELECTION} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5" aria-label="설명용 external bid 선택 상태 전이">
          {[
            ["준비", "로컬 L과 외부 제안"],
            ["검사", "요청 조건·서명·포크"],
            ["결정", "외부 C=7"],
            ["서명", "헤더를 담은 블록"],
            ["완료", "본문 대조와 제안"],
          ].map(([title, body], index) => (
            <div key={title} className="relative min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-xs">{title}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{body}</p>
              {index < 4 ? <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-0.5 text-primary sm:block">→</span> : null}
            </div>
          ))}
        </div>
        <p>
          외부 경로를 확정하기 전에는 준비해 둔 L을 고를 수 있다. C의 실행 헤더를 넣은 블록에 서명하면 그 헤더에 맞는 본문을 받아야 한다. 중계자가 본문을 보내지 않더라도 제안자가 같은 슬롯에서 L로 바꿀 수는 없다.
        </p>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">외부 후보가 없는 경우와 본문이 오지 않은 경우를 구분한다</h2>
        <ShortExplainer spec={FAILURE_BOUNDARY} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["유효한 제안 없음", "서명 전", "외부 후보가 없으면 준비한 L을 선택할 수 있다."],
            ["조건 불일치 또는 지연", "서명 전", "해당 후보를 제외하고 남은 후보나 L을 본다."],
            ["본문 전달 실패", "서명 뒤", "서명한 헤더에 맞는 본문을 받지 못해 제안을 마치지 못할 수 있다."],
          ].map(([failure, moment, outcome]) => (
            <div key={failure} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{failure}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{moment}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{outcome}</span>
            </div>
          ))}
        </div>
        <p>
          이 글에서 확인한 <code>innerGetPayload</code>는 여러 중계자에게 동시에 본문을 요청한다. 제한 시간 안에 도착한 응답을 <code>verifyPayload</code>로 검사해 유효한 본문 중 가장 먼저 온 것을 쓴다. 하나도 없으면 빈 결과로 끝난다. 기다리는 시간은 제한할 수 있어도 이미 서명한 슬롯을 되살리거나 다음 전달까지 보장할 수는 없다.
        </p>
      </section>

      <section id="private-orderflow" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래 묶음을 맡기는 창구와 블록을 요청하는 창구</h2>
        <ShortExplainer spec={PRIVATE_ORDERFLOW} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="min-w-0 bg-background p-4">
            <span className="text-xs font-bold text-muted-foreground">검색자 → 외부 빌더 또는 중계자</span>
            <strong className="mt-1 block text-sm">eth_sendBundle 계열</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">순서가 있는 거래 묶음과 대상 블록을 다룬다. 정보 공개 범위와 요청 횟수에 관한 정책도 이 창구에 적용된다.</p>
          </div>
          <div className="min-w-0 bg-background p-4">
            <span className="text-xs font-bold text-muted-foreground">제안자 측 클라이언트 → 중계자</span>
            <strong className="mt-1 block text-sm">getHeader · blinded_blocks</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">슬롯과 부모, 제안자 조건에 맞는 제안을 요청한다. 헤더를 담은 블록에 서명한 뒤 그에 맞는 전체 페이로드를 받는다.</p>
          </div>
        </div>
        <p>
          두 기록에 모두 “Flashbots 요청”이라고만 적으면 누가 무엇을 제출했고 어느 쪽에서 실패했는지 알 수 없다. 거래 묶음을 비공개로 제출해도 블록 포함과 기밀 유지, 검열 방지를 보장할 수 없다. 제안자 쪽 Builder API 역시 중계자의 중립성을 보장하지 않는다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">규격과 구현에서 확인한 동작, 아직 측정하지 않은 값</h2>
        <ShortExplainer spec={EVIDENCE} />
        <CitationBlock citeKey={1} source="Ethereum Builder Specifications @ 78a5546d" href="https://github.com/ethereum/builder-specs/tree/78a5546d9d8253beabf7db8baf988a58abdec87f">
          <p><Label>O</Label>검증자 등록부터 헤더 제안과 서명한 블록, 페이로드 전달까지 제안자와 빌더 사이의 메시지 형식을 확인했다.</p>
          <p>이 버전의 형식과 요청 규칙을 확인한 범위다. 중계자가 항상 응답하는지, 중립적인지, 실제로 지급하는지는 알 수 없다.</p>
        </CitationBlock>
        <CitationBlock citeKey={2} type="code" source="Flashbots mev-boost @ 203bb965" href="https://github.com/flashbots/mev-boost/tree/203bb9659eea613caefd198c67df4c6a8e6bf5d6">
          <p><Label>O</Label><code>processBid</code>가 후보를 검사해 최댓값을 바꾸는 조건과 <code>innerGetPayload</code>가 여러 중계자에게 동시에 요청하고 시간 안에 받은 페이로드를 검사하는 과정을 확인했다.</p>
          <p>이 버전에서 제안자 쪽 프로그램이 동작하는 방식이다. 다른 버전이나 운영 설정에서는 결정 시각이 다를 수 있다.</p>
        </CitationBlock>
        <CitationBlock citeKey={3} type="code" source="Flashbots rbuilder @ 6037fa72" href="https://github.com/flashbots/rbuilder/tree/6037fa728b13bf1806e16fff2586414216f6b8fa">
          <p><Label>O</Label>외부 빌더가 Reth 공급자 인터페이스를 재사용하면서 자체 동작을 추가하는 부분을 확인했다.</p>
          <p>Reth 코드를 재사용한다는 근거다. Reth 노드와 rbuilder는 따로 실행되고 각자 상태를 관리한다.</p>
        </CitationBlock>
        <p><Label>M</Label>대상 환경에서 중계자의 응답 지연, 제안값 분포, 실제 지급액, 블록 제안 성공률, 결정 시각, 로컬 후보로 전환할 때의 성공률은 측정하지 않았다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={SELF_CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li><strong>rbuilder가 Reth 코드를 써도 독립된 프로그램인 이유는 무엇일까?</strong> 공급자와 EVM 코드는 재사용하지만 입력 거래와 조립 작업, 외부 제안의 상태는 rbuilder가 직접 관리한다.</li>
          <li><strong>부모가 P일 때 값이 9인 B의 부모가 Q라면?</strong> B를 빼고 제때 검사를 마친 A와 C의 값 5와 7을 비교해 C를 고른다.</li>
          <li><strong>getHeader와 getPayload의 성공을 왜 따로 남길까?</strong> 헤더에 서명한 뒤에도 같은 헤더에 맞는 본문이 제때 오지 않을 수 있다.</li>
          <li><strong>외부 후보가 없을 때와 본문이 오지 않았을 때 무엇이 달라질까?</strong> 서명 전에는 준비된 로컬 후보를 고를 수 있다. 서명 뒤에는 이미 특정 헤더로 확정했다.</li>
        </ol>
      </section>

      <RethMevMapReturn />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ "mev-boost": rethMevTree, rbuilder: rbuilderTree }}
        projectMetas={{
          "mev-boost": { id: "mev-boost", label: "mev-boost · Go", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          rbuilder: { id: "rbuilder", label: "rbuilder · Rust", badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700" },
        }}
      />
    </article>
  );
}
