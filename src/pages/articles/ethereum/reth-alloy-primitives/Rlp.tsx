import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIST } from "./viz/sectionHeads.shorts";
import CodeViewButton from "@/components/code/CodeViewButton";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Rlp({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="rlp" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">두 필드가 23바이트 목록이 되는 과정</h2>
      <ShortExplainer spec={LIST} />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("rlp-header", codeRefs["rlp-header"])} />
        <CodeViewButton onClick={() => onCodeRef("rlp-integer", codeRefs["rlp-integer"])} />
        <CodeViewButton onClick={() => onCodeRef("address-create", codeRefs["address-create"])} />
      </div>

      <div className="not-prose my-6 grid gap-px bg-border p-px sm:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)]" aria-label="CREATE 입력의 RLP 구성">
        <div className="min-w-0 bg-background p-4">
          <p className="text-[10px] font-bold text-muted-foreground">주소 필드 · 21바이트</p>
          <p className="mt-2 font-mono text-sm font-black"><span className="text-primary">94</span> b20a…e1d0</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">0x94 = 0x80 + 주소 길이 20</p>
        </div>
        <div className="min-w-0 bg-background p-4 text-center">
          <p className="text-[10px] font-bold text-muted-foreground">nonce</p>
          <p className="mt-2 font-mono text-sm font-black text-primary">01</p>
          <p className="mt-2 text-xs text-muted-foreground">1바이트</p>
        </div>
        <div className="min-w-0 bg-background p-4">
          <p className="text-[10px] font-bold text-muted-foreground">목록 전체 · 23바이트</p>
          <p className="mt-2 break-all font-mono text-[11px] font-black leading-5"><span className="text-primary">d6</span> 94b20a608c624ca5003905aa834de7156c68b2e1d001</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">0xd6 = 0xc0 + 내용 길이 22</p>
        </div>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          RLP로 주소 20바이트 앞에 길이 표시 <code>0x94</code>를 붙이면 21바이트다. 순번 1은 <code>0x00..0x7f</code> 범위의 한 바이트라 <code>0x01</code> 그대로 적는다. 두 필드가 22바이트이므로 맨 앞에는 목록 내용의 길이를 나타내는 <code>0xd6</code>이 온다.
        </p>
        <p>
          양의 정수를 담는 필드에는 큰 자리부터 부호 없이 적고 맨 앞의 불필요한 0을 뺀다. 1024는 <code>0x04 00</code>이므로 RLP로 <code>0x82 04 00</code>이다. <code>0x83 00 04 00</code>은 바이트열로 쓸 수 있다. 하지만 이를 u64 정수로 읽으려 하면 <code>LeadingZero</code> 오류가 난다.
        </p>
        <p>
          주소를 먼저 쓰고 순번을 나중에 쓴다는 규칙은 <code>Address::create</code>가 정한다. 두 필드를 바꿔 넣어도 RLP의 문법만 보면 맞을 수 있다. 값을 읽는 쪽에서 필드의 의미와 순서를 따로 확인해야 한다.
        </p>
      </div>
    </section>
  );
}
