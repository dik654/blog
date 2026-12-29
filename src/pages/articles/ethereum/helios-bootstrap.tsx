import Overview from "./helios-bootstrap/Overview";
import CheckpointSources from "./helios-bootstrap/CheckpointSources";
import WeakSubjectivity from "./helios-bootstrap/WeakSubjectivity";
import FetchCheckpoint from "./helios-bootstrap/FetchCheckpoint";
import BootstrapResponse from "./helios-bootstrap/BootstrapResponse";
import CommitteeBranch from "./helios-bootstrap/CommitteeBranch";
import StoreInit from "./helios-bootstrap/StoreInit";
import FirstUpdate from "./helios-bootstrap/FirstUpdate";
import ErrorCases from "./helios-bootstrap/ErrorCases";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./helios-bootstrap/codeRefs";
import { heliosTree } from "./helios-bootstrap/fileTrees";
import HeliosLocator, { HeliosMapReturn } from "./helios/HeliosLocator";

export default function HeliosBootstrapArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview onCodeRef={sidebar.open} />
      <HeliosLocator current="helios-bootstrap" />
      <CheckpointSources title="어디서 받은 체크포인트를 쓸까?" />
      <WeakSubjectivity title="12일과 14일, 위원회 교체 주기는 무엇이 다를까?" />
      <FetchCheckpoint title="접속점이 달라져도 요청할 기준은 C다" onCodeRef={sidebar.open} />
      <BootstrapResponse title="초기 응답의 세 항목은 무엇을 알려 줄까?" />
      <CommitteeBranch
        title="헤더와 위원회를 각각 어느 루트에 대조할까?"
        onCodeRef={sidebar.open}
      />
      <StoreInit
        title="검증을 마친 뒤 첫 저장 상태를 한 번에 바꾼다"
        onCodeRef={sidebar.open}
      />
      <FirstUpdate title="첫 갱신에서 무엇이 달라질까?" />
      <ErrorCases title="초기화를 멈춘 이유와 유지할 상태" />
      <HeliosMapReturn current="helios-bootstrap" />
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
            label: "a16z/helios · 43a8c9f3 · Rust",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </>
  );
}
