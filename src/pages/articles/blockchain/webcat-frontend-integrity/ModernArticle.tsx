import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_5, SECTION_6, SECTION_7 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import WebcatLocator, { WebcatMapReturn } from "./WebcatLocator";
import WebcatIntegrityViz from "./viz/WebcatIntegrityViz";
import TamperCasesViz from "./viz/TamperCasesViz";

export default function ModernWebcatFrontendIntegrityArticle() {
  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold tracking-tight">HTTPS로 받은 app.js는 개발자가 승인한 파일일까?</h2>
        <WebcatIntegrityViz />
        <p className="max-w-3xl break-keep text-lg leading-8">HTTPS 연결이 정상이라면 브라우저는 인증서로 서버를 확인하고 암호화한 통신 경로에서 전송 중 내용이 바뀌지 않았는지 검사할 수 있다. 그런데 웹 서버나 콘텐츠 전송망(CDN)에서 이미 바뀐 파일을 보내면 어떻게 될까? <strong>받은 파일이 개발자가 승인한 배포물과 같은지</strong>는 따로 확인해야 한다.</p>

        <p>WEBCAT은 이 검사를 사용자 브라우저에서 한다. 서버에만 맡기면 서버가 보낸 파일과 검사 결과를 함께 신뢰해야 하기 때문이다. 배포 전에 공개한 사이트 등록 정보와 개발자가 서명한 배포 목록, 공개 기록을 근거로 브라우저 확장이 실제로 읽어 온 <code>/app.js</code>의 해시를 대조한다.</p>
        <p>여기서는 <code>app.js</code>를 실행하기 전에 무엇을 확인하는지만 살핀다. 특정 서비스에 도입할지, 서명 키를 어떻게 보관하고 새 버전을 배포할지는 별도로 판단할 문제다.</p>
        <WebcatLocator />
        <ContentBoundary article="webcat-frontend-integrity" />
      </section>

      <section id="enrollment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">등록할 서명자는 누가 정하고 어떻게 확인할까?</h2>
        <ShortExplainer spec={SECTION_2} />
        <p>사이트 운영자는 배포 목록의 서명자와 필요한 서명 수를 <code className="whitespace-normal [overflow-wrap:anywhere]">/.well-known/webcat/enrollment.json</code>에 적는다. 공개 기록을 검사할 때 따를 Sigsum 또는 Sigstore의 신뢰 정책도 여기에 담는다. WEBCAT 등록 시스템은 도메인마다 해당 등록 문서의 해시를 기록한다.</p>
        <p>등록 시스템은 토큰을 쓰지 않는 허가형 CometBFT 원장이다. 검증자 2/3가 합의한 등록 상태에서 브라우저가 미리 받을 목록(preload)을 만든다. 목록에는 블록 헤더와 머클 증명이 따라온다.</p><p>브라우저 확장은 어느 한 검증자의 응답에 의존하지 않는다. 검증자 2/3의 서명과 증명을 확인하고 블록 높이와 시각이 이전보다 더 큰지도 살핀다. 이 검사를 마친 목록이 사이트에서 받은 등록 정보를 대조할 기준이다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="사이트 등록 정보가 브라우저의 기준점이 되는 세 단계">
          <section className="bg-background p-4">
            <p className="font-mono text-xs font-bold text-primary">사이트 운영자</p>
            <strong className="mt-2 block text-sm">enrollment.json</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">허용할 서명자와 신뢰 정책을 정한다.</p>
          </section>
          <section className="bg-background p-4">
            <p className="font-mono text-xs font-bold text-primary">합의한 등록 상태</p>
            <strong className="mt-2 block text-sm">도메인별 등록 문서 해시</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">검증자 2/3의 합의로 도메인마다 등록 문서의 해시를 기록한다.</p>
          </section>
          <section className="bg-background p-4">
            <p className="font-mono text-xs font-bold text-primary">브라우저 확장</p>
            <strong className="mt-2 block text-sm">서명한 목록과 증명</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">서명과 증명을 확인한 목록으로 사이트의 등록 문서를 대조한다.</p>
          </section>
        </div>
        <p>등록 정책을 바꾸면 그 내용이 공개된 채 적용을 기다리는 기간(cooldown)이 있다. 알파 단계 문서에서 밝힌 기간은 알파 동안 1일, 이후 7일이다. 이후에도 계속 같은 값을 쓸지는 문서의 적용 시점을 확인해야 한다.</p>
      </section>

      <section id="signed-manifest" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">배포 목록에는 파일 해시와 실행 정책이 함께 들어간다</h2>
        <ShortExplainer spec={SECTION_3} />
        <p>개발자는 배포할 파일마다 경로와 해시를 배포 목록(manifest)에 기록한다. <code>/index.html</code>과 <code>/app.js</code>도 각각 한 경로다. 이 JSON 문서에는 콘텐츠 보안 정책(CSP)과 부가 정보도 들어간다. 개발자는 등록된 정책에 맞춰 목록에 서명하고 공개 로그에 기록됐다는 증명을 첨부한다.</p>
        <p>사이트는 <code className="whitespace-normal [overflow-wrap:anywhere]">/.well-known/webcat/bundle.json</code>에 등록 정보와 서명한 배포 목록, 공개 기록의 증명을 담아 보낸다. 브라우저 확장은 이 묶음(bundle)을 받아 미리 확인해 둔 등록 목록과 대조한다. 등록 정보와 배포 승인을 확인하면 각 경로에서 받은 파일과 실행 정책을 비교할 수 있다.</p>
        <ExplainedFormula
          question="브라우저는 어떤 조건에서 app.js 실행을 허용할까?"
          idea="등록 정보(E)와 배포 목록의 승인(M), 실제로 받은 파일과 정책의 일치(R)를 차례로 확인한다. 이 식은 세 조건을 묶어 설명한다."
          formula={String.raw`\begin{aligned}E&=\underbrace{V_{2/3}(P)\land[H(e)=P[d]]}_{\text{등록 상태 일치}}\\M&=\underbrace{V_{e}(m,\sigma,\pi)=1}_{\text{manifest 승인 증거}}\\R&=\underbrace{[H(r)=m[p]]\land[CSP_r=CSP_m]}_{\text{실제 응답 일치}}\\\mathrm{execute}&=\underbrace{E\land M\land R}_{\text{모두 참일 때만 실행}}\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}\begin{aligned}E&=V_{2/3}(P)\\&\quad\land[H(e)=P[d]]\\M&=[V_e(m,\sigma,\pi)=1]\\R&=[H(r)=m[p]]\\&\quad\land[CSP_r=CSP_m]\end{aligned}\\\begin{aligned}\mathrm{execute}&=E\land M\land R\end{aligned}\end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}\begin{aligned}E&=\underbrace{V_{2/3}(P)}_{\text{등록 목록 검증}}\\&\quad\land\underbrace{[H(e)=P[d]]}_{\text{등록 정보 일치}}\\M&=\underbrace{[V_e(m,\sigma,\pi)=1]}_{\text{배포 목록 승인}}\\R&=\underbrace{[H(r)=m[p]]}_{\text{파일 일치}}\\&\quad\land\underbrace{[CSP_r=CSP_m]}_{\text{실행 정책 일치}}\end{aligned}\\\begin{aligned}\mathrm{execute}&=\underbrace{E\land M\land R}_{\text{모두 참일 때 허용}}\end{aligned}\end{gathered}`}
          operations={[
            { expression: String.raw`V_{2/3}(P)`, annotation: ["목록 P의 검증자 2/3 서명과", "블록 및 머클 증명을 확인한다.", "이렇게 확인한 목록이 기준이다."] },
            { expression: String.raw`[H(e)=P[d]]`, annotation: ["등록 문서 e의 해시 H(e)를", "목록에서 도메인 d에 해당하는 값", "P[d]와 대조한다."] },
            { expression: String.raw`V_e(m,\sigma,\pi)`, annotation: ["등록한 정책에 맞게 목록 m의", "서명 σ와 공개 기록의 증명 π를", "검사한다."] },
            { expression: String.raw`[H(r)=m[p]]`, annotation: ["경로 p에서 받은 파일 r의 해시를", "목록의 m[p]와 비교한다.", "한 바이트가 다른 예에서는 거짓이다."] },
            { expression: String.raw`[CSP_r=CSP_m]`, annotation: ["응답의 CSP와 배포 목록의 CSP를", "비교해 승인한 실행 정책이", "그대로 적용되는지 확인한다."] },
            { expression: String.raw`E\land M\land R`, annotation: ["세 조건이 모두 참이면 페이지를", "계속 불러온다. 하나라도 실패하면", "파일을 실행하기 전에 차단한다."] },
          ]}
          terms={[
            { symbol: "P", name: "미리 받은 등록 목록", description: "검증자 2/3가 서명한 등록 상태와 증명이다." },
            { symbol: "e", name: "사이트 등록 정보", description: "해당 도메인에서 허용한 서명자와 신뢰 정책을 담은 문서다." },
            { symbol: "m", name: "배포 목록", description: "개발자가 승인한 파일의 경로별 해시와 CSP가 들어 있다." },
            { symbol: "r", name: "브라우저가 받은 파일", description: "서버가 보내온 app.js 등의 실제 바이트다." },
          ]}
          assumptions={[
          "확장이 가진 등록 목록은 유효하며 이전 상태로 되돌아가지 않았다.",
          "실행할 수 있는 모든 파일과 CSP가 배포 목록에 들어 있다.",
          "등록한 신뢰 정책으로 배포 목록의 서명과 공개 기록의 증명을 검증한다.",
          "WEBCAT 확장 자체와 공급망은 별도의 검증 대상이다.",
        ]}
          interpretation="HTTPS 연결이 정상이라는 전제만으로 E와 M, R을 확인할 수는 없다. 실제로 받은 파일과 정책이 검증한 승인본과 같을 때만 페이지를 계속 불러올 수 있다."
        />
      </section>

      <section id="local-verification" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">브라우저는 언제 페이지를 차단할까?</h2>
        <TamperCasesViz />
        <p>알파 공개 자료가 안내한 배포 경로는 Mozilla 부가 기능 사이트의 Firefox 확장이다. 확장은 시작할 때와 이후 일정한 간격으로 등록 목록을 갱신한다. 등록한 사이트를 열면 묶음을 받아 등록 정보와 배포 목록, CSP와 모든 검사 대상 파일을 확인한다.</p><p>당시 문서에 따르면 이 확장은 Manifest V2에 의존해 Chrome과 Brave에서 쓸 수 없었다. 사용자 문서는 Android용 Firefox에서 아직 시험하지 않았고 Tor Browser에서는 작동하지 않는다고 밝혔다.</p>
        <p><code>/app.js</code>의 해시가 다르면 확장이 페이지를 불러오는 작업을 중단한다. 배포 목록의 서명과 필요한 서명 수, 시각, CSP, 등록 정보 중 하나라도 검증에 실패해도 마찬가지다. 파일은 실행되지 않고 전용 오류 화면의 코드로 어디서 검사가 멈췄는지 알 수 있다.</p>

        <div className="not-prose space-y-px bg-border p-px" aria-label="HTTPS, SRI, CSP와 WEBCAT이 확인하는 경계">
          {[
            ["HTTPS", "사용자와 서버 사이의 통신", "브라우저가 받은 파일을 개발자가 승인했는지 별도로 확인해야 한다."],
            ["SRI", "HTML에 적어 둔 파일별 해시", "비교 기준인 HTML 자체를 신뢰할 수 있어야 한다."],
            ["CSP", "불러오거나 실행할 파일의 출처와 유형", "브라우저가 받은 헤더나 문서 안의 정책을 신뢰한다."],
            ["WEBCAT", "등록한 서명자가 승인한 목록과 실제 응답", "승인한 코드의 결함이나 개발자의 의도까지는 판단하지 않는다."],
          ].map(([term, checks, boundary]) => (
            <div key={term} className="grid min-w-0 gap-1 bg-background p-4 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-4">
              <strong className="text-sm">{term}</strong>
              <p className="text-xs leading-5">{checks}</p>
              <p className="text-xs leading-5 text-muted-foreground">{boundary}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">검증에 성공해도 코드의 안전성은 따로 살펴야 한다</h2>
        <ShortExplainer spec={SECTION_5} />
        <p>프로젝트는 웹 서버에 문제가 생기거나 도메인과 TLS 키에 대한 통제권을 대기 기간보다 짧게 잃은 경우에도 승인받지 않은 파일의 실행을 막는 것을 목표로 한다. 등록 검증자에 관한 가정은 통제권을 잃은 비율이 1/3 이하라는 것이다.</p><p>개발자가 승인한 코드 자체의 결함과 악의적인 동작까지 이 검사에서 판단할 수는 없다. WEBCAT 저장소와 확장에 이르는 소프트웨어 공급망도 별도로 점검해야 한다.</p>
        <p>브라우저가 묶음을 받지 못했거나 배포 목록이 만료됐다고 하자. CSP나 파일 해시가 맞지 않을 때와 마찬가지로 페이지를 차단하면 사용자는 서비스를 이용할 수 없다. 실행할 파일이 승인됐는지 확인하는 일과 서비스를 계속 이용할 수 있게 하는 일은 서로 다른 과제다.</p>
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>[O] 공개한 기능</strong>은 Firefox 확장 알파에서 등록 목록과 묶음, 파일과 CSP를 검사하고 오류에 따라 페이지를 차단하는 동작이다.</p>
          <p className="mt-2"><strong>[O] 공개 당시의 한계</strong>도 있다. 프로젝트는 아직 독립 감사를 받지 않아 불안정할 수 있고 Chrome과 Brave에 호환되지 않는다고 밝혔다.</p>
          <p className="mt-2"><strong>[A] 이 글의 해석</strong>은 WEBCAT이 HTTPS에 더해 사이트가 직접 제공한 코드와 개발자의 승인본이 일치하는지 확인한다는 것이다.</p>
          <p className="mt-2"><strong>[M] 대상 환경의 검증 지연과 호환성, 실제 차단률</strong>은 측정하지 않았다.</p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 문서와 알파 공개 자료에서 확인한 범위</h2>
        <ShortExplainer spec={SECTION_6} />
        <div id="paper-webcat-concepts" className="scroll-mt-24">
          <CitationBlock source="WEBCAT · Concepts and architecture" citeKey={1} href="https://docs.webcat.tech/concepts.html">
            <p>사이트가 직접 보낸 웹 코드에 개발자가 동의했는지 사용자의 브라우저가 확인해야 한다.</p>
            <p>문서에서는 등록 정보와 검증자 2/3가 합의한 목록, 서명한 배포 목록, 묶음, 공개 기록의 증명과 브라우저 확장의 역할을 설명한다.</p>
            <p>2026년 10월 29일에 확인한 공식 문서가 설명한 구성 요소와 검증 절차에 한정한다.</p>
            <p>코드의 정확성이나 모든 브라우저에서의 지원, 감사 완료와 실제 서비스의 안정성까지 확인한 자료는 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-webcat-threat" className="scroll-mt-24">
          <CitationBlock source="WEBCAT · Threat model and user errors" citeKey={2} href="https://docs.webcat.tech/threat-model.html">
            <p>검사로 예방할 수 있는 문제와 기록에서 나중에 발견할 수 있는 문제를 구별하려면 어떤 전제가 필요한지 알아야 한다.</p>
            <p>문서는 서버와 도메인, 검증자와 공개 로그에 대한 가정을 밝힌다. 앱 자체와 WEBCAT의 공급망은 검사 대상에서 제외한다.</p>
            <p>프로젝트가 밝힌 목표와 전제다. 별도의 독립 보안 감사를 거친 결과로 볼 수는 없다.</p>
            <p>모든 문제를 막거나 서비스를 계속 이용할 수 있다고 보장하지는 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-webcat-alpha" className="scroll-mt-24">
          <CitationBlock source="SecureDrop · Help us test WEBCAT alpha" citeKey={3} href="https://securedrop.org/news/webcat-alpha/">
            <p>SecureDrop은 2026년 3월 3일에 알파 공개를 알렸다.</p>
            <p>Firefox 확장이 실행 전에 파일을 확인하고 검증에 실패하면 페이지를 차단하는 동작과 당시의 브라우저별 지원 및 시험 범위를 공개했다.</p>
            <p>알파 공개 시점에 나온 배포물과 프로젝트 설명에 한정한다.</p>
            <p>브라우저 표준으로 채택됐거나 실제 서비스에 적용할 준비를 마쳤거나 모든 웹 앱을 지원한다고 판단할 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">app.js 한 파일로 확인하는 네 가지 질문</h2>
        <ShortExplainer spec={SECTION_7} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>HTTPS로 받았어도 무엇을 더 확인해야 할까? <strong>실제 응답과 개발자의 승인본이 같은지 확인한다.</strong></li>
          <li>미리 받은 등록 목록과 사이트에서 받은 묶음은 어떤 역할을 할까? <strong>앞의 목록은 등록 기준이다. 뒤의 묶음에는 사이트의 등록 문서와 승인한 배포 목록, 공개 기록의 증명이 들어 있다.</strong></li>
          <li>app.js 한 바이트가 승인본과 다르면 어떻게 될까? <strong>파일 해시가 일치하지 않으므로 실행 전에 페이지를 차단한다.</strong></li>
          <li>공식 문서가 밝힌 검증 범위 밖에는 무엇이 있을까? <strong>앱 자체의 결함과 WEBCAT의 공급망이 있다.</strong></li>
        </ol>
      </section>

      <WebcatMapReturn />
    </article>
  );
}
