import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 3권 철학사 › 근대와 그 이후 › 땅과 관찰 · 도입 뒤 3.1 표식과 관계 → 3.2 땅의 권리 → 3.3 인과와 경험
const diagram = claimDiagram([
  { label: "표식과 관계", before: "연못·나무·길", after: "B의 경작권 5년" },
  { label: "땅의 권리", before: "빈 땅 100ha", after: "계절별 이용 기록" },
  { label: "인과와 경험", before: "당구공 충돌 10회", after: "다음 충돌의 예상" },
], {
  path: ["3권 철학사", "근대와 그 이후", "땅과 관찰"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_LAND_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-land",
  tag: "3장 땅과 관찰",
  question: "눈에 보인 대로 적으면 될까?",
  scenes: [
    {
      label: "첫 판단",
      title: "연못 옆 땅이 누구 땅인지 묻는다",
      subtitle: "(가정) 땅 네 구획과 표식 세 개",
      diagram: diagram(0, "그 땅은 내 땅", [
        "땅 네 구획에서 대상을 찾는 단서", "연못의 동쪽", "어느 구획인가", "경작할 권리", "언제까지인가",
      ]),
      takeaway: "**연못**을 찾으면 땅의 경계와 권리도 알 수 있을까?",
      narration: "연못과 나무, 길이 보이는 네 구획을 놓고 ‘그 땅은 내 땅’이라는 말을 따져 보자. 어느 땅을 가리키고 어떤 권리를 뜻할까?",
      mentions: ["연못", "내 땅"],
    },
    {
      label: "표식과 관계",
      title: "땅을 찾고 권리의 기한을 적는다",
      subtitle: "3.1 · 표식과 관계 (가정)",
      diagram: diagram(1, "권리까지 적는다", [
        "세 표식으로 B를 찾은 다음", "대상", "B 구획", "권리", "5년 경작권",
      ]),
      takeaway: "표식으로 **B**를 찾아도 경작권 5년과 영구 처분권은 다르다.",
      narration: "인도의 새 나이야가 관계를 따지는 방식을 빌린다. 연못 동쪽이면서 나무가 있고 길 북쪽인 구획을 B로 좁힌다. 경작권 5년을 갖는다는 말과 그 땅을 영구히 처분할 수 있다는 말도 가른다.",
      mentions: ["B", "경작권 5년"],
    },
    {
      label: "땅의 권리",
      title: "지도의 빈칸에서 계절을 찾는다",
      subtitle: "3.2 · 땅의 권리 (가정)",
      diagram: diagram(2, "누구의 지도인가", [
        "두 지도에 그린 같은 땅", "정부가 본 땅", "빈 땅 100ha", "공동체의 기록", "계절마다 이용",
      ]),
      takeaway: "**빈 땅**이라던 100ha에 채집과 의례, 회복의 때가 있다.",
      narration: "국가 지도에는 빈 땅 100ha라고 적혀 있다. 원주민 공동체의 기록을 겹치면 경작과 채집에 60ha, 물길과 의례에 20ha, 회복에 20ha를 쓴다. 계절별 이용을 확인해도 소유권과 개발 동의는 따로 살펴야 한다.",
      mentions: ["100ha", "빈 땅"],
    },
    {
      label: "인과와 경험",
      title: "열 번 움직인 당구공을 또 친다면",
      subtitle: "3.3 · 인과와 경험 (가정)",
      diagram: diagram(3, "반드시 그럴까", [
        "당구공이 부딪친 뒤의 움직임", "지난 10회", "모두 관찰", "11회째", "아직은 예상",
      ]),
      takeaway: "**10회**의 관찰과 다음에도 반드시 움직인다는 주장은 다르다.",
      narration: "근대 유럽의 인과 논쟁으로 옮겨 보자. 당구공이 부딪친 뒤 다른 공이 움직이는 장면을 10회 봤다면 11회째에도 그렇게 되리라 기대할 만하다. 흄은 그때 필연적 연결 자체도 눈에 보였는지 묻는다.",
      mentions: ["10회", "11회째"],
    },
  ],
};
