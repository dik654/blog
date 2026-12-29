import Overview from "./cometbft-abci/Overview";
import ABCIClient from "./cometbft-abci/ABCIClient";
import PrepareProcess from "./cometbft-abci/PrepareProcess";
import FinalizeCommit from "./cometbft-abci/FinalizeCommit";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./cometbft-abci/codeRefs";
import { cometbftAbciTree } from "./cometbft-abci/fileTrees";
import { CosmosCoreMapReturn } from "./CosmosCoreLocator";

export default function CometBFTAbciArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article>
      <Overview />
      <ABCIClient onCodeRef={sidebar.open} />
      <PrepareProcess onCodeRef={sidebar.open} />
      <FinalizeCommit onCodeRef={sidebar.open} />
      <CosmosCoreMapReturn
        currentSlug="cometbft-abci"
        closure="ABCI++는 호출 한 번의 성공으로 끝나지 않고 상태를 맡는 주체가 이어서 바뀌는 흐름이다. Prepare·Process는 candidate를 durable state와 떼어 두고, FinalizeBlock은 결정된 B41의 S41·A41을 계산하며, application state를 영속화하는 것은 Commit뿐이다. 다시 시작하면 block·response·application height 가운데 마지막으로 남은 기록에서 이어 간다."
      />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ cometbft: cometbftAbciTree }}
        projectMetas={{
          cometbft: {
            id: "cometbft",
            label: "CometBFT · Go",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </article>
  );
}
