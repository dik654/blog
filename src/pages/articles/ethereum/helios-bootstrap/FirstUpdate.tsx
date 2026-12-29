import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_8 } from "./viz/sectionHeads.shorts";
export default function FirstUpdate({ title }: { title: string }) {
  return (
    <section id="first-update" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_8} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>S1을 만든 뒤 처음 받은 갱신 자료는 K의 키를 기준으로 검증한다. 서명한 기간이 현재 위원회의 검증 범위에 들어갈까? 다음 위원회와 경로가 있으면 현재 신뢰하는 상태에 대조한다. 확정 경로와 참여 조건을 충족한 항목만 갱신하므로 슬롯이 높아졌다고 저장소 전체를 덮어쓰면 안 된다.</p>
        <p>초기화에서 확인한 것은 첫 검증 키와 헤더의 출처다. 잠정 헤더와 확정 헤더가 언제 달라지는지는 <a href="/cs/blockchain/helios-consensus#overview">BLS 서명 검증</a>과 <a href="/cs/blockchain/helios-update#overview">저장 상태 갱신</a>에서 이어서 살펴본다.</p>
      </div>
    </section>
  );
}
