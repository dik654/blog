import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DecisionRecordViz } from "./viz/OperationalRecordsViz";
import RecoveryScopeViz from "./viz/RecoveryScopeViz";
import SupersessionViz from "./viz/SupersessionViz";
import { ADR_CASE, ADR_DRIVERS, ADR_FIELDS, ADR_FLOW, ADR_LIMITS, ADR_PURPOSE, ADR_WHY } from "./viz/section-flows.shorts";

export default function ModernArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 파일을 왜 나눴는지 다음 담당자도 알 수 있어야 한다</h2>
        <ShortExplainer spec={ADR_PURPOSE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>새 담당자가 설정 파일을 열었더니 같은 모양의 작은 파일이 여러 개 있다. 하나로 합치면 깔끔해 보이지만, 왜 나눴는지는 코드만 봐서는 알기 어렵다. 당시 무엇을 막으려 했는지 모르면 같은 문제를 다시 만들 수 있다.</p>
          <p>그래서 선택할 때의 조건과 검토한 대안, 받아들인 비용을 함께 남겨 둔다. 그러면 나중에 조건이 바뀌었을 때 다시 판단할 수 있다. 저장 파일을 나누기로 한 결정 한 건이 기록되고 대체되기까지를 따라가 보자.</p>
        </div>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 조건을 비교한 뒤 선택과 후속 비용을 남긴다</h2>
        <ShortExplainer spec={ADR_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>먼저 해결할 문제와 지켜야 할 조건을 적는다. 가능한 대안을 같은 기준으로 비교해 하나를 고르고, 그 선택 때문에 앞으로 해야 할 일을 붙인다. 다음 담당자는 결론과 함께 그 근거를 읽게 된다.</p>
          <p>결정을 채택한 시점과 실제 데이터를 옮긴 시점은 다르다. 기록에는 어느 상태까지 확인했는지도 남긴다.</p>
        </div>
        <ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2">
          <li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>당시 문제와 제약을 적는다</span></li>
          <li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>같은 기준으로 대안을 비교한다</span></li>
          <li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>선택과 비용을 기록한다</span></li>
          <li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>조건이 바뀌면 새 기록으로 대체한다</span></li>
        </ol>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 200개 설정 중 1개만 복구하고 싶다</h2>
        <ShortExplainer spec={ADR_CASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>프로필 200개의 설정을 파일 1개에 함께 보관한다고 하자. 잘못된 변경은 프로필 A 하나에 생겼는데 복구 파일의 단위가 전체라서, 나머지 199개를 건드리지 않고 되돌리는 절차가 복잡해진다. 목표는 한 프로필의 복구 범위를 다른 프로필과 떼어 놓는 것이다. (가정)</p>
          <p>대안은 전체 파일 1개 유지, 프로필별 파일 200개, 데이터베이스 사용의 셋이다. 지금은 동시에 쓰는 작업자가 1개이고 새 데이터베이스를 운영할 담당 시간은 없다고 정한다. 이 조건에서 프로필별 파일을 고를지 검토해 보자. 실제 성능 측정값이 아닌 설명용 조건이다. (가정)</p>
        </div>
      </section>

      <section id="inside-decision" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 한 프로필의 복구와 여러 프로필의 갱신은 다른 문제</h2>
        <RecoveryScopeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>기록에는 복구 단위, 동시 작업자 수, 옮길 데이터, 운영 부담을 적는다. A만 복구하고 싶다는 조건은 저장 위치를 나누는 쪽에 유리하지만, 여러 프로필을 함께 갱신할 때의 일관성 문제는 따로 남는다.</p>
          <p>파일을 나눠도 같은 A 파일에 두 작업자가 동시에 쓰거나 저장 도중 중단되면 손실이 날 수 있다. 임시 파일에서 교체하는 절차, 쓰기 조정, 백업 검증은 선택의 후속 일로 남겨야 한다.</p>
        </div>
      </section>

      <section id="why-record" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 결론만 남기면 조건이 바뀐 사실을 놓친다</h2>
        <ShortExplainer spec={ADR_WHY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>“프로필별 파일 사용”이라는 한 줄에는 작업자가 1개라는 조건이 보이지 않는다. 나중에 여러 작업자가 같은 프로필을 고치게 되면 처음의 선택을 그대로 둬도 되는지 다시 판단해야 한다.</p>
          <p>대안마다 잣대가 다른 것도 곤란하다. 한 파일은 편집 편의만 보고 데이터베이스는 유행만 따졌다면, 왜 200개 파일을 골랐는지 설명할 길이 없다. 같은 기준과 근거를 남겨야 선택의 장점과 비용을 함께 검토할 수 있다.</p>
        </div>
      </section>

      <section id="decision-terms" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 선택을 보존하는 기록에 이름을 붙인다</h2>
        <DecisionRecordViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>이렇게 앞으로의 구현을 제약하는 중요한 선택을 보존하는 문서를 Architecture Decision Record, 줄여서 ADR이라고 부른다. 어떤 선택이 중요한지는 프로젝트가 정한다. 작은 수정과 하루 진행 상황까지 모두 별도 ADR로 만들 필요는 없다.</p>
        </div>
        <TermBreakdown title="역할을 알고 나서 이름을 붙인다" items={[{"term": "Context / decision drivers", "description": "당시의 제약과, 대안을 비교할 공통 기준이다.", "boundary": "근거 없는 점수로 대안에 순위를 매기지 않는다."}, {"term": "Decision / consequences", "description": "채택한 선택과, 그 뒤에 생기는 좋은 점·나쁜 점·중립적인 변화다.", "boundary": "파일을 나눈다고 동시 쓰기와 원자성이 저절로 해결되지는 않는다."}, {"term": "Proposed / accepted", "description": "검토 중인 결정과 이해관계자가 채택한 결정의 상태다.", "boundary": "Accepted는 구현·이전·배포 완료 표시가 아니다."}, {"term": "Superseded / supersession chain", "description": "다른 결정으로 대체된 상태와, 이전·현재 결정을 잇는 이력이다.", "boundary": "이전 문서를 지우거나 번호를 다시 쓰지 않는다."}]} />
      </section>

      <section id="drivers" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 세 대안을 같은 기준에 놓고 쓰는 ADR-005</h2>
        <ShortExplainer spec={ADR_DRIVERS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>세 대안 모두에게 같은 것을 묻는다. A만 복구할 수 있는가, 여러 쓰기를 어떻게 조정하는가, 200개 설정을 어떻게 옮기는가, 누가 운영하는가. 전체 파일은 기존 경로를 유지하지만 A만 되돌릴 때 병합 절차가 필요하고, 분리 파일은 A의 파일만 대상으로 삼을 수 있는 대신 파일 수와 백업 관리가 늘어난다. (가정)</p>
          <p>데이터베이스는 고른 제품과 설계에 따라 갱신과 복구 기능을 줄 수 있지만, 설치했다는 사실만으로 요구가 채워지지는 않는다. 운영·이전 절차까지 비교해야 한다. 이 사례는 지금의 작업자 1개와 운영 시간 제약을 근거로 분리 파일을 채택했다고 기록한다. (가정)</p>
          <p>ADR-005에는 “프로필별 파일을 사용한다”와 함께 “A만 복구하는 절차를 만들며 여러 프로필 동시 변경의 원자성은 별도 과제”라고 남긴다. 선택한 뒤에도 남는 문제를 드러내야 다음 작업이 빠지지 않는다. (가정)</p>
        </div>
      </section>

      <section id="source-template" data-teach-level="5" className="scroll-mt-20">
        <span id="status" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">8. 원문의 다섯 필드에 실제 선택을 대응해 보면</h2>
        <ShortExplainer spec={ADR_FIELDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>Michael Nygard의 원문이 제시하는 것은 Title, Context, Decision, Status, Consequences다. Options를 따로 비교하는 절은 이 글에서 넓힌 부분이며, 원문이 요구한 고정 필드라고 주장하지 않는다.</p>
          <p>사례의 Title은 ADR-005 프로필별 저장이다. Context에는 200개 설정, A만 복구할 요구, 작업자 1개, 운영 제약을 넣는다. Decision에는 선택한 분리 파일을, Status에는 accepted를, Consequences에는 파일 수 증가와 복구·이전·쓰기 조정 과제를 넣는다. (가정)</p>
        </div>
        <div id="paper-nygard-adr" className="mt-8 scroll-mt-20">
          <CitationBlock source="Michael Nygard — Documenting Architecture Decisions, Consequences" citeKey={1} href="https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions"><q>All consequences should be listed here</q></CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>그래서 앞 절에서 본 A만 복구할 가능성뿐 아니라 파일 200개 관리와 여러 파일의 원자성 과제도 Consequences에 넣는다. 이 기록을 읽은 다음 담당자는 편해진 부분과 떠안은 일을 한자리에서 찾는다.</p>
          </div>
        </div>
        <AlgorithmBlock title="ADR-005에 채울 기록 — 설명용 문서 예시" input={["사례의 조건과 동일 기준의 비교 결과"]} steps={[{"code": "Title: ADR-005 — 프로필별 설정 파일", "note": "한 문서는 중요한 선택 하나를 다룬다."}, {"code": "Context: profiles=200; writers=1; recover one profile", "note": "선택 당시의 사실과 가정을 표시한다."}, {"code": "Decision: one file per profile", "note": "이번에 채택한 범위를 문장으로 쓴다."}, {"code": "Status: accepted; rollout: pending", "note": "결정 상태와 구현 추적을 구분한 예시다."}, {"code": "Consequences: more files; migration and atomic-write work", "note": "불리한 점과 남은 구현 책임도 보존한다."}]} output="채택 이유와 후속 작업을 찾을 수 있는 기록" />
      </section>

      <section id="supersession" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 동시 쓰기가 늘면 ADR-006으로 다시 판단한다</h2>
        <SupersessionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>작업자가 1개에서 4개로 늘고 같은 프로필에 동시 쓰기가 필요해졌다고 하자. 바뀐 조건을 ADR-006에 적고 같은 기준으로 파일과 데이터베이스를 다시 비교한다. 숫자가 바뀌었다는 이유만으로 데이터베이스를 자동 채택하지는 않는다. (가정)</p>
          <p>새 선택이 ADR-005를 대체하면 이전 기록은 superseded로 표시하고 ADR-006 링크를 붙인다. 이전 코드가 왜 그런 형태였는지 설명하는 Context와 Decision은 남긴다. Accepted였다고 해서 이전 작업의 배포 결과까지 소급해 성공으로 바꾸지 않는다. (가정)</p>
        </div>
      </section>

      <section id="decision-limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 문서를 채택해도 복구가 되는지는 따로 확인한다</h2>
        <ShortExplainer spec={ADR_LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>결정에 합의했다고 데이터 200개가 안전하게 옮겨진 것은 아니다. 이전 전후의 개수와 내용, A만 복구한 결과, 중단됐을 때의 파일 상태를 따로 확인해야 하고, 검증한 실행과 배포 위치를 기록에 연결한다.</p>
          <p>과거 결정을 나중에 복원할 때는 당시 확인된 사실과 지금의 추정을 나눠 표시한다. 이유를 모르는 부분을 그럴듯한 설명으로 채우지 않는다. 문서 수가 늘어나는 것보다 실제 재검토에 필요한 조건이 남는지가 중요하다.</p>
        </div>
        <ContentBoundary article="architecture-decision-records" />
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건이 바뀌면 기록의 어느 부분을 볼까</h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>프로필별 파일을 채택했지만 이전 검사를 하지 않았다. Accepted만 보고 구현이 끝났다고 해도 될까? (답: 10절)</p>
          <p>작업자가 1개에서 4개로 늘었다. ADR-005를 고쳐 과거에도 4개였다고 쓰면 무엇을 잃을까? (답: 9절)</p>
          <p>분리 파일의 장점만 쓰고 여러 파일의 원자성 과제를 빼면 원문의 어느 필드가 불완전해질까? (답: 8절)</p>
        </div>
      </section>
    </div>
  );
}
