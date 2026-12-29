import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CosmosCoreLocator from "../CosmosCoreLocator";
import CometBFTConsensusTraceViz from "./viz/CometBFTConsensusTraceViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">실패한 round 0에서 B41을 결정하는 round 1까지</h2>
      <CometBFTConsensusTraceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          높이 41에서 A·B·C의 voting power가 각각 40·35·25인데 round 0 proposer인 A의 제안이 늦었다고 해 보자.
          A와 B는 nil에 투표해 round 0을 끝내고, round 1 proposer B가 보낸 block B41에 다시 A와 B가 투표해
          75/100으로 결정한다. 이 한 사례가 <strong>queue → H/R/S → nil → round 변경 → lock → commit</strong>으로
          바뀌어 가는 과정을 따라간다.
        </p>
        <p>
          왜 2/3가 필요한지는 <Link to="/cs/blockchain/bft-theory">BFT 이론</Link>, Vote·Commit의 실제 bytes와 서명 검증은
          <Link to="/cs/blockchain/cometbft-types">CometBFT 데이터 구조</Link>, 결정한 block을 application에서 실행하는 과정은
          <Link to="/cs/blockchain/cometbft-abci">ABCI++</Link>에서 이어진다. 여기서 볼 것은 합의 node 안에서 입력 하나가
          어느 상태를 바꾸고 어떤 증거를 남기느냐다.
        </p>
      </div>
      <ContentBoundary article="cometbft-consensus" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>함수 이름보다 먼저 볼 네 가지 상태</h3>
        <p>
          H/R/S는 지금 정하려는 높이, 같은 높이에서의 재시도 번호, 지금 증거를 모으는 단계를 뜻한다. VoteSet은 같은 좌표에 모인
          signed power를 담고, LockedBlock은 다음 round에서도 함부로 버릴 수 없는 block을 붙잡아 둔다. 그래서 event handler를 읽을 때는
          입력이 현재 좌표보다 과거인지 현재인지 미래인지, 처리한 뒤 이 네 상태가 무엇으로 바뀌는지를 확인하면 된다.
        </p>
        <h3>Round가 바뀌었다고 block이 정해진 것은 아니다</h3>
        <p>
          Timeout은 기다림을 끝내고 다음 step이나 round로 갈 기회를 열 뿐 block을 결정하지 않는다. 특정 block에 +2/3 prevote가 모이면
          lock이 생기고, 같은 block에 +2/3 precommit이 모여야 Commit이 된다. “시간이 지났다”와 “결정 증거가 생겼다”는 서로 다른 신호다.
        </p>
        <h3>코드는 release와 commit을 고정해 읽는다</h3>
        <p>
          코드 패널에는 <code>v0.40.0</code>의 content commit
          <code>0880b4d378f347ab16e54ec677ff50d803f37d62</code>에서 실제로 이어진 구간을 옮겼고, 긴 함수는 분기를 골라 생략 표시와 함께
          실었다. 예전에 학습용으로 줄여 쓴 구현은 공식 근거로 삼지 않는다.
        </p>
      </div>
      <div id="paper-cometbft-consensus-v040" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 규격 읽기 · v0.40.0 consensus</p>
        <p className="mt-2 text-sm font-semibold">CometBFT Byzantine Consensus Algorithm</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Byzantine validator가 섞여 있고 message가 늦게 오기도 하는 환경에서 proposal·prevote·precommit·round
            change를 거쳐 block 하나를 정하는 것이 이 규격의 문제다. 증명은 validator power·authentication·partial-synchrony
            전제 안에서만 성립하고, application execution이나 고정 latency까지 보장하지는 않는다.
          </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          <a className="text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/consensus/consensus.md" target="_blank" rel="noreferrer">고정 commit의 consensus 규격 보기</a>
          <a className="text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/consensus/state.go" target="_blank" rel="noreferrer">state.go 원문 보기</a>
        </div>
      </div>
      <CosmosCoreLocator
        currentSlug="cometbft-consensus"
        region="합의 상태 전이"
        question="제안자가 늦어 한 round가 실패해도 node들은 어떻게 같은 다음 round로 옮겨 가 block 하나만 결정할까?"
      />
    </section>
  );
}
