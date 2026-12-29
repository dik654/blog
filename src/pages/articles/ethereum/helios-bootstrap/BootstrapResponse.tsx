import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_5 } from "./viz/sectionHeads.shorts";
export default function BootstrapResponse({ title }: { title: string }) {
  return (
    <section id="bootstrap-response" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_5} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>응답의 <code>header</code>로 체크포인트 루트를 계산하고 상태 루트를 읽는다. <code className="whitespace-normal [overflow-wrap:anywhere]">current_sync_committee</code>는 다음 갱신을 검증할 공개 키 집합이다. <code className="whitespace-normal [overflow-wrap:anywhere]">current_sync_committee_branch</code>는 그 위원회가 헤더의 상태에 속하는지 확인할 경로다. 한 항목이라도 없으면 다음 서명을 검증할 기준을 만들 수 없다.</p>
        <p>체크포인트 캐시에는 루트 32바이트만 저장하는 구현도 있다. 그렇다면 실행 중인 클라이언트도 이만큼만 저장하면 될까?</p>
        <p>초기 응답과 저장소는 역할에 따라 헤더, 위원회 공개 키들과 집계 공개 키, 경로와 진행 상태를 더 다룬다. 실제 바이트 수는 포크 형식과 구현 버전을 고정하고 측정해야 한다. 체크포인트 파일 크기만으로 전체 메모리 사용량을 계산할 수 없다.</p>
      </div>
    </section>
  );
}
