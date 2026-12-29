import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, FIND, SHORT, UNDO, LIVE, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import ExecutionClientLocator from "../shared/ExecutionClientLocator";
import { rethSyncCodeRefs, RETH_SYNC_PROJECT_META } from "./modernCodeRefs";
import { rethSyncV281Tree } from "./modernFileTree";
import RethSyncLocator, { RethSyncMapReturn } from "./RethSyncLocator";
import RethSyncFlowViz from "./viz/RethSyncFlowViz";
import GapBranchViz from "./viz/GapBranchViz";
import StageCheckpointViz from "./viz/StageCheckpointViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">1,008번 블록을 받았는데 왜 1,000번에서 멈췄을까?</h2>
        <RethSyncFlowViz />
        <p className="text-lg leading-8">
          <Label>A</Label>이 노드는 1,000번 블록까지 실행하고 저장했다. 합의 클라이언트가 다음 목표로 알려 준 블록은 1,008번이다. 이 블록 하나를 받아도 곧바로 실행할 수 없다. 거래를 적용할 때 필요한 직전 블록의 상태가 없기 때문이다.
        </p>
        <RethSyncLocator />
        <p className="leading-7">
          <Link to="/cs/blockchain/node-architecture#case">노드 전체 지도에서 A가 B에게 10 ETH를 보내는 거래</Link>가 이 후보 블록에 들어 있다. Reth v2.8.1의 기본 경로에서 빠진 자료를 누가 채울지 따라간다. 짧은 구간은 실시간으로 블록을 다루는 엔진 트리가 맡고, 길게 비었다면 여러 작업을 차례로 실행하는 파이프라인이 맡는다.
          </p>
          <p>Full과 Snap, Live라는 세 방식 중 하나를 계속 고르는 구조로 보면 두 경로가 일을 넘겨받는 과정을 놓치기 쉽다. 여기서는 특정 설정의 배포나 성능 비교는 다루지 않는다.
        </p>
        <ContentBoundary article="reth-sync" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">10 ETH를 보낸 거래가 든 후보까지 일곱 블록이 비었다</h2>
        <ShortExplainer spec={CASE} />
        <ExecutionClientLocator
          current="sync"
          path={["p2p", "sync", "engine-api", "execution", "provider", "execution-store"]}
          question="빠진 부모를 받은 뒤 어느 경로에서 상태를 채우고 같은 후보를 다시 실행할까?"
        />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Reth 동기화 설명에 사용할 한 후보의 시작 상태">
          {[
            ["이 노드의 기준 체인", "1,000번 블록", "실행과 검증, 저장을 마쳤다."],
            ["합의 측이 고른 끝 블록", "1,008번 블록", "A가 B에게 보낸 거래가 든 후보다."],
            ["빠진 부모", "1,001–1,007", "이 노드의 저장소에서 찾을 수 없다."],
            ["첫 응답", "SYNCING", "VALID이나 INVALID로 판정하기 이르다."],
          ].map(([title, value, note]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{value}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{note}</span>
            </div>
          ))}
        </div>
        <p>
          1,000과 1,008은 예시다. 높이 차이는 8이지만 빠진 부모는 7개다. 8블록 차이가 나면 무조건 처리 방식을 바꾸는 규칙은 없다. 어느 블록을 목표로 삼고 이 노드의 기준 체인 끝에서 얼마나 떨어졌는지, 설정한 기준이 얼마인지에 달렸다.
        </p>
      </section>

      <section id="missing-head" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">아직 모르는 블록이면 SYNCING으로 답하고 자료를 찾는다</h2>
        <ShortExplainer spec={FIND} />
        <p>
          합의 클라이언트(CL)가 Engine API의 <code>forkchoiceUpdated</code>로 끝 블록(head)과 안전한 블록(safe), 최종 확정 블록(finalized)의 해시를 보낸다. 엔진 트리는 끝 블록을 이 노드의 기준 체인에서 먼저 찾고, 메모리에 있는 유효한 다른 갈래에서도 살핀다.
          </p>
          <p>처음 체인 선택 요청을 받고 엔진에 아직 추적하는 목표가 없다면 안전한 블록의 해시도 본다. 이 값이 0이 아니고 해당 블록이 없으면 그것부터 요청한다. 그 밖에는 끝 블록이나 임시로 보관한 조상 가운데 높이가 가장 낮은 블록을 목표로 잡는다.
        </p>
        <p>
          이때 <code>PayloadStatusEnum::Syncing</code>으로 답한다. 아직 자료가 모자라 실행 결과를 판단하지 못했다는 뜻이다. 같은 처리 결과에 <code>DownloadRequest::single_block</code>을 담아 이웃에게 자료를 요청하는 프로그램으로 보낸다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("engine-path", rethSyncCodeRefs["engine-path"])} />
          <span className="text-xs text-muted-foreground">체인 선택 요청에 SYNCING으로 답하고 자료를 요청하는 곳</span>
        </div>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["입력", "head · safe · finalized 해시", "합의 측이 고른 체인"],
            ["현재 판단", "SYNCING", "아직 유효성을 판단할 자료가 부족하다."],
            ["다음 작업", "한 블록 또는 연속 구간", "이웃에게서 빠진 부모를 받는다."],
          ].map(([title, value, note]) => (
            <div key={title} className="bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block text-[11px] text-primary">{value}</code>
              <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="short-gap" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거리가 짧으면 빠진 부모부터 이어 붙인다</h2>
        <ShortExplainer spec={SHORT} />
        <p>
          1,008을 받았는데 부모가 없다. 엔진 트리는 빠진 부모와 현재 기준 체인 끝의 거리를 본다. 간격이 짧고 어느 높이부터 받을지 정할 수 있으면 <code>DownloadRequest::block_range</code>로 연속된 부모를 요청한다. 옆 갈래처럼 높이만으로 구간을 정할 수 없을 때는 한 블록씩 받는다.
        </p>
        <p>
          자료를 모두 받으면 엔진 트리가 부모부터 헤더와 본문, 실행 결과를 확인한다. 유효한 갈래가 이어지고 합의 측이 그 끝을 선택해야 기준 체인을 바꿀 수 있다. <strong>받은 높이</strong>와 <strong>실행을 마친 높이</strong>, <strong>기준으로 삼은 높이</strong>는 서로 다를 수 있다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">확인한 사실</th><th className="px-3 py-3">아직 확인하지 않은 사실</th></tr></thead>
            <tbody>
              {[
                ["수신", "요청한 블록의 바이트를 받았다.", "실행이 유효한지와 기준 체인에 포함될지"],
                ["실행", "부모 상태에 거래를 적용했다.", "합의 측이 여기를 끝으로 고를지"],
                ["기준 체인 반영", "합의 측이 고른 갈래를 반영했다.", "최종 확정 전까지 다른 갈래로 바뀔지"],
                ["저장", "저장소에 기록했다.", "이어서 자료를 쓰는 프로그램이 처리를 마쳤는지"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="backfill-sync" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">멀리 뒤처지면 과거 구간을 채울 때까지 새 블록을 보관한다</h2>
        <GapBranchViz />
        <p>
          과거 구간을 한꺼번에 채우는 일을 백필(backfill)이라고 한다. 빠진 부모를 기준으로 삼되 백필 목표 블록을 이미 받았거나 임시로 보관 중이면 그 높이를 쓴다. 기준 체인의 끝에서 이 높이까지의 거리가 설정값을 넘고 목표가 저장소에 없다면 엔진 트리가 <code>BackfillAction::Start(PipelineTarget::Sync)</code>를 보낸다. 체인 처리를 조정하는 코드가 이 신호를 <code>PipelineSync</code>에 전달하고 시작과 종료를 엔진 트리에 알린다.
        </p>
        <p>
          보통 <code>Idle → Pending → Active → Idle</code> 순으로 바뀐다. 이전 상태를 저장하거나 후보를 조립하는 작업이 데이터베이스를 쓰고 있다면 <code>PendingRevalidation</code>에서 기다린다. 기다리는 사이 끝 블록이 바뀌었을 수 있어 목표를 다시 확인한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("backfill-control", rethSyncCodeRefs["backfill-control"])} />
          <span className="text-xs text-muted-foreground">과거 구간과 실시간 경로가 동시에 쓰지 않도록 막는 곳</span>
        </div>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="과거 구간을 처리할 때의 상태 변화">
          {[
            ["Idle", "엔진 트리가 새 블록을 실시간으로 실행한다."],
            ["Pending", "시작 신호를 보내고 기록 담당이 바뀌기를 기다린다."],
            ["Active", "파이프라인이 데이터베이스 쓰기 잠금을 갖는다."],
            ["Idle", "저장한 끝 블록을 맞추고 실시간 처리로 돌아간다."],
          ].map(([state, body], index) => (
            <div key={`${state}-${index}`} className="relative bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block text-sm">{state}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p>
              {index < 3 ? <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-0.5 text-primary sm:block">→</span> : null}
            </div>
          ))}
        </div>
        <p>
          파이프라인만 기준 상태를 쓰는 동안 새 <code>forkchoiceUpdated</code>에는 <code>SYNCING</code>으로 답한다. 최신 목표와 확정 블록 해시만 전달한다. <code>newPayload</code>로 받은 블록은 실행하지 않고 메모리에 둔다. 같은 상태를 두 곳에서 동시에 수정하지 않기 위해서다.
        </p>
      </section>

      <section id="full-sync" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">네 단계가 모두 끝난 높이는 1,005다</h2>
        <StageCheckpointViz />
        <p>
          파이프라인은 등록한 단계를 순서대로 실행한다. 헤더와 본문을 얻은 뒤 거래를 보낸 사람을 확인하고 실행한다. 다음 조회를 위해 트라이와 색인 같은 자료도 만든다.
          </p>
          <p>저장 방식과 활성 기능에 따라 단계가 달라질 수 있다. 여기서 중요한 점은 <strong>각 단계가 앞 단계에서 검증한 연속 구간까지만 쓴다</strong>는 것이다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["헤더와 본문", "이웃에게서 받은 자료를 블록 단위로 정리한다."],
            ["보낸 사람과 실행", "서명에서 보낸 사람을 확인하고 상태 변화를 계산한다."],
            ["트라이와 루트", "계산한 결과가 헤더에 적힌 값과 맞는지 본다."],
            ["마감과 색인", "저장하고 조회할 수 있는 범위와 마지막 완료 위치를 갱신한다."],
          ].map(([title, body], index) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-xs">{title}</strong>
              <p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <ExplainedFormula
          question="네 단계가 서로 다른 높이까지 끝나면 어디까지 마쳤다고 할까?"
          idea="단계마다 연속으로 끝낸 마지막 블록 번호를 체크포인트로 남긴다. 네 값 중 가장 낮은 곳까지는 모든 필수 단계가 끝났다."
          formula={String.raw`c_{\mathrm{sync}}=\min(c_{\mathrm{headers}},c_{\mathrm{bodies}},c_{\mathrm{execution}},c_{\mathrm{finish}})`}
          mobileFormula={"\\begin{aligned}a&=\\min(c_{\\rm headers},c_{\\rm bodies})\\\\b&=\\min(c_{\\rm execution},c_{\\rm finish})\\\\c_{\\rm sync}&=\\min(a,b)\\\\&=\\min(1008,1005)\\\\&=1005\\end{aligned}"}
          annotatedFormula={String.raw`c_{\mathrm{sync}}=\underbrace{\min(c_{\mathrm{headers}},c_{\mathrm{bodies}},c_{\mathrm{execution}},c_{\mathrm{finish}})}_{\text{네 단계 중 가장 낮은 완료 위치}}`}
          operations={[
            { expression: String.raw`\min(1008,1008,1005,1005)=1005`, annotation: ["1,000에서 1,008까지의 예에서 백필을 택했다고 가정한다.", "헤더와 본문은 1,008까지 받았다.", "실행과 마감은 1,005까지 끝냈다.", "네 단계가 모두 끝난 높이는 1,005다."] },
          ]}
          terms={[
            { symbol: "c_stage", name: "한 단계의 완료 위치", description: "같은 갈래에서 결과와 함께 저장한 마지막 연속 블록 번호다." },
            { symbol: "c_sync", name: "공통 완료 위치", description: "실시간 경로나 뒤에서 결과를 쓰는 쪽이 완료를 확인할 수 있는 구간의 끝이다." },
          ]}
          assumptions={[
            "네 값은 같은 네트워크와 포크, 같은 시점의 목표를 기준으로 한다.",
            "한 단계의 결과와 완료 위치가 한 번에 함께 저장된다고 가정한다.",
            "완료 여부를 판단할 필수 단계부터 정한다.",
          ]}
          interpretation="헤더를 받은 높이를 실행한 높이로 보고할 수 없다. Reth의 PipelineProgress도 각 단계가 진행한 블록 번호 중 최솟값을 따로 추적한다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("pipeline", rethSyncCodeRefs.pipeline)} />
          <span className="text-xs text-muted-foreground">단계를 순서대로 실행하고 완료 위치를 되돌리는 곳</span>
        </div>
      </section>

      <section id="unwind" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">루트가 다르면 나중에 쓴 결과부터 되돌린다</h2>
        <ShortExplainer spec={UNDO} />
        <p>
          실행 결과나 루트를 검사하다 잘못된 블록을 발견하면 파이프라인이 <code>ControlFlow::Unwind</code>를 돌려준다. 마지막 단계부터 거슬러 올라가며 목표보다 높은 결과를 지우고 완료 위치를 되돌린다.
          </p>
          <p>순서를 어기면 본문이 있는 높이보다 실행 위치가 앞서거나 이미 사라진 상태를 색인이 가리킬 수 있다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5" aria-label="루트가 맞지 않을 때 파이프라인이 되돌리는 순서">
          {[
            ["발견", "루트 불일치"],
            ["멈춤", "완료 위치 갱신 중지"],
            ["역순", "색인 → 트라이 → 실행"],
            ["저장", "결과와 완료 위치를 함께 되돌림"],
            ["재시작", "새 기준 체인 목표"],
          ].map(([title, body], index) => (
            <div key={title} className="bg-background p-3">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block text-xs">{title}</strong>
              <p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          이 절차는 파이프라인이 검증에 실패했을 때 스스로 수행한다. 운영자가 임의로 복구하는 경우는 다루지 않는다. 잘못된 블록의 헤더는 무효 헤더 캐시에 남는다. 그 뒤 합의 측이 보낸 새 체인 선택에 따라 다시 목표를 정한다.
        </p>
      </section>

      <section id="live-sync" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">저장한 위치에서 실시간 처리를 다시 시작한다</h2>
        <ShortExplainer spec={LIVE} />
        <p>
          파이프라인이 끝났다는 신호를 받으면 엔진 트리가 백필 상태를 <code>Idle</code>로 돌린다. 저장소에서 마지막으로 마친 높이의 해시를 읽고 메모리와 저장소가 가리키는 끝 블록을 맞춘다. 임시로 보관한 블록 중 더는 필요 없는 것도 비운다.
          </p>
          <p>그사이 목표가 멀어졌다면 간격을 다시 잰다. 여전히 크면 백필을 한 번 더 한다. 작으면 남은 블록을 받고 임시로 보관한 자식 블록을 이어 붙인다.
        </p>
        <p>
          따로 전환 단추를 누르지는 않는다. <strong>저장해 둔 기준 체인</strong>과 <strong>최신 목표</strong>를 확인하고 <strong>임시로 둔 블록의 부모</strong>가 이어져야 엔진 트리가 실시간 처리를 맡는다. 그래야 두 경로가 같은 블록을 중복으로 쓰거나 어느 한 구간을 빠뜨리지 않는다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">상태</th><th className="px-3 py-3">기준 체인을 쓰는 곳</th><th className="px-3 py-3">새로 받은 블록</th><th className="px-3 py-3">다음 조건</th></tr></thead>
            <tbody>{[
              ["실시간 처리", "엔진 트리", "실행하고 검증한다.", "큰 간격을 발견한다."],
              ["대기와 재확인", "전환 전", "실행을 미루거나 보관한다.", "읽기와 저장을 마친다."],
              ["과거 구간 처리", "파이프라인", "임시로 보관한다.", "파이프라인이 끝난다."],
              ["인계", "저장 위치를 맞춘 뒤 엔진 트리", "보관한 자식 블록을 잇는다.", "최신 끝 블록까지 이어진다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <h3 className="break-keep text-xl font-bold">ExEx는 기준 체인이 바뀐 뒤 알림을 받는다</h3>
        <p>
          기준 체인이 바뀌면 실행 확장 기능(ExEx)은 블록 추가와 체인 재구성, 되돌림 알림을 받을 수 있다. 부모 블록을 받거나 파이프라인의 완료 위치를 앞당기지는 않는다. 외부 색인기는 처리한 알림과 안전하게 저장한 위치를 직접 기록한다. 자세한 구조는 <Link to="/cs/blockchain/reth-exex#overview">Reth ExEx 글</Link>에서 살펴본다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Engine API 규격과 Reth 코드에서 각각 확인할 수 있는 것</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · engine tree와 backfill" citeKey={1} href="https://github.com/paradigmxyz/reth/tree/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/engine/tree">
          <p><Label>O</Label><code>EngineHandler</code>가 자료를 받고 <code>BackfillSyncState</code>와 <code>BackfillAction</code>으로 파이프라인에 처리를 맡기는 과정을 확인했다.</p>
          <p>커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>에 한정했다. 다른 버전의 전환 기준과 저장 방식은 설정을 확인해야 한다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · staged pipeline" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/stages/api/src/pipeline/mod.rs">
          <p><Label>O</Label>단계를 순서대로 실행하는 과정과 <code>PipelineProgress</code>, <code>ControlFlow::Unwind</code>와 역순으로 되돌리는 코드를 확인했다.</p>
          <p>여기서 확인한 범위는 파이프라인 내부의 동작이다. 특정 장비의 동기화 시간이나 처리량은 알 수 없다.</p>
        </CitationBlock>
        <CitationBlock source="Ethereum Execution APIs · pinned snapshot" citeKey={3} href="https://github.com/ethereum/execution-apis/blob/3d627c95a4d3510a8187dd02e0250ecb4331d27e/src/engine/paris.md">
          <p><Label>O</Label><code>forkchoiceUpdated</code>에서 아직 모르는 끝 블록의 동기화를 시작할 수 있고 응답을 VALID와 INVALID, SYNCING으로 나누는 것을 확인했다.</p>
          <p>이 규격은 Reth의 자료 수집 방식과 전환 기준, 파이프라인의 완료 위치와 ExEx까지 정하지 않는다.</p>
        </CitationBlock>
        <p><Label>M</Label>대상 장비의 동기화 시간과 단계별 처리량, 저장소 입출력과 복구 시간은 아직 재지 않았다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">1,008까지 받고 1,005까지 실행했다면 어디까지 끝났을까?</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>모르는 끝 블록에 왜 INVALID 대신 SYNCING을 돌려줄까? <strong>아직 자료가 모자라 실행이 유효한지 판단할 수 없다.</strong></li>
          <li>1,008번을 받으면 기준 체인도 1,008까지 이어졌을까? <strong>부모 연결과 실행, 루트 검증과 체인 선택 반영이 남았다.</strong></li>
          <li>과거 구간을 채울 때 새 블록을 임시로 두는 이유는 뭘까? <strong>파이프라인과 실시간 경로가 같은 상태를 동시에 바꾸지 않게 하기 위해서다.</strong></li>
          <li>헤더와 본문은 1,008까지, 실행과 마감은 1,005까지라면 공통 완료 위치는 어디일까? <strong>네 단계에서 가장 낮은 1,005다.</strong></li>
          <li>ExEx 알림으로 동기화 완료를 판단할 수 있을까? <strong>알림은 기준 체인의 변화를 전한다. 자료 수집과 실행, 단계별 완료 위치는 동기화 경로에서 관리한다.</strong></li>
        </ol>
      </section>

      <RethSyncMapReturn />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethSyncCodeRefs}
        fileTrees={{ reth: rethSyncV281Tree }}
        projectMetas={RETH_SYNC_PROJECT_META}
      />
    </article>
  );
}
