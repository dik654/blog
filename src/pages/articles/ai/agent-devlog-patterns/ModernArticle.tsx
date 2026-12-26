import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import { EvidenceGrid, TermLesson } from "../kimi-k3-shared";
import { RecordRoutingViz } from "../devlog-learning-viz";
import PromotionGateViz from "./viz/PromotionGateViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EVIDENCE_HEAD_SHORT, REVIEW_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";

/** h2 바로 아래에 절 머리 그림을 두고 그 뒤에 도입 문장을 잇는다. */
function SectionHead({ number, eyebrow, title, figure, children }: { number: string; eyebrow: string; title: string; figure: ReactNode; children: ReactNode }) {
  return (
    <header className="space-y-4">
      <p className="text-xs font-black tracking-[0.18em] text-primary">{number} · {eyebrow}</p>
      <h2 className="text-2xl font-black leading-tight sm:text-3xl">{title}</h2>
      {figure}
      <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{children}</p>
    </header>
  );
}

export default function ModernArticle() {
  return <article className="space-y-16">
    <section id="overview" className="scroll-mt-20 space-y-7">
      <SectionHead number="01" eyebrow="출발점" title="기록부터 고르지 말고, 관찰 원문과 해석을 먼저 나눈다" figure={<ShortExplainer spec={EVIDENCE_HEAD_SHORT} />}>Support agent가 빈 compaction 결과로 기존 profile을 덮어쓴 사건 하나를 따라간다. 문서는 무엇이 실제로 관찰됐는지 고정한 다음에야 생긴다.</SectionHead>
      <ContentBoundary article="agent-devlog-patterns" />
      <TermLesson name="Raw evidence" oneLine="실행 당시의 입력·명령·log·before/after state·test 결과를 해석하지 않은 채 다시 검사할 수 있게 묶어 둔 원문이다." shape="run ID → input/config → output/log → before/after → verifier receipt" example="run-1842에 empty output, 기존 profile checksum, model·prompt version, failing test를 함께 둔다." boundary="Evidence가 있다고 원인까지 증명되는 것은 아니며, 고객 원문·secret은 공개 문서에 복사하지 않는다." />
      <TermLesson name="Claim" oneLine="Evidence를 근거로 사람이 말하는 원인·결과·완료 상태다. Claim의 강도는 원문이 실제로 지지하는 범위를 넘을 수 없다." shape="artifact link + 해석 + verification status" example="‘empty output이 overwrite path를 통과했다’는 문장은 재현 전후 비교가 있을 때만 쓴다." boundary="‘같은 시점에 보였다’를 ‘유일한 원인이다’로 넓히지 않는다." />
    </section>
    <section id="question-owner" className="scroll-mt-20 space-y-7">
      <SectionHead number="02" eyebrow="정본" title="질문 하나에 답하는 문서는 하나" figure={<RecordRoutingViz />}>같은 사건을 네 번 복사할 것이 아니라, 독자가 무엇을 묻는지 보고 진입점을 고른다.</SectionHead>
      <TermLesson name="Question ownership" oneLine="‘무엇을 관찰했나·언제 바뀌었나·왜 골랐나·지금 무엇을 적용하나’라는 질문마다 artifact·Changelog·ADR·Lessons 중 정본 하나를 정하는 규칙이다." shape="observation→artifact · when/what→Changelog · why→ADR · now→Lessons" example="Changelog는 ADR의 context를 다시 쓰지 않고 ADR-005 링크만 남긴다." boundary="기존 release note·RFC·runbook이 같은 질문을 이미 맡고 있으면 새 문서 이름을 만들지 않는다." />
    </section>
    <section id="promotion" className="scroll-mt-20 space-y-7">
      <SectionHead number="03" eyebrow="조건부 조합" title="모든 작업을 모든 문서로 올리지는 않는다" figure={<PromotionGateViz />}>작은 수정은 대개 검증된 Changelog에서 끝난다. 장기 선택과 재사용 규칙이 실제로 생겼을 때에야 다음 정본을 만든다.</SectionHead>
      <TermLesson name="Promotion threshold" oneLine="관찰은 artifact로, 검증된 notable change는 Changelog로, 장기 제약을 만드는 선택은 ADR로, scope·exception·test를 가진 현재 원칙은 Lessons로 올린다는 조건이다." shape="capture → verify → publish change → decision? → reusable rule?" example="Guard 수정뿐이면 Changelog에서 끝나고, storage layout 전환이 있을 때만 ADR-005가 생긴다." boundary="문서가 중요해 보인다는 이유나 template checklist만으로는 올리지 않는다." />
    </section>
    <section id="agent-review" className="scroll-mt-20 space-y-7">
      <SectionHead number="04" eyebrow="자동화 경계" title="Agent는 초안까지, evidence와 공개 범위는 사람 몫" figure={<ShortExplainer spec={REVIEW_HEAD_SHORT} />}>Diff·log·test에서 후보 문장을 만들 수는 있어도, 원문에 없는 수치와 인과를 채우거나 접근 권한을 넘는 내용을 공개해서는 안 된다.</SectionHead>
      <TermLesson name="Agent-drafted evidence boundary" oneLine="초안의 모든 claim이 실제로 있는 citation과 verifier receipt로 돌아가고, permission·PII·secret redaction·owner review를 통과해야 publish되는 경계다." shape="draft → link existence → permission → redaction → verification → owner approval" example="삭제된 log를 근거로 ‘세 번 반복됐다’고 쓰지 않는다. 확인할 수 있는 artifact 셋이 있을 때만 횟수를 말한다." boundary="문장을 만들어 내는 능력이 causal review나 공개 승인 권한을 대신하지는 않는다." />
      <div id="paper-w3c-prov" className="not-prose scroll-mt-24 border-l border-primary pl-4"><CitationBlock source="W3C PROV Overview" citeKey={1} type="paper" href="https://www.w3.org/TR/prov-overview/"><EvidenceGrid problem="결과가 어떤 entity·activity·agent에서 왔는지 추적하지 못하면 claim을 다시 검증하기 어렵다." contribution="Entity·activity·agent와 생성·사용·귀속 관계로 provenance를 표현하는 공통 모델을 제공한다." assumptions="도메인별 artifact schema와 접근 통제는 따로 설계해야 한다." scope="관찰 원문과 해석을 stable relation으로 잇는 provenance 원칙이다." notClaim="W3C PROV만 적용하면 causal claim·보안·보존 정책이 저절로 해결된다는 뜻은 아니다." /></CitationBlock></div>
    </section>
  </article>;
}
