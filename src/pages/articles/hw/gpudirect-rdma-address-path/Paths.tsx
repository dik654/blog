import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { GDR_DMABUF_PATH_SHORT } from "./viz/dmabuf.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const COMPARE_ROWS = [
  ["등록 호출", "ibv_reg_mr에 GPU 주소를 그대로", "cuMemGetHandleForAddressRange로 fd를 받아 ibv_reg_dmabuf_mr에"],
  ["주소 해석은 누가", "RDMA 코어가 등록된 주인들에게 물음(nvidia-peermem)", "커널의 버퍼 공유 틀(dma-buf)이 내보내는 쪽과 들여오는 쪽으로 이음"],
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
        <div className={PROSE}>
          <p className="leading-7">
            리눅스에는 장치 사이에 버퍼를 나눠 쓰는 공용 틀이 있습니다. 버퍼를 만든 드라이버가 내보내는 쪽이 되고 쓰는 드라이버가 들여오는 쪽이 되며, 버퍼 자체는 파일 기술자(fd)로 오갑니다. GPU 메모리를 이 틀에 태우면 RDMA 코어는 GPU 주소를 해석할 필요가 없어집니다.
          </p>
          <p className="leading-7">
            프로그램은 cuMemGetHandleForAddressRange에 주소와 길이와 핸들 종류(DMA_BUF_FD)를 주어 fd를 받고, 그 fd를 ibv_reg_dmabuf_mr(pd, offset, length, iova, fd, access)에 넘깁니다. CUDA 문서의 조건은 주소와 길이가 호스트 페이지 크기에 맞고, 범위 전체가 매핑돼 있고, 같은 장치에 있어야 하며, 밑의 할당이 바뀌면 핸들을 새로 받으라는 것입니다.
          </p>
        </div>
        <ShortExplainer spec={GDR_DMABUF_PATH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            들여오는 쪽에서는 한 가지가 문턱이 됩니다. 커널 문서는 allow_peer2peer가 참이면 들여오는 쪽이 페이지 구조체 없는 피어 자원을 다룰 수 있어야 한다고 적고, NVIDIA 드라이버 소스는 그렇지 못한 들여오는 쪽의 붙이기를 거절하며 그 사실을 로그에 남깁니다. 리눅스의 RDMA 코어에도 이런 들여오는 쪽 구현이 있고 피어 접근을 허용하도록 표시돼 있습니다.
          </p>
          <p className="leading-7">
            다만 NIC 드라이버가 매핑을 동적으로 붙이는지 고정하는지는 드라이버마다 달라서 이 글에서는 따지지 않았습니다. 플래그 하나도 알아 둘 만합니다. 핸들을 요청할 때 DMA_BUF_MAPPING_TYPE_PCIE를 주면 지원 플랫폼에서 BAR1을 거치는 핸들을 받고, 아니면 오류가 납니다.
          </p>
          <p className="leading-7">
            지원 여부는 장치 속성으로 조회합니다. 정확한 이름은 CU_DEVICE_ATTRIBUTE_DMA_BUF_SUPPORTED(값 124)로 끝에 D가 붙고, D가 빠진 철자는 목록에 없습니다. CUDA 13.0부터 이 속성은 cuMemAlloc 등으로 얻은 장치 메모리의 내보내기를 뜻하고 고정된 호스트 메모리는 HOST_ALLOC_DMA_BUF_SUPPORTED(146)로 따로 묻습니다.
          </p>
          <p className="leading-7">
            GPU_DIRECT_RDMA_SUPPORTED(116)는 문서가 현재 Orin 플랫폼에서만 설정된다고 적어서, 데스크톱이나 서버 GPU에서 이 값이 무엇이 나오는지는 확인하지 못했습니다. 이 속성으로 조회할 수 있다는 데까지만 말하고 값이 1이면 된다고 단정하지 않습니다.
          </p>
        </div>
      </section>

      <section id="two-paths" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 두 길을 놓고 어느 쪽을 쓸까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            GPU Operator 문서는 지원되는 환경이면 DMA-BUF를 쓰라고 권합니다. 옛 모듈과 공급자 RDMA 스택을 맞춰 올리는 일이 없고 수명 관리가 커널 공용 규약을 따르기 때문일 것으로 읽히며, NCCL도 조건이 맞으면 기본으로 DMA-BUF를 씁니다. NCCL_DMABUF_ENABLE은 2.13부터 있고 기본 1이며 커널이나 드라이버가 지원하지 않으면 저절로 꺼집니다.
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
            표의 요건은 GPU Operator 문서가 차트 예시와 함께 적은 것이고 판이 바뀌면 달라질 수 있습니다(2026-12-25 기준). 어느 길이 실제로 쓰였는지는 문서가 아니라 NCCL 같은 라이브러리의 시작 로그와 측정으로 확인해야 하며, 그 방법은 다음 글에 있습니다.
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 1GiB를 등록하면 칸이 몇 개이고, 창에는 몇 개가 들어갈까</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 버퍼 1GiB를 등록하면 NIC의 주소표에 항목이 몇 개 생기고, 정렬이 어긋난 버퍼는 얼마나 넓어지며, BAR1 창이 정해진 GPU에서는 몇 개까지 등록할 수 있을까요?
          </p>
          <p className="leading-7">
            값은 모두 설명용 가정입니다. GPU 쪽 페이지는 64KiB(nv-p2p.h의 페이지 크기 열거에 4KB, 64KB, 128KB가 있고 모듈은 64KB를 요구합니다), BAR1 창은 16GiB, 고정 한 번은 최대 1ms로 놓았습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 등록 한 번의 크기"
          question="1GiB의 항목 수, 어긋난 100KiB 버퍼가 차지하는 칸, 창에 들어가는 개수, 고정 시간의 상한을 구하세요."
          scope="설명용 가정입니다. 1GiB = 1,048,576KiB, GPU 페이지 64KiB, 호스트 페이지 4KiB는 비교용, BAR1 창 16GiB, 고정 1회 최대 1ms. 실제 창의 크기와 고정 시간은 GPU와 시스템마다 다릅니다."
          steps={[
            {
              label: "1GiB의 항목 수",
              expression: "1,048,576KiB ÷ 64KiB",
              result: "16,384개",
              reason: "NIC의 주소표에는 64KiB 페이지마다 항목이 하나 들어갑니다.",
            },
            {
              label: "4KiB 페이지였다면",
              expression: "1,048,576KiB ÷ 4KiB",
              result: "262,144개",
              reason: "RAM을 4KiB로 등록하는 경우와 견주면 GPU 쪽 항목 수가 16분의 1로 줄어 주소표에 부담이 적습니다. 두 값은 같은 장치의 비교가 아니라 페이지 크기의 효과를 보기 위한 비교입니다.",
            },
            {
              label: "어긋난 버퍼의 확장",
              expression: "시작 B+10KiB, 길이 100KiB, 끝 = 내림(B+10+100+63KiB)",
              result: "B ~ B+128KiB",
              reason: "peermem의 acquire 코드와 같이 시작을 64KiB 경계로 내리고 끝을 올리면 0~128KiB의 두 페이지가 됩니다. 실제 버퍼 100KiB가 128KiB를 고정합니다.",
            },
            {
              label: "창에 들어가는 개수",
              expression: "16GiB ÷ 1GiB",
              result: "16개",
              reason: "1GiB 버퍼를 겹치지 않게 모두 고정하려면 창의 크기가 한계입니다. 17번째 등록은 창이 모자라 실패합니다.",
            },
            {
              label: "버퍼마다 등록하는 시간의 상한",
              expression: "1,000회 × 1ms",
              result: "최대 약 1초",
              reason: "문서가 고정을 최대 밀리초의 비싼 일이라고 하므로 버퍼를 돌려 쓰며 등록 결과를 캐시에 두는 편이 맞습니다.",
            },
          ]}
          conclusion="1GiB는 주소표 항목 16,384개이고, 100KiB 버퍼도 두 페이지 128KiB를 고정하며, 16GiB 창에는 1GiB 버퍼가 16개까지 들어가고 등록 1,000번은 최대 약 1초를 씁니다."
          caveats={[
            "창의 크기는 GPU마다 다르고 드라이버가 내부용으로 일부를 예약합니다. 16GiB는 계산용 가정입니다.",
            "DMA-BUF 길에서도 같은 BAR1 창이 쓰이는지는 NIC 드라이버와 플랫폼에 따라 다르고, 이 글에서는 확인하지 못했습니다.",
          ]}
        />
      </section>
    </>
  );
}
