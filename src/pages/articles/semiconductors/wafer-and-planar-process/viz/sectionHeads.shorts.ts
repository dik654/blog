import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 절마다 그 절의 흐름을 본문보다 먼저 보인다. 치수는 모두 글의 가정이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });

/* 1. 열 곳과 덮을 곳 */
export const EL_WAFER_OVERVIEW: ShortExplainerSpec = {
  id: "el-wfr-over",
  tag: "1절 문제",
  question: "왜 일부만 열까?",
  scenes: [
    {
      label: "전부",
      title: "전부 바꾸면 영역이 하나뿐이다",
      subtitle: "같은 종류의 실리콘",
      diagram: { nodes: [N("all", "전부 바꾸기", "한 종류", 0, 0), N("bad", "영역 하나", "소자 불가", 1, 0, "warn")], edges: [E("all", "bad")], marks: [{ x: 144, y: 108, text: "같은 실리콘" }], highlight: ["bad"] },
      takeaway: "**전부 바꾸기**로는 서로 다른 영역이 안 생긴다",
      narration: "전부 바꾸기를 하면 영역 하나만 남아 한 소자에 필요한 서로 다른 영역을 만들 수 없다.",
      mentions: ["전부 바꾸기", "영역 하나"],
    },
    {
      label: "선택",
      title: "필요한 곳만 열어 원자를 넣는다",
      subtitle: "나머지는 덮어 둔다",
      diagram: { nodes: [N("all", "전부 바꾸기", "한 종류", 0, 0, "muted"), N("bad", "영역 하나", "소자 불가", 1, 0, "muted"), N("open", "창 열기", "원자 입구", 0, 1, "accent"), N("cover", "덮개", "나머지", 1, 1, "store")], edges: [E("all", "bad")], highlight: ["open", "cover"] },
      takeaway: "**창 열기**와 **덮개**로 바뀔 곳을 고른다",
      narration: "창 열기로 원자를 넣을 곳만 드러내고 덮개로 나머지를 가린다.",
      mentions: ["창 열기", "덮개"],
    },
    {
      label: "벗기면",
      title: "덮개를 다 걷으면 경계가 드러난다",
      subtitle: "보호가 사라진다",
      diagram: { nodes: [N("open", "창 열기", "원자 입구", 0, 1), N("cover", "덮개", "모두 제거", 1, 1, "warn"), N("edge", "접합 경계", "드러남", 1, 2, "warn")], edges: [E("cover", "edge")], highlight: ["edge"] },
      takeaway: "**덮개**를 다 벗기면 **접합 경계**가 드러난다",
      narration: "원자를 넣은 뒤 덮개를 모두 벗기면 보호해야 할 접합 경계가 그대로 드러난다.",
      mentions: ["덮개", "접합 경계"],
    },
  ],
};

/* 3. 가상 치수 */
export const EL_WAFER_CASE: ShortExplainerSpec = {
  id: "el-wfr-case",
  tag: "3절 가정 치수",
  question: "치수는 얼마로 잡나?",
  scenes: [
    {
      label: "첫 창",
      title: "n형 위에 100 µm 창을 낸다",
      subtitle: "치수는 모두 가정",
      diagram: { nodes: [N("si", "n형 실리콘", "막으로 덮음", 0, 0), N("w1", "첫 창", "100 µm", 1, 0, "accent")], edges: [E("si", "w1")], marks: [{ x: 144, y: 108, text: "치수는 모두 가정" }], highlight: ["w1"] },
      takeaway: "(가정) **첫 창**의 폭은 **100 µm**다",
      narration: "n형 실리콘을 덮은 막에 폭 100 µm의 첫 창을 낸다.",
      mentions: ["n형 실리콘", "첫 창", "100 µm"],
    },
    {
      label: "퍼짐",
      title: "양쪽 2 µm씩 더해 104 µm",
      subtitle: "원자를 넣고 가열",
      diagram: { nodes: [N("si", "n형 실리콘", "막으로 덮음", 0, 0), N("w1", "첫 창", "100 µm", 1, 0), N("p", "p형 폭", "104 µm", 1, 1, "accent")], edges: [E("si", "w1"), E("w1", "p")], highlight: ["p"] },
      takeaway: "**p형 폭**은 양쪽 2 µm를 더한 **104 µm**다",
      narration: "원자가 양쪽으로 2 µm씩 퍼진다고 두면 표면의 p형 폭은 104 µm가 된다.",
      mentions: ["p형 폭", "104 µm"],
    },
    {
      label: "전극 창",
      title: "가운데 80 µm, 양쪽에 12 µm",
      subtitle: "전극이 닿을 자리",
      diagram: { nodes: [N("si", "n형 실리콘", "막으로 덮음", 0, 0), N("w1", "첫 창", "100 µm", 1, 0), N("p", "p형 폭", "104 µm", 1, 1), N("w2", "전극 창", "80 µm", 0, 1, "accent"), N("gap", "남는 거리", "12 µm씩", 0, 2, "accent")], edges: [E("si", "w1"), E("w1", "p"), E("p", "w2"), E("w2", "gap")], highlight: ["w2", "gap"] },
      takeaway: "**전극 창** 끝에서 경계까지 **12 µm씩** 남는다",
      narration: "p형 영역 가운데에 80 µm의 전극 창을 내면 남는 거리는 양쪽에 12 µm씩이다.",
      mentions: ["전극 창", "80 µm", "남는 거리", "12 µm씩"],
    },
  ],
};

