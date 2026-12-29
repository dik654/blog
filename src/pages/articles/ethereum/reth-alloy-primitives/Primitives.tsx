import ShortExplainer from "@/components/viz/ShortExplainer";
import { VALUE } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Primitives({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="primitives" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">같은 32바이트를 숫자와 해시로 나눠 쓰는 이유</h2>
      <ShortExplainer spec={VALUE} />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("primitives-addr", codeRefs["primitives-addr"])} />
        <CodeViewButton onClick={() => onCodeRef("primitives-u256", codeRefs["primitives-u256"])} />
      </div>

      <div className="not-prose my-6 grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Address B256 U256 비교">
        {[
          ["Address", "20바이트", "계정·계약의 식별자", "체크섬 표시 · 주소 생성"],
          ["B256", "32바이트", "길이가 정해진 바이트열", "비교와 검색 키, 해시 결과 보관"],
          ["U256", "256비트", "0부터 2²⁵⁶−1까지의 정수", "덧셈 · 곱셈 · 크기 비교"],
        ].map(([name, width, meaning, operations]) => (
          <article key={name} className="min-w-0 bg-background p-4">
            <div className="flex items-baseline justify-between gap-2">
              <strong className="font-mono text-sm">{name}</strong>
              <span className="text-[10px] font-bold text-primary">{width}</span>
            </div>
            <p className="mt-3 break-keep text-xs font-semibold leading-5">{meaning}</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{operations}</p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <code>B256</code>과 <code>U256</code>은 모두 32바이트에 담을 수 있다. B256은 바이트를 그대로 비교하거나 저장할 때 쓴다. U256은 수의 크기를 비교하거나 더하고 곱할 때 쓴다. 자료형을 나눠 두면 해시에 1을 더하거나 잔액을 단순한 바이트열로 취급하는 실수를 피할 수 있다.
        </p>
        <p>
          Reth v2.8.1의 alloy-primitives 1.6.1에서 B256은 <code>FixedBytes&lt;32&gt;</code>의 별칭이다. Address는 <code>FixedBytes&lt;20&gt;</code>을 감싼 별도 자료형이다. U256은 ruint의 64비트 조각 네 개로 나타낸 정수에 붙인 별칭이다. 메모리에서 크기가 같아도 전송할 때의 표현은 다를 수 있다.
        </p>
      </div>
    </section>
  );
}
