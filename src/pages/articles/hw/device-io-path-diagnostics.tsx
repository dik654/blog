import Opening from "./device-io-path-diagnostics/Opening";
import Wire from "./device-io-path-diagnostics/Wire";
import Gate from "./device-io-path-diagnostics/Gate";
import Library from "./device-io-path-diagnostics/Library";

/**
 * 오류 없이 느릴 때: 장치 사이의 길이 어디서 꺾였는지 찾는 순서 (장치 I/O 경로 묶음 7편째)
 *
 * 쇼츠 장면: ./device-io-path-diagnostics/viz/{ladder,topo,transport}.shorts.ts
 *   (spec id device-io-silent-ladder, device-io-topo-grades, device-io-nccl-transport-line, 감사: node scripts/audit-short-explainer.mjs)
 * 앞 글(다른 작업자가 쓰는 중, 링크만 건다): device-addresses-and-pinning, pcie-packets-and-links, pcie-bar-mmio-dma,
 *   iommu-acs-and-device-isolation, rdma-verbs-queues-and-doorbells, gpudirect-rdma-address-path. 개념 id는 재정의하지 않았다.
 * 근거(2026-12-25에 직접 열어 확인): NCCL 문서(env, GPU troubleshooting, Logging; 2.32.3 판)와 공개 소스(src/transport/net.cc,
 *   src/graph/paths.cc, src/plugin/net.cc, src/transport/net_ib/init.cc; master), 리눅스 drivers/pci/pci-sysfs.c·drivers/iommu/iommu.c·
 *   PCI AER 문서·sysfs-bus-pci-devices-aer·kernel-parameters, pciutils ls-caps.c·ls-ecaps.c, lspci man, NVIDIA Xid 목록, nvidia-smi 문서, perftest README.
 * 공유 숫자(모두 설명용 가정, 실측 아님): NIC 400Gb/s = 50 GB/s, 측정 27.5 GB/s = 55%.
 *   5세대 x16 한 방향 32 × 16 × 128/130 ÷ 8 ≈ 63.0 GB/s, x8 ≈ 31.5 GB/s, 4세대 x16 ≈ 31.5 GB/s(헤더 차감 전). 27.5 ÷ 31.5 ≈ 0.87.
 * 모든 출력 예시는 형식을 문서·소스로 확인해 만든 "예상 형태"다. 이 서버에는 GPU·RDMA 장비가 없다.
 * 소유 범위: 구간별 확인 순서와 정상 출력의 모양. 혼잡 제어는 roce-congestion-host-vs-switch·rdma-congestion-signals가 맡는다.
 */
export default function DeviceIoPathDiagnosticsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Wire />
      <Gate />
      <Library />
    </div>
  );
}
