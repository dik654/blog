import Opening from "./device-addresses-and-pinning/Opening";
import Mid from "./device-addresses-and-pinning/Mid";
import Count from "./device-addresses-and-pinning/Count";
import Closing from "./device-addresses-and-pinning/Closing";

/**
 * 같은 메모리, 세 가지 주소: 가상·물리·버스 주소와 페이지 고정 (hw-device-io 1번 글)
 *
 * 쇼츠형 설명(ShortExplainer)으로 한 버퍼가 X·Y·Z로 불리는 길과 이주 사고, 고정을 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./device-addresses-and-pinning/viz/address.shorts.ts (spec id address-three-names), 2~9절 머리 그림은 ./viz/sections.shorts.ts, 글 머리 큰 그림은 src/content/book-toc/flow/hw/articles/ (감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-25에 열어 확인): 리눅스 커널 문서 Dynamic DMA mapping Guide, pin_user_pages, Unevictable LRU, NVIDIA GPUDirect RDMA 13.5판.
 * 앞선 글: /cs/cloud/linux-memory-page-cache-oom#black-box. 뒤따르는 글: /cs/gpu/pcie-packets-and-links.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 버퍼 1GiB = 2^30. 4KiB 페이지 2^30 ÷ 2^12 = 262,144칸, 2MiB 2^30 ÷ 2^21 = 512칸, 비율 512배.
 *   NIC 변환 캐시 2,000항목 × 4KiB = 8,000KiB(약 7.8MiB), × 2MiB = 4,000MiB(약 3.9GiB). GPU 쪽 64KB 단위 2^30 ÷ 2^16 = 16,384칸.
 *   호스트 256GiB 중 192GiB 등록 시 남는 64GiB(고정 75%).
 */
export default function DeviceAddressesAndPinningArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mid />
      <Count />
      <Closing />
    </div>
  );
}
