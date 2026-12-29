import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ContextViz from "./viz/ContextViz";
import ChainSpecViz from "./viz/ChainSpecViz";
import { codeRefs } from "./codeRefs";
import RethChainSpecLocator from "./RethChainSpecLocator";

export default function Overview({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);

  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">

        <h2 className="mb-6 text-2xl font-bold">
          체인 번호 777만으로 같은 장부인지 알 수 있을까
        </h2>
        <ContextViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            체인 번호가 777인 설정이 두 개다. 첫 설정에서 앨리스의 초기 잔액은 100이고 다른 설정에서는 101이다. 두 설정으로 만든 첫 장부는 계정 하나의 잔액부터 다르다. 이 예에서는 계정 전체를 나타내는 상태 루트와 그 값을 담은 첫 블록의 해시가 달라진다.
          </p>
          <p>
            첫 장부가 같아도 규칙을 바꾸는 때가 다를 수 있다. 변경 시각을 1,000으로 정했다면 블록 머리글에 적힌 시각이 999일 때는 이전 규칙을 쓴다. 1,000부터 새 규칙을 쓴다. 같은 블록에서 같은 결과를 얻으려면 첫 상태와 규칙 변경 일정, 계산에 쓸 매개변수까지 맞아야 한다.
          </p>
          <p>
            Reth는 이 값들을 체인 명세(ChainSpec)에 담는다. <Link to="/cs/blockchain/reth#overview">Reth 전체 구조</Link>에서 블록을 검증하고 실행한 뒤 저장하는 과정을 살펴봤다. 여기서는 현재 블록에 어떤 규칙을 적용할지 고르는 과정을 본다.
          </p>
        </div>

        <RethChainSpecLocator />
        <ContentBoundary article="reth-chainspec" />
      </section>
      <section id="rules" className="mb-16 scroll-mt-20">

        <h2 className="mb-6 mt-12 text-2xl font-bold">
          같은 블록을 볼 때 네 곳에서 확인할 값
        </h2>
        <ChainSpecViz onOpenCode={open} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Reth v2.8.1의 체인 명세에는 번호와 함께 최초 상태를 정하는 제네시스 입력, 해시와 짝을 이루는 첫 머리글이 있다. 규칙이 바뀌는 하드포크의 적용 조건도 순서대로 들어 있다. 기본 수수료와 블롭 계산에 필요한 매개변수도 여기서 찾는다.
            <CodeViewButton onClick={() => open("chainspec-struct")} />
          </p>
          <p>
            블록 검증기는 머리글이 규칙에 맞는지 확인한다. 이더리움 가상 머신(EVM)은 적용할 명령과 가스 규칙을 고른다. 페이로드 빌더는 블록 후보에 어떤 필드가 필요한지 살핀다. 네트워크는 이웃 노드와 일정이 맞는지 먼저 확인한다.
            </p>
            <p>
            이 네 곳에서 같은 체인 명세와 같은 블록의 조건을 기준으로 삼아야 규칙을 적용하는 시점이 맞는다.
          </p>
          <p>
            자료형 이름이 같아도 실행할 때 쓰는 값은 다를 수 있다. Reth 버전과 깃 커밋, 체인 명세 원본이나 요약값, 제네시스 해시와 하드포크 일정을 함께 고정한다. 구현 설명은 2026-10-27에 확인한 Reth v2.8.1과 이 판에서 쓰는 alloy-hardforks 0.4.11을 기준으로 한다.
          </p>
        </div>

        <div
          id="paper-reth-chainspec-docs"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">[O] 공식 소스 · Reth v2.8.1</p>
          <p className="mt-2 text-sm font-semibold">ChainSpec 구조와 조회 경계</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            공식 태그의 crates/chainspec/src/spec.rs에서 체인과 제네시스, 하드포크와 수수료 및 블롭 설정이 하나로 묶인 구조를 확인할 수 있다. 실행 중에 네 곳이 실제로 같은 객체를 쓰는지는 따로 확인해야 한다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/chainspec/src/spec.rs"
            target="_blank"
            rel="noreferrer"
          >
            v2.8.1 ChainSpec 소스 보기
          </a>
        </div>
      </section>
    </>
  );
}
