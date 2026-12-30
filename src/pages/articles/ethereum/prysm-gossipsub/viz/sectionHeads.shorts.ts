import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// topics
export const TOPIC: ShortExplainerSpec = {
  id: "bc137-topic", tag: "주제 이름", question: "P7이 보낸 B352를 어떤 형식으로 읽을까?",
  scenes: hardwareScenes(["도착한 알림", "B352"], [
    ["포크 구분자", "0x11223344", "예시의 포크 구분자는 4바이트다", "0x11223344는 포크 구분자를 설명하는 예시다. 노드는 자신의 포크 일정에서 이 값에 맞는 규칙을 찾는다."],
    ["메시지 이름", "beacon_block", "블록 소식인지 표인지 가린다", "메시지 이름이 beacon_block이다. 검증자의 표가 오는 주제와 구별해 비콘 블록을 읽을 준비를 한다."],
    ["끝부분", "ssz_snappy", "압축을 풀고 정해진 형식으로 읽는다", "끝부분의 ssz_snappy는 SSZ로 기록한 데이터를 Snappy로 압축했다는 뜻이다. 실제로 풀기 전에 크기부터 확인한다."],
  ]),
};
