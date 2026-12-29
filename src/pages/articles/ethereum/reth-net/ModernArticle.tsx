import ShortExplainer from "@/components/viz/ShortExplainer";
import { PAIR, ADDRESS, MATCH, VERSION, STATUS, CLOSE, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethNetworkLocator, { RethNetworkMapReturn } from "./RethNetworkLocator";
import { rethNetworkV281Tree } from "./fileTree";
import { RETH_NETWORK_PROJECT_META, rethNetworkCodeRefs } from "./modernCodeRefs";
import PeerQueuePressureViz from "./viz/PeerQueuePressureViz";
import RethPeerSessionViz from "./viz/RethPeerSessionViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">주소를 안 뒤 언제부터 거래를 주고받을 수 있을까?</h2>
        <RethPeerSessionViz />
        <p className="text-lg leading-8">
          <Label>A</Label>Reth가 이웃 노드의 주소를 하나 얻었다. 연결할 후보는 한 곳이지만 거래를 주고받을 수 있는 이웃은 아직 0곳이다. 상대가 누구인지, 어떤 규격으로 이야기할지, 체인 설정이 호환되는지를 먼저 확인해야 한다.
        </p>
        <RethNetworkLocator current="reth-net" />
        <p className="leading-7">
          <Link to="/cs/blockchain/node-architecture#deeper">이더리움 노드 지도</Link>에서 실행 노드끼리 통신하는 부분을 따라간다. 한 연결을 열고 닫을 때까지 이어지는 통신을 세션이라고 한다. 버전이나 설정을 바꿀 때 결과를 대조하는 방법은 <Link to="/cs/blockchain/reth-net-validation#overview">다음 실습</Link>에서 다룬다.
        </p>
      </section>

      <section id="fixture" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 노드가 지원하는 버전을 나란히 놓는다</h2>
        <ShortExplainer spec={PAIR} />
        <p>
          이쪽 Reth와 이웃 노드 한 대를 놓고 보자. 상대의 주소는 문서용 예시 <code>203.0.113.20:30303</code>이다. 이쪽은 지원하는 규격으로 <code>eth/69·67·66</code>을 알리고 상대는 <code>eth/68·67·66</code>을 알린다. 둘 다 같은 최초 블록과 체인을 쓰고 포크 일정도 서로 맞는다고 가정한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["접속 후보", "203.0.113.20:30303", "자료 교환 전"],
            ["이쪽의 지원 목록", "eth/69 · 67 · 66", "Reth 시험 입력"],
            ["상대의 지원 목록", "eth/68 · 67 · 66", "Reth 시험 입력"],
            ["함께 쓸 버전", "eth/67", "두 목록에 모두 있는 최고 버전"],
          ].map(([title, value, note]) => (
            <div key={title} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{title}</strong>
              <code className="mt-2 block break-all text-[11px] text-primary">{value}</code>
              <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{note}</span>
            </div>
          ))}
        </div>
        <p>
          지원 목록과 <code>eth/67</code>이라는 결과는 Reth v2.8.1의 통합 시험에 나온다. 주소와 체인 조건은 설명을 위해 정했다. 실제 공개 노드를 조사하거나 운영 중인 네트워크에서 값을 재지 않았다.
        </p>
      </section>

      <section id="discovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">서명한 주소 기록으로도 지금 연결할 수 있는지는 모른다</h2>
        <ShortExplainer spec={ADDRESS} />
        <p>
          처음 연결할 노드 목록이나 DNS, 노드 탐색 기능에서 주소를 얻는다. 이렇게 찾은 곳은 <strong>연결을 시도할 후보</strong>다. 서명한 노드 기록이 있어도 지금 접속할 수 있는지, 같은 체인을 쓰는지, 나중에 보낼 메시지가 유효할지는 모른다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">확인한 사실</th><th className="px-3 py-3">아직 확인하지 않은 사실</th><th className="px-3 py-3">현재 상태</th></tr></thead>
            <tbody>
              <tr className="border-t border-border"><td className="px-3 py-3">노드 ID와 주소 후보</td><td className="px-3 py-3">접속 가능 여부와 Hello의 ID, 공통 규격과 체인</td><td className="px-3 py-3 font-bold text-primary">접속 후보</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Reth v2.8.1에는 노드를 찾는 두 방식인 discv4와 discv5 코드가 모두 있다. 어느 한 방식이 늘 기본이라고 가정하지 않는다. 설정을 비교할 때는 실제로 켠 기능을 버전과 함께 남긴다.
        </p>
      </section>

      <section id="identity" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">연결할 때 확인한 공개 키와 Hello의 ID를 대조한다</h2>
        <ShortExplainer spec={MATCH} />
        <p>
          TCP로 연결한 뒤 ECIES를 쓰는 RLPx 연결 절차에서 상대가 어떤 공개 키에 대응하는 개인 키를 갖고 있는지 확인한다. 암호화한 통신을 시작하면서 얻은 <code>remote_id</code>가 이 세션에서 상대를 식별하는 기준이다.
        </p>
        <p>
          상대가 처음 보내는 인사말인 Hello에도 노드 ID가 들어 있다. Reth는 이 값을 이미 확인한 ID와 대조한다. 다르면 <code>UnexpectedHandshakeIdentity</code>를 남기고 연결을 닫는다. 다른 통신 규격을 처리하는 코드에도 상대를 넘기지 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("session-auth", rethNetworkCodeRefs["session-auth"])} />
          <span className="text-xs text-muted-foreground">인증한 상대의 ID와 Hello의 ID를 대조하는 곳</span>
        </div>
      </section>

      <section id="capability" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">양쪽이 지원하는 최고 버전은 왜 eth/67일까?</h2>
        <ShortExplainer spec={VERSION} />
        <p>
          Hello에는 지원하는 하위 규격의 이름과 버전 쌍이 담긴다. Reth는 두 노드가 이름과 버전을 모두 똑같이 보낸 항목만 추린다. 같은 이름 안에서는 가장 높은 버전을 고른다. 69를 지원하더라도 목록에 빠진 68을 쓸 수 있다고 가정하지 않는다.
        </p>
        <div className="not-prose border-y border-border py-4">
          <ol className="grid gap-3 text-sm leading-6 sm:grid-cols-4">
            {[
              ["1 · 이쪽", "{69, 67, 66}"],
              ["2 · 상대", "{68, 67, 66}"],
              ["3 · 교집합", "{67, 66}"],
              ["4 · 선택", "max = eth/67"],
            ].map(([title, value]) => (
              <li key={title} className="border-l-2 border-primary/45 pl-3"><strong className="block text-xs">{title}</strong><code className="mt-1 block text-xs text-primary">{value}</code></li>
            ))}
          </ol>
        </div>
        <p>
          공통 항목이 하나도 없으면 <code>NoSharedCapabilities</code>로 연결을 끝낸다. 여기서는 <code>eth/67</code>을 골랐다. 이제 첫 ETH 메시지인 Status를 어떤 형식으로 읽을지 안다. 거래를 주고받기 전에 한 가지 절차가 더 남았다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("capability", rethNetworkCodeRefs.capability)} />
          <span className="text-xs text-muted-foreground">공통 목록을 추려 이름별로 가장 높은 버전을 고르는 곳</span>
          <CodeViewButton onClick={() => sidebar.open("session-test", rethNetworkCodeRefs["session-test"])} />
          <span className="text-xs text-muted-foreground">같은 숫자를 쓰는 통합 테스트</span>
        </div>
      </section>

      <section id="status" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Status에서 네 가지를 대조해 체인 설정을 확인한다</h2>
        <ShortExplainer spec={STATUS} />
        <p>
          eth/67 형식으로 상대의 Status를 읽고 네 가지 값을 이쪽 설정과 비교한다. 응답이 없거나 메시지가 너무 크거나 형식을 읽을 수 없을 때도 자료 교환을 시작하지 않는다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">Status 항목</th><th className="px-3 py-3">검사</th><th className="px-3 py-3">통과가 뜻하는 것</th><th className="px-3 py-3">뜻하지 않는 것</th></tr></thead>
            <tbody>{[
              ["규격 버전", "합의한 eth/67과 일치하는가?", "같은 형식으로 메시지를 읽는다.", "이후 메시지의 유효성"],
              ["최초 블록 해시와 체인", "각각 이쪽 설정과 같은가?", "같은 체인을 가리킨다.", "상대가 보낼 정보의 신뢰성"],
              ["Fork ID", "이쪽의 포크 조건을 통과하는가?", "현재 포크 일정과 호환된다.", "받은 블록의 유효성"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          Status에서 비교하는 값은 최초 블록 해시와 규격 버전, 체인과 Fork ID다. 이 검사는 상대가 보고 있는 끝 블록을 직접 검증하거나 블록을 실행하지 않는다. 연결 뒤에도 블록과 거래를 받을 때마다 각각의 규칙으로 검증한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("status", rethNetworkCodeRefs.status)} />
          <span className="text-xs text-muted-foreground">Status를 받아 네 값을 대조하는 곳</span>
        </div>
      </section>

      <section id="data-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">필요한 거래만 요청하고 대기열의 크기를 제한한다</h2>
        <PeerQueuePressureViz />
        <p>
          Status 검사를 마치면 연결을 준비하던 작업이 <code>Established</code>를 보낸다. SessionManager는 같은 이웃과 이미 연결했는지, 들어오는 연결을 받을 자리가 있는지 확인한다. 그 뒤 <code>ActiveSession</code>을 만들어 사용 중인 연결 목록에 넣어야 ETH 자료를 주고받을 수 있다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["1", "거래 해시 알림"],
            ["2", "이미 아는 해시 확인"],
            ["3", "모르는 거래 요청"],
            ["4", "거래 원본 응답"],
            ["5", "거래 대기열에서 별도 검증"],
          ].map(([index, body]) => <div key={index} className="min-w-0 bg-background p-3"><span className="font-mono text-[9px] font-black text-primary">{index}</span><strong className="mt-2 block break-keep text-xs leading-5">{body}</strong></div>)}
        </div>
        <p>
          거래 해시를 먼저 알릴 때는 한 번에 보내는 양을 제한한다. 받은 쪽에서 이미 아는 해시를 빼고 필요한 거래의 바이트만 요청한다. 응답을 받았어도 거래 대기열에 들어갈지, 블록이 유효한지는 따로 판단한다.
        </p>
        <p>
          Reth는 명령을 받는 통로와 답을 기다리는 요청, 보낼 메시지의 대기열을 따로 관리한다. 상대가 받는 속도보다 보낼 메시지가 더 빨리 쌓이면 일부를 버리거나 기다리는 시간을 제한하거나 연결을 닫는다. 구체적인 방침과 한도는 버전과 설정마다 다르다.
        </p>
      </section>

      <section id="failure-boundaries" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">연결이 끝난 이유와 돌려줄 자원을 구분한다</h2>
        <ShortExplainer spec={CLOSE} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[52rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">실패</th><th className="px-3 py-3">마지막 상태</th><th className="px-3 py-3">권한</th><th className="px-3 py-3">필요한 정리</th></tr></thead>
            <tbody>{[
              ["TCP·ECIES 실패", "후보 또는 연결 준비 중", "ETH 메시지를 보낼 수 없다.", "준비 중인 자리와 소켓을 돌려준다."],
              ["Hello의 ID 불일치", "인증한 통신 연결", "다른 규격으로 넘기지 않는다.", "UnexpectedHandshakeIdentity로 닫는다."],
              ["공통 규격 없음", "Hello를 주고받은 직후", "Status를 시작하지 않는다.", "준비 중인 세션을 지운다."],
              ["Status 무응답·체인 불일치", "ETH 형식 선택", "자료 교환을 시작하지 않는다.", "시간 초과와 규격 위반을 구분한다."],
              ["자료를 주고받다 종료", "활성 세션", "자료 통로가 닫힌다.", "사용한 자리와 진행 중인 요청을 정리한다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          종료 사유를 남겨야 이쪽에 자리가 부족했는지, 상대가 규격을 어겼는지 구분할 수 있다. 어느 단계에서 끝나든 세션과 그에 딸린 자원을 정리한다. 다시 연결할지, 상대를 어떻게 평가할지, 영구 차단할지는 종료 사유와 관찰 기간을 보고 따로 정한다.
        </p>
      </section>

      <section id="source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">코드에 있는 버전과 실제로 알리는 버전은 다를 수 있다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · session authentication" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/net/network/src/session/mod.rs">
          <p><Label>O</Label>상대를 인증하고 Hello의 ID와 필수 ETH 규격, Status를 확인한 뒤 <code>Established</code>를 보내는 과정을 확인했다.</p>
          <p>이 코드에서 특정 연결 수와 대기 시간, 대기열 크기나 실제 환경의 복구 결과를 보장하지 않는다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · capability negotiation and tests" citeKey={2} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/net/eth-wire/src/capability.rs">
          <p><Label>O</Label>이름과 버전이 모두 일치하는 것 중 이름별로 최고 버전을 고르는 과정을 확인했다.</p>
          <p>Reth v2.8.1은 <code>Eth72</code>도 정의하지만 <code>LATEST</code>와 기본 <code>ALL_VERSIONS</code>는 eth/71까지다. 실제로 알린 목록을 따로 확인해야 한다.</p>
        </CitationBlock>
        <CitationBlock source="Ethereum devp2p · RLPx and eth specifications @ 2c19a28" citeKey={3} type="paper" href="https://github.com/ethereum/devp2p/tree/2c19a28b25c29487773ad6b07243e290fa8d65ec">
          <p><Label>O</Label>Hello로 지원 목록을 주고받는 과정과 Status, 거래 알림과 요청 및 응답의 의미를 규격에서 확인했다.</p>
          <p>이 규격은 Reth의 내부 대기열과 상대 평가 방법, 거래와 블록의 유효성까지 정하지 않는다.</p>
        </CitationBlock>
      </section>

      <section id="self-check" className="space-y-4 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">eth/67로 연결한 뒤에도 무엇을 확인해야 할까?</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="space-y-3 pl-5 text-sm leading-7">
          <li>인증한 ID와 Hello에 담긴 ID를 왜 대조할까? <b>다르면 처음 확인한 상대와 같은지 보장할 수 없어 연결을 닫는다.</b></li>
          <li><code>{`{69,67,66}`}</code>과 <code>{`{68,67,66}`}</code>에서 왜 eth/67을 고를까? <b>양쪽에 있는 67과 66 중 67이 더 높다.</b></li>
          <li>Status를 통과한 뒤에도 거래와 블록을 다시 검사하는 이유는 뭘까? <b>호환되는 체인을 쓰는지 확인해도 개별 거래와 블록의 유효성은 알 수 없다.</b></li>
        </ol>
      </section>

      <RethNetworkMapReturn current="reth-net" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethNetworkCodeRefs}
        fileTrees={{ reth: rethNetworkV281Tree }}
        projectMetas={RETH_NETWORK_PROJECT_META}
      />
    </article>
  );
}
