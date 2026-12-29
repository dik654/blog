import { Link } from "react-router-dom";
import Overview from "./helios-types/Overview";
import CoreTypes from "./helios-types/CoreTypes";
import Encoding from "./helios-types/Encoding";
import SszInternal from "./helios-types/SszInternal";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefsReal } from "./helios-types/codeRefsReal";
import { heliosTypesRealTree } from "./helios-types/fileTreeReal";
import HeliosLocator from "./helios/HeliosLocator";

function TypeMapReturn() {
  return (
    <aside id="return-map" aria-label="헬리오스의 앞뒤 글" className="scroll-mt-20 border-y border-border py-6">
      <p className="text-xs font-bold text-primary">헬리오스 전체 흐름에서 기억할 점</p>
      <p className="mt-2 break-keep text-base font-bold leading-7">헬리오스 0.11.1은 비콘 API가 보낸 JSON의 구조에 맞춰 Base와 Electra 중 하나를 고른다. 이 자료를 GenericUpdate로 통일한 뒤 SSZ 구조와 경로 길이에 맞춰 머클 증명을 확인한다. 해당 기간에 참여한 위원들의 BLS 서명을 정해진 도메인에서 검증해도 LightClientStore는 그대로다.</p>
      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <Link to="/cs/blockchain/helios#evidence-boundary" className="font-bold text-primary hover:underline">
          헬리오스 전체 흐름 ↗
        </Link>
        <Link to="/cs/blockchain/helios-bootstrap#return-map" className="text-muted-foreground hover:text-primary">
          ← 초기 상태 구성
        </Link>
        <Link to="/cs/blockchain/helios-consensus#overview" className="text-muted-foreground hover:text-primary">
          합의 갱신 검사 →
        </Link>
      </div>
    </aside>
  );
}

export default function HeliosTypes() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview />
      <HeliosLocator current="helios-types" />
      <CoreTypes onCodeRef={sidebar.open} />
      <Encoding onCodeRef={sidebar.open} />
      <SszInternal onCodeRef={sidebar.open} />
      <TypeMapReturn />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefsReal}
        fileTrees={{ helios: heliosTypesRealTree }}
        projectMetas={{
          helios: {
            id: "helios",
            label: "a16z/helios · Rust",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </>
  );
}
