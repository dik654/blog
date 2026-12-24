import Opening from "./server-bringup-raid-lvm/Opening";
import Raid from "./server-bringup-raid-lvm/Raid";
import System from "./server-bringup-raid-lvm/System";
import Field from "./server-bringup-raid-lvm/Field";

/**
 * 서버 입고부터 OS까지: BMC, RAID, LVM, 첫 보안 설정
 *
 * 쇼츠형 설명(ShortExplainer) 글. 절마다 짧은 장면 묶음 하나를 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./server-bringup-raid-lvm/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 지도 카드: src/content/netops-map/cards-server.ts (server-bringup, bmc-oob, raid-levels, raid-rebuild-risk, partition-lvm, post-install-hardening)
 * 근거: Linux md(4)·mdadm(8), lvm(8)·lvextend(8), xfs_growfs(8), sshd_config(5)·sshd(8), DMTF Redfish, ipmitool(1), chrony 문서.
 * 공유 숫자: 서버 한 대에 CPU 2개 · 메모리 16장 · 4TB 디스크 4개(가정) → 합계 16TB.
 *           RAID 0 16TB·고장 0개, RAID 1(2개 거울) 4TB·1개, RAID 5 12TB·1개, RAID 10 8TB·쌍마다 1개, RAID 6 8TB·2개.
 *           RAID 5 재구성: 남은 3개 12TB를 읽어 4TB를 씀, 초당 150MB(가정) → 4,000,000MB ÷ 150 ≈ 26,667초 ≈ 7.4시간.
 *           LVM: RAID 10 장치 8TB = PV 1 → VG vg0, root 50G · var 100G · data 2T → 남음 5.85T(1T = 1,000G 어림, 가정),
 *           var +50G → 150G·남음 5.8T, 새 거울 장치 4TB(PV 2) → 풀 12TB·남음 9.8T.
 */
export default function ServerBringupRaidLvmArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Raid />
      <System />
      <Field />
    </div>
  );
}
