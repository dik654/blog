import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmBeaconAPILocator, { PrysmBeaconAPIMapReturn } from "./PrysmBeaconAPILocator";
import PrysmBeaconAPIFlowViz from "./viz/PrysmBeaconAPIFlowViz";
import RootSplitViz from "./viz/RootSplitViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, CONSISTENCY, FAILURE, METADATA, RESPONSE, ROOT, ROUTE, STATE, STATE_ID, QUIZ_HEAD, SOURCE_HEAD } from "./viz/sectionHeads.shorts";

const requestFixture = [
  ["METHOD", "GET", "조회만 하는 HTTP method"],
  ["PATH", "/eth/v1/beacon/states/head/root", "지금 head state의 root를 묻는 요청"],
  ["ACCEPT", "application/json", "이 endpoint가 지원하는 응답 형식"],
  ["NODE VIEW", "head A · slot 105", "요청을 시작할 때의 설명용 상태"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">state root 하나를 응답하려면 무엇을 몇 번 읽을까</h2>
          <div className="mt-5">
            <PrysmBeaconAPIFlowViz />
          </div>
          <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">
            Client(요청을 보내는 앱)가 <code>GET /eth/v1/beacon/states/head/root</code>를 호출한다. Prysm은 어느 HTTP route(주소와 처리 함수의 연결)를 거쳐 root(상태를 요약한 32-byte 값)를 찾고, 왜 BeaconState를 다시 읽으며, 두 boolean(참·거짓 값)은 어떤 root를 기준으로 계산할까?
          </p>
        </div>
        <p>
          설명을 시작할 때 node가 canonical head(지금 따르는 chain의 맨 끝 block)로 보는 block을 <code>A</code>, 그 block이 선언한 post-state root(block을 반영한 뒤 상태의 root)를 <code>Sₐ</code>, block 자체의 root를 <code>Bₐ</code>라고 부르자. 세 표기는 이 글의 흐름을 따라가려고 붙인 설명용 이름이다.
        </p>
        <p className="text-lg leading-8">
          결론부터 말하면 Prysm v7.3.1에서 이 REST 요청은 gRPC gateway(REST를 gRPC로 바꿔 주는 중계)를 지나지 않는다.
        </p>
        <p className="text-lg leading-8">
          Go <code>ServeMux</code>(HTTP 요청을 처리 함수로 나눠 주는 router)에 직접 등록된 handler가 <strong>state root, BeaconState, optimistic mode를 차례로 조회</strong>하고, state에서 block root를 만들어 finality(되돌릴 수 없게 확정됐는지)를 확인한 뒤 JSON으로 묶는다.
        </p>
        <p>
          앞 글의 <Link to="/cs/blockchain/prysm-state-cache#overview">state generation</Link>에서 본 재구성 과정은 root나 slot로 BeaconState를 찾을 때 내부에서 다시 쓰일 수 있다. 여기서 따라가는 것은 외부 HTTP 요청이 내부 조회로 이어지는 경로뿐이고, validator duty와 서명, endpoint 공개 정책, 운영 SLO는 다른 글에서 맡는다.
        </p>
        <ContentBoundary article="prysm-beacon-api" />
        <PrysmBeaconAPILocator />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">head의 root를 묻는 요청 하나</h2>
        <ShortExplainer spec={CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Beacon API state root 요청의 설명용 입력">
          {requestFixture.map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{label}</span>
              <strong className="mt-1 block break-all text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          실제 root는 32-byte 값이다. <code>head</code>는 고정된 root가 아니라 “이 node가 지금 canonical head라고 보는 대상”을 뜻한다.
        </p>
      </section>

      <section id="route" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">REST와 gRPC는 같은 입구가 아니다</h2>
        <ShortExplainer spec={ROUTE} />
        <p>
          <code>service.go</code>는 endpoint 목록의 method와 template(경로 모양)를 조합해 <code>Router.HandleFunc</code>에 등록한다. 바로 뒤에서는 Node·Health·BeaconChain·Validator gRPC service를 <code>grpc.Server</code>에 따로 등록한다. 두 등록이 같은 process(실행 중인 프로그램 하나)에 있다고 해서 REST가 gRPC로 바뀌어 처리된다는 뜻은 아니다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr] sm:items-stretch" aria-label="Prysm REST와 gRPC 등록 경로 비교">
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">이 요청의 경로</span><strong className="mt-2 block text-sm">HTTP → Go ServeMux</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Endpoint handler가 JSON 응답을 직접 만든다.</p></div>
          <div className="hidden items-center bg-background px-3 text-muted-foreground sm:flex" aria-hidden>≠</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">따로 있는 입구</span><strong className="mt-2 block text-sm">gRPC → grpc.Server</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Legacy·internal protobuf service를 따로 등록한다.</p></div>
        </div>
        <p>
          State-root route는 <code>GET</code>만 받고, JSON Accept와 압축 인코딩을 처리하는 middleware(handler 앞뒤를 감싸는 함수)를 거친다. handler 바깥에서는 endpoint 이름별 요청 수와 처리 시간을 재며, status가 400 이상이면 오류 counter도 하나 올라간다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="REST·gRPC 등록" onClick={() => sidebar.open("service-wiring", codeRefs["service-wiring"])} />
          <CodeViewButton label="Route와 계측" onClick={() => sidebar.open("rest-route", codeRefs["rest-route"])} />
        </div>
      </section>

      <section id="state-id" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">State ID는 어떤 조회가 될까</h2>
        <ShortExplainer spec={STATE_ID} />
        <p>
          Beacon APIs v4.0.0의 <code>state_id</code>에는 <code>head</code>·<code>genesis</code>·<code>finalized</code>·<code>justified</code>, 10진수 slot, <code>0x</code>로 시작하는 state root를 넣을 수 있다. 모두 문자열 한 칸에 적지만 lookup(찾아 읽기) 경로는 같지 않다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="State ID 유형별 조회 의미">
          {[
            ["Symbolic", "head · genesis", "node가 지금 보는 상태, 또는 protocol의 시작점"],
            ["Checkpoint", "finalized · justified", "checkpoint epoch가 시작할 때의 state"],
            ["Explicit", "slot · state root", "숫자 slot, 또는 state를 가리키는 32-byte 값"],
          ].map(([kind, value, detail]) => (
            <div key={kind} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{kind}</span>
              <strong className="mt-2 block text-sm">{value}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          이 요청의 <code>head</code>를 <code>StateRoot()</code>는 <code>HeadBlock()</code>으로, <code>State()</code>는 <code>HeadState()</code>로 푼다. 문자열이 같아도 함수 한 번이 낸 결과를 함께 쓰는 구조는 아니다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="State ID 해석" onClick={() => sidebar.open("state-id-resolution", codeRefs["state-id-resolution"])} />
        </div>
      </section>

      <section id="root" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">첫 조회는 BeaconState의 root다</h2>
        <ShortExplainer spec={ROOT} />
        <p>
          Handler는 먼저 <code>Stater.StateRoot(ctx, "head")</code>를 호출한다. <code>headStateRoot</code>가 지금의 head block을 읽어 그 block header의 <code>state_root</code> field를 돌려주는데, 이 값 <code>Sₐ</code>가 응답의 <code>data.root</code>가 된다.
        </p>
        <div className="not-prose grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-px bg-border p-px" aria-label="Head block에서 state root를 읽는 과정">
          <div className="min-w-0 bg-background p-3 text-center"><span className="text-[8px] text-muted-foreground">STATE ID</span><strong className="mt-1 block text-xs">head</strong></div>
          <div className="flex items-center justify-center bg-background text-primary" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-3 text-center"><span className="text-[8px] text-muted-foreground">HEAD BLOCK</span><strong className="mt-1 block text-xs">A</strong></div>
          <div className="flex items-center justify-center bg-background text-primary" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-3 text-center ring-2 ring-inset ring-primary"><span className="text-[8px] text-primary">STATE ROOT</span><strong className="mt-1 block text-xs">Sₐ</strong></div>
        </div>
        <p>
          State root는 BeaconState SSZ tree(직렬화 규칙에 따라 만든 hash 나무)의 HashTreeRoot다. block root나 slot은 이것과 다른 것을 가리키는 식별값이다. API 명세도 <code>data.root</code>를 “HashTreeRoot of BeaconState object”로 정의한다.
        </p>
      </section>

      <section id="state" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 번째 조회는 BeaconState object다</h2>
        <ShortExplainer spec={STATE} />
        <p>
          root만 답하면 될 것 같은데 handler는 이어서 <code>Stater.State(ctx, "head")</code>를 호출한다. <code>finalized</code> field를 계산하려면 그 state를 만든 block의 root가 필요하기 때문이다. <code>head</code> 경로는 <code>HeadState()</code>를 돌려준다.
        </p>
        <p>
          slot이나 root처럼 값을 직접 적은 ID는 앞 글의 <Link to="/cs/blockchain/prysm-state-cache#lookup">state lookup과 replay</Link>로 이어질 수 있다. cache와 DB를 다루는 일은 API handler가 직접 구현하지 않고 Stater가 감싸서 맡는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Handler 호출 순서" onClick={() => sidebar.open("state-root-handler", codeRefs["state-root-handler"])} />
        </div>
      </section>

      <section id="metadata" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 boolean은 서로 다른 질문이다</h2>
        <ShortExplainer spec={METADATA} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2" aria-label="Execution optimistic과 finalized의 입력 비교">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">execution_optimistic</span><strong className="mt-2 block text-sm">이 state의 execution payload가 아직 낙관 상태일까</strong><p className="mt-2 text-xs leading-5 text-muted-foreground"><code>head</code>이면 node의 지금 optimistic mode를 다시 조회한다.</p></div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">finalized</span><strong className="mt-2 block text-sm">이 state를 만든 block이 finalized일까</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">State의 latest block header를 hash한 block root로 묻는다.</p></div>
        </div>
        <RootSplitViz />
        <p>
          <code>BlockRootFromState</code>는 latest block header(state가 들고 있는 가장 최근 block의 머리 정보)의 <code>state_root</code>가 비어 있으면 지금 state의 HashTreeRoot로 채운 뒤 header를 hash한다.
        </p>
        <p>
          그러므로 응답의 <code>data.root</code>와 finality를 찾는 key는 둘 다 32-byte root지만 같은 root가 아니다. 낙관 상태(optimistic)란 execution payload의 검증이 끝나기 전에 일단 받아들인 상태를 말한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Metadata 계산" onClick={() => sidebar.open("metadata", codeRefs.metadata)} />
        </div>
      </section>

      <section id="response" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">JSON으로 묶는다</h2>
        <ShortExplainer spec={RESPONSE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="GetStateRoot JSON response field">
          {[
            ["data.root", "Sₐ", "BeaconState HashTreeRoot"],
            ["execution_optimistic", "false", "execution 검증 상태"],
            ["finalized", "false", "state를 만든 block의 finality"],
          ].map(([field, value, detail]) => (
            <div key={field} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{field}</span>
              <strong className="mt-2 block text-sm">{value}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          Beacon APIs v4.0.0은 세 field를 모두 required(꼭 있어야 하는 항목)로 정의하고, 이 endpoint의 응답 형식은 <code>application/json</code>이다. “Beacon API가 SSZ도 쓸 수 있다”는 일반 사실을 이 endpoint가 SSZ를 지원한다는 말로 넓히면 안 된다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="OpenAPI 계약" onClick={() => sidebar.open("openapi-contract", codeRefs["openapi-contract"])} />
        </div>
      </section>

      <section id="consistency" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">head는 한 번만 고정되지 않는다</h2>
        <ShortExplainer spec={CONSISTENCY} />
        <p>
          <strong>[A] 소스에서 확인한 검증 경계:</strong> handler는 <code>StateRoot(head)</code>, <code>State(head)</code>, <code>IsOptimistic(head)</code>를 따로 호출하고, 셋을 같은 시점으로 묶는 snapshot token(어느 시점을 읽을지 가리키는 표)은 넘기지 않는다.
        </p>
        <p>
          그렇다면 첫 호출 뒤 head가 A에서 B로 reorg(따르는 chain의 끝이 바뀌는 일)될 때 <code>data.root=Sₐ</code>인데 finality는 state B에서 만든 <code>Bᵦ</code>를 기준으로 계산될 수 있는지 테스트해야 한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="요청 도중 head reorg가 발생하는 검증 시나리오">
          {[
            ["1", "StateRoot(head)", "A → Sₐ"],
            ["2", "Reorg", "A → B"],
            ["3", "State(head)", "B state"],
            ["4", "Response", "Sₐ + B metadata?"],
          ].map(([order, action, result]) => (
            <div key={order} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{order}</span>
              <strong className="mt-2 block text-sm">{action}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{result}</p>
            </div>
          ))}
        </div>
        <p>
          이런 섞인 응답을 실제로 재현했거나 운영 장애가 얼마나 자주 나는지 쟀다는 말은 아니다. 확인한 사실은 호출이 서로 떨어져 있다는 것까지다. 검증하려면 호출과 호출 사이에서 head를 정한 대로 바꾸는 fixture(시험용 장치)와, 응답의 root·state에서 만든 block root·metadata를 기록한 trace가 필요하다.
        </p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실패는 어느 status가 될까</h2>
        <ShortExplainer spec={FAILURE} />
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">상황</th><th className="p-3">HTTP 결과</th><th className="p-3">멈추는 위치</th></tr></thead>
            <tbody>
              {[
                ["state_id가 비어 있음", "400 Bad Request", "Handler의 path 검사"],
                ["state ID 형식 해석 실패", "400 Bad Request", "Stater parse"],
                ["State root·state·slot coverage 없음", "404 Not Found", "Lookup error mapping"],
                ["State 조회 뒤 optimistic 판정 실패", "오류 응답 후 종료", "metadata 계산 전"],
                ["Latest block header 또는 hash 실패", "500 Internal Server Error", "Finality 판정 전"],
                ["그 밖의 내부 lookup 오류", "500 Internal Server Error", "오류가 난 단계"],
              ].map(([situation, result, stop]) => <tr key={situation} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{situation}</td><td className="p-3">{result}</td><td className="p-3 text-muted-foreground">{stop}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>
          Handler는 한 단계라도 실패하면 성공 JSON 응답을 만들지 않는다. 그렇다고 앞에서 읽은 값을 transaction처럼 rollback(되돌리기)하는 구조도 아니다. 전부 읽기만 하니 되돌릴 부작용을 따질 일은 아니고, 어느 시점의 모습을 읽었는지 추적하는 일이 중요하다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="오류 mapping" onClick={() => sidebar.open("error-mapping", codeRefs["error-mapping"])} />
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거</h2>
        <ShortExplainer spec={SOURCE_HEAD} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <a id="paper-prysm-rpc-source" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/rpc" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · Implementation</span>
            <strong className="mt-2 block break-keep text-sm leading-6">OffchainLabs Prysm v7.3.1 · 96d418cd</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">REST·gRPC 등록, route middleware, GetStateRoot 호출 순서, state ID lookup과 metadata·오류 mapping을 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 이 release의 source 동작이다. 계속 바뀌는 develop branch나 다른 consensus client에 일반화하지 않는다.</p>
          </a>
          <a id="paper-beacon-api-spec" href="https://github.com/ethereum/beacon-APIs/tree/88fc9402c6a1821b6e9ae4e3b8ae0a22f1141203" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · Standard</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Ethereum Beacon APIs v4.0.0 · 88fc9402</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">State ID에 넣을 수 있는 형태, GetStateRoot의 JSON 응답 field, 400·404·500 status 계약을 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 주고받는 형식(wire contract)의 정본이다. Prysm 내부의 호출 순서나 snapshot 구현은 규정하지 않는다.</p>
          </a>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={QUIZ_HEAD} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>이 REST 요청이 gRPC server를 지나지 않는다는 근거는 무엇일까? <strong>(답: endpoint는 Router.HandleFunc에 직접 등록되고 gRPC service는 grpc.Server에 따로 등록된다.)</strong></li>
          <li><code>StateRoot(head)</code>와 <code>State(head)</code>는 각각 어디서 읽을까? <strong>(답: 앞의 것은 HeadBlock의 state_root, 뒤의 것은 HeadState다.)</strong></li>
          <li><code>data.root</code>와 finality lookup의 root는 어떻게 다를까? <strong>(답: data.root는 BeaconState HashTreeRoot이고, finality는 그 state의 latest block header를 hash한 block root로 판정한다.)</strong></li>
          <li>이 endpoint가 SSZ 응답을 돌려준다고 말할 수 없는 이유는 무엇일까? <strong>(답: 고정한 OpenAPI와 Prysm route 모두 응답을 application/json으로만 정의하기 때문이다.)</strong></li>
          <li>reorg 경계를 왜 실제 장애가 아니라 검증 대상으로 표시했을까? <strong>(답: head 조회가 나뉘어 있다는 것은 source에서 확인했지만, 섞인 응답을 정한 대로 재현하거나 빈도를 재지는 않았기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmBeaconAPIMapReturn />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ prysm: prysmTree }}
        projectMetas={{
          prysm: {
            id: "prysm",
            label: "Prysm v7.3.1 · Go",
            badgeClass: "bg-violet-500/10 border-violet-500 text-violet-700",
          },
        }}
      />
    </article>
  );
}
