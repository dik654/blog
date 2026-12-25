import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PCIE_TREE_ROUTE_SHORT } from "./viz/tree.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(tree). 숫자는 ../pcie-packets-and-links.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. x16 슬롯에 꽂았는데 왜 절반 속도로 돌까요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4세대 x16 슬롯에 GPU를 꽂았는데 복사 속도가 기대의 절반쯤밖에 안 나온다고 해 봅시다(설명용 가정 장면입니다). 오류 로그는 조용하고 장치도 정상으로 잡히는데, 링크 상태를 읽어 보니 폭이 x8로 협상되어 있습니다.
          </p>
          <p className="leading-7">
            이 장면을 읽으려면 &quot;PCIe로 붙어 있다&quot;는 말이 실제로 무엇을 뜻하는지부터 알아야 합니다. 장치마다 선이 따로 가는 게 아니라 작은 패킷이 오가는 망이라서, 폭이 반으로 줄면 무엇이 반이 되는지와 패킷이 어느 길로 가는지를 알아야 합니다. 그래야 P2P가 왜 &quot;같은 스위치 아래&quot;를 따지는지도 읽힙니다.
          </p>
          <p className="leading-7">
            앞 글 <Link to="/cs/gpu/device-addresses-and-pinning">같은 메모리, 세 주소</Link>에서 장치가 버스 주소를 쓴다는 것까지 봤으니, 이번에는 그 주소가 적힌 패킷이 어떻게 생겼고 어떤 길을 지나는지 따라갑니다. 세대별 이론 대역폭과 사용 가능한 양의 차이는 <Link to="/cs/gpu/gpu-interconnects">GPU 인터커넥트 글</Link>에도 있는데, 거기서 생략한 패킷 헤더와 링크 계층을 여기서 채웁니다.
          </p>
        </div>
        <ShortExplainer spec={PCIE_TREE_ROUTE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 볼 곳은 마지막 두 장면의 차이입니다. CPU가 GPU에 쓸 때는 패킷이 루트에서 내려오지만, NIC가 GPU에 쓸 때는 둘이 같은 스위치에 붙어 있으면 스위치가 주소를 보고 바로 꺾어서 루트까지 오르지 않습니다. P2P가 스위치 아래에서 잘 되는 이유가 이것이고, 길이 이렇게 생겼다는 점은 뒤에서 처리량을 계산할 때도 다시 쓰입니다.
          </p>
        </div>
        <ContentBoundary article="pcie-packets-and-links" />
      </section>

      <section id="tree" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 일대일 링크와 나무 모양</h2>
        <div className={PROSE}>
          <p className="leading-7">
            PCIe에서 장치 둘 사이는 언제나 일대일 링크입니다. 여러 장치를 한 선에 매다는 버스가 아니라서 여럿을 이으려면 스위치가 필요하고, 위키백과도 PCIe를 장치마다 루트 컴플렉스(호스트 쪽 뿌리)와 따로 이어지는 점대점 구조로 설명하며 스위치는 위쪽 포트 하나와 아래쪽 포트 여럿을 가져 아래쪽 장치들이 위쪽 대역폭을 나눠 쓴다고 적습니다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            그래서 서버 한 대의 PCIe는 나무가 됩니다. 뿌리인 루트 컴플렉스가 CPU 안에 있고 거기서 나온 루트 포트에 장치가 바로 붙거나 스위치가 붙으며, 장치 하나를 가리킬 때는 버스:장치.기능 번호(앞 그림의 &quot;보낸 이&quot; 칸에 들어가는 번호입니다)를 씁니다. 리눅스에서는 lspci -tv로 이 나무를 그대로 볼 수 있습니다.
          </p>
          <p className="leading-7">
            나무라는 점이 실무에서 두 번 걸립니다. 스위치 아래 장치들이 합쳐서 위쪽 링크 하나보다 많이 보내려 하면 위쪽 링크가 천장이 되고, 같은 스위치 아래에 있는 장치끼리는 루트를 안 거치지만 다른 갈래에 있으면 루트(두 소켓이면 CPU 사이 링크까지)를 거쳐야 해서 같은 복사도 길이 달라집니다.
          </p>
        </div>
      </section>
    </>
  );
}
