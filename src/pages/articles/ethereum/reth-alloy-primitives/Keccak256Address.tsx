import ShortExplainer from "@/components/viz/ShortExplainer";
import { RESULT } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Keccak256Address({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="keccak256-address" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">CREATE 주소는 계산 결과의 어느 부분일까</h2>
      <ShortExplainer spec={RESULT} />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("keccak-hash", codeRefs["keccak-hash"])} />
        <CodeViewButton onClick={() => onCodeRef("address-create", codeRefs["address-create"])} />
      </div>

      <div className="not-prose my-6 grid gap-px bg-border p-px" aria-label="RLP에서 CREATE 주소까지의 바이트 변화">
        <div className="min-w-0 bg-background p-4 sm:p-5">
          <p className="text-[10px] font-bold text-muted-foreground">Keccak-256 입력 · 23바이트</p>
          <p className="mt-2 break-all font-mono text-[11px] font-bold leading-5">d694b20a608c624ca5003905aa834de7156c68b2e1d001</p>
        </div>
        <div className="min-w-0 bg-background p-4 sm:p-5">
          <p className="text-[10px] font-bold text-muted-foreground">Keccak-256 결과 · 32바이트</p>
          <p className="mt-2 break-all font-mono text-[11px] font-bold leading-5">c71d864bc265f58febf32269<span className="text-primary">e33c6e89e69d085897f98e92b06ebd541d1daa99</span></p>
        </div>
        <div className="min-w-0 bg-background p-4 sm:p-5">
          <p className="text-[10px] font-bold text-muted-foreground">새 Address · 마지막 20바이트</p>
          <p className="mt-2 break-all font-mono text-sm font-black text-primary">0xe33c6e89e69d085897f98e92b06ebd541d1daa99</p>
        </div>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <code>Address::create</code>는 RLP 목록 전체를 Keccak-256에 넣는다. 32바이트 결과에서 <code>[12..32]</code> 구간인 마지막 20바이트를 Address로 바꾼다. 그림의 값은 공식 예시의 보내는 주소와 순번으로 다시 계산한 결과다.
        </p>
        <p>
          보내는 주소와 순번의 순서를 바꾸거나 순번을 길게 적어도 해시 함수는 32바이트를 돌려준다. 입력 규칙을 지켰는지는 그전에 확인해야 한다.
          </p>
          <p>
          CREATE2는 다른 규칙을 쓴다. <code>0xff || sender || salt || keccak(init_code)</code>로 표시한 네 값을 순서대로 잇는다. 보내는 주소 뒤에는 솔트(salt)와 초기화 코드의 해시가 온다.
        </p>
      </div>
    </section>
  );
}
