import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: breaks. 앞 절에서 확인한 문서의 조건을 실패 자리로 모았다.
 */
export const RDMA_FAILURE_SPOTS_SHORT: ShortExplainerSpec = {
  id: "rdma-failure-spots",
  tag: "깨지는 곳",
  question: "어디서 깨질까?",
  scenes: [
    {
      label: "등록",
      title: "가장 흔한 실패는 등록에서 난다",
      subtitle: "한도 초과, 겹친 등록",
      diagram: {
        nodes: [
          { id: "reg", label: "등록", role: "한도 초과", x: C[0], y: R[0], tone: "warn" },
        ],
        marks: [{ x: 144, y: 100, text: "RLIMIT_MEMLOCK 초과", anchor: "middle" }],
        highlight: ["reg"],
      },
      takeaway: "오류는 **등록** 호출에서 나온다",
      narration: "고정할 양이 RLIMIT_MEMLOCK을 넘거나 같은 범위를 겹쳐 두 번 세면 등록이 실패한다.",
      mentions: ["등록", "RLIMIT_MEMLOCK"],
    },
    {
      label: "원격 키",
      title: "키나 범위가 틀리면 상대 NIC가 거절한다",
      subtitle: "연결이 오류 상태",
      diagram: {
        nodes: [
          { id: "reg", label: "등록", role: "성공", x: C[0], y: R[0], tone: "muted" },
          { id: "peer", label: "상대 NIC", role: "거절", x: C[1], y: R[0], tone: "warn" },
          { id: "conn", label: "연결", role: "오류 상태", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "peer", to: "conn" }],
        pulses: [{ from: "peer", to: "conn", kind: "payload" }],
        highlight: ["peer",  "conn"],
      },
      takeaway: "**상대 NIC**의 거절은 연결을 깨뜨린다",
      narration: "원격 키가 틀리거나 등록 범위 밖을 건드리면 상대 NIC가 거절하고 연결이 오류 상태가 된다.",
      mentions: ["상대 NIC", "연결"],
    },
    {
      label: "재사용",
      title: "완료 전에 버퍼를 다시 쓰면 값이 바뀐다",
      subtitle: "완료 큐도 비워야 한다",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "받는 중", x: C[1], y: R[0] },
          { id: "buf", label: "버퍼", role: "일찍 덮어씀", x: C[0], y: R[1], tone: "warn" },
          { id: "cq", label: "완료 큐", role: "넘침", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "buf", to: "peer" }],
        pulses: [{ from: "buf", to: "peer", kind: "payload" }],
        marks: [{ x: 144, y: 250, text: "INLINE이 아닐 때", anchor: "middle" }],
        highlight: ["buf",  "cq"],
      },
      takeaway: "**버퍼**는 완료를 읽은 뒤에 다시 쓴다",
      narration: "INLINE이 아닌데 완료를 읽기 전에 버퍼를 다시 쓰면 바뀐 데이터가 나가고, 완료 큐를 안 비우면 넘친다.",
      mentions: ["버퍼", "완료 큐", "INLINE"],
    },
    {
      label: "받는 쪽",
      title: "마지막 바이트로 도착을 판단하면 틀린다",
      subtitle: "그리고 캡처에 안 보인다",
      diagram: {
        nodes: [
          { id: "peer", label: "상대 NIC", role: "씀", x: C[1], y: R[0] },
          { id: "last", label: "마지막 바이트", role: "믿지 말 것", x: C[1], y: R[2], tone: "warn" },
          { id: "cnt", label: "NIC 카운터", role: "따로 확인", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "peer", to: "last" }],
        pulses: [{ from: "peer", to: "last", kind: "payload" }],
        highlight: ["last",  "cnt"],
      },
      takeaway: "커널을 건너뛴 길은 **NIC 카운터**로 본다",
      narration: "RELAXED_ORDERING 영역의 마지막 바이트를 보고 도착을 판단하면 안 된다. 방화벽과 일반 캡처에 안 보이니 NIC 카운터를 본다.",
      mentions: ["마지막 바이트", "NIC 카운터"],
    },
  ],
};
