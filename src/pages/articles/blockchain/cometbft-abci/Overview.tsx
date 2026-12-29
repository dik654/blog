import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CosmosCoreLocator from "../CosmosCoreLocator";
import CometBFTAbciLifecycleViz from "./viz/CometBFTAbciLifecycleViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">B41은 어떻게 후보에서 저장된 state가 될까</h2>
      <CometBFTAbciLifecycleViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          높이 40까지 처리한 node를 떠올려 보자. 이때의 application state를 <code>S40</code>, 그 state를 식별하는 값(commitment)을
          <code>A40</code>이라 부른다.
        </p>
        <p className="text-lg leading-8">
          여기에 transaction 세 건이 들어오면 proposer(이번 차례의 제안자)는 한 건을 빼고 남은 두 건의
          순서를 바꿔 block B41을 만들고, validator(투표에 참여하는 node)들이 B41을 받아들인 뒤 합의가 B41을 결정한다. 그런데 이 세
          단계를 다 지나도 디스크에 남은(durable) application state는 여전히 h40, 곧 높이 40이다.
        </p>
        <p className="text-lg leading-8">
          그래서 같은 B41을 <strong>후보 구성 → 후보 판정 → 합의 결정 → 결정 실행 → 결과 저장 → 영속화 → 재시작 대조</strong> 순서로
          따라가며, 어느 대목에서 누가 어떤 상태를 맡는지(owner) 살핀다.
        </p>
        <p>
          B41에 +2/3 precommit(3분의 2를 넘는 확정 표)이 모이는 과정은 <Link to="/cs/blockchain/cometbft-consensus">합의 상태 머신</Link>에서,
          Vote와 Header의 실제 bytes는 <Link to="/cs/blockchain/cometbft-types">CometBFT 데이터 구조</Link>에서 다룬다. 여기서 볼 것은
          결정된 block이 application state로 바뀌는 과정과, node가 멈췄다가(crash) 다시 켜지면 어디서 이어 가는지다.
        </p>
      </div>
      <ContentBoundary article="cometbft-abci" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>같은 높이를 처리하는 중에도 저장 위치는 여섯 곳</h3>
        <p>
          CometBFT 쪽에는 block store(block 저장소), FinalizeBlock response store(실행 응답 저장소), node State가 있고, application
          쪽에는 candidate(후보 실행 결과), ExecuteTxState(결정된 block을 실행하는 작업 state), durable state(디스크에 남은 state)가
          있다.
        </p>
        <p>
          정상으로 끝나면 모두 h41을 가리키지만 처리하는 도중에는 서로 다른 높이를 가리키는 것이 정상이다. 그러니 장애를 볼 때는
          “node가 h41이다”라고 뭉뚱그리지 말고 저장 위치마다 높이와 마지막으로 성공한 호출을 따로 확인해야 한다.
        </p>
        <h3>ACCEPT, AppHash, Commit이 증명하는 것은 서로 다르다</h3>
        <p>
          ProcessProposal이 돌려준 ACCEPT는 이 proposal에 non-nil prevote(빈 값이 아닌 1차 표)를 던질 수 있다는 뜻일 뿐이다.
        </p>
        <p>
          FinalizeBlock이 돌려주는 AppHash A41은 결정된 B41을 실행한 결과를 식별하지만, 그 결과가 application의 디스크에 남았다는 뜻은
          아직 아니다. Commit이 성공해야 application의 h41이 durable해지고, 그 뒤 CometBFT State까지 저장돼야 다음 높이로 안전하게 넘어간다.
        </p>
        <h3>코드는 release와 commit을 고정해 읽는다</h3>
        <p>
          코드 패널에는 <code>v0.40.0</code> annotated tag가 가리키는 content commit
          <code>0880b4d378f347ab16e54ec677ff50d803f37d62</code>의 실제 구간을 그대로 옮기거나, 생략한 위치를 표시해 발췌했다. 예전의
          학습용 축약 구현은 공식 동작의 근거로 쓰지 않는다.
        </p>
      </div>
      <div id="paper-cometbft-abci-methods-v040" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 규격 읽기 · v0.40.0 ABCI++ methods</p>
        <p className="mt-2 text-sm font-semibold">CometBFT ABCI++ Methods</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          공식 규격은 request·response field, 호출 시점, 결정성(같은 입력에 같은 결과), candidate 격리, crash recovery 순서를 정한다.
          Application의 business rule, database transaction, 외부 side effect(바깥 시스템에 남는 효과)를 정확히 한 번(exactly-once)
          처리하는 일까지 이 interface가 대신 보장하지는 않는다.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          <a className="text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/abci/abci%2B%2B_methods.md" target="_blank" rel="noreferrer">고정 commit의 method 규격 보기</a>
          <a className="text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/abci/abci%2B%2B_app_requirements.md" target="_blank" rel="noreferrer">application requirements 보기</a>
          <a className="text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/state/execution.go" target="_blank" rel="noreferrer">state/execution.go 원문 보기</a>
        </div>
      </div>
      <CosmosCoreLocator
        currentSlug="cometbft-abci"
        region="합의와 application 상태 전이"
        question="합의가 B41을 정했는데 application state가 아직 디스크에 남지 않았다면, 어떤 호출과 저장 기록을 거쳐야 높이 41이 끝날까?"
      />
    </section>
  );
}
