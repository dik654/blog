import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_4 } from "./viz/sectionHeads.shorts";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";

interface Props { onCodeRef: (key: string, ref: CodeRef) => void }

export default function FetchCheckpoint({ title, onCodeRef }: Props & { title: string }) {
  return (
    <section id="fetch-checkpoint" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_4} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>클라이언트는 신뢰한 루트 C로 초기화 자료인 <code className="whitespace-normal [overflow-wrap:anywhere]">LightClientBootstrap</code>을 요청한다. 먼저 응답 대기 시간과 허용할 HTTP 상태, 최대 응답 크기를 정한다.</p>
        <p>응답이 오면 포크에 맞는 SSZ 형식이나 API 규격에 따라 내용을 읽은 뒤 증명을 검사한다. 형식을 읽었다고 검증까지 끝난 것은 아니다. 알 수 없는 포크 버전이나 뒤에 남은 자료를 현재 형식에 맞춰 임의로 해석하지 않는다.</p>
        <p>다시 시도할 때도 네트워크와 C는 유지한다. 접속점 A에서 시간이 초과되면 B에 같은 값을 요청할 수 있다. 더 최신이라는 이유로 C′를 사용하려면 신뢰할 기준 자체가 바뀌므로 새 체크포인트를 승인한 기록이 필요하다.</p>
      </div>
      <div className="not-prose mt-5">
        <CodeViewButton label="초기화 순서 보기" onClick={() => onCodeRef("hl-fetch", codeRefs["hl-fetch"])} />
      </div>
    </section>
  );
}
