import { CitationBlock } from "@/components/ui/citation";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import PacketViz from "./viz/PacketViz";
import FingerprintChoiceViz from "./viz/FingerprintChoiceViz";

export default function PacketLayer() {
  return (
    <section id="packet-layer" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">커널의 일반 처리 경로에 들어가기 전에 거르는 이유</h2>
      <PacketViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          대량 트래픽 공격은 대역폭과 처리 자원을 채우는 게 목적이라 패킷 내용을 살피지 않고 빨리 버려도 된다. 그래서 네트워크 카드에서 패킷을 받은 직후, 운영체제가 일반적인 네트워크
          처리를 시작하기 전에 이 층에서 거른다.
        </p>

        <p className="leading-7">
          먼저 트래픽이 한곳에 모이지 않게 한다. 같은 주소를 여러 지점에서 광고하면 각 지점은 자기 쪽으로 온 트래픽만 처리한다. 한 지점에 감당 못 할 양이 몰릴 가능성이 줄고, 도착한
          지점 안에서도 여러 서버로 다시 나눠 보낸다.
        </p>

        <p className="leading-7">
          서버에 도착한 패킷은 커널 앞단 프로그램을 지난다. 이 프로그램은 미리 만든 완화 규칙에 맞는 패킷을 그 자리에서 버리면서 표본을 분석기로 보낸다. 공개된 설명에 따르면 CPU
          코어 하나로 초당 천만 패킷 이상을 버릴 수 있다.
        </p>

        <p className="leading-7">
          사람이 대시보드를 보고 대응하기에는 공격이 너무 빨리 시작되고 끝난다. 그래서 사람이 규칙을 일일이 만들지 않는다. 표본을 받은 분석기가 공격 트래픽의 공통 특징을 찾아 규칙을
          만들고 앞단으로 내려보낸다.
        </p>
      </div>

      <h3 id="fingerprint-rule" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        표본에서 공통 지문을 찾아 규칙으로 쓴다
      </h3>
      <FingerprintChoiceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          분석기는 표본 패킷에서 어떤 필드가 공통으로 나타나는지 찾는다. 출발지 포트, 패킷 길이, 프로토콜 플래그 같은 필드를 여러 방식으로 묶는다. 그런 뒤 공격은 잘 거르면서 정상
          트래픽은 적게 건드리는 조합을 고른다.
        </p>

        <p className="leading-7">
          지문을 지나치게 좁게 잡으면 필드 하나만 달라져도 놓치고, 지나치게 넓게 잡으면 정상 트래픽까지 버린다. 그래서 후보 지문을 여럿 만들어 두고 실제로 관측한 트래픽 분포에서 가장
          효율적인 조합을 고른다.
        </p>

        <p className="leading-7">
          규칙을 어느 층에 둘지도 비용을 따져 정한다. 양이 아주 많으면 앞단에서 커널의 일반 처리 전에 버린다. 그보다 작으면 상위 층에서 차단하거나 확인 절차인 챌린지를 거치게 한다.
          같은 공격에도 규모에 따라 대응 위치가 달라진다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="왜 방화벽 규칙만으로는 부족할까?"
          preview="일반 방화벽이 커널 네트워크 스택 안에서 규칙을 적용할 때는 이미 패킷마다 처리 비용이 들었다. 앞단에서 버리면 이 비용 자체가 사라진다."
        >
          <p className="leading-7">
            패킷이 커널의 일반 처리 경로에 들어서면 자료구조를 할당하고 여러 계층을 거친다. 버릴 패킷에도 이 비용이 들어 공격 규모가 커지면 규칙을 제대로 맞춰도 서버가 먼저 지친다.
          </p>
          <p className="leading-7">
            앞단 프로그램은 일반 처리 경로에 들어서기 전에 판단한다. 그 자리에서 쓸 정보가 제한적이라 복잡한 상태를 추적하거나 요청 내용으로 판단하지 못한다. 그래서 두 층이 함께
            필요하다.
          </p>
          <p className="leading-7">
            연결 상태를 추적해야 판별할 수 있는 공격이라면 별도 구성요소가 흐름을 따라가며 상태를 보고 판정한다. 그 결과도 결국 앞단에 적용할 규칙으로 내려간다.
          </p>
        </ProgressiveDetail>
      </div>

      <CitationBlock
        source="Cloudflare — 자율 엣지 DDoS 방어 구조 설명과 L4Drop 공개 문서 (2026-09-11 확인)"
        citeKey={1}
        href="https://blog.cloudflare.com/deep-dive-cloudflare-autonomous-edge-ddos-protection/"
      >
        Cloudflare의 공개 기술 설명에 따르면 애니캐스트로 트래픽을 분산해 받고 커널 앞단 프로그램이 규칙을 적용하며 표본을 분석기로 보낸다. 분석기는 지문을 만들어 규칙을
        내려보낸다. 초당 천만 패킷 이상이라는 수치도 같은 문서의 자기보고로, 모든 구성에서 재현된다고 볼 수 없다.
      </CitationBlock>
    </section>
  );
}
