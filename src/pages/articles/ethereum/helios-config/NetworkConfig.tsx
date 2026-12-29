import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import HeliosContractViz from "../helios-contract-viz";
import { codeRefsReal } from "./codeRefsReal";

interface Props {
  title: string;
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function NetworkConfig({ title, onCodeRef }: Props) {
  return (
    <section id="network-config" className="mb-16 scroll-mt-20">
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_2} />
      <p className="mb-6 max-w-3xl break-keep text-base leading-7 text-muted-foreground">설정의 최종값과 네트워크 정보, 접속점의 상태와 요청을 받을 준비가 됐는지는 따로 확인한다. 값을 기록하는 주체도 서로 다르다.</p>

      <HeliosContractViz mode="network-bundle" />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p><strong>[O]</strong> 헬리오스 0.12.0의 <code>Network</code> 설정에는 체인 ID와 최초 시각 및 루트, 합의 포크별 시작 에포크와 버전이 들어 있다. 실행 포크의 일정과 기본 체크포인트, 체크포인트의 최대 나이도 한 묶음이다.{" "}
          <CodeViewButton
            label="0.12.0의 네트워크 설정 보기"
            onClick={() => onCodeRef("helios-network", codeRefsReal["helios-network"])}
          /></p>
        <p>네트워크 이름이 이 묶음을 정한다. 체인 ID가 맞아도 일부 항목을 다른 네트워크에서 가져오면 갱신 자료와 실행 블록이 같은 체인에 속하는지 검증할 수 없다.</p>
        <p>합의 RPC에서는 경량 클라이언트의 초기화 자료와 갱신 자료, 확정 기록을 받는다. 실행 RPC는 블록과 영수증, 계정 증명을 가져오고 거래를 전달할 때 쓴다. 빌더가 두 주소를 역할에 맞는 제공자에게 각각 넘긴다.</p>
        <p>이 빌더에는 시작 전에 <code>eth_chainId</code>와 지원 기능을 모두 조회하는 별도 단계가 없다. 빌더가 접속점의 네트워크부터 확인해 준다고 가정해선 안 된다.</p>
      </div>

      <div className="not-prose my-8 min-w-0 max-w-full overflow-x-auto border-y border-border py-3">
        <table className="w-full min-w-[42rem] [overflow-wrap:anywhere] border-collapse text-left text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="px-3 py-2">상태</th>
              <th className="px-3 py-2">기록하는 곳</th>
              <th className="px-3 py-2">읽는 곳</th>
              <th className="px-3 py-2">실패했을 때</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <tr>
              <td className="px-3 py-3 font-bold">최종 설정</td>
              <td className="px-3 py-3">CLI의 Figment 병합</td>
              <td className="px-3 py-3">EthereumClientBuilder</td>
              <td className="px-3 py-3">설정 해석 오류 또는 잘못된 값으로 구성</td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-bold">첫 체크포인트</td>
              <td className="px-3 py-3">Config 또는 FileDB</td>
              <td className="px-3 py-3">ConsensusClient</td>
              <td className="px-3 py-3">초기화 실패, 경고 또는 대체 출처 조회</td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-bold">동기화 상태</td>
              <td className="px-3 py-3">ConsensusClient</td>
              <td className="px-3 py-3">wait_synced와 eth_syncing</td>
              <td className="px-3 py-3">Syncing 또는 Error</td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-bold">서비스 준비 여부</td>
              <td className="px-3 py-3">[A] 배포 플랫폼</td>
              <td className="px-3 py-3">게이트웨이와 서비스 접속점</td>
              <td className="px-3 py-3">요청을 보내지 않고 이전 버전 유지</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>운영을 시작하기 전에 맞춰 볼 값</h3>
        <p><strong>[A]</strong> 먼저 네트워크 설정과 접속점 두 곳을 같은 릴리스에 맞춰 고정한다. 기록할 항목은 비밀값을 가린 설정의 요약 해시와 값을 고른 출처다. 배포 전에는 합의와 실행 접속점이 어느 체인에 속하고 필요한 기능을 제공하는지 따로 점검한다. 실패하면 배포 후보인 파드(Pod)를 서비스의 요청 대상에서 뺀다.</p>
        <p>HTTP 200이나 짧은 응답 시간만으로 증명 검증과 동기화 완료를 확인할 수 없다. 반대로 검증이 맞아도 접속점에 계속 장애가 나면 요청을 처리할 수 없다. 자료를 믿을 근거와 서비스 가용성은 따로 기록한다.</p>
      </div>
    </section>
  );
}
