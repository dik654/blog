import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { ProvenanceFreshnessViz } from "../context-engineering/viz/ModernContextEngineeringViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CTXPROV_CONFLICT, CTXPROV_RELEASE } from "./viz/sections.shorts";
import ParallelArrayDriftViz from "./viz/ParallelArrayDriftViz";
import { ContextStatePathLocator, ContextStatePathMapReturn } from "../shared/ContextStatePathLocator";

export default function ContextProvenanceFreshnessArticle() {
  return <div className="space-y-16">
    <ContextStatePathLocator current="provenance" />
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">검색해 온 조각에는 출처 기록이 따라붙어야 한다</h2>
      <ProvenanceFreshnessViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          2026년 8월 15일, 직원 A가 연차 승인 규칙을 묻는다. 검색 결과에는 질문과 문구가 더 비슷한
          <code>policy-v6</code>(similarity .92, validUntil 7월 31일)와 현재 정본인
          <code>policy-v7</code>(similarity .81, validFrom 8월 1일)이 함께 올라온다.
          묻는 사람은 tenant A의 HR reader이고, 답은 <code>policy://leave/section-4@v7</code>의
          digest까지 이어져야 한다.
        </p>
        <h3>읽기 전에 결과를 짐작해 보자</h3>
        <ol>
          <li>질문과 더 비슷한 v6(.92)를 v7(.81)보다 먼저 넣어야 할까?</li>
          <li>Source URL 하나만 남겨도 나중에 같은 문장과 판을 다시 찾을 수 있을까?</li>
          <li>Provenance metadata가 완전하면 fragment 내용도 참이라고 보장될까?</li>
        </ol>
        <p>
          셋 다 <strong>아니다</strong>. ACL과 질의 시점의 validity를 먼저 통과시킨 뒤에
          canonical source와 revision으로 충돌을 풀어야 한다. Provenance는 조각이 만들어지고 변환된 경로를
          증명할 뿐, 내용이 참인지까지 대신 판정하지는 않는다.
        </p>
      </div>
      <ContentBoundary article="context-provenance-freshness" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>RAG가 찾은 문장만 context에 넣으면 model도 reviewer도 원본·revision·시점·권한을 확인할 길이 없다. <strong>Context provenance</strong>는 fragment가 어느 entity에서 어떤 activity를 거쳐 만들어졌고 누가 책임지는지를 거슬러 추적하게 해 주는 metadata다.</p>
      </div>
      <TermBreakdown title="Fragment receipt의 필드" items={[{term:"Source identity",description:"원본 URI·document ID·section path처럼 같은 entity를 다시 찾는 key다."},{term:"Revision identity",description:"Version·commit·content digest로 이름은 같고 내용은 다른 판을 가려낸다."},{term:"Freshness interval",description:"updatedAt·retrievedAt·validFrom·validUntil을 따로 적어 언제의 사실인지 드러낸다."},{term:"Access scope",description:"Tenant·role·purpose를 보고 지금의 caller가 이 fragment를 읽어도 되는지 나타낸다."},{term:"Derivation",description:"원문→chunk→embedding index→reranked result로 이어지는 변환 chain을 남긴다.",boundary:"Metadata가 있다는 사실만으로 내용의 진실성이 보장되지는 않는다."}]}/>
    </section>
    <section id="fragment-shape" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">조각과 출처를 한 record로 묶는 까닭</h2><ParallelArrayDriftViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Chunk text만 복사해 놓고 source URL은 다른 배열에 두면 reranking·dedup·serialization을 거치는 사이에 짝이 어긋날 수 있다. 그래서 fragment ID와 source receipt를 한 record에 붙여 두고, citation도 바로 그 record에서 만든다.</p></div></section>
    <section id="conflict" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">판이 충돌하면 similarity보다 정본·version·유효기간이 먼저다</h2><div className="not-prose my-8"><ShortExplainer spec={CTXPROV_CONFLICT} /></div><ExplainedFormula question="서로 다른 두 policy fragment 가운데 어느 쪽을 context에 넣을까?" idea={<p>먼저 caller의 access scope와 질의 시점의 validity를 검사하고, 남은 것 가운데서 canonical source priority와 revision order로 하나를 고른다. 문장이 질문과 더 비슷하다는 이유만으로 stale policy를 채택하지는 않는다.</p>} formula={String.raw`c^*=\arg\max_{c\in C}\{P(c),R(c)\}\;\text{s.t.}\;ACL(c,u)\land t\in V(c)`} annotatedFormula={String.raw`\begin{aligned}C'&=\underbrace{\{c\in C:ACL(c,u)\}}_{\text{현재 caller가 읽을 수 있는 fragment만 남김}}\\C''&=\underbrace{\{c\in C':t\in V(c)\}}_{\text{질의 시점에 유효한 version만 남김}}\\c^*&=\underbrace{\arg\max_{c\in C''}(P(c),R(c))}_{\substack{\text{canonical source priority를 먼저,}\\\text{그 안에서 최신 revision을 선택}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}C'=\underbrace{\{c\in C:ACL(c,u)\}}_{\substack{\text{현재 caller가 읽을 수 있는}\\[2pt]\text{fragment만 남김}}}\\[9pt]C''=\underbrace{\{c\in C':t\in V(c)\}}_{\substack{\text{질의 시점에 유효한}\\[2pt]\text{version만 남김}}}\\[9pt]c^*\\[8pt]=\underbrace{\arg\max_{c\in C''}(P(c),R(c))}_{\substack{\text{canonical source priority를 먼저,}\\[2pt]\text{그 안에서 최신 revision을 선택}}}\end{gathered}`} operations={[{expression:String.raw`\{c\in C:ACL(c,u)\}`,annotation:["fragment scope와 caller를 비교해","권한 밖 source를 제거"]},{expression:String.raw`\{c\in C':t\in V(c)\}`,annotation:["질의 시각을 validity interval과 비교해","stale·future version을 제거"]},{expression:String.raw`\arg\max(P(c),R(c))`,annotation:["source priority를 먼저 적용하고","동일 source 안에서 revision을 선택"]}]} terms={[{symbol:"C",name:"Candidate fragments",description:"Retriever가 돌려준 fragment 집합"},{symbol:String.raw`ACL(c,u)`,name:"Access check",description:"Caller u가 fragment c를 읽을 수 있는지 판정한다."},{symbol:String.raw`V(c)`,name:"Validity interval",description:"Fragment의 사실이 적용되는 시각 구간"},{symbol:String.raw`P(c)`,name:"Source priority",description:"정본으로 지정한 source의 우선순위"},{symbol:String.raw`R(c)`,name:"Revision order",description:"같은 source 안에서 version을 비교하는 순서"}]} assumptions={["Source priority와 revision comparison rule은 query 전에 versioning해 둔다.","ACL·validity metadata가 없는 fragment는 permissive default로 통과시키지 않고 별도 reject/review로 보낸다.","Semantic relevance score는 위 gate를 통과한 뒤의 ranking에만 쓴다."]} interpretation="policy-v6가 질문 문구와 더 비슷해도 8월 1일 이후 canonical v7이 유효하면 v6는 context에서 빠진다."/></section>
    <section id="release" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">배포 전 점검: 거꾸로 따라가기와 stale conflict fixture</h2><div className="not-prose my-8"><ShortExplainer spec={CTXPROV_RELEASE} /></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>배포 전에 확인할 것은 세 가지다. 최종 citation에서 거슬러 올라가 원문 entity와 revision에 닿는가, index를 갱신하는 중에 v6와 v7이 함께 검색돼도 v7을 고르는가, tenant B의 fragment가 tenant A의 request에 섞이지 않는가.</p></div><div id="paper-w3c-prov" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="W3C Recommendation — PROV-O" href="https://www.w3.org/TR/prov-o/">Entity·Activity·Agent와 generation·use·derivation 관계를 표현하는 interoperable provenance ontology다. 이 글은 그 모델을 context fragment receipt를 떠올리는 직관으로 빌려 쓸 뿐이며, PROV-O 자체가 retrieval relevance·truth·ACL을 판정한다고 주장하지 않는다.</CitationBlock></div></section>
    <ContextStatePathMapReturn current="provenance" />
  </div>;
}
