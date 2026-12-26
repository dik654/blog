import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #limits — 덜 찍힌 곳의 큰 조각과 popping, 반투명 겹침이라 흐릿한 기하, 조명이 색에 구워짐, SfM 입력 의존, 메모리(학습 중 20GB 넘음).
 */
const SPARSE: ShortNode = { id: "sparse", label: "덜 찍힌 곳", role: "큰 얼룩 조각", x: C[0], y: R[0], tone: "warn" };
const POP: ShortNode = { id: "pop", label: "튀는 조각", role: "순서가 뒤집힘", x: C[1], y: R[1], tone: "warn" };
const GEO: ShortNode = { id: "geo", label: "흐릿한 기하", role: "겹침이라 거침", x: C[0], y: R[2], tone: "warn" };
const LIGHT: ShortNode = { id: "light", label: "구워진 조명", role: "조각 색에 섞임", x: C[1], y: R[2], tone: "warn" };
const SFM: ShortNode = { id: "sfm", label: "SfM 입력", role: "실패하면 같이 실패", x: C[0], y: R[1], tone: "warn" };
const MEM: ShortNode = { id: "mem", label: "메모리", role: "학습 중 20GB 넘음", x: C[1], y: R[0], tone: "warn" };

export const GAUSSIAN_LIMITS_SHORT: ShortExplainerSpec = {
  id: "gaussian-limits",
  tag: "가우시안 스플래팅",
  question: "어디서부터 장면이 깨질까?",
  scenes: [
    {
      label: "덜 찍힘",
      title: "사진이 닿지 않은 곳에 큰 조각이 생긴다",
      subtitle: "시점이 바뀌면 톡 튄다",
      diagram: { nodes: [SPARSE, POP], edges: [{ from: "sparse", to: "pop" }], highlight: ["sparse", "pop"] },
      takeaway: "큰 조각은 시점이 바뀔 때 **순서가 뒤집혀** 튄다",
      narration: "사진이 닿지 않은 구석은 덜 찍힌 곳이라 길쭉하거나 얼룩덜룩한 큰 조각이 생기고, 그 큰 조각이 시점이 바뀔 때 앞뒤 순서가 뒤집히며 튀는 조각이 된다.",
      mentions: ["덜 찍힌 곳", "튀는 조각"],
    },
    {
      label: "기하",
      title: "표면이 반투명한 조각의 겹침이라 형태가 흐릿하다",
      subtitle: "조명도 색에 구워진다",
      diagram: { nodes: [SPARSE, POP, GEO, LIGHT], highlight: ["geo", "light"] },
      takeaway: "사진 같은 화질이 **정확한 형태**를 보장하지는 않는다",
      narration: "표면이 반투명한 조각의 겹침이라 흐릿한 기하가 되어 깊이를 읽으면 울퉁불퉁하고 메시로 뽑으면 거칠다. 구워진 조명 때문에 불을 바꿔도 장면이 따라 바뀌지 않는다.",
      mentions: ["흐릿한 기하", "구워진 조명"],
    },
    {
      label: "입력",
      title: "카메라 위치를 SfM이 줘야 하고 메모리도 크다",
      subtitle: "학습 중 최대 20GB 넘게",
      diagram: { nodes: [SPARSE, POP, GEO, LIGHT, SFM, MEM], highlight: ["sfm", "mem"] },
      takeaway: "**SfM 입력**이 실패하면 학습도 실패한다",
      narration: "사진마다의 카메라 위치와 초기 점을 SfM 입력으로 받아야 하므로 이것이 실패하면 학습도 실패한다. 메모리도 커서 학습 중 최대 20GB를 넘을 수 있다고 논문이 적었고, 렌더에는 모델 수백 MB가 GPU에 올라가야 한다.",
      mentions: ["SfM 입력", "메모리"],
    },
  ],
};
