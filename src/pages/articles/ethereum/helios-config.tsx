import Overview from "./helios-config/Overview";
import NetworkConfig from "./helios-config/NetworkConfig";
import Persistence from "./helios-config/Persistence";
import ClientInit from "./helios-config/ClientInit";
import Decision from "./helios-config/Decision";
import SelfCheck from "./helios-config/SelfCheck";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefsReal } from "./helios-config/codeRefsReal";
import { heliosConfigRealTree } from "./helios-config/fileTreeReal";
import HeliosLocator, { HeliosMapReturn } from "./helios/HeliosLocator";

export default function HeliosConfig() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview onCodeRef={sidebar.open} />
      <HeliosLocator current="helios-config" />
      <NetworkConfig title="네트워크와 두 접속점을 따로 확인한다" onCodeRef={sidebar.open} />
      <ClientInit
        title="소켓이 열리는 때와 요청을 받을 때는 다르다"
        onCodeRef={sidebar.open}
      />
      <Persistence
        title="체크포인트의 출처와 나이, 복구 결과를 살핀다"
        onCodeRef={sidebar.open}
      />
      <Decision />
      <SelfCheck />
      <HeliosMapReturn current="helios-config" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefsReal}
        fileTrees={{ helios: heliosConfigRealTree }}
        projectMetas={{
          helios: {
            id: "helios",
            label: "a16z/helios · v0.12.0 · Rust",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </>
  );
}
