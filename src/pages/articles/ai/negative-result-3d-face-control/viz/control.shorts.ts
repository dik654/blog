import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(파이프라인) → winding-bug(메쉬·법선) → shape-survival(전달률) → seed-control(대조군) → broken-not-different(검출) → negative-gate(기록).
 * 사례: "3D 메쉬로 얼굴형을 정하고 모델이 사진으로 바꾸게 한다". 숫자는 쓰지 않는다.
 * 요청·제어(분홍 원)와 실제 값(하늘색 네모)을 나눠 그린다.
 */

const MESH = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "mesh", label: "3D 메쉬", role, x: C[0], y: R[0], tone });
const RAST = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "rast", label: "래스터라이저", role, x: C[1], y: R[0], tone });
const MAP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "map", label: "깊이 맵", role, x: C[0], y: R[1], tone });
const MODEL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "model", label: "확산 모델", role, x: C[1], y: R[1], tone });
const IMG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "img", label: "결과 이미지", role, x: C[0], y: R[2], tone });
const JUDGE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "judge", label: "판정", role, x: C[1], y: R[2], tone });

export const FACE_CONTROL_SHORT: ShortExplainerSpec = {
  id: "face-control-checks",
  tag: "생성 모델 · 제어 신호 점검",
  question: "3D 메쉬로 정한 얼굴형이 결과까지 전해졌는지 어떻게 확인할까?",
  scenes: [
    {
      label: "메쉬",
      title: "메쉬의 면이 카메라를 향하는지 먼저 봅니다",
      subtitle: "감김 순서가 뒤집히면 뒷면이 그려집니다",
      diagram: {
        nodes: [MESH("면 법선 방향", "accent"), RAST("앞면만 남김"), MAP("카메라 쪽 깊이")],
        edges: [{ from: "mesh", to: "rast" }, { from: "rast", to: "map" }],
        pulses: [{ from: "mesh", to: "rast", kind: "payload" }],
        highlight: ["mesh"],
      },
      takeaway: "**3D 메쉬**의 법선이 카메라를 향한 면을 셉니다",
      narration: "래스터라이저는 감김 순서로 앞면을 정하므로 순서가 뒤집히면 안쪽 면이 그려집니다. 카메라를 향한 면의 수를 세면 눈으로 보기 전에 알 수 있습니다.",
      mentions: ["3D 메쉬", "래스터라이저"],
    },
    {
      label: "제어",
      title: "깊이 맵이 확산 모델에 조건으로 들어갑니다",
      subtitle: "세기를 올릴수록 맵을 더 따릅니다",
      diagram: {
        nodes: [MESH("확인함", "muted"), RAST("깊이 버퍼"), MAP("조건 입력", "accent"), MODEL("맵 + 문장")],
        edges: [{ from: "mesh", to: "rast" }, { from: "rast", to: "map" }, { from: "map", to: "model" }],
        pulses: [{ from: "map", to: "model", kind: "payload" }],
        highlight: ["map"],
      },
      takeaway: "**깊이 맵**은 래스터라이저에서 곧바로 꺼냅니다",
      narration: "깊이를 이미지에서 추정하면 추정기가 또 하나의 의견을 가진 모델이 됩니다. 래스터라이저의 깊이 버퍼를 곧바로 쓰면 신호의 출처가 하나로 남습니다.",
      mentions: ["깊이 맵", "래스터라이저"],
    },
    {
      label: "전달률",
      title: "입력의 형태 차이가 결과에 얼마나 남는지 잽니다",
      subtitle: "같은 지표를 입력과 출력에서 잽니다",
      diagram: {
        nodes: [MESH("형태 N개", "base"), MAP("입력 편차"), MODEL("변환"), IMG("출력 편차", "accent")],
        edges: [{ from: "mesh", to: "map", dir: "none" }, { from: "map", to: "model" }, { from: "model", to: "img" }],
        pulses: [{ from: "model", to: "img", kind: "payload" }],
        highlight: ["img"],
      },
      takeaway: "**결과 이미지**의 편차를 입력 편차로 나눕니다",
      narration: "입력 형태들 사이의 상대 편차와 결과 이미지들 사이의 상대 편차를 같은 지표로 재면 신호가 얼마나 깎였는지가 한 숫자로 나옵니다.",
      mentions: ["결과 이미지"],
    },
    {
      label: "대조군",
      title: "형태는 고정하고 시드만 바꾼 묶음을 둡니다",
      subtitle: "형태를 바꾼 효과가 난수 변동보다 커야 합니다",
      diagram: {
        nodes: [MAP("형태 고정", "muted"), MODEL("시드만 바꿈", "accent"), IMG("대조 묶음"), JUDGE("형태 묶음과 비교")],
        edges: [{ from: "map", to: "model" }, { from: "model", to: "img" }, { from: "img", to: "judge" }],
        pulses: [{ from: "img", to: "judge", kind: "request" }],
        highlight: ["judge"],
      },
      takeaway: "**판정**은 시드만 바꾼 묶음과 같은 지표로 비교합니다",
      narration: "시드만 바꿈 묶음을 대조군으로 두고, 형태를 바꾼 묶음의 변동이 시드만 바꾼 묶음의 변동과 같다면 형태 제어가 아니라 난수의 변동입니다.",
      mentions: ["판정", "시드만 바꿈"],
    },
    {
      label: "검출",
      title: "얼굴이 검출되지 않으면 유사도는 계산되지 않습니다",
      subtitle: "낮은 유사도와 검출 실패는 다른 일입니다",
      diagram: {
        nodes: [MODEL("강한 제어", "warn"), IMG("망가진 이미지", "warn"), JUDGE("검출 성공률 먼저", "accent")],
        edges: [{ from: "model", to: "img" }, { from: "img", to: "judge" }],
        pulses: [{ from: "img", to: "judge", kind: "payload" }],
        highlight: ["judge"],
      },
      takeaway: "**판정** 전에 검출 성공률을 따로 적습니다",
      narration: "유사도는 얼굴이 검출된 이미지에서만 계산됩니다. 검출 실패를 낮은 유사도로 섞으면 망가진 이미지가 가장 다른 사람으로 읽힙니다.",
      mentions: ["판정", "망가진 이미지"],
    },
    {
      label: "기록",
      title: "점검 결과를 실패한 경로와 함께 남깁니다",
      subtitle: "사전에 적은 합격 기준과 비교합니다",
      diagram: {
        nodes: [MESH("경로 A", "muted"), MODEL("경로 B", "muted"), JUDGE("기준 대비 기록", "accent")],
        edges: [{ from: "mesh", to: "model", dir: "none" }, { from: "model", to: "judge" }],
        pulses: [{ from: "model", to: "judge", kind: "payload" }],
        highlight: ["judge"],
      },
      takeaway: "**판정**은 합격 기준을 먼저 적고 나서 합니다",
      narration: "실험 전에 합격 기준을 적어 두고 경로마다 같은 점검을 돌리면, 실패한 경로도 같은 질문이 다시 나왔을 때 반복하지 않게 해 줍니다.",
      mentions: ["판정"],
    },
  ],
};
