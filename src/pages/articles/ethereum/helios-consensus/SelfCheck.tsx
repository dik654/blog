import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_5 } from "./viz/sectionHeads.shorts";
export default function SelfCheck() {
  return (
    <section id="self-check" className="mb-16 scroll-mt-20 border-y border-border py-6">
      <h2 className="text-2xl font-bold">참여 수와 위원회, 저장 범위 다시 보기</h2>
      <ShortExplainer spec={SECTION_5} />
      <ol className="mt-5 space-y-3 text-sm leading-7">
        <li>1. 참여 비트가 342개여도 증명 경로를 확인해야 하는 이유는 무엇일까? <span className="text-muted-foreground">(두 번째 절에서 확인)</span></li>
        <li>2. 서명 슬롯 8,193에서 K0 대신 K1의 공개 키를 쓰는 이유는 무엇일까? <span className="text-muted-foreground">(세 번째 절에서 확인)</span></li>
        <li>3. 이 구현에서 갱신 자료를 적용해도 재시작 뒤 복구가 보장되지 않는 이유는 무엇일까?<span className="text-muted-foreground">(네 번째 절에서 확인)</span></li>
      </ol>
    </section>
  );
}
