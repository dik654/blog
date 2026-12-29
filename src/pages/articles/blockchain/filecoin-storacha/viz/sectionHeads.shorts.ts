import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const ALL: readonly ShortNode[] = [
  { id: "file", x: C[0], y: R[0], label: "올린 파일", role: "digest d", tone: "accent" },
  { id: "alloc", x: C[1], y: R[1], label: "allocate", role: "자리 예약" },
  { id: "put", x: C[0], y: R[1], label: "put", role: "바이트 전송" },
  { id: "accept", x: C[0], y: R[2], label: "accept", role: "digest·크기" },
  { id: "loc", x: C[1], y: R[2], label: "위치 약속", role: "업로드 완료", tone: "store" },
];
const EDGES = [["file", "alloc"], ["alloc", "put"], ["put", "accept"], ["accept", "loc"]] as const;

function upto(count: number, highlight: string): ShortDiagram {
  const edges = EDGES.slice(0, count - 1).map(([from, to]) => ({ from, to }));
  return {
    nodes: ALL.slice(0, count),
    edges,
    highlight: [highlight],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

export const BLOB_EFFECTS: ShortExplainerSpec = {
  id: "bc114-blob",
  tag: "업로드 접수",
  question: "PUT이 끝나면 완료일까?",
  scenes: [
    {
      label: "예약",
      title: "보내기 전에 자리부터 잡는다",
      subtitle: "digest와 크기를 먼저 알린다.",
      diagram: upto(2, "alloc"),
      takeaway: "**allocate**는 저장할 자리를 마련할 뿐이다.",
      narration: "올린 파일의 digest와 크기를 알리면 allocate가 저장 위치를 마련한다.",
      mentions: ["allocate", "올린 파일"],
    },
    {
      label: "전송",
      title: "예약한 자리로 바이트를 보낸다",
      subtitle: "HTTP PUT으로 옮긴다.",
      diagram: upto(3, "put"),
      takeaway: "**put**이 성공해도 아직 접수 전이다.",
      narration: "put은 bytes를 보내는 작업이다. 보냈다는 신호만으로는 내용이 맞는지 알 수 없다.",
      mentions: ["put"],
    },
    {
      label: "접수",
      title: "받은 내용이 요청과 같은가",
      subtitle: "digest와 크기를 대조한다.",
      diagram: upto(4, "accept"),
      takeaway: "**accept**가 받은 내용을 확인한다.",
      narration: "accept는 받은 내용이 요청한 digest·크기와 맞는지 확인한다.",
      mentions: ["accept"],
    },
    {
      label: "완료",
      title: "어디서 내줄지 약속을 남긴다",
      subtitle: "검색 색인은 그다음 일이다.",
      diagram: upto(5, "loc"),
      takeaway: "**위치 약속**까지 남아야 **업로드 완료**다.",
      narration: "accept가 위치 약속을 만들면 blob 단계가 끝난다. 검색 색인과 Filecoin 단계는 따로 확인한다.",
      mentions: ["위치 약속", "업로드 완료", "accept"],
    },
  ],
};
