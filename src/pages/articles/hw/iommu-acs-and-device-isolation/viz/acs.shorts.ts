import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: acs(7절). 설명용 가정: 모든 링크 한 방향 50GB/s. 꺼짐 합계 100, 켜짐 각 25(합계 50). */
const AB = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ab", label: "A→B 복사", role, x: C[0], y: R[2], tone: tone ?? "base" });
const CD = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cd", label: "C→D 복사", role, x: C[1], y: R[2], tone: tone ?? "base" });
const SW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sw", label: "스위치", role, x: C[0], y: R[1], tone });
const ROOT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "root", label: "루트", role, x: C[0], y: R[0], tone });
const SUM = (role: string): ShortNode => ({ id: "sum", label: "합계", role, x: C[1], y: R[0], tone: "store" });

export const IOMMU_ACS_SHORT: ShortExplainerSpec = {
  id: "iommu-acs-share",
  tag: "IOMMU와 ACS",
  question: "ACS를 켜면 얼마나 줄까?",
  scenes: [
    {
      label: "꺼짐",
      title: "스위치 안에서 꺾이면 서로 방해하지 않는다",
      subtitle: "링크 50GB/s 가정",
      diagram: { nodes: [ROOT("지나지 않음", "muted"), SW("안에서 꺾음", "accent"), AB("50GB/s"), CD("50GB/s"), SUM("100GB/s")], edges: [{ from: "ab", to: "sw" }], pulses: [{ from: "ab", to: "sw", kind: "payload" }], highlight: ["sum"] },
      takeaway: "ACS가 꺼지면 **합계** 100GB/s다",
      narration: "스위치가 A→B 복사와 C→D 복사를 안에서 꺾어 주면 위쪽 링크를 쓰지 않아 합계가 100GB/s다.",
      mentions: ["스위치", "A→B 복사", "C→D 복사", "합계"],
    },
    {
      label: "올라감",
      title: "켜면 두 복사가 모두 루트까지 올라간다",
      subtitle: "위쪽 링크를 같이 쓴다",
      diagram: { nodes: [ROOT("올라갔다 내려옴", "accent"), SW("ACS 켬", "accent"), AB("50 요구"), CD("50 요구"), SUM("요구 100")], edges: [{ from: "ab", to: "sw" }, { from: "sw", to: "root", label: "용량 50" }], pulses: [{ from: "sw", to: "root", kind: "payload" }], highlight: ["root"] },
      takeaway: "요구 100이 **용량 50**에 몰린다",
      narration: "ACS가 켜지면 두 복사가 모두 루트까지 올라갔다 내려온다. 위쪽 링크의 올라가는 방향은 용량 50인데 요구는 100이다.",
      mentions: ["루트", "용량 50", "요구 100"],
    },
    {
      label: "몫",
      title: "50을 둘이 나눠 각 25씩 받는다",
      subtitle: "합계가 절반으로 준다",
      diagram: { nodes: [ROOT("올라갔다 내려옴"), SW("ACS 켬", "accent"), AB("각 25GB/s", "warn"), CD("각 25GB/s", "warn"), SUM("50GB/s")], edges: [{ from: "ab", to: "sw" }, { from: "sw", to: "root", label: "용량 50" }], highlight: ["ab", "cd"] },
      takeaway: "**합계**가 100에서 50GB/s로 준다",
      narration: "용량 50을 둘이 나누니 A→B 복사와 C→D 복사는 각 25GB/s이고 합계는 50GB/s다. 지연은 계산에 넣지 않았다.",
      mentions: ["합계", "A→B 복사", "C→D 복사"],
    },
  ],
};
