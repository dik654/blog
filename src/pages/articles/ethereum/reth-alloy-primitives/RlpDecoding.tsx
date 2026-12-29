import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import RlpCursorViz from "./viz/RlpCursorViz";

export default function RlpDecoding({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="rlp-decoding" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">값을 읽은 뒤 남은 바이트까지 확인하는 이유</h2>
      <RlpCursorViz />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton onClick={() => onCodeRef("rlp-header", codeRefs["rlp-header"])} />
        <CodeViewButton onClick={() => onCodeRef("rlp-decode-exact", codeRefs["rlp-decode-exact"])} />
      </div>

      <div className="not-prose my-6 grid gap-px bg-border p-px sm:grid-cols-3" aria-label="RLP 복원 성공과 실패 비교">
        {[
          ["d6 94…01", "성공", "목록 길이와 두 필드가 맞고 남은 바이트가 0"],
          ["81 01", "거절", "01 한 바이트로 쓸 수 있어 더 긴 표현은 비표준"],
          ["82 aa", "거절", "2바이트가 온다고 적었지만 1바이트만 남았다"],
        ].map(([bytes, result, reason], index) => (
          <article key={bytes} className="min-w-0 bg-background p-4">
            <div className="flex items-baseline justify-between gap-2">
              <code className="text-xs font-black">{bytes}</code>
              <strong className={`text-[10px] ${index === 0 ? "text-primary" : "text-destructive"}`}>{result}</strong>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">{reason}</p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          alloy-rlp 0.3.16의 <code>Header::decode</code>는 맨 앞의 바이트로 문자열인지 목록인지 구분하고 내용의 길이도 알아낸다. 남은 입력이 선언된 길이보다 짧으면 <code>InputTooShort</code> 오류가 난다. 한 바이트로 적을 수 있는 값을 길게 적으면 <code>NonCanonicalSingleByte</code> 오류가 난다.
        </p>
        <p>
          <code>Decodable::decode</code>는 객체 하나를 읽고 남은 바이트부터 이어 갈 수 있다. 입력 전체가 정확히 한 객체여야 한다면 <code>decode_exact</code>를 쓴다. 이 함수는 객체를 복원한 뒤 바이트가 더 남으면 <code>UnexpectedLength</code> 오류를 반환한다.
        </p>
      </div>
    </section>
  );
}
