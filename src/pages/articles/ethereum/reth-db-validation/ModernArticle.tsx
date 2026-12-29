import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECORD, OWNER, MATCH, PHASE, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import RethStorageMigrationViz from "./viz/RethStorageMigrationViz";
import RethRollbackLocationViz from "./viz/RethRollbackLocationViz";

const LABEL = ({ children }: { children: ReactNode }) => <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>;

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">자료를 옮기다 멈춰도 같은 블록이 보일까?</h2>
        <RethStorageMigrationViz />
        <p className="text-lg leading-8"><LABEL>A</LABEL>V1에서 V2로 옮기는 도중에 멈췄다. 다시 실행하니 이미 V2라고 나온다. 이 말만 듣고 다시 요청을 받아도 될까? 저장 설정을 바꾸고 난 뒤에도 예전 표를 정리하고 필요한 자료를 다시 만드는 단계가 남아 있을 수 있다.</p>
        <p>이 글은 Reth v2.8.1에서 저장 방식을 바꾸기 전에 해 볼 시험을 제안한다. 격리한 사본에서 자료를 옮기거나 평소처럼 기록을 확정하는 도중에 멈춘다. 다시 시작한 뒤 같은 체인을 읽는지 확인한다.</p>
        <p className="text-sm leading-6 text-muted-foreground">아직 운영에 적용할지는 결정하지 않았다. 대상 환경에서 복구 시간과 성능도 측정하지 않았다. O는 공식 자료에서 확인한 내용이고 A는 시험을 위한 가정과 제안이다. 물음표는 정할 조건, M은 측정 상태를 뜻한다.</p>
        <StorageEngineLocator current="reth-db-validation" />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">버전과 체인, 세 저장소를 한 시점으로 맞춘다</h2>
        <ShortExplainer spec={RECORD} />
        <p><LABEL>O</LABEL>시험의 기준은 2026년 10월 23일 공개한 Reth v2.8.1이다. 판본 안내에는 v2.8.0과 비교해 데이터베이스가 바뀌지 않았다고 적혀 있다. V1 자료를 실제로 어디로 옮기고 어떤 순서로 처리하는지는 v2.8.1 소스에서 따로 확인한다.</p>
        <p>실행 번호 하나에 아래 자료를 묶는다. 옮기기 전의 상태를 보존해야 되돌렸을 때 같은 블록과 같은 값을 읽는지 확인할 수 있다.</p>
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5"><thead className="text-muted-foreground"><tr><th className="px-3 py-3">묶음</th><th className="px-3 py-3">고정할 값</th><th className="px-3 py-3">되돌릴 자료</th></tr></thead><tbody>{[
          ["실행 파일", "v2.8.1과 소스 커밋, 빌드와 명령줄 옵션", "검증한 이전 실행 파일"],
          ["MDBX", "데이터와 잠금 파일, 단계별 처리 지점과 설정", "같은 시점의 전체 사본"],
          ["정적 파일", "구간별 블록 범위와 헤더, 검사합", "디렉터리 사본"],
          ["RocksDB", "열 묶음과 순번, 실행 옵션", "데이터베이스 사본 또는 다시 만들 때 쓸 입력"],
          ["체인", "네트워크와 마지막 블록 번호 및 해시, 자료 정리 방식과 최초 블록", "같은 체인의 시험 자료"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">저장 설정을 바꿀 때는 공식 명령의 순서를 따른다</h2>
        <ShortExplainer spec={OWNER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5"><thead className="text-muted-foreground"><tr><th className="px-3 py-3">상태</th><th className="px-3 py-3">기준 기록</th><th className="px-3 py-3">기록 담당</th><th className="px-3 py-3">검증자</th></tr></thead><tbody>{[
          ["이전 단계", "실행 기록표와 명령 실행 내역", "이전 시험 도구", "수집기"],
          ["정적 파일의 범위", "구간별 헤더와 파일 범위", "정적 파일 제공 계층", "범위와 검사합 확인 도구"],
          ["이력 색인", "RocksDB의 열 묶음", "RocksDB 제공 계층", "진행 상황 확인 도구"],
          ["공개 지점", "MDBX의 단계별 처리 지점", "Reth의 데이터베이스 트랜잭션", "읽기 전용 조회 도구"],
          ["저장 버전", "MDBX의 StorageSettings", "migrate-v2 명령", "시작 전 확인 절차"],
          ["채택 여부", "설계 결정 기록과 산출물의 요약값", "서비스 담당 팀", "배포 프로그램"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>A</LABEL>시험 도구는 공식 명령을 시작하거나 중간에 멈추고 사본을 보존한다. 세 저장소의 표와 설정은 직접 고치지 않는다. 외부 프로그램이 표를 먼저 비우거나 <code>StorageSettings</code>를 바꾸면 자료를 옮기는 순서가 달라져 Reth가 실제로 어떻게 복구하는지 알 수 없게 된다.</p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">V1과 V2에서 같은 블록을 찾아본다</h2>
        <ShortExplainer spec={MATCH} />
        <p><LABEL>A</LABEL>원본 V1의 한 시점에 해당하는 자료를 읽기 전용으로 보존한다. 사본 하나를 끝까지 V2로 옮긴 뒤 기준 체인의 마지막 블록 번호와 해시, 상태 루트를 대조한다.</p>
        <p>영수증과 보낸 사람, 변경 내역, 거래 조회와 계정 및 저장 공간의 이력도 비교한다. 같은 질문에 대해 데이터 제공 계층이 돌려준 값까지 맞춰 본다.</p>
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3"><div className="bg-background p-4"><strong className="text-sm">V1 대조 자료</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">옮길 자료가 MDBX에 있는 원본</p></div><div className="bg-background p-4"><strong className="text-sm">V2 시험 자료</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">세 저장소에 자료를 나눠 둔 사본</p></div><div className="bg-background p-4"><strong className="text-sm">조회 기록</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">같은 블록 번호와 해시로 얻은 답</p></div></div>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">자료가 옮겨지는 단계마다 멈추고 다시 확인한다</h2>
        <ShortExplainer spec={PHASE} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 시작 전", "V1인지 확인한다. 남은 공간과 보존한 사본, 체인 자료의 요약값을 기록한다."],
          ["02 · 변경 내역", "계정과 저장 공간의 변경 내역을 정적 파일로 옮기는 중에 멈춘다."],
          ["03 · 영수증", "영수증을 복사하고 구간을 확정하기 전후에 멈춘다. 필요한 범위를 모두 읽을 수 있는지 확인한다."],
          ["04 · 색인", "거래 해시와 번호의 대응, 계정과 저장 공간의 이력 색인을 RocksDB로 옮기는 중에 멈춘다."],
          ["05 · 버전 변경", "StorageSettings를 V2로 바꾸기 직전과 직후에 멈춘다. 다시 실행했을 때의 판단을 비교한다."],
          ["06 · 정리와 재구성", "MDBX의 예전 표를 비우고 공간을 정리하는 단계와 노드를 다시 시작해 남은 자료를 만드는 단계의 전후를 확인한다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><LABEL>O</LABEL>이 시험에는 영수증도 옮기는 경우를 쓴다. 영수증 로그를 골라 지우는 필터가 있으면 영수증은 MDBX에 남는다. 정적 파일에 필요한 높이까지 이미 있으면 복사를 건너뛴다.</p>
        <p>명령을 다시 실행해도 늘 중간부터 이어지지는 않는다. 이미 V2인 경우 바로 반환한다. V1인데 대상 정적 파일에 변경 내역이 있으면 시작 전 검사에서 거절할 수 있다.</p>
        <p><LABEL>?</LABEL>중단 지점을 확인하는 방법과 반복 횟수, 허용할 최대 이전 시간과 디스크 여유 공간은 대상 시험 환경에서 정한다. 프로그램을 멈춘 결과만으로 정전 뒤의 내구성을 판단하지 않는다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">세 곳의 자료를 함께 되돌려야 하는 이유</h2>
        <RethRollbackLocationViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "버전과 구간, 처리 지점의 불일치"], ["격리", "쓰기와 요청 처리 중단"], ["보존", "세 저장소와 로그의 사본"], ["복구", "같은 시점으로 복원하거나 재구성"], ["재진입", "전체 결과 대조 뒤 승인"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>V2에서 쓰는 위치로 자료를 옮긴 뒤 MDBX에 있던 표를 비웠다면 이전 실행 파일만으로는 복구할 수 없다. 옮기기 전 MDBX 사본과 그 시점의 정적 파일 및 RocksDB 디렉터리를 함께 복원한다. 검증한 체인 자료로 다시 만드는 방법도 있다.</p>
        <p>그림의 여섯 묶음 중 영수증은 한 가지 차이가 있다. v2.8.1에서 예전 표를 정리할 때 영수증은 명시적으로 비우는 목록에 없다. 정적 파일에 복사됐다는 사실만으로 MDBX의 영수증까지 지워졌다고 단정할 수 없다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">복구 결과가 맞으면 시간과 공간을 비교한다</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["정합성", "마지막 번호와 해시, 상태 루트, 행과 조회 결과 일치"], ["복구", "재시작 결과와 초과분 정리, 누락분 재구성과 복구 목표 시간(RTO)"], ["자료 이동", "읽고 쓴 바이트와 가장 많이 쓴 공간, 압축 정리 비용"], ["서비스", "시작 시간과 조회 시간의 p95·p99, 중단 시간"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>M</LABEL>현재 대상 장비에서 얻은 측정값은 없다. V2가 더 빠른지와 정한 시간 안에 자료를 모두 옮길 수 있을지는 아직 모른다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조회 결과가 한 번이라도 다르면 전환을 보류한다</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p><strong>현재는 제안 단계(proposed)다.</strong></p>
          <p className="mt-2"><strong>기준은</strong> v2.8.1에서 보관한 V1 사본을 정상적으로 옮긴 결과다.</p>
          <p className="mt-2"><strong>채택하려면</strong> 어느 단계에서 멈춰도 같은 체인으로 돌아와 이어서 처리하거나 복구할 수 있어야 한다. 용량과 시간, 조회 응답의 목표(SLO)도 지켜야 한다.</p>
          <p className="mt-2">다른 시점이 섞이거나 구간이 빠지거나 색인과 행이 다르면 <strong>기각한다.</strong> 버전이 불명확하거나 안전하게 되돌릴 방법이 없어도 기각한다.</p>
          <p className="mt-2"><strong>재검토할 조건에는</strong> 판본과 저장 설정, 자료 정리 방식, 체인 크기, 파일 시스템과 장치, 손실 한도(RPO)와 복구 시간 목표의 변경이 있다.</p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">판본 설명과 이전 코드에서 확인할 사항</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 release" citeKey={1} href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"><p><LABEL>O</LABEL>이 판본의 공개 시점과 직전 v2.8.0에 비해 데이터베이스 변경이 없다는 점을 확인했다.</p><p><LABEL>M</LABEL>대상 환경에서 자료를 옮기고 복구하는 데 드는 시간과 성능은 별도로 측정해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · migrate_to_v2" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/cli/commands/src/db/migrate_v2.rs"><p><LABEL>O</LABEL>변경 내역과 영수증, 색인을 옮긴 뒤 설정을 바꾸고 예전 표와 공간을 정리하는 순서를 확인했다. 노드를 다시 시작해 남은 자료를 만든다.</p><p>선택한 판본의 명령을 확인했다. 모든 단계에서 중단해도 안전하게 복구할 수 있는지는 직접 시험해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · provider invariants" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/provider/src/providers/rocksdb/invariants.rs"><p><LABEL>O</LABEL>RocksDB의 진행 상황과 MDBX의 처리 지점을 대조해 앞서거나 뒤질 때의 복구 방향을 정한다.</p><p><LABEL>?</LABEL> 자료량에 따라 정리와 재구성에 필요한 시간과 임시 공간을 측정해야 한다.</p></CitationBlock>
      </section>

      <StorageEngineMapReturn current="reth-db-validation" />
    </article>
  );
}
