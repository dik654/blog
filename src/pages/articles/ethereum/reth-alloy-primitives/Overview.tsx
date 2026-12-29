import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROLE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ContextViz from "./viz/ContextViz";
import { codeRefs } from "./codeRefs";
import { RethAlloyPrimitivesLocator } from "./RethAlloyPrimitivesLocator";

const BOUNDARIES = [
  {
    owner: "자료형",
    input: "20바이트 · 숫자 1",
    guarantees: "폭과 허용 연산",
    doesNotKnow: "전송할 때 어떤 형식을 쓸지",
  },
  {
    owner: "RLP",
    input: "Address · nonce",
    guarantees: "문자열과 목록의 길이와 표현",
    doesNotKnow: "필드가 보낸 주소인지 순번인지",
  },
  {
    owner: "정확한 복원",
    input: "23바이트 RLP",
    guarantees: "두 값의 복원과 남은 길이",
    doesNotKnow: "그 값이 유효한 거래인지",
  },
  {
    owner: "Keccak-256",
    input: "확정된 23바이트",
    guarantees: "같은 입력에 대한 같은 32바이트 계산값",
    doesNotKnow: "입력 조립 순서가 옳은지",
  },
] as const;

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
          주소와 순번 1이 새 계약 주소가 되기까지
        </h2>
        <ContextViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            계약을 만드는 쪽의 주소가 <code>0xb20a…e1d0</code>이고 거래 순번(nonce)이 1이라고 하자. 앨로이(Alloy)는 보내는 주소를 정확히 20바이트인 <code>Address</code>로 받고 순번은 숫자로 받는다. 두 값을 길이와 함께 적는 RLP 형식으로 묶으면 <code>d6 94 b20a…e1d0 01</code>이다. 생략한 주소까지 세면 23바이트다.
          </p>
          <p>
            이 23바이트를 Keccak-256에 넣으면 <code>c71d…daa99</code>로 줄여 쓴 32바이트가 나온다. 마지막 20바이트인 <code>e33c…daa99</code>가 새 계약 주소다. alloy-primitives 1.6.1의 공식 예시와 일치한다. 순번이나 필드 순서, 길이 표시가 달라지면 다른 바이트를 넣게 된다.
          </p>
          <p>
            <strong>같은 입력에서 같은 주소를 얻기까지 무엇을 확인할까?</strong> 자료형에 맞춰 값을 받고, 표준 형식으로 적고, 바이트가 남지 않게 읽은 뒤 해시 함수의 입력을 확인한다. Reth v2.8.1이 지정한 alloy-primitives 1.6.1과 alloy-rlp 0.3.16을 기준으로 살펴본다.
          </p>
        </div>

        <RethAlloyPrimitivesLocator />
        <ContentBoundary article="reth-alloy-primitives" />
      </section>
      <section id="roles" className="mb-16 scroll-mt-20">

        <h2 className="mb-6 mt-12 text-2xl font-bold">
          자료형과 바이트 표현은 각각 무엇을 확인할까
        </h2>
        <ShortExplainer spec={ROLE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2" aria-label="단계마다 확인하는 값">
          {BOUNDARIES.map((boundary) => (
            <article key={boundary.owner} className="min-w-0 bg-background p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <strong className="text-sm">{boundary.owner}</strong>
                <span className="text-[10px] font-bold text-muted-foreground">입력 · {boundary.input}</span>
              </div>
              <dl className="mt-4 grid gap-3 text-xs leading-5">
                <div>
                  <dt className="font-bold text-primary">확인하는 것</dt>
                  <dd className="mt-1 text-muted-foreground">{boundary.guarantees}</dd>
                </div>
                <div>
                  <dt className="font-bold">확인하지 못하는 것</dt>
                  <dd className="mt-1 text-muted-foreground">{boundary.doesNotKnow}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="not-prose my-5 flex flex-wrap gap-2">
          <CodeViewButton onClick={() => open("address-create")} />
          <CodeViewButton onClick={() => open("fixed-bytes-struct")} />
          <CodeViewButton onClick={() => open("rlp-decode-exact")} />
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>Address</code>는 길이가 20바이트라는 점을 보장한다. RLP 목록에 어떤 순서로 넣을지는 계약 주소를 만드는 쪽에서 정한다. 목록의 길이가 맞아도 유효한 계약 생성인지는 실행 규칙으로 확인해야 한다. Keccak-256은 잘못 조립한 입력도 받은 그대로 계산한다.
          </p>
        </div>

        <div id="paper-alloy-primitives-source" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">[O] 공식 문서 · alloy-primitives 1.6.1</p>
          <p className="mt-2 text-sm font-semibold">Address·B256·U256과 CREATE 주소 계산</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            이 판의 공개 자료형과 Address::create 구현을 확인했다. 상위 객체의 필드 순서와 프로토콜이 요구하는 유효성은 따로 확인한다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://docs.rs/alloy-primitives/1.6.1/alloy_primitives/"
            target="_blank"
            rel="noreferrer"
          >
            alloy-primitives 1.6.1 문서 보기
          </a>
        </div>

        <div id="paper-ethereum-rlp-spec" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">[O] 공식 규격 · Ethereum RLP</p>
          <p className="mt-2 text-sm font-semibold">문자열·목록의 길이와 한 가지 바이트 표현</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            RLP는 바이트열과 목록 앞에 길이를 표시하는 법을 정한다. 보내는 주소와 순번처럼 각 필드가 뜻하는 것과 순서는 상위 객체에서 정한다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://ethereum.org/developers/docs/data-structures-and-encoding/rlp/"
            target="_blank"
            rel="noreferrer"
          >
            Ethereum RLP 규격 보기
          </a>
        </div>

        <div id="paper-reth-alloy-source" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">[O] 공식 소스 · Reth v2.8.1</p>
          <p className="mt-2 text-sm font-semibold">Reth가 고정한 Alloy 버전</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Reth v2.8.1의 Cargo.toml에서 alloy-primitives 1.6.1과 alloy-rlp 0.3.16을 지정한다. 여기서는 이 두 판본과 각각의 소스 커밋에 나온 구현을 살펴봤다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://github.com/paradigmxyz/reth/blob/v2.8.1/Cargo.toml#L434-L440"
            target="_blank"
            rel="noreferrer"
          >
            Reth v2.8.1 의존성 보기
          </a>
        </div>
      </section>
    </>
  );
}
