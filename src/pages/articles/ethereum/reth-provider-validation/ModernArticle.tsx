import ShortExplainer from "@/components/viz/ShortExplainer";
import { SETUP, OWNER, BASE, RECOVER, COST, DECIDE, SOURCE } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import RethProviderValidationViz from "./viz/RethProviderValidationViz";
import ReorgQueryViz from "./viz/ReorgQueryViz";

const LABEL = ({ children }: { children: ReactNode }) => <span className="mr-2 inline-block border border-primary/40 px-1.5 py-0.5 align-middle text-[9px] font-black text-primary">{children}</span>;

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">같은 질문에 같은 값과 같은 오류가 돌아올까?</h2>
        <RethProviderValidationViz />
        <p className="text-lg leading-8"><LABEL>A</LABEL>블록 번호 1,000을 물었을 때와 해시 H1000을 직접 지정했을 때 같은 잔액이 나왔다. 그런데 기준 체인의 끝이 다른 갈래로 바뀐다면 두 답은 여전히 같아야 할까? 번호는 새 블록을 가리켜도 지정한 해시는 바뀌지 않는다.</p>
        <p>상태를 제공하는 코드(Provider)의 캐시나 실행 중 바뀐 값을 모으는 오버레이를 고칠 때 해 볼 시험이다. 격리한 체인 자료에서 디스크로 옮기는 시점과 기준 체인이 바뀌는 시점, 과거 이력을 정리하는 범위를 바꿔 본다. 해시마다 계정과 저장 칸, 상태 루트와 오류 종류가 기존 구현과 같은지 확인한다.</p>
        <p className="text-sm leading-6 text-muted-foreground">지금은 시험을 제안하는 단계다. O는 공식 자료에서 확인한 내용, A는 시험을 위한 가정과 제안이다. 물음표는 정할 조건, M은 측정 상태를 뜻한다.</p>
        <StorageEngineLocator current="reth-provider-validation" />
      </section>

      <section id="environment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실행 파일과 저장 설정, 시험 자료를 함께 기록한다</h2>
        <ShortExplainer spec={SETUP} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">영역</th><th className="px-3 py-3">고정할 값</th><th className="px-3 py-3">필요한 이유</th></tr></thead><tbody>{[
          ["실행 파일", "Reth v2.8.1과 소스 커밋, 빌드와 기능 설정", "조회와 변경분을 처리하는 코드 확인"],
          ["저장 방식", "V1과 V2 중 쓰는 버전, 이력 정리 지점, 일반 키와 해시 키 중 쓰는 방식", "값을 더 찾아볼 곳과 오류가 나는 범위 확인"],
          ["디스크 기록", "기록 시점의 기준값과 상태 쓰기를 미루는 설정, 메모리에 남은 블록", "메모리와 디스크에서 읽는 범위와 부분 저장의 조건 확인"],
          ["시험 자료", "블록 해시와 상태 루트, 계정과 저장 칸의 작업 내역", "새 코드와 기존 코드에 같은 요청 적용"],
          ["실행 환경", "파일 시스템과 CPU, 메모리와 캐시, 동시에 처리하는 요청 수", "정확성을 확인한 뒤 비용 비교"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p><LABEL>O</LABEL>Reth v2.6.0부터 부분 저장이 기본이다. 뒤의 블록도 같은 키를 바꾼다면 상태나 트라이의 일부를 디스크에 쓰는 일을 미룰 수 있다. 실행 결과와 트라이의 변경분을 관리하는 구조도 달라졌다.</p>
        <p>v2.8.1의 데이터베이스는 v2.8.0에 비해 바뀌지 않았다. 그래도 예전 v2.2.0에서 조회를 시험한 결과를 지금 판본의 성능으로 볼 수 없다.</p>
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조회할 시점과 저장 위치는 누가 정할까?</h2>
        <ShortExplainer spec={OWNER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">기록 담당</th><th className="px-3 py-3">검증자</th></tr></thead><tbody>{[
          ["메모리의 기준 체인", "체인 선택 규칙과 CanonicalInMemoryState", "해시와 상태 루트 대조"],
          ["실행 결과와 트라이의 변경분", "OverlayManager와 OverlayBuilder", "기존 구현과 변경한 구현의 결과 대조"],
          ["디스크 기록 범위", "Reth의 저장 절차와 단계별 처리 지점", "MDBX와 정적 파일, RocksDB의 일치 여부"],
          ["이력 정리 범위", "자료를 정리하는 쪽에서 기록한 지점", "이력을 어디까지 읽을 수 있는지 확인"],
          ["조회할 상태 선택", "BlockchainProvider", "요청 경로 수집기"],
          ["변경안 채택", "설계 결정 기록과 배포 절차", "서비스 담당 팀"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">네 가지 방식으로 조회하고 답을 남긴다</h2>
        <ShortExplainer spec={BASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["최신 상태", "메모리에 남은 기준 체인의 끝"], ["메모리의 해시", "아직 메모리에 있는 기준 블록 H1000"], ["과거 해시", "디스크에 보관한 H900"], ["대기 상태", "한 블록을 더 실행한 상태"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>각 해시에서 계정과 저장 칸, 실행 코드, 블록 해시의 범위를 읽는다. 상태 루트나 증명도 대조한다. 해당 값이 원래 없었는지, 이력을 이미 정리했는지, 있어야 할 기록이 빠졌는지를 구분해 남긴다.</p>
        <p>번호로 조회할 때는 먼저 그 번호에 해당하는 현재 기준 체인의 해시를 찾는다. 그다음 같은 해시를 직접 지정해 얻은 답과 비교한다.</p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록을 옮기거나 기준 체인이 바뀌어도 다시 조회한다</h2>
        <ReorgQueryViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-2">{[
          ["01 · 저장 중 조회", "메모리에 남은 996부터 1,000까지의 블록 중 일부를 디스크로 옮기면서 같은 구간과 해시를 반복해 조회한다."],
          ["02 · 부분 저장", "마지막 처리 단계(Finish)와 상태 트라이의 기록 지점이 다를 때 오버레이에서 읽은 결과를 대조한다."],
          ["03 · 체인 변경", "시험 자료에서 H1000이 기준 체인에서 벗어나는 상황을 재현한다. 번호를 지정한 경우와 해시를 지정한 경우를 나눠 확인한다."],
          ["04 · 이력 정리", "계정과 저장 공간의 이력을 정리한 지점 앞뒤에서 값을 얻는 경우와 StateAtBlockPruned 오류가 나는 경우를 확인한다."],
          ["05 · 자료 부족", "변경 내역과 색인이 맞지 않는 시험 사본에서 오류가 정상적인 None이나 0으로 바뀌지 않는지 확인한다."],
          ["06 · 재시작", "각 상황에서 프로그램을 다시 시작한다. 캐시가 비어 있어도 같은 조회 결과를 얻는지 본다."],
        ].map(([title, body]) => <li key={title} className="bg-background p-4"><strong>{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></li>)}</ol>
        <p><LABEL>?</LABEL>몇 번 반복할지와 허용할 조회 시간, 시험 자료의 크기는 대상 환경에 맞춰 정한다. 자료가 빠지거나 어긋난 상황은 격리한 사본에서만 재현한다. 운영 중인 노드에 적용하지 않는다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">다른 시점의 값이 섞였다면 어떻게 되돌릴까?</h2>
        <ShortExplainer spec={RECOVER} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{[
          ["발견", "해시와 루트, 값의 불일치"], ["격리", "시험 대상 노드와 RPC를 요청 경로에서 제외"], ["보존", "메모리와 디스크의 진행 지점, 로그"], ["복구", "이전 프로그램과 사본 또는 재구성"], ["재진입", "전체 대조 뒤 일부 요청부터 재개"],
        ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>A</LABEL>조회 코드만 바뀌고 저장 형식이 그대로라면 이전 실행 파일로 되돌릴 수 있다. 반면 자료를 옮기거나 이력 정리 설정과 디스크에 쓰는 방식까지 바꿨다면 예전 실행 파일만으로는 부족하다.</p>
        <p>같은 시점의 MDBX와 정적 파일, RocksDB 디렉터리와 설정을 함께 복원한다. 검증한 체인 자료에서 다시 만들 수도 있다.</p>
      </section>

      <section id="metrics" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">정확하게 복구한 경우끼리 비용을 비교한다</h2>
        <ShortExplainer spec={COST} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">{[
          ["정합성", "값과 상태 루트, 증명과 오류 종류의 일치 여부"], ["조회 경로", "메모리와 디스크 사이 빈 구간, 변경 기록이 없을 때 읽은 곳"], ["복구", "재시작과 재구성, 이전 상태 복원에 걸린 시간과 복구 목표 시간(RTO)"], ["서비스", "조회 시간의 p50·p95·p99와 CPU 사용량, 입출력과 캐시"],
        ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p><LABEL>M</LABEL>대상 장비에서 측정한 값이 아직 없다. 변경분을 읽는 코드나 캐시가 지금보다 빨라질지는 더 확인해야 한다.</p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 번이라도 값이 섞이면 기각한다</h2>
        <ShortExplainer spec={DECIDE} />
        <div className="not-prose border-y border-border py-4 text-sm leading-6">
          <p>지금은 <strong>제안 단계(proposed)</strong>다.</p>
          <p className="mt-2"><strong>채택하려면</strong> 어느 해시를 어떤 방식으로 고르든 시험한 모든 상황에서 값과 상태 루트, 응답과 오류의 종류가 기준 구현과 같아야 한다. 재시작과 복구, 서비스 목표(SLO)도 확인한다.</p>
          <p className="mt-2">한 구간이라도 빠지거나 다른 블록의 계정과 저장 칸이 섞이면 <strong>기각한다.</strong> 지운 이력을 정상적인 값 부재로 처리하거나 안전하게 되돌릴 방법이 없어도 마찬가지다.</p>
          <p className="mt-2">Reth 판본과 V1·V2 저장 방식, 이력 정리와 저장 설정, 파일 시스템이나 작업 종류가 바뀌면 <strong>다시 검토한다.</strong></p>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">판본에 따라 달라진 조회 조건을 확인한다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 release" citeKey={1} href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"><p><LABEL>O</LABEL>시험할 판본을 정하고 v2.8.0에 비해 데이터베이스 변경이 없다는 점을 확인했다.</p><p><LABEL>M</LABEL>대상 환경의 조회와 복구 시간, 성능은 직접 측정해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Provider·overlay source" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/storage-overlay/src/provider.rs"><p><LABEL>O</LABEL>필요할 때 실행 결과를 구하는 방식과 디스크의 기록 지점, 과거 자료에서 계정과 저장 칸을 읽는 순서, 이력을 정리했을 때의 오류를 확인했다.</p><p>이 판본의 코드를 확인한 범위다. 동시에 일어날 수 있는 모든 순서를 시험하지는 않았다.</p></CitationBlock>
        <CitationBlock source="Reth v2.6.0 release" citeKey={3} href="https://github.com/paradigmxyz/reth/releases/tag/v2.6.0"><p><LABEL>O</LABEL>부분 저장의 기본 설정과 실행 결과 및 트라이의 변경분을 관리하는 구조가 달라졌음을 확인했다.</p><p><LABEL>?</LABEL> 시험할 노드의 설정과 메모리에 남은 구간은 실행 기록표로 확인해야 한다.</p></CitationBlock>
      </section>

      <StorageEngineMapReturn current="reth-provider-validation" />
    </article>
  );
}
