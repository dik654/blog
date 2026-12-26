import Opening from "./pcie-packets-and-links/Opening";
import Layers from "./pcie-packets-and-links/Layers";
import Rates from "./pcie-packets-and-links/Rates";
import Closing from "./pcie-packets-and-links/Closing";

/**
 * PCIe는 작은 패킷망이다: 패킷 하나, 나무 모양, 처리량 계산 (hw-device-io 2번 글)
 *
 * 쇼츠형 설명(ShortExplainer)으로 나무 모양과 길 찾기, 쓰기 패킷의 칸을 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./pcie-packets-and-links/viz/tree.shorts.ts(pcie-tree-route), viz/packet.shorts.ts(pcie-write-packet), viz/sections.shorts.ts(절 머리 그림 6개), 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25에 열어 확인): Xillybus PCIe TLP 입문, 위키백과 PCI Express(앞 10만 자), 리눅스 커널 AER 안내, 커널 pci-sysfs.c. 규격 원문은 열지 못함.
 * 앞선 글: /cs/gpu/device-addresses-and-pinning. 바로 위 정정: "31.5GB/s는 헤더를 빼기 전의 천장".
 * 공유 숫자(모두 설명용 가정 또는 계산): 세대별 x16 한 방향 4, 8, 15.75, 31.51, 63.02, 121GB/s(위키백과 표). 패킷당 덧붙임 24바이트(가정),
 *   128B 84.2%, 256B 91.4%, 512B 95.5%. 4세대 x16 31.508 × 0.914 ≈ 28.8, 5세대 63.015 × 0.914 ≈ 57.6. 100·200·400·800Gb/s = 12.5, 25, 50, 100GB/s.
 *   읽기: 32 × 512B ÷ 1µs ≈ 16.4GB/s, 2µs면 8.2, 28.8을 채우려면 28.8 × 2µs ÷ 512B ≈ 113개, 확장 태그 256개 가정 시 65.5GB/s.
 */
export default function PciePacketsAndLinksArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Layers />
      <Rates />
      <Closing />
    </div>
  );
}