/* 5. 다시 덮는 이유 */
export const EL_WAFER_WHY: ShortExplainerSpec = {
  id: "el-wfr-why",
  tag: "5절 이유",
  question: "왜 막을 남길까?",
  scenes: [
    {
      label: "두 실패",
      title: "다 열어도, 다 덮어도 안 된다",
      subtitle: "면을 골라 연다",
      diagram: { nodes: [N("open", "전부 열기", "선택 불가", 0, 0, "warn"), N("shut", "전부 덮기", "접촉 불가", 1, 0, "warn")], marks: [{ x: 144, y: 108, text: "면을 골라 연다" }], highlight: ["open", "shut"] },
      takeaway: "**전부 열기**도 **전부 덮기**도 답이 아니다",
      narration: "전부 열기를 하면 작은 영역만 고를 수 없고, 전부 덮기를 하면 전극이 닿지 못한다.",
      mentions: ["전부 열기", "전부 덮기"],
    },
    {
      label: "옆확산",
      title: "원자는 옆으로도 퍼진다",
      subtitle: "경계가 막 아래로",
      diagram: { nodes: [N("open", "전부 열기", "선택 불가", 0, 0, "muted"), N("shut", "전부 덮기", "접촉 불가", 1, 0, "muted"), N("side", "옆 퍼짐", "창 밖까지", 0, 1, "accent"), N("edge", "접합 경계", "막 아래", 1, 1)], edges: [E("side", "edge")], highlight: ["side"] },
      takeaway: "**옆 퍼짐** 때문에 **접합 경계**가 막 아래에 닿는다",
      narration: "옆 퍼짐으로 접합 경계가 처음 덮여 있던 막 아래에 닿을 수 있다.",
      mentions: ["옆 퍼짐", "접합 경계"],
    },
    {
      label: "두 역할",
      title: "입구를 좁힌 막이 경계를 지킨다",
      subtitle: "그래서 남긴다",
      diagram: { nodes: [N("side", "옆 퍼짐", "창 밖까지", 0, 1), N("edge", "접합 경계", "막 아래", 1, 1), N("film", "같은 막", "입구와 보호", 1, 2, "store")], edges: [E("side", "edge"), E("film", "edge")], highlight: ["film"] },
      takeaway: "**같은 막**이 입구를 정하고 **접합 경계**를 보호한다",
      narration: "같은 막이 처음에는 입구를 제한하고 나중에는 접합 경계를 보호한다.",
      mentions: ["같은 막", "접합 경계"],
    },
  ],
};

/* 6. 이름과 역할 */
export const EL_WAFER_WAFER: ShortExplainerSpec = {
  id: "el-wfr-name",
  tag: "6절 이름",
  question: "무엇이 어떤 일을 하나?",
  scenes: [
    {
      label: "웨이퍼",
      title: "얇은 조각에 같은 창을 반복한다",
      subtitle: "여러 소자를 한꺼번에",
      diagram: { nodes: [N("waf", "웨이퍼", "넓고 얇음", 0, 0, "accent"), N("rep", "반복 창", "여러 위치", 1, 0)], edges: [E("waf", "rep")], marks: [{ x: 144, y: 108, text: "여러 위치에 반복" }], highlight: ["waf"] },
      takeaway: "**웨이퍼** 한 장에서 **반복 창**을 함께 가공한다",
      narration: "웨이퍼에 산화막을 덮고 반복 창을 내면 여러 위치를 한꺼번에 가공한다.",
      mentions: ["웨이퍼", "반복 창"],
    },
    {
      label: "경계",
      title: "절단선과 p-n 접합은 다른 경계다",
      subtitle: "섞지 않는다",
      diagram: { nodes: [N("waf", "웨이퍼", "넓고 얇음", 0, 0), N("rep", "반복 창", "여러 위치", 1, 0), N("cut", "절단선", "소자 분리", 0, 1), N("pn", "p-n 접합", "도핑 경계", 1, 1, "accent")], edges: [E("waf", "rep")], highlight: ["cut", "pn"] },
      takeaway: "보호할 면은 **절단선**이 아니라 **p-n 접합** 쪽이다",
      narration: "절단선은 개별 소자를 나누는 경계이고, p-n 접합은 도핑이 다른 영역 사이의 경계다.",
      mentions: ["절단선", "p-n 접합"],
    },
    {
      label: "막·창",
      title: "산화막은 마스크, 연 자리는 접촉 창",
      subtitle: "원자를 막고 전극을 댄다",
      diagram: { nodes: [N("cut", "절단선", "소자 분리", 0, 1, "muted"), N("pn", "p-n 접합", "도핑 경계", 1, 1), N("mask", "마스크", "산화막", 0, 2, "store"), N("con", "접촉 창", "전극 자리", 1, 2, "accent")], edges: [E("mask", "con")], highlight: ["mask", "con"] },
      takeaway: "**마스크**는 범위를 고르고 **접촉 창**은 전극을 받는다",
      narration: "불순물을 막아 가공 범위를 고르는 막이 마스크, 전극이 닿게 연 자리가 접촉 창이다.",
      mentions: ["마스크", "접촉 창"],
    },
  ],
};

