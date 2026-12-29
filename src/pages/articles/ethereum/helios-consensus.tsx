import Overview from "./helios-consensus/Overview";
import VerifyTrace from "./helios-consensus/VerifyTrace";
import CommitteeLifecycle from "./helios-consensus/CommitteeLifecycle";
import SyncLoop from "./helios-consensus/SyncLoop";
import SelfCheck from "./helios-consensus/SelfCheck";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./helios-consensus/codeRefs";
import { heliosTree } from "./helios-consensus/fileTrees";
import HeliosLocator, { HeliosMapReturn } from "./helios/HeliosLocator";

export default function HeliosConsensusArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview onCodeRef={sidebar.open} />
      <HeliosLocator current="helios-consensus" />
      <VerifyTrace
        title="512칸 중 342칸이 참여해도 남은 검사가 있다"
        onCodeRef={sidebar.open}
      />
      <CommitteeLifecycle
        title="슬롯 8,193의 서명은 어느 위원회가 맡을까?"
        onCodeRef={sidebar.open}
      />
      <SyncLoop
        title="초기 동기화와 그 뒤의 갱신은 순서가 다르다"
        onCodeRef={sidebar.open}
      />
      <SelfCheck />
      <HeliosMapReturn current="helios-consensus" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ helios: heliosTree }}
        projectMetas={{
          helios: {
            id: "helios",
            label: "Helios · Rust",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </>
  );
}
