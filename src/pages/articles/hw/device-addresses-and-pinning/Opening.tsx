import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ADDRESS_THREE_NAMES_SHORT } from "./viz/address.shorts";
import { VA_PA_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(virtual-physical). 숫자는 ../device-addresses-and-pinning.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 1GiB를 NIC에 등록하니 느리고, 어떤 서버에서는 실패한다</h2>
        <ShortExplainer spec={ADDRESS_THREE_NAMES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            학습 노드에서 1GiB 버퍼를 NIC에 등록하는 코드를 돌렸다고 해 보자(설명용으로 구성한 가정 장면이다). 어떤 서버는 등록 호출만 유독 오래 걸리고 어떤 서버는 메모리 잠금 한도에 걸려 아예 실패하는데, 같은 코드가 옆 서버에서는 멀쩡히 지나간다.
          </p>
          <p className="leading-7">
            이유를 따라가 보면 출발점은 하나다. 프로그램이 buf라고 부르는 곳과 NIC가 데이터를 써 넣는 곳은 같은 메모리인데, 양쪽이 쓰는 주소 값은 서로 다르다. 누가 어떤 주소를 쓰는지 모르면 &quot;DMA 주소를 넘긴다&quot;, &quot;IOMMU가 바꿔 준다&quot;, &quot;GPU 주소를 등록한다&quot;는 말이 전부 읽히지 않으니 주소부터 셋으로 나눠 놓자.
          </p>
          <p className="leading-7">
            나눠 놓고 보면 장치가 주소를 한 번 받아 두고 계속 쓴다는 사실에서 고정이 따라 나오고, 고정에 값이 든다는 데서 위의 느림과 실패가 설명된다. 프로그램은 주소를 받을 뿐이고 물리 페이지는 처음 쓸 때 붙는다는 이야기는 <Link to="/cs/cloud/linux-memory-page-cache-oom#black-box">리눅스 메모리 글의 2절</Link>에서 다뤘으니 거기서 이어 간다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 그림의 다섯 번째 장면이 이 글의 핵심이다. 프로그램은 페이지가 옮겨져도 변환표가 따라 고쳐지니 아무 일도 없지만, 장치는 변환 결과를 한 번 받아 두고 계속 쓰기 때문에 옮겨진 줄을 모르고 옛 자리에 쓴다. 장치에 주소를 넘기는 길마다 고정이 따라붙는 까닭이다.
          </p>
          <p className="leading-7">
            이 주소가 PCIe 위에서 패킷에 실려 가는 모습은 <Link to="/cs/gpu/pcie-packets-and-links">다음 글</Link>에서, 등록한 메모리를 큐와 초인종으로 쓰는 방식은 <Link to="/cs/gpu/rdma-roce">RDMA · RoCE 글</Link>에서 이어진다.
          </p>
        </div>
        <ContentBoundary article="device-addresses-and-pinning" />
      </section>

      <section id="virtual-physical" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 가상 주소와 물리 주소: 같은 바이트의 이름과 자리</h2>
        <ShortExplainer spec={VA_PA_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            프로그램이 포인터로 들고 있는 값은 가상 주소다. 프로세스마다 자기만의 주소 공간이 있어서 두 프로세스가 같은 숫자를 써도 서로 다른 메모리를 가리키며, 그 숫자를 실제 자리로 바꾸는 일은 CPU가 변환표(페이지 테이블)를 보고 한다.
          </p>
          <p className="leading-7">
            바꾼 결과가 물리 주소, 곧 메모리 칩 위의 자리이고 변환은 페이지라는 같은 크기의 조각 단위로 이뤄진다. x86-64에서 흔히 보는 페이지 크기는 4KiB, 2MiB, 1GiB 셋이다(CPU 구조에 따라 다른 크기를 쓰기도 한다).
          </p>
          <p className="leading-7">
            변환표는 커널이 언제든 고칠 수 있다. 메모리가 모자라면 페이지를 스왑으로 내보내고 빈 공간을 모으려고 새 자리로 옮기기도 하는데(이주와 압축), 커널 문서는 이런 이주와 압축이 mlock으로 잠근 페이지에도 일어날 수 있다고 적는다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            물리 주소 Y가 바뀌어도 변환표만 고치면 가상 주소 X는 그대로니까 프로그램은 눈치채지 못한다. 프로그램만 메모리를 쓰는 동안에는 이 점이 오히려 장점이다.
          </p>
          <p className="leading-7">
            문제는 CPU 말고도 메모리를 읽고 쓰는 쪽이 생길 때 시작된다. 그쪽은 대체 무슨 주소를 쓸까?
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">이름</th>
                <th className="py-2 pr-3">누가 쓰나</th>
                <th className="py-2">언제 바뀌나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">가상 주소(X)</td>
                <td className="py-2 pr-3">프로세스, CPU 명령</td>
                <td className="py-2">프로그램이 새로 매핑할 때</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">물리 주소(Y)</td>
                <td className="py-2 pr-3">메모리 컨트롤러, 커널</td>
                <td className="py-2">이주, 압축, 스왑 때</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">버스 주소(Z)</td>
                <td className="py-2 pr-3">장치가 버스에 싣는 값</td>
                <td className="py-2">드라이버가 매핑을 만들거나 지울 때</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