/* 8. 접촉 창과 남는 거리 */
export const EL_WAFER_PROTECT: ShortExplainerSpec = {
  id: "el-wfr-prot",
  tag: "8절 남는 거리",
  question: "접촉 창은 얼마나 열까?",
  scenes: [
    {
      label: "새 막",
      title: "확산 중 열린 면에도 막이 생긴다",
      subtitle: "다 벗기면 접합이 드러난다",
      diagram: { nodes: [N("p", "p형 표면", "104 µm", 0, 0), N("film", "새 산화막", "접합 덮음", 1, 0, "store")], edges: [E("film", "p")], marks: [{ x: 144, y: 108, text: "확산을 마친 단면" }], highlight: ["film"] },
      takeaway: "**새 산화막**은 접합 위에 남겨 둔다",
      narration: "p형 확산 동안 생긴 새 산화막을 p형 표면 위에서 모두 벗기면 접합이 드러난다.",
      mentions: ["새 산화막", "p형 표면"],
    },
    {
      label: "접촉",
      title: "전극 자리만 80 µm 다시 연다",
      subtitle: "금속은 p형에 닿는다",
      diagram: { nodes: [N("p", "p형 표면", "104 µm", 0, 0), N("film", "새 산화막", "접합 덮음", 1, 0, "store"), N("con", "접촉 창", "80 µm", 0, 1, "accent"), N("metal", "금속 접촉", "p형에 연결", 1, 1)], edges: [E("film", "p"), E("con", "metal")], highlight: ["con"] },
      takeaway: "**접촉 창** 아래에만 **금속 접촉**을 만든다",
      narration: "필요한 곳에만 80 µm 접촉 창을 다시 내고 그 아래 p형에 금속 접촉을 만든다.",
      mentions: ["접촉 창", "80 µm", "금속 접촉"],
    },
    {
      label: "거리",
      title: "(104−80)/2 = 12 µm",
      subtitle: "가운데 정렬의 값",
      diagram: { nodes: [N("p", "p형 표면", "104 µm", 0, 0), N("con", "접촉 창", "80 µm", 0, 1), N("metal", "금속 접촉", "p형에 연결", 1, 1), N("gap", "남는 거리", "12 µm씩", 0, 2, "accent"), N("off", "치우치면", "줄어든다", 1, 2, "warn")], edges: [E("con", "metal"), E("con", "gap"), E("gap", "off")], highlight: ["gap"] },
      takeaway: "**남는 거리** 12 µm는 명목값이고 합격 보증이 아니다",
      narration: "남는 거리는 12 µm씩이다. 마스크 정렬이 치우치면 실제 최솟값은 줄어든다.",
      mentions: ["남는 거리", "치우치면"],
    },
  ],
};

