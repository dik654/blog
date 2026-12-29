import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import type { CodeRef } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation";
import { CodeViewButton } from "@/components/code";
import { codeRefsReal } from "./codeRefsReal";
import ConfigStartupTraceViz from "./viz/ConfigStartupTraceViz";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

const HELIOS_SHA = "2af9b41887e069144ee56cd710f3ddca195473f8";

export default function Overview({ onCodeRef }: Props) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-3 text-2xl font-bold">포트 10,545가 정해져도 확인할 일이 남는다</h2>
      <ConfigStartupTraceViz />
      <p className="mb-6 max-w-3xl break-keep text-lg leading-8 text-muted-foreground">헬리오스가 설정을 읽고 RPC 포트를 열었다. 이제 이 주소로 보낸 요청에 검증된 최신 블록으로 답할 수 있을까? 설정을 고르는 순간부터 실제로 요청을 받을 때까지 어떤 확인이 남는지 살펴보자.</p>

      <ContentBoundary article="helios-config" />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>헬리오스 0.12.0을 기준으로 삼는다. <strong>[O]</strong>는 공식 릴리스와 코드에서 확인한 동작이고 <strong>[A]</strong>는 운영에 적용해 볼 제안이다. 대상 환경에서 시작 시간과 오류율, 복구 시간을 아직 재지 않았으므로 해당 항목은 <strong>[M] 미측정</strong>으로 표시한다.</p>
        <p>예를 들어 <code>run-17</code>에는 RPC 포트 후보가 셋이다. 네트워크 기본값은 8,545, TOML 설정 파일은 9,545, 명령줄(CLI)에는 10,545가 적혀 있다. 0.12.0의 <code className="whitespace-normal [overflow-wrap:anywhere]">Config::from_file()</code>이 기본값과 TOML, CLI 순으로 설정을 합쳐 마지막 값을 고른다. 최종 포트는 10,545다.</p>
        <p>이 함수가 <code>source=CLI</code>와 앞서 덮인 두 값을 자동으로 보존하지는 않는다. 출처와 앞선 후보를 실행 기록에 남기자는 것은 운영 제안이다.{" "}
          <CodeViewButton
            label="Config::from_file()에서 0.12.0 설정을 합치는 코드"
            onClick={() => onCodeRef("helios-config-merge", codeRefsReal["helios-config-merge"])}
          /></p>
        <p>설정이 정해지면 체크포인트를 고르고 초기 자료와 갱신 자료를 검증해 첫 실행 블록을 확보한다. <Link to="/cs/blockchain/helios-bootstrap#overview">체크포인트로 초기 상태 만들기</Link>와 <Link to="/cs/blockchain/helios-consensus#sync-loop">합의 동기화</Link>, <Link to="/cs/blockchain/helios-state#overview">상태 증명</Link>에서 본 결과 중 어느 것을 배포 기준으로 쓸지 판단해 보자.</p>
      </div>

      <div id="paper-helios-config-source" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios 0.12.0 · Ethereum config"
          href={`https://github.com/a16z/helios/tree/${HELIOS_SHA}/ethereum/src/config`}
          citeKey={1}
          type="code"
        >헬리오스 0.12.0의 커밋 {HELIOS_SHA.slice(0, 8)}에서 BaseConfig와 TOML, CLI가 하나의 Config로 합쳐지는 순서를 확인했다. Figment가 값을 덮어쓰는 순서와 네트워크 설정, 체크포인트와 접속점 항목이 근거다. 설정을 읽는 데 성공해도 접속점을 신뢰할 수 있는지, 동기화가 끝났는지, 요청을 받을 수 있는지는 따로 확인한다.</CitationBlock>
      </div>
      <div id="paper-helios-builder-source" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios 0.12.0 · EthereumClientBuilder와 HeliosClient"
          href={`https://github.com/a16z/helios/blob/${HELIOS_SHA}/ethereum/src/builder.rs`}
          citeKey={2}
          type="code"
        >같은 릴리스의 네이티브 환경에서 빌더가 항목별로 설정을 고르고 합의 클라이언트와 실행 제공자, 로컬 JSON-RPC를 구성하는 과정을 살펴봤다. 객체를 만들고 소켓을 열었다고 검증된 최신 블록을 확보했다는 뜻은 아니다.</CitationBlock>
      </div>
      <div id="paper-helios-operator-config" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios 0.12.0 · operator configuration"
          href={`https://github.com/a16z/helios/blob/${HELIOS_SHA}/config.md`}
          citeKey={3}
        >0.12.0 문서와 같은 커밋의 코드로 운영자가 체크포인트와 접속점, 수신 주소와 데이터 디렉터리, 허용할 체크포인트 나이를 지정하는 방법을 확인했다. 외부 대체 출처를 쓸 때의 경고도 담겨 있다. 예시 주소의 가용성과 신뢰성이나 개별 환경에 맞는 권장값은 보장하지 않는다.</CitationBlock>
      </div>
    </section>
  );
}
