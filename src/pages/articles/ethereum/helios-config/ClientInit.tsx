import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import HeliosContractViz from "../helios-contract-viz";
import { codeRefsReal } from "./codeRefsReal";
import SocketSyncOverlapViz from "./viz/SocketSyncOverlapViz";

interface Props {
  title: string;
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function ClientInit({ title, onCodeRef }: Props) {
  return (
    <section id="client-init" className="mb-16 scroll-mt-20">
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      <SocketSyncOverlapViz />
      <p className="mb-6 max-w-3xl break-keep text-base leading-7 text-muted-foreground">포트가 열렸는지, 합의 동기화가 끝났는지, 검증한 블록을 기준으로 대표 요청에 답할 수 있는지 각각 살펴보자.</p>

      <HeliosContractViz mode="client-startup" />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p><strong>[O]</strong> <code className="whitespace-normal [overflow-wrap:anywhere]">EthereumClientBuilder::build()</code>가 Config와 빌더의 지정값을 합쳐 <code>ConsensusClient</code>와 실행 제공자를 만든다. </p><p>네이티브 환경에서 <code>rpc_address</code>를 지정했다면 <code className="whitespace-normal [overflow-wrap:anywhere]">HeliosClient::new()</code>가 곧바로 JSON-RPC 서버 작업을 시작한다. 합의 동기화 작업도 <code className="whitespace-normal [overflow-wrap:anywhere]">ConsensusClient::new()</code>에서 시작한다.{" "}
          <CodeViewButton
            label="빌더와 JSON-RPC 시작 코드"
            onClick={() => onCodeRef("helios-client-new", codeRefsReal["helios-client-new"])}
          /></p>
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>소켓을 여는 일과 동기화가 겹쳐 진행될 수 있다. 동기화가 끝나기 전에 포트부터 열릴 수도 있다는 뜻이다.</p>
        <p>0.12.0의 <code>wait_synced()</code>는 합의 상태가 <code>Synced</code>가 될 때까지 기다린다. 처음 받은 최신 블록이 노드 캐시에 들어갔는지 확인하고 확정 블록이 있다면 그 블록도 기다린다.{" "}
          <CodeViewButton
            label="Node::wait_synced()"
            onClick={() => onCodeRef("helios-wait-synced", codeRefsReal["helios-wait-synced"])}
          /></p>
        <p>명령줄의 기본 실행 과정은 클라이언트를 만든 뒤 <code>wait_synced()</code>를 호출하지 않고 프로세스를 유지한다. 포트만 보고 요청을 보내면 동기화 중인 복제본이 받을 수 있다.</p>
      </div>

      <div className="not-prose my-8 grid gap-px bg-border p-px sm:grid-cols-3" aria-label="헬리오스 시작 상태와 운영 판정">
        <div className="bg-background px-4 py-4">
          <p className="font-mono text-[10px] font-black text-primary">S1 · 프로세스</p>
          <p className="mt-2 text-sm font-bold">프로세스가 살아 있다</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">설정을 읽고 빌더로 객체를 만들었다.</p>
        </div>
        <div className="bg-background px-4 py-4">
          <p className="font-mono text-[10px] font-black text-primary">S2 · 소켓</p>
          <p className="mt-2 text-sm font-bold">JSON-RPC가 연결을 받는다</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">동기화는 아직 진행 중일 수 있다.</p>
        </div>
        <div className="bg-background px-4 py-4">
          <p className="font-mono text-[10px] font-black text-primary">S3 · 서비스 준비</p>
          <p className="mt-2 text-sm font-bold">[A] 요청을 받는다</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">동기화와 증명을 거친 대표 조회를 확인했다.</p>
        </div>
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>배포 플랫폼이 요청을 보내기 전에 확인할 조건</h3>
        <p><strong>[A]</strong> 쿠버네티스나 다른 프로세스 관리 도구에서는 프로세스가 살아 있는지와 요청을 맡겨도 되는지를 따로 판단한다. 생존 검사에서는 이벤트 루프가 멈췄는지 본다.</p>
        <p>서비스 준비 검사에서는 <code>eth_syncing=false</code>와 예상 체인 ID, 최신 블록이 얼마나 오래됐는지, 대표 요청의 증명 검사가 맞는지 확인한다. 모두 같은 배포본에서 확인해야 한다. 하나라도 실패하면 프로세스가 살아 있어도 파드를 요청 대상에서 뺀다.</p>
        <p>후보가 준비될 때까지 이전 배포본을 유지한다. 설정 요약 해시와 체크포인트 출처가 바뀌고 동기화가 실패하면 새 파드만 빼고 이전 실행 파일과 설정, 체크포인트 백업을 함께 복원한다. 데이터베이스 구조를 바꾸는 단계는 없지만 체크포인트 캐시가 손상됐는지는 따로 살핀다.</p>
      </div>
    </section>
  );
}
