import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { GDR_DMABUF_PATH_SHORT } from "./viz/dmabuf.shorts";
import { GDR_SIZE_SHORT, GDR_TWO_PATHS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const COMPARE_ROWS = [
  ["등록 호출", "ibv_reg_mr에 GPU 주소를 그대로", "cuMemGetHandleForAddressRange로 fd를 받아 ibv_reg_dmabuf_mr에"],
  ["주소 해석은 누가", "RDMA 코어가 등록된 주인들에게 물음(nvidia-peermem)", "커널의 버퍼 공유 틀(dma-buf)이 내보내는 쪽과 들여오는 쪽을 이음"],
  ["RDMA 쪽 스택", "MLNX_OFED 또는 DOCA-OFED 필수", "선택(GPU Operator 문서)"],
  ["GPU 드라이버", "지원되는 드라이버면 됨", "오픈 커널 모듈 필수"],
  ["CUDA·커널", "워크로드가 지원하는 CUDA, 커널 최소 판 없음", "워크로드 CUDA 11.7 이상, 리눅스 5.12 이상"],
  ["수명 관리", "해제 콜백을 모듈이 직접 이음", "dma-buf의 알림 규약을 따름"],
];

/** 본문 대응: 4(dmabuf-path) → 5(two-paths) → 6(worked-example). 숫자는 ../gpudirect-rdma-address-path.tsx 머리 주석. */
export default function Paths() {
  return (
    <>
      <section id="dmabuf-path" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 새 길: 주소 대신 파일 기술자를 넘긴다</h2>
        <ShortExplainer spec={GDR_DMABUF_PATH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            리눅스에는 장치 사이에서 버퍼를 나눠 쓰는 공용 틀이 있다. 버퍼를 만든 드라이버가 내보내는 쪽, 쓰는 드라이버가 들여오는 쪽이 되고 버퍼 자체는 파일 기술자(fd)로 오간다. GPU 메모리를 이 틀에 태우면 RDMA 코어가 GPU 주소를 해석할 필요가 없어진다.
          </p>
          <p className="leading-7">
            프로그램은 cuMemGetHandleForAddressRange에 주소와 길이, 핸들 종류(DMA_BUF_FD)를 주어 fd를 받은 다음 ibv_reg_dmabuf_mr(pd, offset, length, iova, fd, access)에 넘긴다.
          </p>
          <p className="leading-7">
            CUDA 문서가 내건 조건은 주소와 길이가 호스트 페이지 크기에 맞고, 범위 전체가 매핑돼 있으며, 같은 장치에 있어야 한다는 것이다. 밑의 할당이 바뀌면 핸들을 새로 받아야 한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            들여오는 쪽에는 문턱이 하나 있다. 커널 문서는 allow_peer2peer가 참이면 들여오는 쪽이 페이지 구조체 없는 피어 자원을 다룰 수 있어야 한다고 적는다.
          </p>
          <p className="leading-7">
            NVIDIA 드라이버 소스는 그렇지 못한 들여오는 쪽의 붙이기를 거절하고 그 사실을 로그에 남긴다. 리눅스의 RDMA 코어에도 이런 들여오는 쪽 구현이 있고 피어 접근을 허용하도록 표시돼 있다.
          </p>
          <p className="leading-7">
            다만 NIC 드라이버가 매핑을 동적으로 붙이는지 고정하는지는 드라이버마다 달라 여기서는 따지지 않았다. 알아 둘 플래그도 하나 있다. 핸들을 요청할 때 DMA_BUF_MAPPING_TYPE_PCIE를 주면 지원 플랫폼에서는 BAR1을 거치는 핸들을 받고, 아니면 오류가 난다.
          </p>
          <p className="leading-7">
            지원 여부는 장치 속성으로 조회한다. 정확한 이름은 CU_DEVICE_ATTRIBUTE_DMA_BUF_SUPPORTED(값 124)로 끝에 D가 붙으며, D가 빠진 철자는 목록에 없다.
          </p>
          <p className="leading-7">
            CUDA 13.0부터 이 속성은 cuMemAlloc 등으로 얻은 장치 메모리의 내보내기를 뜻한다. 고정된 호스트 메모리는 HOST_ALLOC_DMA_BUF_SUPPORTED(146)로 따로 묻는다.
          </p>
          <p className="leading-7">
            GPU_DIRECT_RDMA_SUPPORTED(116)는 문서가 현재 Orin 플랫폼에서만 설정된다고 적어서, 데스크톱이나 서버 GPU에서 무슨 값이 나오는지는 확인하지 못했다. 이 속성이 조회 대상이라는 데까지만 말하며, 값이 1이면 된다고 단정하지 않는다.
          </p>
        </div>
      </section>

      <section id="two-paths" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 두 길을 놓고 어느 쪽을 쓸까</h2>
        <ShortExplainer spec={GDR_TWO_PATHS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            GPU Operator 문서는 지원되는 환경이면 DMA-BUF를 쓰라고 권한다. 옛 모듈과 공급자 RDMA 스택을 맞춰 올리는 수고가 없고 수명 관리가 커널 공용 규약을 따르기 때문으로 읽힌다.
          </p>
          <p className="leading-7">
            NCCL도 조건이 맞으면 기본으로 DMA-BUF를 쓴다. NCCL_DMABUF_ENABLE은 2.13부터 있고 기본값이 1이며, 커널이나 드라이버가 지원하지 않으면 저절로 꺼진다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base leading-7">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-2">비교</th>
                <th className="p-2">옛 길(nvidia-peermem)</th>
                <th className="p-2">새 길(DMA-BUF)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row[0]} className="border-b border-border/60 align-top">
                  {row.map((cell) => (
                    <td key={cell} className="p-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 요건은 GPU Operator 문서가 차트 예시와 함께 적은 것이라 판이 바뀌면 달라질 수 있다(2026-12-25 기준). 어느 길이 실제로 쓰였는지는 문서가 아니라 NCCL 같은 라이브러리의 시작 로그와 측정으로 확인해야 하며, 방법은 다음 글에 있다.
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 1GiB를 등록하면 칸이 몇 개이고, 창에는 몇 개가 들어갈까</h2>
        <ShortExplainer spec={GDR_SIZE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 버퍼 1GiB를 등록하면 NIC의 주소표에는 항목이 몇 개 생길까? 정렬이 어긋난 버퍼는 얼마나 넓어지고, BAR1 창이 정해진 GPU에는 몇 개까지 등록할 수 있을까?
          </p>
          <p className="leading-7">
            값은 모두 설명용 가정이다. GPU 쪽 페이지는 64KiB(nv-p2p.h의 페이지 크기 열거에 4KB, 64KB, 128KB가 있고 모듈은 64KB를 요구한다), BAR1 창은 16GiB, 고정 한 번은 최대 1ms로 놓았다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 등록 한 번의 크기"
          question="1GiB의 항목 수, 어긋난 100KiB 버퍼가 차지하는 칸, 창에 들어가는 개수, 고정 시간의 상한은 각각 얼마일까?"
          scope="설명용 가정이다. 1GiB = 1,048,576KiB, GPU 페이지 64KiB, 호스트 페이지 4KiB는 비교용, BAR1 창 16GiB, 고정 1회 최대 1ms. 실제 창의 크기와 고정 시간은 GPU와 시스템마다 다르다."
          steps={[
            {
              label: "1GiB의 항목 수",
              expression: "1,048,576KiB ÷ 64KiB",
              result: "16,384개",
              reason: "NIC의 주소표에는 64KiB 페이지마다 항목이 하나 들어간다.",
            },
            {
              label: "4KiB 페이지였다면",
              expression: "1,048,576KiB ÷ 4KiB",
              result: "262,144개",
              reason: "RAM을 4KiB로 등록할 때와 견주면 GPU 쪽 항목 수가 16분의 1이라 주소표 부담이 적다. 같은 장치끼리의 비교가 아니라 페이지 크기의 효과를 보려는 비교다.",
            },
            {
              label: "어긋난 버퍼의 확장",
              expression: "시작 B+10KiB, 길이 100KiB, 끝 = 내림(B+10+100+63KiB)",
              result: "B ~ B+128KiB",
              reason: "peermem의 acquire 코드처럼 시작을 64KiB 경계로 내리고 끝을 올리면 0~128KiB의 두 페이지가 된다. 실제 버퍼 100KiB가 128KiB를 고정하는 것이다.",
            },
            {
              label: "창에 들어가는 개수",
              expression: "16GiB ÷ 1GiB",
              result: "16개",
              reason: "1GiB 버퍼를 겹치지 않게 모두 고정하려면 창의 크기가 한계다. 17번째 등록은 창이 모자라 실패한다.",
            },
            {
              label: "버퍼마다 등록하는 시간의 상한",
              expression: "1,000회 × 1ms",
              result: "최대 약 1초",
              reason: "문서가 고정을 최대 밀리초가 걸리는 비싼 일이라고 하니, 버퍼를 돌려 쓰며 등록 결과를 캐시에 두는 편이 맞다.",
            },
          ]}
          conclusion="1GiB는 주소표 항목 16,384개이고 100KiB 버퍼도 두 페이지 128KiB를 고정한다. 16GiB 창에는 1GiB 버퍼가 16개까지 들어가며, 등록 1,000번은 최대 약 1초를 쓴다."
          caveats={[
            "창의 크기는 GPU마다 다르고 드라이버가 내부용으로 일부를 예약한다. 16GiB는 계산용 가정이다.",
            "DMA-BUF 길에서도 같은 BAR1 창이 쓰이는지는 NIC 드라이버와 플랫폼에 따라 다르며, 이 글에서는 확인하지 못했다.",
          ]}
        />
      </section>
    </>
  );
}
