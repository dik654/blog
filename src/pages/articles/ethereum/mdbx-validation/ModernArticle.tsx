import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONDITIONS, OWNERS, BASE, STOP, RESTORE, METRICS, DECISION, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import MdbxValidationViz from "./viz/MdbxValidationViz";

const LABEL = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">다시 열어 본 A의 값은 기록과 일치할까?</h2>
        <MdbxValidationViz />
        <p className="text-lg leading-8"><LABEL>A</LABEL>101번에서 A를 new로 바꾼 뒤 프로그램을 멈췄다. 다시 연 파일이 뿌리 2를 가리키는데 A를 읽어 보니 100번에 저장했던 old가 나온다. 이렇게 두 세대가 섞였다면 기록 속도가 아무리 빨라도 그 설정을 채택할 수 없다.</p>
        <p>여기서는 격리한 환경에서 MDBX v0.14.3의 빌드와 동기화 방식을 비교할 시험을 설계한다. 아직 운영에 적용할지는 정하지 않았다. 자료의 크기와 저장 장치, 파일 시스템, 기록을 확정하는 데 허용할 시간부터 알아야 한다.</p>
        <p className="text-sm leading-6 text-muted-foreground">얼마 전까지의 기록을 복구해야 하는지(RPO)와 얼마 안에 복구해야 하는지(RTO)도 미정이다. O는 공식 자료의 내용, A는 가정과 제안, 물음표는 정할 조건, M은 측정 상태를 뜻한다.</p>
        <StorageEngineLocator current="mdbx-validation" />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 조건에서 시험했다는 근거를 남긴다</h2>
        <ShortExplainer spec={CONDITIONS} />
        <p><LABEL>O</LABEL>시험의 기준은 2026년 8월 9일 공개한 libmdbx v0.14.3의 소스 커밋 <code>f7a3a93</code>이다. 이 판본의 <code>mdbx.h</code>에는 기본 동기화 방식과 <code>MDBX_SAFE_NOSYNC</code>, <code>MDBX_UTTERLY_NOSYNC</code> 등이 나온다. 이름이 비슷해도 중단 뒤 허용하는 손실과 무결성 조건이 다르다.</p>
        <p><LABEL>A</LABEL>실행마다 기록표를 만든다. 소스 커밋(SHA)과 컴파일러, 빌드 옵션, <code>mdbx_chk -V</code> 출력을 남긴다. 페이지 크기와 파일을 연결할 범위, 환경과 트랜잭션에 지정한 설정도 빠짐없이 적는다.</p>
        <p>프로세스와 컨테이너의 구성, 파일 시스템과 마운트 옵션, 장치와 펌웨어, 쓰기 캐시 설정도 포함한다. 작업 순서와 난수 시드, 독립적으로 구한 기대 결과의 요약값도 남긴다. 조건이 다르면 같은 실험으로 묶지 않는다.</p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead className="text-muted-foreground"><tr><th className="px-3 py-3">경계</th><th className="px-3 py-3">반드시 고정할 값</th><th className="px-3 py-3">달라졌을 때 생기는 혼동</th></tr></thead>
            <tbody>
              {[
                ["라이브러리", "판본과 소스 커밋, 컴파일러와 빌드 옵션", "API와 잠금 형식, 기록 확정 절차의 차이"],
                ["MDBX", "동기화 설정과 페이지 크기, 연결할 범위의 하한과 현재 값, 상한", "손실 범위와 페이지 수, 공간 부족 시점의 차이"],
                ["운영체제", "커널과 파일 시스템, 마운트 옵션과 컨테이너의 프로세스 번호 관리 방식", "주소 연결과 잠금, 기록 내보내기와 실행 여부 판단의 차이"],
                ["저장 장치", "장치와 펌웨어, 캐시와 가상화 환경의 전원 조건", "기록을 내보냈다고 알린 때와 정전 뒤에도 남는 때의 차이"],
                ["작업", "자료 요약값과 키와 값의 분포, 작업 순서와 시드", "분할과 중복 값, 비슷한 위치를 다시 읽는 빈도와 응답 시간의 차이"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기록을 쓰는 쪽과 결과를 확인하는 쪽을 구분한다</h2>
        <ShortExplainer spec={OWNERS} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead className="text-muted-foreground"><tr><th className="px-3 py-3">상태</th><th className="px-3 py-3">기준 기록</th><th className="px-3 py-3">기록 담당</th><th className="px-3 py-3">읽는 구성요소</th></tr></thead>
            <tbody>
              {[
                ["시험 입력", "실행 기록표와 작업 내역", "시험 프로그램", "시험 대상과 대조표 작성기"],
                ["데이터베이스", "데이터와 잠금 파일, 메타데이터와 페이지 연결", "libmdbx", "mdbx_chk와 읽기 전용 확인 도구"],
                ["기대하는 행", "별도로 정렬한 다중 맵", "대조표 작성기", "결과 비교기"],
                ["중단 시점", "중단 일정과 프로세스 종료 기록", "중단 시험 도구", "결과 수집기"],
                ["관측값", "실행 번호를 단 측정 원자료", "읽기 전용 수집기", "분석 프로그램"],
                ["채택 여부", "설계 결정 기록과 산출물, 복구 기록", "서비스 담당 팀", "배포 프로그램"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <p><LABEL>A</LABEL>중단 시험 도구는 격리한 프로그램만 멈춘다. 데이터베이스 파일이나 대조표를 고치지 않는다. 수집기도 메타데이터와 읽기 작업, 지연 시간만 살핀다.</p>
        <p>수집기가 기록을 확정하거나 연결할 범위를 바꿔 버리면 중단 뒤에 발견한 세대가 MDBX와 시험 도구 중 어느 쪽이 만든 결과인지 알 수 없다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">정상적으로 기록했을 때의 답부터 맞춘다</h2>
        <ShortExplainer spec={BASE} />
        <p><LABEL>A</LABEL>프로세스 하나에 쓰기 작업은 하나만 두고 동시에 읽는 작업 수는 고정한다. 먼저 기록의 보존을 보장하는 기본 동기화 방식을 쓴다.</p>
        <p>동기화 방식과 판본, 연결할 범위 중 하나만 바꿔 본다. 처음부터 판본과 동기화 방식, 파일 시스템을 함께 바꾸면 성공으로 응답한 기록이 왜 사라졌는지, 응답 시간의 99백분위수(p99)가 왜 달라졌는지 밝히기 어렵다.</p>
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3">
          <div className="bg-background p-4"><strong className="text-sm">시험 대상</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">MDBX가 데이터 파일과 잠금 파일에 쓰고 새 세대의 기록을 만든다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">독립 대조표</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">같은 키와 값, DUPSORT 연산으로 기대하는 결과를 구한다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">확정 내역</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">기록을 확정할 때의 반환값과 트랜잭션 번호, 작업 위치와 요약값을 연결한다.</p></div>
        </div>
        <p><LABEL>O</LABEL>v0.14.3의 공개 API로 기록을 확정하는 데 걸린 시간과 읽는 쪽이 몇 세대 뒤에 있는지 확인할 수 있다. 연결할 공간이 모자라거나 읽기 등록 칸이 꽉 찼을 때의 오류도 구분한다.</p>
        <p>API만으로는 대상 장비에서 안전한 한도나 복구 시간을 알 수 없다. 정상적으로 기록을 확정하거나 취소하고 다시 연 뒤 모든 행이 대조표와 일치하는지 먼저 확인한다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">프로그램 중단과 정전을 따로 시험한다</h2>
        <ShortExplainer spec={STOP} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">
          {[
            ["01 · 정상 실행", "같은 순서로 추가와 갱신, 삭제, 취소와 확정을 실행한다. DUPSORT의 값 추가와 삭제, 커서 이동까지 시험 대상과 대조표에 적용한다."],
            ["02 · 프로그램 중단", "새 페이지를 만들고 메타데이터를 공개하고 동기화를 호출하는 각 단계의 전후에 멈출 지점을 둔다. 격리한 시험 프로그램만 종료한다."],
            ["03 · 다시 열기", "선택한 트랜잭션 번호와 뿌리, 전체 행과 중복 값의 순서를 확정 내역 및 대조표와 비교한다. 서로 다른 세대가 섞인 결과는 기각한다."],
            ["04 · 전원 조건", "안전한 가상 장비나 전용 시험 장비에서 별도로 시험한다. 기록을 장치로 내보내는 순서와 장치의 캐시까지 고려한다."],
            ["05 · 수명과 한도", "오래 읽는 작업과 끝난 작업의 등록 처리, 읽기 등록 칸 부족과 쓰기 경합을 재현한다. 파일을 연결할 범위가 커지거나 한도에 닿을 때도 시험한다."],
            ["06 · 반복과 비용", "같은 시드와 중단 일정으로 반복한다. 정확성을 확인한 실행끼리 지연 시간과 실제 메모리 점유량(RSS), 페이지 폴트와 장치에 쓴 양을 비교한다."],
          ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}
        </ol>
        <p><LABEL>?</LABEL>중단 시점을 기록하는 방법과 가상 장비가 쓰기를 내보낼 때 보장하는 범위, 반복 횟수, 허용 손실과 복구 목표 시간은 시험 환경에 맞게 정한다. <code>SIGKILL</code>로 프로그램을 끝낸 뒤 복구해도 정전이나 커널 중단을 견딘다고 단정할 수 없다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">차이가 나면 파일을 보존하고 이전 상태에서 복구한다</h2>
        <ShortExplainer spec={RESTORE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["발견", "다시 연 결과와 대조표, mdbx_chk 검사 결과의 차이"],
            ["격리", "시험 대상의 쓰기 중지와 사본 보존"],
            ["대체", "검증한 이전 프로그램과 이전 세대의 자료"],
            ["복구", "백업이나 사본으로 복원하거나 재구성한 뒤 전체 행 대조"],
            ["재진입", "새 실행 결과와 설계 결정 기록 승인"],
          ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><LABEL>A</LABEL>데이터베이스 형식이나 빌드와 잠금 조건이 바뀌면 이전 실행 파일로 데이터 파일과 잠금 파일을 모두 안전하게 열 수 있는지 확인한다.</p>
        <p>호환 여부가 확실하지 않으면 보관한 이전 세대나 검증한 백업에서 복구한다. 전체 행과 DUPSORT에서 중복 값의 순서까지 다시 대조한다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">복구를 확인한 뒤 응답 시간과 공간을 비교한다</h2>
        <ShortExplainer spec={METRICS} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["정확성", "다시 연 파일의 트랜잭션 번호와 뿌리, 전체 행과 DUPSORT 순서의 일치 여부"],
            ["내구성", "성공으로 응답한 쓰기, RPO와 RTO, 동기화 시간"],
            ["페이지 수명", "가장 오래된 읽기 시점과 빠진 페이지, 연결 범위의 증가량과 RSS"],
            ["사용자 영향", "확정과 읽기 시간의 p50·p95·p99, 시간 초과와 오류"],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><LABEL>A</LABEL>페이지 폴트는 저장 장치를 읽어야 하는 경우(major)와 그러지 않아도 되는 경우(minor)로 나눈다. 수정한 뒤 아직 쓰지 않은 양과 장치에 쓰는 양을 바이트로 재고 장치의 지연 시간과 나란히 본다.</p>
        <p>확정에 걸린 평균 시간과 오래 걸린 동기화 시간도 따로 살핀다. 연결한 주소 범위와 RSS를 구분한다. 오래 읽는 작업이 있는 실행과 없는 실행도 나눠 비교한다.</p>
        <p><LABEL>M</LABEL>아직 대상 환경에서 측정한 값이 없다. 더 빠른 동기화 방식이나 기록을 하나도 잃지 않는 목표(RPO 0)를 만족하는 장치가 무엇인지는 판단할 수 없다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어떤 결과가 나와야 변경안을 채택할까?</h2>
        <ShortExplainer spec={DECISION} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p>현재는 <strong>제안 단계(proposed)</strong>다.</p>
          <p className="mt-2">v0.14.3의 기본 동기화 설정에서 하나씩 쓰고 다시 연다. 기대한 답과 실제 답이 일치한 기록을 남긴다.</p>
          <p className="mt-2">허용 손실과 복구 시간 목표를 지키고 중단 시험과 경곗값 시험을 모두 통과해야 채택할 수 있다. 반복 시험에서는 기록 확정과 읽기의 서비스 목표(SLO), 공간 한도까지 지켜야 한다.</p>
          <p className="mt-2">세대가 섞이거나 대조표와 다르면 기각한다. 성공으로 알린 기록을 허용 범위보다 많이 잃거나 중복 값의 순서가 달라지거나 안전하게 복구하고 되돌릴 방법이 없어도 기각한다.</p>
          <p className="mt-2">판본과 빌드, 동기화 방식, 파일 시스템과 장치, 컨테이너 구성과 자료 분포, RPO나 RTO가 바뀌면 다시 검토한다.</p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 자료로 알 수 있는 것과 직접 재야 할 것</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Mithril-mine/libmdbx v0.14.3 · f7a3a93" citeKey={1} href="https://github.com/Mithril-mine/libmdbx/tree/f7a3a9323cacacfa9dc6137ae7a7252a67744ff0"><p><LABEL>O</LABEL>시험할 판본의 소스와 시험 코드, 변경 이력을 고정한 시점에서 확인했다.</p><p>공개한 변경 사항과 v0.14.3의 구현에 한정한다. 대상 장비의 복구와 성능은 따로 측정해야 한다.</p></CitationBlock>
        <CitationBlock source="libmdbx v0.14.3 · mdbx.h sync modes와 transaction API" citeKey={2} href="https://github.com/Mithril-mine/libmdbx/blob/f7a3a9323cacacfa9dc6137ae7a7252a67744ff0/mdbx.h"><p><LABEL>O</LABEL>기본 동기화와 두 비동기 설정의 차이, 트랜잭션을 확정하는 API와 읽기 지연, 공간 부족과 DUPSORT 기능을 확인했다.</p><p>파일 시스템과 장치가 실제로 이 약속을 지키는지는 따로 시험해야 한다.</p></CitationBlock>
        <CitationBlock source="libmdbx v0.14.3 · README" citeKey={3} href="https://github.com/Mithril-mine/libmdbx/blob/f7a3a9323cacacfa9dc6137ae7a7252a67744ff0/README.md"><p><LABEL>O</LABEL>한 번에 하나씩 쓰면서 동시에 읽는 구조와 페이지를 복사하는 방식, 긴 읽기가 페이지 회수를 늦추는 조건, 프로세스와 컨테이너의 제약을 확인했다.</p><p><LABEL>M</LABEL>이 판본을 대상 서비스 장비에 설치하거나 중단 시험을 해 본 결과는 아직 없다.</p></CitationBlock>
      </section>

      <StorageEngineMapReturn current="mdbx-validation" />
    </article>
  );
}
