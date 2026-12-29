import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// evidence
export const LIMITS: ShortExplainerSpec = {
  id: "gp23-limits", tag: "검산", question: "5번 레인은 결과 중 어디를 맡을까?",
  scenes: hardwareScenes(["행과 열", "명령 한 번"], [
    ["5 ÷ 4", "몫 1", "5 ÷ 4의 몫과 나머지는 1이다", "5 ÷ 4의 몫 1로 첫 행을 정하고 나머지 1로 열 두 개를 고른다."],
    ["두 행", "1행과 9행", "두 행은 여덟 줄 떨어져 있다", "첫 행에 8을 더하면 두 행의 번호는 1과 9다."],
    ["네 칸", "각각 2열과 3열", "한 레인의 몫은 모두 네 칸이다", "1번과 9번 행에서 각각 2번과 3번 열을 맡으므로 모두 네 칸이다."],
  ]),
};
