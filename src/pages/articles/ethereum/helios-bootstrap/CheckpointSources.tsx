import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
export default function CheckpointSources({ title }: { title: string }) {
  return (
    <section id="checkpoint-sources" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_2} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>체크포인트는 블록을 확인할 때 처음 믿기로 정한 루트다. 합의 RPC가 그 값까지 보증해 줄 수 있을까? 같은 서버가 신뢰할 기준과 그 기준에 맞춘 응답을 함께 주면 출처를 독립적으로 검증할 수 없다.</p>
        <p>헬리오스 커밋 <code>43a8c9f3</code>에서는 사용자가 직접 지정한 체크포인트를 우선한다. 없으면 로컬 데이터베이스를 보고 둘 다 없으면 네트워크 기본값을 쓴다. 외부 대체 경로(fallback)는 초기 동기화가 실패했을 때 따로 시도한다.</p>
        <h3>두 경로에서 같은 체크포인트를 확인한 경우</h3>
        <p>서로 독립적인 두 경로에서 메인넷과 블록 루트 C를 확인하고 신뢰하기로 했다고 하자. 초기화 시도 <code>b-17</code>의 기준은 <code>network=mainnet</code>과 <code>checkpoint=C</code>다. 응답이 더 최신처럼 보여도 헤더의 루트가 C′라면 C와 달라서 거절한다.</p>
        <h3>대체 경로를 사용해도 출처는 따로 확인한다</h3>
        <p>외부 경로는 체크포인트를 구하는 데 도움이 된다. 그렇다고 초기화 증명이 그 출처의 신뢰성까지 보증할까? 프로토콜에서는 이미 고른 C가 응답 H의 요약값과 일치하는지부터 확인한다. 어떤 조직과 경로를 통해 C를 승인할지는 <a href="/cs/blockchain/helios-config#persistence">설정과 운영 글</a>에서 다룬다.</p>
      </div>
    </section>
  );
}
