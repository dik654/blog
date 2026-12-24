import Opening from "./l2-switching-vlan-stp-lacp/Opening";
import Vlan from "./l2-switching-vlan-stp-lacp/Vlan";
import Loop from "./l2-switching-vlan-stp-lacp/Loop";
import Bundle from "./l2-switching-vlan-stp-lacp/Bundle";
import Field from "./l2-switching-vlan-stp-lacp/Field";

/**
 * L2 스위칭 실무: MAC 테이블에서 VLAN, STP, 링크 묶음까지
 *
 * 쇼츠형 설명(ShortExplainer) 글. 절마다 짧은 장면 묶음을 먼저 보이고, 문단은 이유·함정·확인 명령을 쓴다.
 * 장면 데이터: ./l2-switching-vlan-stp-lacp/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: RFC 7042(0x8100), RFC 3580(802.1X와 RADIUS), Linux 커널 문서 bonding·bridge, bridge(8), IEEE 802.1 위원회 안내 페이지.
 * 벤더 명령은 "Cisco IOS 계열 예시"로만 쓰고 출력은 모두 (예시 출력)이다.
 * 공유 숫자(모두 가정): 서버 A …0A 1번 포트, 서버 B …0B 2번 포트, 서버 C …0C 3번 포트, VLAN 20,
 *           MAC 항목 유지 300초(흔한 기본값), 태그 4바이트 = 0x8100 + 3비트 + 1비트 + 12비트, 번호 1~4094, 1518 → 1522바이트,
 *           VLAN 10 = 10.0.10.0/24(SVI 10.0.10.1), VLAN 20 = 10.0.20.0/24(SVI 10.0.20.1),
 *           스위치 1 …1B · 스위치 2 …0A · 스위치 3 …2C, 우선순위 32768 → 4096, 옛 STP 30~50초,
 *           10G 선 둘, 해시 6·9·14 mod 2 → 선 0·선 1·선 0, 흐름 하나는 10G 상한.
 */
export default function L2SwitchingVlanStpLacpArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Vlan />
      <Loop />
      <Bundle />
      <Field />
    </div>
  );
}