/* 9. 원문 */
export const EL_WAFER_SOURCE: ShortExplainerSpec = {
  id: "el-wfr-src",
  tag: "9절 원문",
  question: "원문은 뭘 남기라 했나?",
  scenes: [
    {
      label: "청구항",
      title: "새 창을 열되 덮개는 영구히 남긴다",
      subtitle: "PDF 5쪽, 인쇄 열 7",
      diagram: { nodes: [N("claim", "청구항 1(e)", "원문 문장", 0, 0, "accent"), N("coat", "접합 덮개", "영구 보존", 1, 0, "store")], edges: [E("claim", "coat")], marks: [{ x: 144, y: 108, text: "원본 PDF 5쪽" }], highlight: ["claim"] },
      takeaway: "**청구항 1(e)**가 지키는 대상은 **접합 덮개**다",
      narration: "청구항 1(e)는 새 창을 열면서 p-n 접합을 덮은 부분, 곧 접합 덮개를 영구히 남기라고 적는다.",
      mentions: ["청구항 1(e)", "접합 덮개"],
    },
    {
      label: "좌표",
      title: "p형은 ±52 µm, 창은 ±40 µm",
      subtitle: "가상 단면에 대 보기",
      diagram: { nodes: [N("claim", "청구항 1(e)", "원문 문장", 0, 0), N("coat", "접합 덮개", "영구 보존", 1, 0, "store"), N("p", "p형 표면", "좌우 52 µm", 0, 1, "accent"), N("win", "전극 창", "좌우 40 µm", 1, 1, "accent")], edges: [E("claim", "coat")], highlight: ["p", "win"] },
      takeaway: "**p형 표면** 끝과 **전극 창** 끝 사이에 막이 남는다",
      narration: "p형 표면은 가운데에서 좌우 52 µm, 전극 창은 좌우 40 µm까지다.",
      mentions: ["p형 표면", "52 µm", "전극 창", "40 µm"],
    },
    {
      label: "뺄셈",
      title: "52−40 = 12 µm는 본문 값이다",
      subtitle: "특허의 보증이 아니다",
      diagram: { nodes: [N("coat", "접합 덮개", "영구 보존", 1, 0, "store"), N("p", "p형 표면", "좌우 52 µm", 0, 1), N("win", "전극 창", "좌우 40 µm", 1, 1), N("gap", "남는 구간", "12 µm", 0, 2, "accent")], edges: [E("p", "gap")], highlight: ["gap"] },
      takeaway: "**남는 구간** 12 µm는 본문 기하에서 나온 값이다",
      narration: "52−40=12 µm의 남는 구간은 본문의 기하에서 얻은 값이며 특허가 보증한 안전 거리가 아니다.",
      mentions: ["남는 구간", "12 µm"],
    },
  ],
};

/* 11. 적용 범위 */
export const EL_WAFER_LIMITS: ShortExplainerSpec = {
  id: "el-wfr-lim",
  tag: "11절 범위",
  question: "어디까지 말할 수 있나?",
  scenes: [
    {
      label: "대상",
      title: "확산 다이오드와 양극성 트랜지스터",
      subtitle: "특허가 다룬 소자",
      diagram: { nodes: [N("pat", "Hoerni 특허", "확산 공정", 0, 0, "accent"), N("own", "확산 소자", "보호와 접촉", 1, 0)], edges: [E("pat", "own")], marks: [{ x: 144, y: 108, text: "1959년 출원" }], highlight: ["own"] },
      takeaway: "**Hoerni 특허**의 범위는 **확산 소자**다",
      narration: "Hoerni 특허는 주로 확산 소자의 산화막 보호와 접촉을 다룬다.",
      mentions: ["Hoerni 특허", "확산 소자"],
    },
    {
      label: "밖",
      title: "현대 공정 순서로 바꿔 말할 수 없다",
      subtitle: "게이트·이온 주입·노광",
      diagram: { nodes: [N("pat", "Hoerni 특허", "확산 공정", 0, 0), N("own", "확산 소자", "보호와 접촉", 1, 0), N("new", "현대 공정", "따로 확인", 0, 1, "warn")], edges: [E("pat", "own"), E("pat", "new")], highlight: ["new"] },
      takeaway: "**현대 공정**은 이 특허 하나로 설명하지 못한다",
      narration: "MOSFET 게이트 절연막, 다층 배선, 이온 주입, 미세 노광 같은 현대 공정은 따로 확인해야 한다.",
      mentions: ["현대 공정"],
    },
    {
      label: "조건",
      title: "갈륨에는 산화막 마스크에 한계가 있다",
      subtitle: "PDF 4쪽, 인쇄 열 6",
      diagram: { nodes: [N("pat", "Hoerni 특허", "확산 공정", 0, 0), N("own", "확산 소자", "보호와 접촉", 1, 0), N("new", "현대 공정", "따로 확인", 0, 1, "muted"), N("ga", "갈륨", "막 한계", 1, 1, "warn"), N("chk", "조합 확인", "불순물·막·열", 1, 2, "accent")], edges: [E("pat", "own"), E("pat", "new"), E("ga", "chk")], highlight: ["chk"] },
      takeaway: "산화막 차단은 **조합 확인**이 조건이다",
      narration: "원문은 갈륨을 쓸 때의 한계를 따로 경고하므로 불순물·막·열처리의 조합 확인이 필요하다.",
      mentions: ["갈륨", "조합 확인"],
    },
  ],
};
