import ShortExplainer from "@/components/viz/ShortExplainer";
import { WIDTH } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function FixedBytesInternal({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="fixed-bytes" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">주소가 19바이트라면 어떻게 할까</h2>
      <ShortExplainer spec={WIDTH} />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("fixed-bytes-struct", codeRefs["fixed-bytes-struct"])} />
        <CodeViewButton onClick={() => onCodeRef("fixed-bytes-addr", codeRefs["fixed-bytes-addr"])} />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          앨로이의 <code>TryFrom&lt;&amp;[u8]&gt;</code>은 입력이 정확히 N바이트일 때만 FixedBytes 값을 만든다. 19바이트를 주면 0을 채우지 않고 주소로 바꾸기를 거절한다. 한 번 <code>FixedBytes&lt;20&gt;</code>으로 만들면 길이를 다시 셀 필요가 없다.
        </p>
        <p>
          CREATE가 32바이트의 계산값에서 마지막 20바이트를 가져오는 일은 주소를 만드는 규칙에 적혀 있다. 길이가 잘못된 입력에 임의로 0을 붙이는 일과 구분해야 한다.
        </p>
      </div>
    </section>
  );
}
