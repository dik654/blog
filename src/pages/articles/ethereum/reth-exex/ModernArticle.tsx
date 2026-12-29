import ShortExplainer from "@/components/viz/ShortExplainer";
import { NEWS, DELIVER, SIGNAL, WAL, RESTORE, SOURCE, CHECK } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExecutionClientLocator from "../shared/ExecutionClientLocator";
import { rethExExCodeRefs, RETH_EXEX_PROJECT_META } from "./modernCodeRefs";
import { rethExExV281Tree } from "./modernFileTree";
import RethExExLocator, { RethExExMapReturn } from "./RethExExLocator";
import ExExBackpressureViz from "./viz/ExExBackpressureViz";
import ExExCommitAtomicityViz from "./viz/ExExCommitAtomicityViz";
import ExExReorgBranchViz from "./viz/ExExReorgBranchViz";
import ExExRestartHandoffViz from "./viz/ExExRestartHandoffViz";
import RethExExFlowViz from "./viz/RethExExFlowViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">105번 블록이 바뀌면 검색 결과도 바로 바뀔까?</h2>
        <RethExExFlowViz />
        <p className="text-lg leading-8">
          <Label>A</Label>검색 목록에 105번 블록의 거래가 나온다. 잠시 뒤 기준 체인이 바뀌어 같은 높이에 105′가 들어왔다. 둘은 번호가 같아도 다른 블록이다. 105에서만 나온 거래를 계속 보여 주면 검색 결과가 틀린다.
        </p>
        <RethExExLocator />
        <p className="leading-7">
          Reth 프로세스 안에서 계속 실행되는 확장 기능을 ExEx라고 한다. ExEx는 노드가 고른 체인에서 어떤 블록이 추가되거나 빠지거나 바뀌었는지 알림을 받는다. 그런 다음 검색 색인이나 분석 자료처럼 원래 기록에서 만든 파생 데이터를 고친다.
          </p>
          <p>Reth v2.8.1은 전용 통로에 알림을 넣으면 전달을 마쳤다고 본다. 이 시점에는 아직 검색 결과가 그대로일 수 있다. 확장 기능은 바꾼 행과 처리한 위치를 자기 저장소에 함께 남긴 뒤에야 <code>FinishedHeight</code>로 완료를 알릴 수 있다.
        </p>
        <p>
          <Link to="/cs/blockchain/reth-sync#live-sync">Reth가 동기화를 마치고 기준 체인의 변경을 알리는 곳</Link>부터 따라간다. 웹훅과 브리지로 내보내는 작업이나 운영 환경의 대기열 한도, 배포와 복구 계획은 여기서 다루지 않는다.
        </p>
        <ContentBoundary article="reth-exex" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 높이의 105와 105′를 구분하는 법</h2>
        <ExExReorgBranchViz />
        <ExecutionClientLocator
          current="execution-store"
          path={["engine-api", "execution", "provider", "execution-store"]}
          question="기준 체인의 갈래가 바뀌었다. 노드와 두 확장 기능은 어디까지 처리했을까?"
        />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="기준 체인의 교체와 두 확장 기능의 시작 위치">
          {[
            ["이전 갈래", "103 → 104 → 105", "기준 체인에서 빠질 구간"],
            ["새 갈래", "103′ → 104′ → 105′", "공통 조상은 102"],
            ["확장 기능 A", "기존 105", "검색 색인에 이전 갈래를 반영했다."],
            ["확장 기능 B", "102", "아직 다음 구간을 처리하지 않았다."],
          ].map(([title, value, note]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{value}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{note}</span>
            </div>
          ))}
        </div>
        <p>
          A가 높이 105만 저장했다면 105와 105′를 구분할 수 없다. 그래서 처리 위치는 <code>(block number, block hash)</code>, 곧 번호와 블록 해시를 함께 쓴다. 작은따옴표 모양의 표시는 해시가 서로 다르다는 뜻이다.
          </p>
          <p>A는 103부터 105까지의 행을 지우고 103′부터 105′까지 새로 쓴다. B는 102에서 멈췄으므로 따로 지울 것 없이 103′부터 이어 가면 된다.
        </p>
      </section>

      <section id="notification" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">갈래가 바뀌었다는 알림에는 두 구간이 담긴다</h2>
        <ShortExplainer spec={NEWS} />
        <p>
          <code>ExExNotification</code>은 세 가지 변화를 전한다. 블록 추가는 <code>ChainCommitted {'{ new }'}</code>, 이전 블록의 취소는 <code>ChainReverted {'{ old }'}</code>, 갈래 교체는 <code>ChainReorged {'{ old, new }'}</code>다. 이 사례에서는 세 번째 알림을 받는다.
        </p>
        <p>
          A는 <code>reverted_chain()</code>에서 이전 103~105를, <code>committed_chain()</code>에서 새 103′~105′를 얻는다. 블록마다 변경분을 기록했다면 이전 끝 블록 105부터 공통 조상인 102 쪽으로 되돌린다. 새 갈래는 103′부터 정방향으로 쓴다. 알림을 받은 뒤 이 순서대로 저장소를 바꾸는 일은 A가 맡는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("exex-notification", rethExExCodeRefs["exex-notification"])} />
          <span className="text-xs text-muted-foreground">추가와 취소, 갈래 교체에 따라 알림에 담기는 구간</span>
        </div>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["Committed", "새 구간만", "기존 끝 블록 뒤에 차례로 반영한다."],
            ["Reverted", "이전 구간만", "이전 끝 블록부터 거꾸로 취소한다."],
            ["Reorged", "두 구간 모두", "이전 구간을 취소하고 새 구간을 반영한다."],
          ].map(([title, payload, action]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{payload}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{action}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="manager-delivery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">알림을 보낸 때와 반영한 때는 다르다</h2>
        <ShortExplainer spec={DELIVER} />
        <p>
          ExEx 관리자는 노드에서 받은 알림을 각 확장 기능으로 보낸다. 관리자가 함께 쓰는 버퍼의 기본 최대 용량은 알림 1,024개다. 각 확장 기능으로 통하는 채널에는 한 개씩만 들어간다.
          </p>
          <p>공용 버퍼는 필요한 모든 곳에 전달할 때까지 알림을 보관한다. 각 채널은 해당 확장 기능이 다음 알림을 받을 수 있는지 가른다.
        </p>
        <p>
          Reth가 전달을 마쳤다고 기록하는 시점은 알림을 채널에 넣었을 때다. 코드 주석에서는 이를 <code>delivered</code>라고 한다. A의 채널에 갈래 교체 알림이 들어가도 이전 행을 지우고 새 행을 써서 저장하는 일은 아직 남아 있을 수 있다.
        </p>
        <p>
          관리자는 이미 처리한 높이 아래에서 일어난 단순 추가는 건너뛸 수 있다. 반면 갈래 교체와 취소는 <code>FinishedHeight</code>로 보고한 높이보다 앞서 일어나도 전한다. 과거 기록이 바뀌면 지금의 검색 결과도 바뀔 수 있기 때문이다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("manager-delivery", rethExExCodeRefs["manager-delivery"])} />
          <span className="text-xs text-muted-foreground">한 칸짜리 채널로 각 확장 기능에 알림을 보내는 곳</span>
        </div>
      </section>

      <section id="durable-apply" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">새로 쓴 행과 마지막 블록을 함께 저장해야 한다</h2>
        <ExExCommitAtomicityViz />
        <p>
          <code>ExExHead</code>는 확장 기능이 자기 자료에 완전히 반영한 마지막 블록이다. 노드가 대신 기록해 주지 않는다. 확장 기능이 파생 행과 블록 번호, 해시를 직접 저장한다. 다시 시작할 때는 Reth에 이 위치를 알려 거기서부터 알림을 받는다.
        </p>
        <p>
          A가 기존 105와 104, 103을 되돌려 102에 이른다. 이어 103′에서 105′까지 반영한다. 행만 저장하고 처리 위치가 102에 남으면 다음 실행에서 같은 구간을 한 번 더 쓸 수 있다.
        </p>
        <p>
          반대로 위치만 105′로 앞서가면 다시 시작할 때 누락된 행을 건너뛴다. 두 경우를 모두 막으려면 A의 데이터베이스에서 행과 처리 위치를 한 트랜잭션에 묶어 함께 확정해야 한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="A가 갈래 교체를 자기 저장소에 반영하는 순서">
          {[
            ["01", "이전 기록 취소", "105 → 104 → 103"],
            ["02", "공통 조상", "처리 위치 102"],
            ["03", "새 기록 반영", "103′ → 104′ → 105′"],
            ["04", "함께 저장", "바꾼 행과 위치 105′"],
          ].map(([number, title, body]) => (
            <div key={number} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{number}</span>
              <strong className="mt-1 block text-xs">{title}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          이 트랜잭션은 A의 저장소에서만 효력이 있다. Reth가 복구에 쓰는 선행 기록 로그(WAL)와 다른 데이터베이스나 웹훅까지 한꺼번에 확정해 주지는 않는다. 외부로 내보낼 때는 변하지 않는 사건 번호와 발송 대기 기록, 실제 수신 결과를 대조하는 방법 등을 따로 설계해야 한다.
        </p>
      </section>

      <section id="finished-height" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">완료 신호를 보낼 수 있는 두 가지 조건</h2>
        <ShortExplainer spec={SIGNAL} />
        <p>
          A가 저장을 마치고 더 이른 블록이 필요 없으면 <code>FinishedHeight(105, hash(105′))</code>를 보낸다. 102까지만 마친 B는 <code>FinishedHeight(102, hash(102))</code>를 보낸다. 이 신호는 해당 블록까지 처리했고 그보다 앞선 블록을 더 쓸 필요가 없다는 두 가지 사실을 함께 전한다.
        </p>
        <p>
          완료 높이는 내려갈 수도 있다. 갈래를 바꾸느라 이전에 보고한 위치보다 앞선 상태로 돌아가면 더 낮은 번호와 그 갈래의 해시를 다시 보낼 수 있다. 번호가 늘 커진다고 보고 처리하면 이 변화를 놓친다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("finished-height", rethExExCodeRefs["finished-height"])} />
          <span className="text-xs text-muted-foreground">각 확장 기능의 완료 위치와 관리자가 알리는 공통 높이</span>
        </div>
      </section>

      <section id="retention" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 확장 기능이 모두 끝낸 곳과 로그를 정리할 곳을 가린다</h2>
        <ShortExplainer spec={WAL} />
        <p>
          관리자가 변경을 지켜보는 쪽에 알리는 공통 높이 <code>FinishedExExHeight</code>는 각 확장 기능이 보고한 번호 중 최솟값이다. A는 105′, B는 102이므로 공통 높이는 102다. 한 곳이라도 완료 신호를 보내지 않았다면 <code>NotReady</code>다.
        </p>
        <p>
          WAL을 어디까지 정리할지는 두 조건을 더 본다. 먼저 각 확장 기능이 보고한 해시가 현재 기준 체인에 있는지 저장소에서 확인한다. 모두 있다면 이들의 완료 높이와 합의 측이 최종 확정한 블록 높이를 함께 비교한다.
        </p>
        <p>
          최종 확정한 높이가 104라고 하자. <code>min(105, 102, 104) = 102</code>다. 이 예에서는 공통 완료 높이와 로그 정리 기준이 우연히 같다. A가 105까지 끝냈더라도 B가 102에 있어 더 앞서 정리할 수 없다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[40rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">입력</th><th className="px-3 py-3">위치</th><th className="px-3 py-3">추가 조건</th></tr></thead>
            <tbody>
              {[
                ["확장 기능 A", "105′", "새 블록의 해시가 기준 체인에 있다."],
                ["확장 기능 B", "102", "공통 조상의 해시가 기준 체인에 있다."],
                ["합의 측의 확정 위치", "104", "최종 확정한 헤더의 높이다."],
                ["WAL 정리 기준", "102", "해시를 확인한 뒤 세 번호 중 가장 작은 값을 쓴다."],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="backpressure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">B가 알림을 읽지 않으면 보내는 쪽도 기다린다</h2>
        <ExExBackpressureViz />
        <p>
          B가 알림을 읽지 않으면 한 개만 담는 채널이 먼저 찬다. 다음 알림은 B에 전달할 수 없어 공용 버퍼에 남는다. 버퍼가 최대 크기에 이르면 남은 용량이 0이 된다. 알림을 보내는 <code>send_async</code>가 자리가 날 때까지 기다린다.
        </p>
        <p>
          느리게 받는 쪽이 보내는 쪽도 기다리게 해 메모리 사용량을 제한한다. 이를 배압(backpressure)이라고 한다. 다만 B 자체가 빨라지거나 B의 자료가 옳다고 보장되지는 않는다. 채널이 닫힌 경우에는 관리자가 알림을 건너뛰지 않고 오류를 돌려준다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="B가 읽기를 멈춘 뒤 보내는 쪽이 기다리게 되는 순서">
          {[
            ["B가 읽기 중단", "채널의 자리 한 개"],
            ["B의 채널이 참", "다음 알림을 넣을 자리 대기"],
            ["공용 버퍼가 참", "남은 용량 0"],
            ["보내는 쪽도 대기", "새 알림 유입 제한"],
          ].map(([title, body], index) => (
            <div key={title} className="relative min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-xs">{title}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{body}</p>
              {index < 3 ? <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-0.5 text-primary sm:block">→</span> : null}
            </div>
          ))}
        </div>
      </section>

      <section id="restart" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">다시 시작한 B가 102 다음부터 따라오는 순서</h2>
        <ExExRestartHandoffViz />
        <p>
          B가 위치 102를 저장하고 다시 시작한다. <code>ExExNotificationsWithHead</code>는 먼저 이 해시가 기준 체인에 있는지 확인한다. 102는 양쪽의 공통 조상이다. 노드가 105′까지 처리했다면 빠진 103′~105′를 노드의 데이터베이스에서 읽어 채운다.
          </p>
          <p>반면 저장한 위치가 현재 기준 체인에 없다면 WAL에서 해당 블록이 들어 있는 알림을 찾는다. 그 변화를 거꾸로 적용할 수 있도록 뒤집은 알림부터 보낸다.
        </p>
        <p>
          빠진 구간을 읽는 동안에도 실시간 채널에서 알림을 꺼낸다. 이때 채우는 범위 다음의 알림과 갈래 교체 및 취소 알림을 대기열에 남겨 둔다. 구간을 채우고 나면 대기열의 알림부터 전한 뒤 평소처럼 새 알림을 전달한다. 그래야 과거 구간을 따라잡는 동안의 변화를 놓치지 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("restart-catchup", rethExExCodeRefs["restart-catchup"])} />
          <span className="text-xs text-muted-foreground">저장한 갈래 확인과 누락 구간 수신, 대기 중인 알림 전달과 복귀</span>
        </div>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">되돌릴 기록이 없을 때와 저장 도중 멈췄을 때</h2>
        <ShortExplainer spec={RESTORE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["알림을 전한 뒤 중단", "확장 기능", "저장한 행과 ExExHead가 함께 확정됐는지 살핀다."],
            ["저장한 위치가 기준 체인에 없음", "위치를 지정해 받는 알림", "WAL에서 이전 변화를 되돌릴 알림을 먼저 얻는다."],
            ["느리거나 닫힌 채널", "ExEx 관리자", "느리면 기다린다. 닫혔다면 오류를 낸다."],
          ].map(([failure, owner, outcome]) => (
            <div key={failure} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{failure}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{owner}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{outcome}</span>
            </div>
          ))}
        </div>
        <p>
          저장한 위치가 지금의 기준 체인에 없고 WAL에서도 그 알림을 찾지 못했다고 하자. 그 위치가 노드의 끝 블록보다 앞서 있지도 않다면 Reth는 오류를 돌려준다. 근거 없이 지금의 끝으로 건너뛰지 않는다.
          </p>
          <p>한편 Reth는 확장 기능이 자기 저장소에 변경분을 일부만 반영했는지 알 수 없다. 행과 위치를 함께 남겼는지와 다시 처리해도 안전한지는 확장 기능이 확인해야 한다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth 코드에서 확인한 동작과 실제 환경에서 잴 값</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · ExEx notification과 context" citeKey={1} href="https://github.com/paradigmxyz/reth/tree/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/exex">
          <p><Label>O</Label>블록 추가와 갈래 교체, 취소 알림을 살폈다. 채널에 보내면 전달을 마쳤다고 보는 규칙과 <code>FinishedHeight</code>가 처리 완료와 과거 자료 정리에 갖는 의미도 확인했다.</p>
          <p>커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>을 기준으로 삼았다. 다른 버전에서 채널 크기와 관리자 기본값이 같은지는 따로 확인해야 한다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · ExEx manager와 WAL" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/exex/exex/src/manager.rs">
          <p><Label>O</Label>관리자 버퍼의 기본 상한은 1,024개다. 확장 기능마다 한 개를 담는 채널이 있다. 모두에 전달한 뒤 버퍼에서 지우는 과정과 공통 완료 높이, 해시와 최종 확정 위치를 반영한 WAL 정리 조건을 확인했다.</p>
          <p>여기서는 버퍼와 로그를 관리하는 방식을 살폈다. 현장에 적합한 용량이나 실제 처리량을 잰 결과는 없다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · With-head notification stream" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/exex/exex/src/notifications.rs">
          <p><Label>O</Label>저장한 블록을 기준 체인에서 찾고 필요하면 이전 변화를 되돌리는 과정을 확인했다. 빠진 구간을 채우는 중에 실시간 알림을 보관해 전하는 순서도 살펴봤다.</p>
          <p>Reth는 알림을 복구할 수 있다. 별도 저장소나 외부 시스템의 작업이 정확히 한 번만 실행된다고 보장할 수는 없다.</p>
        </CitationBlock>
        <p><Label>M</Label>실제 환경에서 확장 기능의 처리량과 관리자 버퍼 사용량, WAL 증가량, 재시작 시간과 파생 자료 저장소의 지연은 아직 재지 않았다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어느 시점에 105′까지 처리했다고 말할 수 있을까?</h2>
        <ShortExplainer spec={CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>왜 두 갈래를 한 알림에 담을까? <strong>번호가 같아도 지워야 할 행과 새로 쓸 행을 구분할 수 있다.</strong></li>
          <li>채널에 보냈는데 왜 바로 완료를 알리지 않을까? <strong>바꾼 행과 ExExHead가 아직 함께 저장되지 않았을 수 있다.</strong></li>
          <li>A는 105′, B는 102이고 확정 높이가 104라면 어디까지 로그를 정리할까? <strong>각 해시가 기준 체인에 있을 때 세 높이의 최솟값인 102가 기준이다.</strong></li>
          <li>재시작한 확장 기능은 어떤 순서로 알림을 받을까? <strong>저장한 위치의 해시를 확인해 필요하면 이전 갈래를 되돌린다. 빠진 구간을 채우고 대기 중인 알림을 받아 실시간 처리로 돌아간다.</strong></li>
        </ol>
      </section>

      <RethExExMapReturn />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethExExCodeRefs}
        fileTrees={{ reth: rethExExV281Tree }}
        projectMetas={RETH_EXEX_PROJECT_META}
      />
    </article>
  );
}
