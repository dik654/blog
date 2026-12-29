import ShortExplainer from "@/components/viz/ShortExplainer";
import { BASE, TRIAL, COST, RESTORE, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import LsmValidationViz from "./viz/LsmValidationViz";
import StallDefaultsViz from "./viz/StallDefaultsViz";

const LABEL = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">복구한 답이 다르면 왜 성능 비교를 멈출까</h2>
        <LsmValidationViz />
        <p className="text-lg leading-8"><LABEL>A</LABEL>쓰기 버퍼를 바꾼 뒤 평균 처리량이 늘었다고 하자. 그런데 성공을 알린 값 하나가 재시작 뒤에 사라졌다. 이 시험에서 먼저 할 일은 잃어버린 값이 어느 단계까지 기록됐는지 확인하는 것이다.</p>
        <p>여기서는 별도로 마련한 시험 환경에서 LSM 설정을 비교하는 방법을 다룬다. 실제 자료 크기와 쓰기 분포, 동기화 방식, 장치와 서비스 목표(SLO)는 아직 정해지지 않았다. 어느 설정이 빠르거나 안전한지는 측정하지 않았다. 운영에 적용할지 결정하기 전 단계다.</p>
        <p className="text-sm leading-6 text-muted-foreground">O는 공식 자료에서 확인한 사실, A는 시험을 위한 가정과 제안이다. 물음표는 정해야 할 값, M은 측정 상태를 가리킨다.</p>
        <StorageEngineLocator current="lsm-engine-validation" />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">L0 파일 20개와 36개는 무엇을 뜻할까</h2>
        <StallDefaultsViz />
        <p><LABEL>O</LABEL>록스디비(RocksDB)의 <code>2dc6bc5</code> 판본은 기본으로 쓰기 버퍼를 64MiB씩 최대 2개 둔다. 첫 층인 L0의 파일이 20개면 쓰기를 늦추고 36개면 멈춘다. 병합을 기다리는 양의 기본 기준은 지연이 64GiB, 중단이 256GiB다. 이 값이 해당 서비스에 적합한지는 시험해야 알 수 있다.</p>
        <p><LABEL>A</LABEL>시험마다 실행 기록표(manifest)를 남긴다. 엔진의 소스 커밋과 빌드 옵션, 데이터베이스와 각 열 그룹(column family)의 설정 전체를 적는다. 파일 시스템과 마운트 옵션, 장치 모델과 펌웨어, CPU와 메모리도 기록한다.</p>
        <p>자료를 식별할 요약값과 작업 순서, 난수의 시작값인 시드도 맞춘다. 캐시에 자료가 어느 정도 올라와 있는지, 압축 전과 후 중 어느 쪽의 바이트를 잴지도 정한다.</p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[42rem] border-collapse text-left text-xs leading-5">
            <thead className="text-muted-foreground"><tr><th className="px-3 py-3">상태</th><th className="px-3 py-3">기준 기록</th><th className="px-3 py-3">기록 담당</th><th className="px-3 py-3">오류를 확인할 곳</th></tr></thead>
            <tbody>
              {[
                ["시험 입력", "실행 기록표와 작업 순서", "시험 프로그램", "자료 요약값이나 시드가 다름"],
                ["데이터베이스 내부", "WAL·MANIFEST·SST", "록스디비", "다시 열기 결과와 검사합, LOG"],
                ["기대 결과", "별도 정렬 맵으로 만든 대조표", "독립 비교 프로그램", "키와 시점별 결과 차이"],
                ["성능 지표", "실행 번호를 붙인 원자료", "측정값 수집기", "빠진 구간과 계수기 초기화"],
                ["채택 여부", "설계 결정 기록과 선택한 설정", "서비스 담당 팀", "이전 설정으로 복구한 기록"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">버퍼와 병합 방식을 따로 바꾸는 이유</h2>
        <ShortExplainer spec={BASE} />
        <p><LABEL>A</LABEL>기준 A에서는 해당 판본의 기본 층별 병합(leveled)을 쓰고 설정 전체를 출력해 둔다. 버퍼 크기나 개수를 병합 방식과 한꺼번에 바꾸면 무엇 때문에 쓰기 지연이 달라졌는지 알기 어렵다.</p>
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3">
          <div className="bg-background p-4"><strong className="text-sm">A · 기준 설정</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">기본값으로 결과의 정확성과 장애 뒤 복구 여부를 먼저 확인한다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">B · 버퍼 변경</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">버퍼 조건 하나만 바꾸고 메모리와 복구, 파일 생성과 쓰기 지연을 살핀다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">C · 병합 방식 변경</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">자료와 캐시 조건을 맞추고 층별 병합과 크기별 병합(tiered)을 따로 비교한다.</p></div>
        </div>
        <p><LABEL>A</LABEL>서로 다른 조정기가 쓰기 속도나 병합 스레드 수를 동시에 바꾸지 않도록 한다. 응용 프로그램의 속도 제한과 록스디비의 쓰기 제어, 외부 cgroup의 입출력 제한이 함께 작동한다면 어느 순서로 적용되고 어디서 실제로 제한이 걸렸는지 실행 기록표에 적는다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 입력으로 복구 결과를 대조하는 순서</h2>
        <ShortExplainer spec={TRIAL} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">
          {[
            ["01 · 입력 재생", "덮어쓰기와 삭제, 단건 및 범위 조회를 섞는다. 특정 키에 요청이 쏠리거나 짧은 시간에 쓰기가 몰리는 구간도 넣는다. 기준과 후보에서 시드와 순서를 맞춘다."],
            ["02 · 중간 종료", "복구 기록(WAL)의 동기화 전후와 메모리 표를 동결할 때, 정렬 파일을 만들 때를 나눠 본다. 파일 목록(MANIFEST)을 등록하거나 병합 결과를 적용하는 시점도 포함한다. 별도 환경에서 시험용 프로그램만 종료한다."],
            ["03 · 복구 대조", "재시작한 뒤 모든 키의 값과 삭제 내역을 독립 대조표와 비교한다. 같은 지점까지 작업을 재생해 얻은 스냅숏의 답도 확인한다. 한 건이라도 다르면 중단한다."],
            ["04 · 비용 측정", "앞의 조건을 모두 통과한 경우에만 WAL과 정렬 파일 생성, 병합에 든 읽기와 쓰기를 잰다. L0 파일 수와 병합 대기량, 쓰기 지연, p50과 p99, 복구 시간도 함께 기록한다."],
          ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}
        </ol>
        <p>록스디비에서 읽는 시점을 고정하는 스냅숏은 재시작 뒤에 남지 않는다. 종료 전에 기록해 둔 조회 결과와 같은 순서로 다시 실행한 결과를 맞춰 본다.</p>
        <p><LABEL>?</LABEL>작업 수와 자료 크기, 쓰기가 몰리는 시간, 허용할 p99, 장치의 쓰기 내구성과 복구 목표는 대상 서비스에 맞게 정한다. 아직 정하지 않은 값으로 통과 여부를 판단할 수는 없다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">쓰기 증폭과 지연을 같은 구간에서 재는 법</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["정확성", "값과 삭제 표시, 시점별 결과가 같은지 확인한다. 검사합과 다시 연 결과도 확인한다."],
            ["증폭", "같은 시간 동안 더 읽은 양과 더 쓴 양, 추가로 쓴 공간을 나눠 본다."],
            ["밀린 일", "동결된 메모리 표 수, L0 파일 수, 병합 대기량, 쓰기 지연 시간(마이크로초)을 잰다."],
            ["사용자 영향", "쓰기와 읽기의 p50·p95·p99, 시간 초과, 복구 시간을 본다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><LABEL>A</LABEL>p50은 응답 시간의 가운데 값이고 p95와 p99는 각각 95%와 99%의 요청이 끝나는 시간이다. 누적 계수기는 시험 종료 값에서 시작 값을 뺀다. 중간에 초기화된 적은 없는지 살핀 뒤 같은 시각의 LOG에서 지연 원인을 찾는다.</p>
        <p>병합 결과만 세고 WAL과 정렬 파일 생성을 빼면 쓰기 증폭을 계산할 때 분자가 바뀐다. 압축한 파일의 크기와 압축하기 전 사용자 바이트를 구별하지 않아도 비교 조건이 달라진다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기존 설정으로 돌아가기 전에 확인할 호환성</h2>
        <ShortExplainer spec={RESTORE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["발견", "대조 결과와 검사합, 쓰기 지연 경보를 확인한다."],
            ["격리", "후보 설정으로 쓰는 일을 멈춘다."],
            ["대체", "기준 설정을 사용한다."],
            ["복구", "원래의 작업 기록을 재생하고 다시 연 결과를 대조한다."],
            ["재진입", "다시 시험한 기록을 검토해 승인한다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><LABEL>A</LABEL>기존 설정으로 돌아가기 전에 후보가 만든 정렬 파일의 형식과 압축 방식, 키 비교기와 병합 연산자, 열 그룹의 구조를 확인한다. 이전 프로그램이 읽을 수 없다면 설정 파일만 되돌려도 복구되지 않는다. 사본에서 자료를 내보내 다시 만들거나 미리 보관한 백업으로 복구할 방법이 필요하다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어떤 결과가 나오면 변경을 기각할까</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>제안 단계(proposed)</strong>다. 아직 시험하지 않았다.</p>
          <p className="mt-2">먼저 고정한 판본의 기준 설정으로 중간 종료 전후의 결과를 독립 대조표와 비교한다.</p>
          <p className="mt-2">정확성과 복구 시험을 모두 통과해야 채택할 수 있다. 서비스 목표와 용량, 장치 내구성 조건을 만족하면서 반복 시험에서 느린 요청의 응답 시간과 쓰기 지연이 함께 개선돼야 한다.</p>
          <p className="mt-2">스냅숏 결과에 차이가 있거나 성공을 알린 값을 잃으면 기각한다. 이전 형식과 호환되지 않거나 안전하게 되돌릴 수 없을 때도 마찬가지다. 운영자가 복구 과정을 재현할 수 있어야 한다.</p>
          <p className="mt-2">작업 분포나 장치, 자료 크기, 동기화 정책 또는 록스디비 판본이 달라지면 다시 시험한다. 새 장애 시험에서 기존 가정이 틀렸다고 드러나면 결정도 재검토한다.</p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 자료에서 확인한 값과 시험으로 알아낼 값</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="RocksDB 공식 Wiki · Write Stalls" citeKey={1} href="https://github.com/facebook/rocksdb/wiki/Write-Stalls">
          <p><LABEL>O</LABEL>메모리 표 수와 L0 파일 수, 병합 대기량 때문에 쓰기가 늦어지거나 멈출 때 어디를 살펴봐야 할지 확인했다.</p>
          <p>서비스에 맞는 제한값은 따로 찾아야 한다.</p>
        </CitationBlock>
        <CitationBlock source="RocksDB 공식 Wiki · Basic Operations" citeKey={2} href="https://github.com/facebook/rocksdb/wiki/Basic-Operations">
          <p><LABEL>O</LABEL>동기화 여부와 WAL을 끈 경우에 따라 프로그램이 종료되거나 전원이 꺼질 때 복구할 수 있는 범위가 다르다.</p>
          <p>운영체제와 파일 시스템, 장치가 이 조건을 지키는지는 별도 환경에서 시험한다.</p>
        </CitationBlock>
        <CitationBlock source="facebook/rocksdb · commit 2dc6bc5" citeKey={3} href="https://github.com/facebook/rocksdb/tree/2dc6bc51b498c7fcae16e78a54de9058181c8b75">
          <p><LABEL>O</LABEL>이 판본의 기본값과 쓰기를 제한하는 조건, WAL과 메모리 표에 기록하는 순서, 스냅숏을 보존하며 파일을 합치는 동작을 확인했다.</p>
          <p><LABEL>M</LABEL>대상 환경의 성능과 복구 결과는 모두 미측정이다.</p>
        </CitationBlock>
      </section>

      <StorageEngineMapReturn current="lsm-engine-validation" />
    </article>
  );
}
