import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefsReal } from "./codeRefsReal";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function CoreTypes({ onCodeRef }: Props) {
  return (
    <section id="json-decode" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">JSON 항목과 배열 길이로 자료형을 고른다</h2>
      <ShortExplainer spec={SECTION_2} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p><code>get_updates</code>는 비콘 API 주소를 만들어 응답 본문을 바이트 배열로 받는다. <code className="whitespace-normal [overflow-wrap:anywhere]">serde_json::from_slice</code>가 이 바이트를 JSON으로 읽는다. 각 <code className="whitespace-normal [overflow-wrap:anywhere]">UpdateData&lt;S&gt;</code>의 <code>data</code>에 갱신 자료 <code>Update&lt;S&gt;</code>가 들어 있다.</p>
        <p><code>Update</code>는 JSON에 포크 이름을 따로 붙일 필요가 없는 열거형(<code>untagged</code>)이다. Serde가 항목과 고정 길이 배열을 대조한다. 다음 위원회와 확정 기록을 증명할 때 Base는 각각 5개와 6개, Electra는 6개와 7개의 값을 요구한다. U1422는 Base의 길이와 맞지 않아 Electra로 읽힌다.</p>
      </div>

      <div className="not-prose mt-5 flex flex-wrap gap-3">
        <CodeViewButton
          label="HTTP 응답을 읽는 코드"
          onClick={() => onCodeRef("helios-json-decode", codeRefsReal["helios-json-decode"])}
        />
        <CodeViewButton
          label="Base와 Electra 자료형 정의"
          onClick={() => onCodeRef("helios-fork-types", codeRefsReal["helios-fork-types"])}
        />
      </div>

      <div className="mt-8 grid gap-px bg-border p-px text-sm sm:grid-cols-3">
        <div className="bg-background p-4">
          <p className="text-xs font-bold text-muted-foreground">전송 형식</p>
          <p className="mt-2 font-bold">HTTP 응답 본문</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">JSON 바이트와 상태, 오류 정보</p>
        </div>
        <div className="bg-background p-4">
          <p className="text-xs font-bold text-muted-foreground">자료형 선택</p>
          <p className="mt-2 font-bold">Serde가 항목을 대조한다</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">포크 표지 없이 항목과 FixedVector 길이를 본다</p>
        </div>
        <div className="bg-background p-4">
          <p className="text-xs font-bold text-muted-foreground">아직 확인할 일</p>
          <p className="mt-2 font-bold">머클 루트와 BLS 서명</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">JSON을 읽은 뒤에 증명을 확인한다</p>
        </div>
      </div>
    </section>
  );
}
