import type { AI_BRANCHES } from "./ai-branches.ts";

/** Cloud 책의 더 읽기·사례 글 위치. 형식은 ai-branches.ts와 같다. */
export const CLOUD_BRANCHES: typeof AI_BRANCHES = {
  "cloud/dc-network-equipment-field-guide": {
    parent: "cloud/network-device-monitoring-snmp-syslog",
    position: { input: "감시할 망 장비", label: "장비 고르기", output: "자리별로 읽을 사양과 값" },
  },
  "cloud/optics-cabling-field-guide": {
    parent: "cloud/network-fault-isolation",
    position: { input: "장비를 잇는 선 한 줄", label: "광·케이블", output: "주문 전 확인할 여덟 항목" },
  },
};
