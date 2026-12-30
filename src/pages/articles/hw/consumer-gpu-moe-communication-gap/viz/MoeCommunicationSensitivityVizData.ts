/** MoeCommunicationSensitivityViz — 색상 + step 정의 */

export const C = {
  router: "#8b5cf6", // violet — Router (top-k 선택)
  token: "#fbbf24", // amber — 토큰
  expertActive: "#10b981", // emerald — 연산에 쓰이는(선택된) expert
  expertIdle: "#64748b", // slate — 선택 안 됐지만 메모리엔 상주하는 expert
  gpuBorder: "#f59e0b", // amber — GPU 경계선
  tp: "#3b82f6", // blue — tensor parallel all-reduce
  ep: "#f43f5e", // rose — expert parallel all-to-all (일반)
  epHot: "#dc2626", // red — 라우팅이 쏠린 목적지
  nvswitch: "#10b981", // emerald — NVSwitch(균일 fabric)
  pcie: "#ef4444", // red — PCIe 병목
};

export const STEPS = [
  {
    label: "선택한 전문가만 계산하지만 가중치는 모두 저장한다",
    body: "토큰마다 계산에 쓰는 전문가는 top-k개뿐이다(sparse).\n어느 전문가를 고를지 미리 모르므로 모든 전문가의 가중치를 메모리에 올려 둔다(dense).",
  },
  {
    label: "TP의 all-reduce는 라우터가 어떤 전문가를 골라도 일어난다",
    body: "텐서 병렬화의 집합 통신은 라우터가 고른 전문가와 무관하다.\n실제 전송량은 텐서 병렬도와 집합 통신 알고리즘에 따라 달라진다.",
  },
  {
    label: "EP의 dispatch에서 토큰이 한쪽으로 쏠릴 수 있다",
    body: "라우터가 고른 전문가가 있는 GPU로 토큰을 나눠 보낸다. 이 통신은 비대칭 all-to-all이다.\n특정 전문가에 토큰이 몰리면(load imbalance) 그 GPU로 향하는 링크의 전송량이 커진다.",
  },
  {
    label: "EP의 combine에서도 같은 불균형이 나타난다",
    body: "전문가의 계산 결과를 원래 토큰 위치로 돌려보내는 역방향 all-to-all이 combine이다.\n처음 토큰을 보낸 dispatch에서 생긴 불균형이 돌아오는 길에도 남는다.",
  },
  {
    label: "TP와 EP는 전송량을 결정하는 요인이 다르다",
    body: "TP에서는 병렬도와 알고리즘, EP에서는 토큰 수·top-k·배치·부하 균형이 전송량에 영향을 준다.\n구조만 보고 어느 쪽의 전송량이 항상 많다고 단정할 수 없다.",
  },
  {
    label: "PCIe 전용 구성에서 드러나는 병목",
    body: "고대역폭 망이 균일하면 쏠림의 영향이 줄 수 있다.\nPCIe 전용 GPU 간에 P2P가 안 돼 호스트를 거치면 특정 rank의 p95·p99 지연이 늘 수 있다.",
  },
];
