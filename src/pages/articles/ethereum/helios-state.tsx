import Overview from "./helios-state/Overview";
import ProofTrace from "./helios-state/ProofTrace";
import MptTraversal from "./helios-state/MptTraversal";
import ProofDB from "./helios-state/ProofDB";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./helios-state/codeRefs";
import { heliosTree } from "./helios-state/fileTrees";
import HeliosLocator, { HeliosMapReturn } from "./helios/HeliosLocator";

export default function HeliosStateArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview onCodeRef={sidebar.open} />
      <HeliosLocator current="helios-state" />
      <ProofTrace
        title="RPC 응답에서 어떤 값을 어떤 순서로 확인할까?"
        onCodeRef={sidebar.open}
      />
      <MptTraversal
        title="머클 패트리샤 트라이에서 경로를 따라가는 법"
        onCodeRef={sidebar.open}
      />
      <ProofDB title="검증한 결과를 어디까지 다시 쓸 수 있을까?" onCodeRef={sidebar.open} />
      <HeliosMapReturn current="helios-state" />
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
