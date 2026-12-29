import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import type { CodeRef } from "@/components/code/types";
import RethStateFlowViz from "../reth-state-flow-viz";
import TrieKeyPathViz from "./viz/TrieKeyPathViz";
import TrieDirtyPathViz from "./viz/TrieDirtyPathViz";

export default function Overview({
  onCodeRef: _,
  children,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
  children: ReactNode;
}) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">잔액 하나가 바뀌면 헤더의 어떤 값이 달라질까?</h2>
      <RethStateFlowViz mode="trie" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          블록 100까지 실행한 뒤 계정 A의 잔액은 10 ETH였다. 101번 블록에서 이 잔액만 1 ETH 늘어 11 ETH가 됐다고 하자. 나머지 계정이 그대로인데 블록 헤더의 <code>stateRoot</code>는 왜 달라질까?
        </p>
        <p>
          상태 루트는 그 블록까지 실행한 모든 계정과 계약의 저장 공간을 요약한 32바이트 값이다. 이더리움에서 쓰는 머클 패트리샤 트라이의 뿌리에 해당한다. 이 글에서는 계정 A를 짧게 <code>0xa</code>로 표시한다.
          </p>
          <p>
            <strong>주소를 해시해서 고른 경로에서 잔액을 바꾸면 뿌리까지 값이 달라진다.</strong> Reth가 계산한 값과 헤더가 다르면 블록을 거절한다. 같은 시점의 자료를 읽는 순서는 <Link to="/cs/blockchain/reth-provider">Reth의 상태 조회</Link>에서 다룬다.
        </p>
      </div>
      {children}
      <ContentBoundary article="reth-trie" />
      <TrieKeyPathViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>주소로 잎까지 가는 경로를 정한다</h3>
        <p>
          상태 트라이의 키는 주소에 <code>keccak256(address)</code>를 적용한 값이다. 해시 32바이트를 각각 4비트씩 둘로 나누면 16진수 64자리가 나온다. 이 한 자리를 니블이라고 한다. 각 자리의 값은 0부터 15까지다.
          </p>
          <p>
            계약의 저장 트라이도 저장 칸의 키를 해시한다. 계정의 잎에는 논스와 잔액, 저장 루트와 코드 해시를 이 순서로 직렬화한 값(RLP)이 들어간다.
        </p>
        <p>
          가지 노드(branch)는 다음 한 자리를 기준으로 최대 16갈래로 나뉜다. 확장 노드(extension)는 여러 키가 공통으로 쓰는 앞부분을 줄여 담는다. 잎(leaf)은 남은 경로와 값을 담는다.
          </p>
          <p>
            자식을 바이트로 바꾼 값이 짧으면 부모 안에 직접 넣을 수 있다. 긴 노드는 해시로 참조한다. 잎 하나가 바뀌었을 때 몇 번 해시해야 하는지는 경로와 노드의 표현에 따라 다르다.
        </p>
      </div>
      <TrieDirtyPathViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>잔액을 바꾼 뒤에는 어느 값을 다시 쓸까?</h3>
        <p>
          블록 100의 상태 루트를 <code>r100</code>이라고 하자. 잔액이 10 ETH에서 11 ETH로 바뀐 A의 잎을 다시 인코딩하고 뿌리까지 경로를 거슬러 올라간다. 바뀌지 않은 이웃 하위 트리는 기존 해시를 다시 쓴다.
          </p>
          <p>
            새로 계산한 <code>r101</code>이 블록 101 헤더의 상태 루트와 정확히 같아야 이 검사를 통과한다. 다른 검증을 모두 마쳤다는 뜻은 아니다.
        </p>
      </div>
      <div id="paper-yellowpaper-trie" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum Yellow Paper — Shanghai version"
          href="https://github.com/ethereum/yellowpaper/blob/efc5f9a1f356cba376c978eedb63cb0363c2aa85/Paper.tex"
          citeKey={1}
        >
          이더리움 옐로 페이퍼에서 전체 상태와 변형된 머클 패트리샤 트라이의 정의를 확인했다. 이 판본은 상하이까지만 반영하므로 이후에 바뀐 실행 규칙은 별도 명세를 따른다.
        </CitationBlock>
      </div>
      <div id="paper-reth-trie-source" className="scroll-mt-24">
        <CitationBlock
          source="Reth v2.2.0 — trie source"
          href="https://github.com/paradigmxyz/reth/tree/v2.2.0/crates/trie/trie"
          citeKey={2}
          type="code"
        >
          Reth v2.2.0에서 경로의 앞부분을 모으는 구조와 순회 코드, 해시한 키를 찾는 커서와 상태 루트 계산을 확인했다. 개발 중인 다른 판본의 자료형이나 병렬화 방식, 성능을 이 판본에 적용하지 않는다. 아래 코드 보기는 설명용으로 줄인 예다.
        </CitationBlock>
      </div>
    </section>
  );
}
