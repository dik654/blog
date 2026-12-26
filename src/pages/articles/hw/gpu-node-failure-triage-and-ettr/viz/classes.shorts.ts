import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, tone });

/** 본문 대응: failure-classes. 세 부류는 이 글이 눈에 띄는 정도로 묶은 것이고 Xid 조치는 NVIDIA 노드 분류 문서의 표다. */
export const FAILURE_CLASSES_SHORT: ShortExplainerSpec = {
  id: "gpu-fail-classes",
  tag: "고장 세 부류",
  question: "이 고장은 눈에 띄는가?",
  scenes: [
    {
      label: "명시적",
      title: "번호나 종료 코드가 남는 고장",
      subtitle: "다루기 가장 쉽고 가장 흔하다",
      diagram: {
        nodes: [row("loud", "명시적 고장", "Xid 번호, 종료 코드", 0, "accent"), row("hang", "멈춤", "오류 없음, 사용률 0", 1, "muted"), row("bad", "조용한 값 오염", "감시기가 못 잡음", 2, "muted")],
        highlight: ["loud"],
      },
      takeaway: "**명시적 고장**은 시스템이 스스로 알아챈다",
      narration: "드라이버가 Xid 번호를 남기거나 프로세스가 종료 코드와 함께 죽으면 명시적 고장이다.",
      mentions: ["명시적 고장", "종료 코드"],
    },
    {
      label: "멈춤",
      title: "한 노드가 서면 나머지도 기다린다",
      subtitle: "오류 없이 GPU 사용률만 0",
      diagram: {
        nodes: [row("loud", "명시적 고장", "Xid 번호, 종료 코드", 0, "muted"), row("hang", "멈춤", "오류 없음, 사용률 0", 1, "warn")],
        highlight: ["hang"],
      },
      takeaway: "**멈춤**은 로그가 아닌 별도 진단으로 가린다",
      narration: "집합 통신 중에 한 노드가 조용히 서면 나머지 127장도 같이 멈춘다. 이 멈춤에는 오류가 남지 않는다.",
      mentions: ["멈춤"],
    },
    {
      label: "값 오염",
      title: "작업은 도는데 값만 틀린다",
      subtitle: "손실 NaN, 데이터 오염",
      diagram: {
        nodes: [row("loud", "명시적 고장", "Xid 번호, 종료 코드", 0, "muted"), row("hang", "멈춤", "오류 없음, 사용률 0", 1, "muted"), row("bad", "조용한 값 오염", "감시기가 못 잡음", 2, "warn")],
        highlight: ["bad"],
      },
      takeaway: "**조용한 값 오염**은 대응 비용이 가장 크다",
      narration: "조용한 값 오염은 멈추지도 죽지도 않아 뒤늦게 결과를 본 뒤에야 알게 된다.",
      mentions: ["조용한 값 오염"],
    },
    {
      label: "Xid 조합",
      title: "Xid는 뒤따르는 번호까지 읽는다",
      subtitle: "NVIDIA 노드 분류 문서의 표",
      diagram: {
        nodes: [row("loud", "Xid 48", "더블비트 ECC 오류", 0, "accent"), row("yes", "63·64가 따라옴", "비우고 일 끝난 뒤 리셋", 1, "base"), row("no", "따라오지 않음", "현장 진단으로 자료 수집", 2, "base")],
        edges: [{ from: "loud", to: "yes" }],
        highlight: ["yes", "no"],
      },
      takeaway: "**Xid 48**의 조치는 뒤에 무엇이 오느냐로 갈린다",
      narration: "Xid 48 뒤에 63·64가 따라오면 노드를 비우고 일이 끝나길 기다려 GPU를 리셋하고, 따라오지 않음이면 현장 진단을 한다.",
      mentions: ["Xid 48", "따라오지 않음"],
    },
  ],
};
