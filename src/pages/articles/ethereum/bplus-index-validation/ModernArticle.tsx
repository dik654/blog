import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECORD, MATCH, RESTORE, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import BplusValidationViz from "./viz/BplusValidationViz";
import BplusBoundaryInputViz from "./viz/BplusBoundaryInputViz";

const LABEL = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">다시 연 색인에서 25를 찾을 수 있을까</h2>
        <BplusValidationViz />
        <p className="text-lg leading-8"><LABEL>A</LABEL>네 칸이 찬 잎에 25를 넣는다. 잎을 둘로 나눈 뒤 새 잎에 25를 썼다. 이때 부모의 연결이 빠졌다면 뿌리에서 25까지 갈 수 있을까? 시험할 색인이 부모 연결만 따라간다면 저장에 성공했다고 알린 키도 찾지 못할 수 있다.</p>
        <p>여기서는 별도 환경에서 B+ 트리의 페이지 형식과 비교 규칙, 분할과 삭제를 바꿔 보는 시험을 설계한다. 대상 엔진과 자료, 장비, 서비스 목표(SLO)는 아직 정해지지 않았다. 성능과 복구 결과는 미측정이며 어느 구현을 채택할지 결정하기 전이다.</p>
        <p className="text-sm leading-6 text-muted-foreground">O는 공식 자료에서 확인한 사실이고 A는 시험용 가정과 제안이다. 물음표는 정할 값, M은 측정 상태를 가리킨다.</p>
        <StorageEngineLocator current="bplus-index-validation" />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">시험 조건과 결과는 누가 기록할까</h2>
        <ShortExplainer spec={RECORD} />
        <p><LABEL>A</LABEL>시험마다 실행 기록표를 만든다. 배포판과 소스 커밋(SHA), 빌드 옵션, 페이지 형식의 버전과 크기, 키 비교와 문자열 정렬 규칙을 적는다. 중복 키와 널(null) 값의 순서, 최소 점유율, 분할 규칙도 정한다.</p>
        <p>파일 시스템과 마운트 옵션, 동기화 정책, CPU와 메모리, 저장 장치도 남긴다. 자료를 구분할 요약값과 작업 기록, 난수의 시작값인 시드를 맞춘다.</p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[42rem] border-collapse text-left text-xs leading-5">
            <thead className="text-muted-foreground"><tr><th className="px-3 py-3">상태</th><th className="px-3 py-3">기준 기록</th><th className="px-3 py-3">기록 담당</th><th className="px-3 py-3">오류를 확인할 곳</th></tr></thead>
            <tbody>
              {[
                ["입력", "실행 기록표와 작업 내역", "시험 프로그램", "요약값과 순서, 시드의 불일치"],
                ["색인 상태", "페이지 연결과 메타데이터, 빈 페이지 목록", "시험할 엔진", "다시 열 때 나는 오류와 구조 위반"],
                ["기대 결과", "독립된 정렬 맵", "비교 프로그램", "단건과 범위 조회의 차이"],
                ["측정값", "실행 번호를 단 원자료", "읽기 전용 수집기", "비어 있는 구간과 계수기 초기화"],
                ["채택 여부", "설계 결정 기록과 산출물, 복구 기록", "서비스 담당 팀", "승인 근거 누락"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <p><LABEL>A</LABEL>중간 종료를 맡은 프로그램은 별도 환경에서 시험 대상만 멈춘다. 페이지나 대조표는 고치지 않는다. 수집기도 관찰만 한다. 뿌리의 위치나 빈 페이지 목록을 서로 다른 두 프로그램이 바꾸면 어느 쪽이 결과를 만들었는지 알 수 없다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 작업을 독립된 두 곳에서 실행하는 이유</h2>
        <ShortExplainer spec={MATCH} />
        <p><LABEL>A</LABEL>기준이 될 최소 구성에는 페이지 형식과 비교 규칙을 하나씩 둔다. 압축과 동시 작업, 미리 읽기, 캐시 조정은 끄거나 조건을 고정한다. 같은 작업을 별도의 정렬 맵에도 넣는다. 한 번에 한 항목만 바꾸면 조회 결과가 달라진 원인이 비교 규칙인지 분할 방식인지 구분할 수 있다.</p>
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3">
          <div className="bg-background p-4"><strong className="text-sm">시험할 색인</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">페이지를 연결하고 색인 파일에 쓴다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">독립 대조표</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">키의 순서와 단건 및 범위 조회의 기대 결과를 계산한다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">시험 프로그램</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">작업 순서와 중단 지점, 결과를 기록한다.</p></div>
        </div>
        <p><LABEL>O</LABEL>PostgreSQL 18.6의 nbtree는 리먼과 야오(Lehman–Yao)의 방식에 따라 상한 키(high key)와 오른쪽 연결을 둔다. VACUUM은 일부만 찬 두 페이지를 교과서 모형처럼 합치지 않는다. 잎이 완전히 비었을 때 삭제를 검토한다.</p>
        <p>따라서 교과서의 재분배와 병합을 시험할 때 쓴 예를 PostgreSQL의 삭제 동작에 그대로 적용하면 안 된다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">네 칸에 다섯 번째 키를 넣을 때 확인할 것</h2>
        <BplusBoundaryInputViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">
          {[
            ["01 · 용량의 앞뒤", "빈 상태와 뿌리만 있는 상태부터 시작한다. 용량보다 하나 적게, 정확히 용량만큼, 하나 많게 넣는다. 오름차순과 내림차순, 무작위 순서와 중복 키를 시험한다."],
            ["02 · 구조 변화", "분할이 위로 이어져 뿌리가 한 층 높아지는 과정을 본다. 삭제에 따른 재분배와 병합, 뿌리 줄이기는 구현이 지원하는 경우에 따로 시험한다."],
            ["03 · 조회 대조", "각 단계에서 모든 키와 없는 키를 조회한다. 양 끝을 포함하거나 제외한 범위의 결과와 중복 키의 순서도 대조표와 맞춰 본다."],
            ["04 · 중간 종료", "페이지에 기록하거나 부모에 자식의 위치를 연결하는 단계, 뿌리와 메타데이터, 빈 페이지 목록이 반영되기 전후를 살핀다. 시험용 프로그램만 종료한다."],
            ["05 · 다시 열기", "뿌리에서 모든 잎에 도달하는지 확인한다. 경곗값과 잎의 순서, 잎까지의 깊이와 점유율도 확인한다."],
            ["06 · 제품별 검사", "제품의 무결성 검사기로 추가 확인한다. 검사기가 다루지 않는 범위도 기록한다."],
          ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}
        </ol>
        <p><LABEL>O</LABEL>PostgreSQL의 <code>bt_index_check</code>는 B 트리의 정렬 순서 같은 조건을 확인한다. <code>bt_index_parent_check</code>는 부모와 자식 관계도 살핀다. amcheck는 특정 손상을 밝혀낼 수 있다. 아무것도 발견하지 못해도 손상이 전혀 없다고 단정할 수 없어 독립 대조와 중간 종료 시험을 함께 한다.</p>
        <p><LABEL>?</LABEL>실제 작업 수와 자료 크기, 중단 지점을 재현할 방법, 허용 오류율과 반복 횟수는 엔진의 동작을 확인한 뒤 정한다. 트랜잭션을 확정하는 시점과 복구 기록(WAL), 메타데이터를 반영하는 순서가 제품마다 다르다. 트리 모양만으로 장애 전후에 어떤 기록이 남을지 알 수 없다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">오류가 난 색인을 보존하고 이전 상태로 돌아가기</h2>
        <ShortExplainer spec={RESTORE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["발견", "기대 결과와 다른 값, 다시 열 때의 오류, 구조 위반을 확인한다."],
            ["격리", "시험 대상의 쓰기를 멈춘다."],
            ["보존", "문제가 난 파일과 작업 기록을 복사한다."],
            ["대체", "이전 색인이나 원본 표를 쓴다."],
            ["재진입", "다시 만들고 대조한 기록을 승인한다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><LABEL>A</LABEL>이전 버전에서 새 페이지 형식과 비교 규칙, 문자열 순서, 중복 키의 표현을 읽을 수 있는지 확인한다. 호환되지 않으면 실행 파일만 바꿔도 되돌아가지 않는다. 원본 표나 이전에 보관한 사본에서 색인을 새로 만든다. 단건과 범위 조회를 대조한 뒤에만 요청을 옮긴다.</p>
        <p><LABEL>O</LABEL>공식 amcheck 문서도 발견한 손상을 일괄해서 고치는 방법은 없다고 밝힌다. <code>REINDEX</code>로 복구할 수 있는지는 제품과 손상 범위에 따라 따로 판단해야 한다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조회 한 번에 읽은 페이지 수와 응답 시간</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["구조", "높이와 할당한 페이지 수, 실제로 쓰는 페이지 수와 채움 비율을 기록한다."],
            ["읽기", "단건과 범위 조회에서 각각 읽은 페이지 수와 캐시 상태를 확인한다."],
            ["쓰기", "분할과 페이지 삭제, 복구 기록과 동기화에 쓴 바이트를 잰다."],
            ["사용자 영향", "응답 시간의 p50·p95·p99와 다시 열거나 새로 만드는 데 걸린 시간을 잰다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><LABEL>M</LABEL>실제 장비에서 측정한 결과는 아직 없다. 캐시를 미리 채웠는지와 미리 읽기, 페이지 압축, 동기화 시점, 동시 작업 수를 맞춘 뒤 p99를 비교한다. 그래야 요청의 99%가 끝나는 시간이 왜 달라졌는지 판단할 수 있다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">새 색인을 채택하거나 기각할 조건</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p>현재는 <strong>제안 단계(proposed)</strong>다.</p>
          <p className="mt-2">먼저 페이지 형식과 비교 규칙을 고정한 작은 색인을 독립된 정렬 맵과 비교해 정확성의 기준을 세운다.</p>
          <p className="mt-2">모든 경곗값과 다시 열기, 장애 복구 시험을 통과해야 채택할 수 있다. 서비스 목표와 용량 한도 안에서 반복 시험을 할 때마다 페이지 비용과 느린 요청의 응답 시간도 개선돼야 한다.</p>
          <p className="mt-2">도달할 수 없는 페이지가 있거나 단건과 범위 조회의 답이 다르면 기각한다. 안전하게 다시 만들거나 대체할 경로가 없는 경우, 형식이 맞지 않는 경우, 운영자가 복구를 재현할 수 없는 경우도 기각한다.</p>
          <p className="mt-2">자료 분포와 비교 규칙, 페이지 형식과 장치, 동기화 정책이나 배포판이 바뀌면 재검토한다. 새 장애 시험에서 기존 가정이 틀렸다고 드러나도 마찬가지다.</p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">PostgreSQL의 검사 도구가 확인하는 범위</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="PostgreSQL 18.6 · nbtree README @ 724edf9" citeKey={1} href="https://github.com/postgres/postgres/blob/724edf9bde9d356724ad384a2e196edc3c9f80f7/src/backend/access/nbtree/README"><p><LABEL>O</LABEL>이 판본의 소스 문서에서 상한 키와 오른쪽 연결, 조회와 동시에 진행되는 분할, 빈 페이지 삭제 규칙을 확인했다.</p><p>PostgreSQL의 nbtree 구현에 한정한다. 다른 구현은 동시 작업과 삭제를 다르게 처리할 수 있다.</p></CitationBlock>
        <CitationBlock source="PostgreSQL 18 · amcheck" citeKey={2} href="https://www.postgresql.org/docs/18/amcheck.html"><p><LABEL>O</LABEL>B 트리의 구조와 부모 연결, 원본 표의 항목이 색인에 있는지 확인하는 heapallindexed의 기능을 살폈다. 검사에 필요한 잠금과 비용도 확인했다.</p><p>검사기가 다루는 범위를 따져야 한다. 통과해도 시험 대상의 무결성과 복구 가능성은 따로 확인한다.</p></CitationBlock>
        <CitationBlock source="PostgreSQL 18.6 Release" citeKey={3} href="https://www.postgresql.org/docs/18/release-18-6.html"><p><LABEL>O</LABEL>고정한 소스 커밋에 해당하는 배포판의 공개 시점과 수정 범위를 확인할 수 있다.</p><p><LABEL>M</LABEL>이 배포판을 대상 환경에 설치하거나 성능을 측정한 결과는 아직 없다.</p></CitationBlock>
      </section>

      <StorageEngineMapReturn current="bplus-index-validation" />
    </article>
  );
}
