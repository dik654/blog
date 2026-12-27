import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(1권 1부 2장 실행, 저장, 복구) 흐름. 부 층의 이 장 칸을 확대한 것이라 zoom.origin이 그 상자 가운데(222, 99)다.
 * 장면 i ↔ 본문 절: cloud-compute-selection, cloud-storage-database-selection, cloud-reliability-observability-iac (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글의 값이다: 8만6400건·0.2초·피크 초당 100건, 주문 100건 200KB·사진 2GB, 47분·손실 15분·중단 60분(모두 설명용 가정).
 */
const ZOOM = { path: ["Cloud", "1권", "실행·저장"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const A1 = (role = "운영 단위", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "실행 고르기", role, x: C[1], y: R[0], tone });
const A2 = (role = "남길 곳", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "저장 고르기", role, x: C[1], y: R[1], tone });
const A3 = (role = "되돌리기", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a3", label: "관측·복구", role, x: C[0], y: R[1], tone });

export const CLOUD_CHAPTER_CLOUD_RUN_STORE_RECOVER_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-run-store",
  tag: "실행·저장·복구",
  question: "어디서 돌리고 남길까?",
  scenes: [
    {
      label: "도착",
      title: "요청 하나를 돌리고, 남기고, 되살린다",
      subtitle: "실행, 저장, 복구의 순서",
      diagram: {
        nodes: [REQ("실행할 곳은?", "accent"), A1(), A2(), A3()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**는 **실행 고르기**, **저장 고르기**, **관측·복구**를 지난다",
      narration: "경계를 지나 들어온 요청 하나에는 아직 정할 것이 셋 남는다. 실행 고르기에서 코드를 돌릴 단위를 정하고, 저장 고르기에서 결과를 남길 곳을 정한 다음, 관측·복구에서 무너졌을 때 되돌리는 길을 마련한다.",
      mentions: ["요청 하나", "실행 고르기", "저장 고르기", "관측·복구"],
    },
    {
      label: "실행",
      title: "평균 초당 1건이어도 피크에서 무너진다",
      subtitle: "실행 방식은 평균보다 피크가 가른다",
      diagram: {
        nodes: [REQ("실행 단위로"), A1("피크 100건", "accent"), A2(), A3()],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**실행 고르기**는 평균보다 **피크 100건**과 시작 지연을 먼저 본다",
      narration: "하루 8만6400건에 한 건 0.2초인 API는 평균만 보면 초당 1건이지만, 1분 동안 초당 100건이 몰리면 새 실행 단위가 늦게 뜬다(가정). 그래서 실행 고르기는 피크 100건을 받을 수 있는지부터 따지고, 요청 하나의 상태는 실행 자원 밖에 둔다.",
      mentions: ["실행 고르기", "피크 100건", "요청 하나"],
    },
    {
      label: "저장",
      title: "주문 기록과 사진은 성공의 약속이 다르다",
      subtitle: "읽고 쓰는 단위로 저장소를 나눈다",
      diagram: {
        nodes: [REQ("남길 것 둘"), A1(), A2("DB와 객체", "accent"), A3()],
        edges: [{ from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**저장 고르기**는 주문과 사진을 **DB와 객체**로 나눈다",
      narration: "주문 100건은 한 건 2KB라 200KB이고 사진 1천 장은 장당 2MB라 2GB다(가정). 저장 고르기는 함께 확정해야 하는 주문을 데이터베이스에, 통째로 읽는 사진을 객체 저장소에 두어 DB와 객체로 나눈다.",
      mentions: ["저장 고르기", "DB와 객체"],
    },
    {
      label: "복구",
      title: "경보가 초록이어도 주문은 멈출 수 있다",
      subtitle: "허용할 손실과 중단을 먼저 정한다",
      diagram: {
        nodes: [REQ("되살릴 목표"), A1(), A2(), A3("15분·60분", "accent")],
        edges: [{ from: "a2", to: "a3" }],
        pulses: [{ from: "a2", to: "a3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a3"],
      },
      takeaway: "**관측·복구**는 손실과 중단 목표 **15분·60분**에서 거꾸로 설계한다",
      narration: "결제 뒤 주문 확정이 47분 동안 실패해도 CPU 경보는 정상이었다(가정). 그 뒤 정한 목표가 손실 15분, 중단 60분이며, 관측·복구는 이 15분·60분에 맞춰 사용자 신호와 백업 주기, 코드로 다시 만드는 환경을 잇는다.",
      mentions: ["관측·복구", "15분·60분"],
    },
  ],
};
