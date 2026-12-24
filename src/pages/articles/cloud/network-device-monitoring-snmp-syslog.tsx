import Opening from "./network-device-monitoring-snmp-syslog/Opening";
import Counters from "./network-device-monitoring-snmp-syslog/Counters";
import Protocols from "./network-device-monitoring-snmp-syslog/Protocols";
import Reading from "./network-device-monitoring-snmp-syslog/Reading";
import Limits from "./network-device-monitoring-snmp-syslog/Limits";

/**
 * 네트워크 장비 지켜보기: 점검 항목, SNMP·syslog, 숫자 읽는 법
 *
 * 절마다 짧은 장면 묶음(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./network-device-monitoring-snmp-syslog/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 지도 카드: src/content/netops-map/cards-watch.ts (what-to-watch, snmp-poll-trap, syslog-central, drops-low-util, bw-latency-jitter)
 * 근거: RFC 3416·3417·3414(SNMP), RFC 2863·2578(IF-MIB와 카운터), RFC 5424·5426·5425(syslog), RFC 3393(지연 변동).
 * 공유 숫자: 1G 포트, 5분(300초) 주기. 받은 바이트 20억 → 132.5억(가정), 차이 112.5억 × 8 = 900억 비트 ÷ 300 = 300 Mbps = 30%.
 *           2^32바이트 = 약 42.9억 바이트 = 약 343.6억 비트 → 1G 34초, 100M 5.7분, 2^64바이트는 100G에서 약 46년.
 *           3G 유입 − 1G 유출 = 2G × 10ms = 2.5 MB, 버퍼 1 MB(가정) → 1.5 MB 버림.
 *           <187> = 23 × 8 + 3. 지연 20·22·20·45ms(가정) → 차이 2·2·25ms. CRC 120 → 4,620(가정).
 */
export default function NetworkDeviceMonitoringSnmpSyslogArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Counters />
      <Protocols />
      <Reading />
      <Limits />
    </div>
  );
}
