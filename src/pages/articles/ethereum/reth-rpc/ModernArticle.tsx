import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, PUBLIC, READ, AUTH, VALID, HEAD, FAIL, SOURCE, CHECK } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExecutionClientLocator from "../shared/ExecutionClientLocator";
import { rethRpcCodeRefs, RETH_RPC_PROJECT_META } from "./modernCodeRefs";
import { rethRpcV281Tree } from "./modernFileTree";
import RethRpcLocator, { RethRpcMapReturn } from "./RethRpcLocator";
import RethRpcBoundaryViz from "./viz/RethRpcBoundaryViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">후보 블록이 유효한데 지갑 잔액은 왜 그대로일까?</h2>
        <RethRpcBoundaryViz />
        <p className="text-lg leading-8">
          <Label>A</Label>지갑에서 A의 잔액을 확인하니 100 ETH다. 같은 노드에서 A가 B에게 10 ETH를 보낸 거래를 실행했고, 그 거래를 담은 후보 블록도 유효하다고 판정했다. 그런데 다시 조회해도 잔액이 100 ETH일 수 있다. 지갑은 현재 기준이 된 블록을 읽기 때문이다.
        </p>
        <RethRpcLocator />
        <p className="leading-7">
          <Link to="/cs/blockchain/node-architecture#case">노드 전체 지도의 송금 예시</Link>에서 지갑과 합의 클라이언트가 모두 JSON-RPC 형식으로 질문을 보낸다. 요청과 응답을 적는 방식은 같지만 허용하는 일은 다르다. Reth v2.8.1은 공개 서버와 인증이 필요한 엔진 서버를 따로 둔다.
          </p>
          <p>공개 서버는 조회에 답하고 거래를 접수한다. 엔진 서버는 후보 검증과 조립 요청을 받고 합의 측의 체인 선택을 전달한다. 특정 환경의 방화벽이나 요청량 제한, 서비스 목표와 제품 선택은 다루지 않는다.
        </p>
        <ContentBoundary article="reth-rpc" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 송금에 대해 지갑과 합의 클라이언트가 묻는 것</h2>
        <ShortExplainer spec={CASE} />
        <ExecutionClientLocator
          current="json-rpc"
          path={["json-rpc", "engine-api", "provider", "execution", "execution-store"]}
          question="잔액을 묻는 요청과 후보를 검증해 달라는 요청은 어디로 갈까? 어떤 값을 바꿀 수 있을까?"
        />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Reth RPC 설명에 사용할 공개 조회와 Engine 요청의 시작 상태">
          {[
            ["현재 기준", "블록 1,000", "A = 100 ETH · B = 0 ETH"],
            ["공개 요청", "eth_getBalance", "A · latest · id 17"],
            ["엔진 요청", "newPayloadV4", "A→B 10 ETH 후보 · id 42"],
            ["후보의 실행 결과", "A = 89.999958 ETH", "기준으로 삼기 전"],
          ].map(([title, value, note]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{value}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{note}</span>
            </div>
          ))}
        </div>
        <p>
          블록 번호와 잔액은 예시다. 먼저 지갑이 조회한 시점에는 <code>latest</code>가 1,000번을 가리킨다. A의 잔액은 100 ETH다. 이어서 합의 클라이언트가 1,001번 후보를 검증해 달라고 한다. 두 요청의 번호 17과 42는 각각의 응답이 어느 요청에 대한 것인지 알려 준다.
        </p>
      </section>

      <section id="public-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공개 서버에서는 켜 둔 기능만 쓸 수 있다</h2>
        <ShortExplainer spec={PUBLIC} />
        <p>
          공개 서버로 요청을 보내려면 HTTP나 웹소켓(WS)을 쓸 수 있어야 한다. Reth의 <code>transport_rpc_module_config</code>는 켜 둔 방식마다 선택한 RPC 모듈을 연결한다. 따로 선택하지 않았다면 해당 방식의 표준 모듈 목록을 쓴다.
        </p>
        <p>
          엔진 서버는 <code>auth_server_config</code>에서 별도로 설정한다. 전용 주소와 포트인 <code>auth_addr</code>와 <code>auth_port</code>, 인증용 비밀값으로 <code>AuthServerConfig</code>를 만든다. 공개 서버에서 쓸 수 있는 메서드 목록과 엔진 서버의 인증 조건은 따로 확인해야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("rpc-config", rethRpcCodeRefs["rpc-config"])} />
          <span className="text-xs text-muted-foreground">공개 서버의 기능을 고르고 엔진 서버를 따로 설정하는 곳</span>
        </div>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">입구</th><th className="px-3 py-3">주로 쓰는 쪽</th><th className="px-3 py-3">조건</th><th className="px-3 py-3">맡은 일</th></tr></thead>
            <tbody>
              {[
                ["공개 HTTP와 WS", "지갑과 앱", "접속 허용과 모듈 선택", "기준 체인 조회와 거래 접수, 모의 실행"],
                ["인증하는 엔진 서버", "합의 클라이언트", "별도 접속과 JWT 인증", "후보 검증과 조립 요청, 체인 선택 전달"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="public-read" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">요청 17번은 1,000번 블록의 잔액을 읽는다</h2>
        <ShortExplainer spec={READ} />
        <p>
          공개 서버가 <code>eth_getBalance</code>를 Eth 모듈로 보낸다. 이 메서드는 계정 주소와 선택 사항인 <code>BlockId</code>를 받는다. 데이터베이스 내부 구조를 직접 다루지 않고 <code>EthState::balance</code>에 읽기를 맡긴다. 이 함수가 요청한 시점의 상태를 읽을 곳을 고른다.
        </p>
        <p>
          여기서는 <code>latest</code>를 지정했다. <code>spawn_blocking_io_with_state</code>는 입출력을 기다리는 작업 안에서 <code>latest_state()</code>를 한 번 호출한다. 그 상태에서 A의 잔액을 읽는다. 1,001번을 검증하는 동안에도 기준이 여전히 1,000번이면 지갑에 보일 잔액은 100 ETH다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("eth-balance", rethRpcCodeRefs["eth-balance"])} />
          <CodeViewButton onClick={() => sidebar.open("state-view", rethRpcCodeRefs["state-view"])} />
          <span className="text-xs text-muted-foreground">요청을 해석해 기준 시점의 계정 잔액을 읽는 곳</span>
        </div>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="eth_getBalance가 응답을 만드는 네 단계">
          {[
            ["01", "요청 해석", "A · latest · id 17"],
            ["02", "시점 선택", "기준 블록 1,000"],
            ["03", "계정 읽기", "A의 잔액 100 ETH"],
            ["04", "JSON 응답", "id 17 · ETH로 읽으면 100"],
          ].map(([number, title, body]) => (
            <div key={number} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{number}</span>
              <strong className="mt-1 block text-xs">{title}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          요청한 블록의 상태를 읽었는데 그 안에 A가 없으면 잔액 0을 돌려준다. 블록 자체를 찾지 못했거나 과거 상태를 읽을 수 없다면 조회 오류다. 이때 잔액이 0이라고 답하면 상태를 읽지 못했다는 사실이 사라진다.
        </p>
      </section>

      <section id="engine-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">엔진 서버가 메서드를 찾기 전에 확인하는 것</h2>
        <ShortExplainer spec={AUTH} />
        <p>
          합의 클라이언트의 <code>engine_newPayloadV4</code>는 인증을 받는 엔진 서버로 간다. 먼저 <code>AuthHttpLayer</code>에서 HTTP 요청의 인증 토큰(JWT)을 확인한다. 검사를 통과해야 JSON-RPC 요청을 해석하고 실행할 메서드를 찾는다.
        </p>
        <p>
          Execution APIs 규격은 HTTP로 엔진 API를 쓸 때 기존 JSON-RPC와 별도 포트를 쓰고 HS256 방식의 JWT로 인증하도록 정한다. JWT 인증은 통신 내용을 암호화하지 않는다. 통신 내용을 읽을 수 있는 환경에서 같은 요청의 재전송까지 막아 주지는 않는다. 인증이 있다고 인터넷에 안전하게 공개할 수 있다고 판단하면 안 된다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("auth-server", rethRpcCodeRefs["auth-server"])} />
          <span className="text-xs text-muted-foreground">메서드를 찾기 전에 HTTP 요청의 JWT를 확인하는 곳</span>
        </div>
      </section>

      <section id="engine-request" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">후보를 검증한 결과와 기준 블록을 고른 결과는 다르다</h2>
        <ShortExplainer spec={VALID} />
        <p>
          인증을 통과한 요청은 <code>EngineApiServer</code>의 V4 처리기로 들어간다. 실행할 블록 자료와 버전이 붙은 블롭 해시, 부모 비콘 블록의 루트, 실행 요청을 <code>ExecutionData</code>로 묶는다. 검증기가 현재 포크에 맞는 V4 필드인지 살핀다.
        </p>
        <p>
          형식과 버전이 맞으면 <code>beacon_consensus.new_payload</code>가 후보를 합의 엔진에 전달한다. 이 노드에는 부모 상태가 있다. 실행한 결과도 헤더의 값과 일치해 <code>VALID</code>를 돌려준다. 1,001번이 유효하다는 판정이 나왔다. 아직 이 후보를 기준 체인의 끝으로 고르는 절차가 남았다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("engine-new-payload", rethRpcCodeRefs["engine-new-payload"])} />
          <span className="text-xs text-muted-foreground">V4 입력의 버전을 확인하고 PayloadStatus를 받는 곳</span>
        </div>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[42rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">응답</th><th className="px-3 py-3">뜻</th><th className="px-3 py-3">아직 하지 않은 일</th></tr></thead>
            <tbody>
              {[
                ["VALID", "실행 결과가 유효하다.", "기준 체인의 끝으로 선택"],
                ["INVALID", "실행 규칙을 어겼거나 헤더의 값과 맞지 않는다.", "다른 후보까지 거절"],
                ["SYNCING", "판단에 필요한 부모나 상태가 부족하다.", "유효성 확정"],
              ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="canonical-handoff" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">1,001번을 기준으로 삼으면 조회 잔액이 달라진다</h2>
        <ShortExplainer spec={HEAD} />
        <p>
          합의 클라이언트가 별도 <code>forkchoiceUpdated</code> 요청으로 끝 블록과 안전한 블록, 확정 블록의 해시를 보낸다. 1,001번이 끝 블록으로 선택되고 Reth가 이를 반영해야 공개 서버의 <code>latest</code>가 새 상태를 가리킨다.
        </p>
        <p>
          지갑에서 다시 <code>eth_getBalance(A, latest)</code>를 보내면 A의 잔액은 89.999958 ETH다. 100 ETH에서 10 ETH를 보내고 수수료 0.000042 ETH도 냈기 때문이다. 합의 측의 선택을 엔진 경로에서 받아들인 뒤 공개 서버가 그 시점의 잔액을 읽었다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="후보 검증에서 공개 잔액 변경까지의 상태 전이">
          {[
            ["newPayloadV4", "VALID", "실행 유효성 확인"],
            ["forkchoiceUpdated", "끝 블록 = 1,001", "선택한 갈래 반영"],
            ["eth_getBalance", "89.999958 ETH", "새 기준 시점에서 읽음"],
          ].map(([title, value, note], index) => (
            <div key={title} className="relative bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{value}</code>
              <p className="mt-1 break-keep text-[10px] leading-4 text-muted-foreground">{note}</p>
              {index < 2 ? <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-0.5 text-primary sm:block">→</span> : null}
            </div>
          ))}
        </div>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어디서 요청을 거절했는지 구분한다</h2>
        <ShortExplainer spec={FAIL} />
        <p>
          JWT가 유효하지 않거나 허용한 시각 범위를 벗어나면 인증 단계에서 끝난다. 인증을 마쳤어도 현재 포크에 맞지 않는 V4 필드가 있으면 엔진 검증기가 거절한다. 공개 서버에 <code>engine_newPayloadV4</code>가 등록돼 있지 않다면 그곳에서는 메서드를 찾을 수 없다는 오류가 나온다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["JWT 거절", "HTTP 인증", "메서드를 실행하기 전에 끝난다."],
            ["버전이나 필드 오류", "엔진 검증기", "후보를 실행하기 전에 끝난다."],
            ["등록되지 않은 공개 메서드", "전송 방식별 모듈", "엔진으로 넘기지 않는다."],
          ].map(([title, owner, result]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{owner}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{result}</span>
            </div>
          ))}
        </div>
        <p>
          여기까지는 Reth가 요청을 처리하면서 거절하는 경우다. 운영자의 방화벽 규칙과 장애 대응 절차, 서버 주소와 앞단 프록시의 제한, 인증용 비밀값을 교체하는 방법은 실제 환경에 따라 따로 정한다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">규격과 구현에서 확인한 범위</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · RPC builder와 Eth API" citeKey={1} href="https://github.com/paradigmxyz/reth/tree/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/rpc">
          <p><Label>O</Label>공개 모듈 선택과 인증 서버 설정, <code>eth_getBalance</code>에서 상태를 읽는 경로를 확인했다.</p>
          <p>Reth v2.8.1의 커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>을 기준으로 삼았다. 다른 버전에서 모듈이나 기본 설정이 같다고 가정하지 않는다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Engine API" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/rpc/rpc-engine-api/src/engine_api.rs">
          <p><Label>O</Label><code>engine_newPayloadV4</code>에서 입력값을 묶고 버전별로 확인한 뒤 합의 엔진에 전달하는 과정을 확인했다.</p>
          <p>이 코드만으로는 실제 노드의 지연이나 처리량을 알 수 없다.</p>
        </CitationBlock>
        <CitationBlock source="Ethereum Execution APIs · authentication과 Prague" citeKey={3} href="https://github.com/ethereum/execution-apis/tree/03911ffc053b8b806123f1fc237184b0092a485a/src/engine">
          <p><Label>O</Label>엔진 API의 별도 포트와 JWT 인증의 범위, V4 메서드와 검증 결과의 의미를 확인했다.</p>
          <p>이 규격은 Reth의 공개 모듈 구성이나 실제 환경의 통신 정책까지 정하지 않는다.</p>
        </CitationBlock>
        <p><Label>M</Label>실제 장비의 RPC 지연과 동시 요청 수, 요청 크기와 JWT 실패율, 엔진 처리량은 아직 측정하지 않았다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">0이라는 잔액과 읽지 못했다는 오류는 어떻게 다를까?</h2>
        <ShortExplainer spec={CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>두 요청이 모두 JSON-RPC인데도 왜 다른 입구에서 받을까? <strong>형식은 같아도 요청하는 쪽과 허용한 기능, 상태를 바꿀 권한이 다르다.</strong></li>
          <li>1,001번이 VALID인데 지갑에는 왜 100 ETH가 보일 수 있을까? <strong>후보의 실행을 검증했어도 기준 체인에 아직 반영하지 않았다면 1,000번의 잔액을 읽는다.</strong></li>
          <li>잘못된 JWT를 받은 엔진 서버는 어디서 요청을 거절할까? <strong>메서드를 실행하기 전에 HTTP 인증 단계에서 멈춘다.</strong></li>
          <li>계정이 없어 잔액이 0일 때와 상태를 읽지 못한 경우는 어떻게 다를까? <strong>앞은 정상적으로 읽은 값이다. 뒤는 조회 자체가 실패한 경우다.</strong></li>
        </ol>
      </section>

      <RethRpcMapReturn />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethRpcCodeRefs}
        fileTrees={{ reth: rethRpcV281Tree }}
        projectMetas={RETH_RPC_PROJECT_META}
      />
    </article>
  );
}
