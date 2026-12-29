import ShortExplainer from "@/components/viz/ShortExplainer";
import { PORT, RECORD } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ContextViz from "./viz/ContextViz";
import NodeBuilderViz from "./viz/NodeBuilderViz";
import { codeRefs } from "./codeRefs";
import RethCliLocator from "./RethCliLocator";

export default function Overview({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);

  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">reth node를 실행한 뒤 언제 요청을 받을 수 있을까</h2>
        <ContextViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <code>reth node</code>로 노드를 시작했다. 명령줄에 포트 10545를 지정해도 다른 프로그램이 이미 쓰는 포트라면 그곳에서 요청을 받을 수 없다. <strong>설정을 읽는 일과 서비스를 열어 요청을 받을 준비를 마치는 일 사이에 어떤 단계가 있을까?</strong>
          </p>
          <p>
            <Link to="/cs/blockchain/reth#overview">Reth 전체 구조</Link>에서 블록을 검증하고 실행해 저장하는 과정을 살펴봤다. 여기서는 그 일을 맡을 노드를 조립한다. 어떤 설정을 골랐고 시작하다 멈췄다면 어느 단계까지 왔는지 기록해 본다. 공식 기능에는 <strong>[O]</strong>, 이 저장소에서 실행하지 않은 설계안에는 <strong>[A]</strong>를 붙였다.
          </p>
        </div>

        <RethCliLocator />
        <ContentBoundary article="reth-cli" />

      </section>
      <section id="setup" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">설정을 읽는 쪽과 서비스를 시작하는 쪽</h2>
        <NodeBuilderViz onOpenCode={open} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            명령줄 인터페이스(CLI)는 명령줄과 설정 파일, 기본값을 읽는다. 이 값들에서 고른 설정이 <code>NodeConfig</code>에 들어간다. 나중에 같은 설정을 만들려면 값의 출처도 남긴다. <code>NodeBuilder</code>는 어떤 노드와 핵심 부품을 함께 쓸 수 있는지 러스트의 자료형으로 제한한다.
          </p>
          <p>
            프로그램이 실행될 때는 데이터베이스를 열고 소켓을 연결한다. 이어서 다른 노드와 통신하는 P2P, 합의 클라이언트와 연결하는 Engine API, 외부 요청을 받는 RPC 작업을 시작한다. 프로세스가 살아 있거나 <code>NodeHandle</code>을 받았어도 동기화와 요청 처리가 정상인지는 따로 확인한다.
          </p>

        </div>
      </section>
      <section id="port" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">포트 후보가 셋이면 어떤 값을 쓸까</h2>
        <ShortExplainer spec={PORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            기본값이 8545, 설정 파일은 9545, 명령줄은 10545라고 가정한다. 명령줄을 우선하는 판본이면 <code>http.port=10545</code>다. <code>source=cli</code>와 밀려난 두 값도 남기면 어느 옵션이나 설정 때문에 값이 바뀌었는지 찾을 수 있다. 실제 우선순위와 지원 옵션, 기본값은 실행할 판본의 <code>reth node --help</code>와 설정 형식에서 확인한다.
          </p>
          <p>
            체인 파일을 읽을 수 있는지, 인증용 JWT 비밀값이 있는지, 두 서버가 같은 주소와 포트를 쓰는지 살핀다. 선택한 체인이 기존 데이터베이스의 체인과도 일치해야 한다. 문제가 있으면 공개 서비스 일부만 열린 채 남지 않도록 시작을 중단한다.
          </p>
          <p>
            입력을 해석하는 것만으로는 파일 권한과 소켓 연결, 저장 형식의 호환 여부까지 알 수 없다. 이 조건은 실제로 시작할 때 확인한다.{" "}
            <CodeViewButton onClick={() => open("cli-main")} />
          </p>

        </div>
      </section>
      <section id="record" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">같은 설정으로 다시 실행하려면 무엇을 남겨야 할까</h2>
        <ShortExplainer spec={RECORD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            실행 기록에는 Reth 버전과 깃 커밋, 빌드할 때 켠 기능과 민감한 값을 지운 명령줄을 남긴다. 설정과 체인 명세(ChainSpec)의 요약값, 저장 형식과 오래된 자료를 정리하는 정책, 어느 데이터 경로를 썼는지도 기록한다.
          </p>
          <p>
            RPC와 P2P의 연결 주소, Engine API 버전, 운영체제와 장비도 함께 남긴다. 이 글은 2026-10-27에 v2.8.1 릴리스와 공식 문서를 확인했다. 지금 문서에 나온 형식 이름과 기본값은 이전 판본의 동작과 다를 수 있다.
          </p>
        </div>


        <div
          id="paper-reth-node-cli"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
          >
          <p className="text-xs font-bold text-primary">[O] 공식 CLI · 2026-10-27 확인</p>
          <p className="mt-2 text-sm font-semibold">Reth Book — reth node</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            현재 공식 명령 참고서에 <code>--config</code>, <code>--chain</code>, <code>--instance</code> 등이 나와 있다. 특정 판본의 모든 기본값과 파일 상태, 실행 준비 여부는 문서만으로 판단할 수 없다. 사용한 실행 파일의 버전과 실제 <code>--help</code> 출력도 보관한다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://reth.rs/cli/reth/node/"
            target="_blank"
            rel="noreferrer"
          >
            공식 CLI 문서
          </a>
        </div>
      </section>
    </>
  );
}
