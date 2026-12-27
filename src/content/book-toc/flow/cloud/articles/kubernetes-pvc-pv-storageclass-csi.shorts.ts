// 장면 1 overview, 2 black-box, 3 small-case, 4 names, 5 wffc, 6 csi-path,
// 장면 7 controller-source, 8 node-failure, 9 reclaim-protection, 10 boundary, 11 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-pvc-pv-storageclass-csi. 장 흐름의 "저장 볼륨" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 Pod 하나(C0·R0)이고, 그 Pod의 PVC 20Gi가 Node에 마운트된 디스크가 된다.
 * 숫자(20Gi, 8Gi, 6분, 10분)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_k8s-run-and-change_contract.md
 */
const ZOOM = { path: ["Kubernetes", "상태와 교체", "저장 볼륨"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const POD = (role: string, tone: Tone = "accent") => N("pod", "Pod 하나", role, C[0], R[0], tone);
const PVC = (role: string, tone: Tone = "base") => N("pvc", "PVC 20Gi", role, C[1], R[0], tone);
const CTRL = (label: string, role: string, tone: Tone = "base") => N("ctrl", label, role, C[0], R[1], tone);
const PV = (role: string, tone: Tone = "base") => N("pv", "PV", role, C[1], R[1], tone);
const NODE = (role: string, tone: Tone = "base") => N("node", "Node", role, C[0], R[2], tone);
const DISK = (role: string, tone: Tone = "store") => N("disk", "디스크", role, C[1], R[2], tone);
const DIR = (role: string, tone: Tone = "base") => N("dir", "Pod 폴더", role, C[0], R[3], tone);
const ADC = (role: string, tone: Tone = "base") => N("adc", "A/D 담당", role, C[1], R[3], tone);

const ASK: ShortEdge = { from: "pod", to: "pvc" };
const BIND: ShortEdge = { from: "pvc", to: "pv" };
const POINT: ShortEdge = { from: "pv", to: "disk" };
const PICK: ShortEdge = { from: "ctrl", to: "node" };
const ATTACH: ShortEdge = { from: "disk", to: "node" };
const MOUNT: ShortEdge = { from: "node", to: "dir" };
const DETACH: ShortEdge = { from: "adc", to: "disk", dashed: true };
const BASIC: readonly ShortEdge[] = [ASK, BIND, POINT];
const FULL: readonly ShortEdge[] = [...BASIC, PICK, ATTACH, MOUNT];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const data = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8s-pvc",
  tag: "저장 볼륨",
  question: "PVC는 언제 디스크가 되나?",
  scenes: [
    {
      label: "사건",
      title: "PVC는 Bound인데 Pod가 기다린다",
      subtitle: "1절 · 두 번의 사건",
      diagram: {
        nodes: [POD("Pending", "warn"), PVC("Bound"), DISK("존 a에 생김")],
        edges: [ASK],
        pulses: [ask("pod", "pvc")],
        zoom: ZOOM,
        highlight: ["pod", "pvc"],
      },
      takeaway: "**PVC 20Gi**가 Bound여도 **Pod 하나**는 디스크를 기다린다",
      narration: "(가정) Pod 하나를 위해 만든 PVC 20Gi는 몇 초 만에 Bound가 됐지만 Pod는 Pending에 멈췄다. 몇 주 뒤에는 노드가 죽어 새 Pod가 10분 넘게 기다렸다.",
      mentions: ["Pod 하나", "PVC 20Gi"],
    },
    {
      label: "담당",
      title: "바깥에서 보면 담당자가 차례로 바뀐다",
      subtitle: "2절 · 다섯 칸",
      diagram: {
        nodes: [POD("볼륨 요구"), PVC("청구서"), CTRL("담당자", "다섯 칸", "accent"), PV("1:1로 묶음", "accent"), DISK("실제 저장")],
        edges: BASIC,
        pulses: [ask("pvc", "pv")],
        zoom: ZOOM,
        highlight: ["ctrl", "pv"],
      },
      takeaway: "**담당자**마다 증거를 남기는 곳이 다르다",
      narration: "PV를 묶고, 붙이고, 마운트하고, 지우는 담당자가 다르다. 그래서 증거도 PVC 이벤트, VolumeAttachment, Pod 이벤트, kubelet 로그로 갈린다.",
      mentions: ["담당자", "PV"],
    },
    {
      label: "존",
      title: "먼저 만든 디스크가 Pod의 자리를 묶는다",
      subtitle: "3절 · Immediate",
      diagram: {
        nodes: [POD("8Gi 요청"), PVC("Immediate"), CTRL("담당자", "Pod를 모름"), PV("존 a 고정"), NODE("존 c에 여유", "accent"), DISK("존 a", "warn")],
        edges: [...BASIC, { from: "disk", to: "node", dashed: true, dir: "none" }],
        marks: [{ x: 144, y: 235, text: "존이 어긋남", tone: "warn", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["node", "disk"],
      },
      takeaway: "존 a의 **디스크**는 존 c의 **Node**로 갈 수 없다",
      narration: "PVC가 Immediate면 Pod 조건을 모른 채 디스크가 존 a에 생긴다. 메모리 8Gi가 남은 Node는 존 c에만 있어 Pod는 갈 곳이 없다.",
      mentions: ["디스크", "Node", "8Gi"],
    },
    {
      label: "이름",
      title: "PVC와 PV는 서로를 가리키는 두 포인터다",
      subtitle: "4절 · 바인딩과 접근 모드",
      diagram: {
        nodes: [POD("Pod 여럿 가능"), PVC("volumeName", "accent"), CTRL("담당자", "두 번 저장"), PV("claimRef", "accent"), NODE("RWO의 단위"), DISK("실제 저장")],
        edges: [ASK, { ...BIND, dir: "both" }, POINT, { from: "disk", to: "node", dir: "none" }],
        zoom: ZOOM,
        highlight: ["pvc", "pv"],
      },
      takeaway: "**claimRef**와 **volumeName**이 서로를 가리키면 Bound다",
      narration: "PV의 claimRef와 PVC의 volumeName을 두 번에 나눠 저장한다. 접근 모드 RWO는 Pod가 아니라 Node 하나를 단위로 센다.",
      mentions: ["claimRef", "volumeName", "RWO"],
    },
    {
      label: "순서",
      title: "Pod의 자리를 먼저 고르고 디스크를 만든다",
      subtitle: "5절 · WaitForFirstConsumer",
      diagram: {
        nodes: [POD("먼저 스케줄", "accent"), PVC("Pod를 기다림"), CTRL("스케줄러", "노드를 적음", "accent"), PV("아직 없음", "muted"), NODE("selected-node"), DISK("같은 존에")],
        edges: [ASK, PICK],
        pulses: [ask("ctrl", "node")],
        zoom: ZOOM,
        highlight: ["ctrl", "node"],
      },
      takeaway: "**스케줄러**가 노드를 적은 뒤에 **디스크**가 생긴다",
      narration: "WaitForFirstConsumer면 PVC는 Pod를 기다린다. 스케줄러가 노드를 골라 selected-node를 적으면 그 존에 디스크가 만들어진다.",
      mentions: ["스케줄러", "selected-node", "디스크"],
    },
    {
      label: "CSI",
      title: "붙이고, 한 번 마운트하고, Pod마다 묶는다",
      subtitle: "6절 · CSI 호출",
      diagram: {
        nodes: [POD("파일 쓰기"), PVC("Bound"), CTRL("스케줄러", "노드 선택"), PV("묶임"), NODE("NodeStage", "accent"), DISK("attach"), DIR("bind mount", "accent")],
        edges: FULL,
        pulses: [data("disk", "node"), { ...data("node", "dir"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["node", "dir"],
      },
      takeaway: "**attach** 뒤 **NodeStage**, 그다음 Pod마다 **bind mount**",
      narration: "디스크를 Node에 attach한 뒤 NodeStage로 한 번 마운트한다. NodePublish가 Pod 폴더에 bind mount해야 컨테이너가 파일을 쓴다.",
      mentions: ["attach", "NodeStage", "bind mount"],
    },
    {
      label: "원문",
      title: "원문은 PV를 찾고 네 번 저장한다",
      subtitle: "7절 · pv_controller.go",
      diagram: {
        nodes: [POD("파일 쓰기"), PVC("Pending→Bound", "accent"), CTRL("PV 담당", "332행부터", "accent"), PV("Available?"), NODE("NodeStage"), DISK("없으면 생성"), DIR("bind mount")],
        edges: [...FULL, { from: "ctrl", to: "pv" }],
        pulses: [ask("ctrl", "pv")],
        zoom: ZOOM,
        highlight: ["ctrl", "pvc"],
      },
      takeaway: "**PV 담당**은 찾고, 없으면 기다리거나 만든다",
      narration: "PV 담당은 맞는 PV를 찾고, 없으면 기다리거나 만든다. 찾으면 네 번 저장해 PVC를 Bound로 바꾼다.",
      mentions: ["PV 담당", "Bound"],
    },
    {
      label: "장애",
      title: "죽은 노드의 디스크는 6분을 더 기다린다",
      subtitle: "8절 · Multi-Attach",
      diagram: {
        nodes: [POD("새 노드에 생김"), PVC("Bound"), CTRL("스케줄러", "다른 노드 선택"), PV("같은 PV"), NODE("Unknown", "warn"), DISK("아직 붙음", "warn"), DIR("옛 mount"), ADC("6분 대기", "accent")],
        edges: [...FULL, DETACH],
        pulses: [ask("adc", "disk")],
        zoom: ZOOM,
        highlight: ["adc", "node"],
      },
      takeaway: "**A/D 담당**은 unhealthy와 **6분**이 모두 참일 때 뗀다",
      narration: "Node가 Unknown이 되어도 마지막 보고는 마운트 중이다. A/D 담당은 노드가 unhealthy이고 6분이 지나야 강제로 뗀다.",
      mentions: ["A/D 담당", "6분", "Unknown"],
    },
    {
      label: "삭제",
      title: "PVC를 지운 뒤는 reclaimPolicy가 정한다",
      subtitle: "9절 · Retain과 Delete",
      diagram: {
        nodes: [POD("먼저 사라짐", "muted"), PVC("삭제"), CTRL("PV 담당", "회수 실행"), PV("Released", "accent"), NODE("detach 뒤"), DISK("Retain·Delete", "accent"), DIR("unmount", "muted"), ADC("분리 완료", "muted")],
        edges: [...FULL, DETACH],
        pulses: [ask("ctrl", "node")],
        zoom: ZOOM,
        highlight: ["pv", "disk"],
      },
      takeaway: "**Released** 뒤 Retain은 남기고 Delete는 지운다",
      narration: "PVC를 지우면 PV는 Released가 된다. 손으로 만든 PV는 기본이 Retain이라 디스크가 남고, 동적 PV는 기본이 Delete다.",
      mentions: ["Released", "Retain", "Delete"],
    },
    {
      label: "한계",
      title: "Bound는 데이터의 안전을 말하지 않는다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [POD("중복 쓰기 주의"), PVC("Bound≠복구", "warn"), CTRL("담당자", "객체만 확인"), PV("연결만 뜻함"), NODE("쓰기 확인 못 함"), DISK("백업은 별도", "accent"), DIR("같은 노드 공유"), ADC("RWO≠Pod 1개")],
        edges: [...FULL, DETACH],
        zoom: ZOOM,
        highlight: ["pvc", "disk"],
      },
      takeaway: "**Bound**는 연결일 뿐 복구도 단독 쓰기도 아니다",
      narration: "PVC의 Bound는 객체끼리 연결됐다는 뜻이다. 디스크의 건강과 백업, 옛 노드의 쓰기가 멈췄는지는 따로 확인해야 한다.",
      mentions: ["Bound", "백업"],
    },
    {
      label: "다음",
      title: "조건 하나를 바꾸면 어디서 멈출까",
      subtitle: "11절 · 예상해 보기",
      diagram: {
        nodes: [POD("nodeName 지정?"), PVC("어떤 상태?"), CTRL("스케줄러", "건너뛰면?", "accent"), PV("Released?"), NODE("살아 있다면?", "accent"), DISK("남을까?"), DIR("Pod 2개라면?"), ADC("6분 뒤?")],
        edges: [...FULL, DETACH],
        zoom: ZOOM,
        highlight: ["ctrl", "node"],
      },
      takeaway: "**nodeName 지정**과 살아 있는 노드의 경우를 예상해 본다",
      narration: "nodeName 지정으로 스케줄러를 건너뛰면 어떻게 될까. 옛 노드가 살아 있는데 Pod가 둘이라면 6분 뒤에는 어떻게 될까.",
      mentions: ["nodeName 지정", "스케줄러", "6분 뒤"],
    },
  ],
};
