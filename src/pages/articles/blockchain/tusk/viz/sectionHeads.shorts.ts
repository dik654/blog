import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// wave-commit
export const VOTES: ShortExplainerSpec = {
  id: "tusk-support", tag: "직접 지지", question: "L1과 L2가 각각 뽑힌 뒤 어떤 차이가 생길까?",
  scenes: hardwareScenes(["검증자 네 명", "A · B · C · D"], [
    ["지지 기준", "f + 1 = 2", "지지 기준은 서로 다른 두 명이다", "이 예에서 f는 1이다. 지지 기준은 두 명이므로 같은 사람이 낸 참조를 여러 번 세지 않는다."],
    ["첫 묶음", "B 한 명", "B 한 명만 L1을 가리킨다", "2라운드에서 B 한 명만 1라운드 D를 가리켰다. 3라운드에 그 D가 L1으로 뽑혀도 첫 묶음에서는 건너뛴다."],
    ["둘째 묶음", "A와 B 두 명", "A와 B 두 명이 L2를 가리킨다", "4라운드의 A와 B 두 명이 3라운드 C를 가리켰다. 둘째 묶음의 마지막인 5라운드에 C가 L2로 뽑히면 바로 확정한다."],
  ]),
};
