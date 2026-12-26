import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PCIE_HALF_SPEED_SHORT } from "./viz/sections.shorts";
import { PCIE_TREE_ROUTE_SHORT } from "./viz/tree.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(tree). 숫자는 ../pcie-packets-and-links.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. x16 슬롯인데 왜 절반 속도일까</h2>
        <ShortExplainer spec={PCIE_HALF_SPEED_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4세대 x16 슬롯에 GPU를 꽂았는데 복사 속도가 기대의 절반쯤밖에 안 나온다고 해 보자(설명용 가정 장면이다). 오류 로그는 조용하고 장치도 정상으로 잡히는데, 링크 상태를 읽어 보면 폭이 x8로 협상되어 있다.
          </p>
          <p className="leading-7">
            이 장면을 읽으려면 &quot;PCIe로 붙어 있다&quot;는 말이 실제로 무엇인지부터 알아야 한다. 장치마다 선이 따로 가는 것이 아니라 작은 패킷이 오가는 망이라서, 폭이 반으로 줄면 무엇이 반이 되고 패킷은 어느 길로 가는지를 알아야 P2P가 왜 &quot;같은 스위치 아래&quot;를 따지는지도 읽힌다.
          </p>
          <p className="leading-7">
            앞 글 <Link to="/cs/gpu/device-addresses-and-pinning">같은 메모리, 세 주소</Link>에서 장치가 버스 주소를 쓴다는 것까지 봤으니, 이번에는 그 주소가 적힌 패킷이 어떻게 생겼고 어떤 길을 지나는지 따라간다. 세대별 이론 대역폭과 쓸 수 있는 양의 차이는 <Link to="/cs/gpu/gpu-interconnects">GPU 인터커넥트 글</Link>에도 있는데, 거기서 생략한 패킷 헤더와 링크 계층은 여기서 채운다.
          </p>
        </div>
        <ContentBoundary article="pcie-packets-and-links" />
      </section>

      <section id="tree" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 일대일 링크와 나무 모양</h2>
        <ShortExplainer spec={PCIE_TREE_ROUTE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            PCIe에서 장치 둘 사이는 언제나 일대일 링크다. 여러 장치를 한 선에 매다는 버스가 아니어서 여럿을 이으려면 스위치가 필요하다.
          </p>
          <p className="leading-7">
            위키백과도 PCIe를 장치마다 루트 컴플렉스(호스트 쪽 뿌리)와 따로 이어지는 점대점 구조로 설명한다. 스위치는 위쪽 포트 하나와 아래쪽 포트 여럿을 가져서 아래쪽 장치들이 위쪽 대역폭을 나눠 쓴다고 적는다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            그래서 서버 한 대의 PCIe는 나무가 된다. 뿌리인 루트 컴플렉스가 CPU 안에 있고, 거기서 나온 루트 포트에 장치가 바로 붙거나 스위치가 붙는다.
          </p>
          <p className="leading-7">
            장치 하나를 가리킬 때는 버스:장치.기능 번호를 쓰는데, 4절 패킷의 &quot;보낸 이&quot; 칸에 들어가는 것이 이 번호다. 리눅스에서는 lspci -tv로 이 나무를 그대로 볼 수 있다.
          </p>
          <p className="leading-7">
            나무라는 점은 실무에서 두 번 걸린다. 스위치 아래 장치들이 합쳐서 위쪽 링크 하나보다 많이 보내려 하면 위쪽 링크가 천장이 된다.
          </p>
          <p className="leading-7">
            또 같은 스위치 아래에 있는 장치끼리는 루트를 안 거치지만, 다른 갈래에 있으면 루트(두 소켓이면 CPU 사이 링크까지)를 거쳐야 해서 같은 복사도 길이 달라진다.
          </p>
          <p className="leading-7">
            그림에서 볼 곳은 마지막 두 장면의 차이다. CPU가 GPU에 쓸 때 패킷은 루트에서 내려오지만, NIC가 GPU에 쓸 때 둘이 같은 스위치에 붙어 있으면 스위치가 주소를 보고 바로 꺾으므로 루트까지 오르지 않는다.
          </p>
          <p className="leading-7">
            P2P가 스위치 아래에서 잘 되는 까닭이 이것이며, 길이 이렇게 생겼다는 점은 뒤에서 처리량을 계산할 때도 다시 쓰인다.
          </p>
        </div>
      </section>
    </>
  );
}
