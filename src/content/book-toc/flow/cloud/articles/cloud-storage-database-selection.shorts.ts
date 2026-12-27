// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/cloud-storage-database-selection. 장 흐름의 "저장 고르기" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, 그것이 남기는 주문 기록과 상품 사진이 데이터베이스와 객체 저장소로 갈라진 뒤 사본을 얻는다.
 * 숫자(100건, 200KB, 1천 장, 2GB)는 모두 글에 있는 가정 값이다. 계약: .ops-logs/flow_cloud_cloud-run-store-recover_contract.md
 */
const ZOOM = { path: ["Cloud", "실행·저장", "저장 고르기"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const ASK = (label: string, role: string, tone: Tone = "base") => N("ask", label, role, C[1], R[0], tone);
const ORDER = (role: string, tone: Tone = "base") => N("order", "주문 기록", role, C[0], R[1], tone);
const PHOTO = (role: string, tone: Tone = "base") => N("photo", "상품 사진", role, C[1], R[1], tone);
const DB = (role: string, tone: Tone = "store") => N("db", "데이터베이스", role, C[0], R[2], tone);
const OBJ = (role: string, tone: Tone = "store") => N("obj", "객체 저장소", role, C[1], R[2], tone);
const COPY = (role: string, tone: Tone = "base") => N("copy", "복제본", role, C[0], R[3], tone);
const BACK = (role: string, tone: Tone = "base") => N("back", "백업", role, C[1], R[3], tone);

const SPLIT: readonly ShortEdge[] = [
  { from: "order", to: "db" },
  { from: "photo", to: "obj" },
];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cl-storage",
  tag: "2장 저장 고르기",
  question: "성공은 무엇을 약속할까?",
  scenes: [
    {
      label: "증상",
      title: "사진은 성공, 주문 재고는 두 번 줄었다",
      subtitle: "1절 · 증상(가정)",
      diagram: {
        nodes: [REQ("상품과 주문"), ORDER("두 번 반영", "warn"), PHOTO("잘 보임")],
        zoom: ZOOM,
        highlight: ["order"],
      },
      takeaway: "**요청 하나**의 **주문 기록**만 어긋났다",
      narration: "(가정) 요청 하나가 남기는 상품 사진은 잘 보이는데, 재시도된 주문 기록은 두 번 반영됐다.",
      mentions: ["요청 하나", "상품 사진", "주문 기록"],
    },
    {
      label: "네 질문",
      title: "쓰기·보존·찾기·복구를 먼저 묻는다",
      subtitle: "2절 · 네 질문",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("네 질문", "쓰고 되찾기", "accent"), ORDER("덮어쓰나"), PHOTO("덮어쓰나")],
        edges: [{ from: "req", to: "ask" }],
        pulses: [ask("req", "ask")],
        zoom: ZOOM,
        highlight: ["ask"],
      },
      takeaway: "**네 질문**이 저장 요구를 가른다",
      narration: "쓰는 방식, 보존할 거리, 찾는 키, 돌아갈 시점이라는 네 질문을 주문 기록과 상품 사진에 던진다.",
      mentions: ["네 질문", "주문 기록", "상품 사진"],
    },
    {
      label: "크기",
      title: "주문은 200KB, 사진은 2GB다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("네 질문", "쓰고 되찾기"), ORDER("100건 200KB", "accent"), PHOTO("1천 장 2GB", "accent")],
        zoom: ZOOM,
        highlight: ["order", "photo"],
      },
      takeaway: "**주문 기록**과 **상품 사진**은 양도 접근도 다르다",
      narration: "(가정) 주문 100건은 200KB이고 관계를 따라 읽는다. 상품 사진 1천 장은 2GB이고 주소로 통째로 읽는다.",
      mentions: ["주문 기록", "상품 사진", "100건", "1천 장"],
    },
    {
      label: "두 입구",
      title: "주문은 DB로, 사진은 객체 저장소로",
      subtitle: "4절 · 입구",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("네 질문", "쓰고 되찾기"), ORDER("100건 200KB"), PHOTO("1천 장 2GB"), DB("질의·거래", "accent"), OBJ("키로 통째", "accent")],
        edges: SPLIT,
        pulses: [ask("order", "db")],
        zoom: ZOOM,
        highlight: ["db", "obj"],
      },
      takeaway: "**데이터베이스**와 **객체 저장소**로 갈라진다",
      narration: "주문 기록은 질의와 거래를 다루는 데이터베이스로, 상품 사진은 키로 객체 전체를 받는 객체 저장소로 간다.",
      mentions: ["데이터베이스", "객체 저장소", "주문 기록", "상품 사진"],
    },
    {
      label: "사본",
      title: "복제와 백업은 막는 실패가 다르다",
      subtitle: "5절 · 실패",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("네 질문", "쓰고 되찾기"), ORDER("100건 200KB"), PHOTO("1천 장 2GB"), DB("질의·거래"), OBJ("키로 통째"), COPY("지금 상태", "accent"), BACK("과거 시점", "accent")],
        edges: SPLIT,
        zoom: ZOOM,
        highlight: ["copy", "back"],
      },
      takeaway: "**복제본**은 고장, **백업**은 삭제에 대비한다",
      narration: "복제본은 장치 고장 뒤 서비스를 잇고, 백업은 잘못된 삭제 전의 과거 시점으로 돌아가게 한다.",
      mentions: ["복제본", "백업"],
    },
    {
      label: "이름",
      title: "저장 역할에 공급자 이름을 붙인다",
      subtitle: "6절 · 이름",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("네 질문", "쓰고 되찾기"), ORDER("100건 200KB"), PHOTO("1천 장 2GB"), DB("RDS·Aurora", "accent"), OBJ("S3·Blob", "accent"), COPY("지금 상태"), BACK("과거 시점")],
        edges: SPLIT,
        zoom: ZOOM,
        highlight: ["db", "obj"],
      },
      takeaway: "**객체 저장소**는 S3·Blob, **데이터베이스**는 RDS 등",
      narration: "객체 저장소는 S3·Blob Storage, 데이터베이스는 RDS·Aurora나 Azure SQL Database 같은 이름을 갖는다.",
      mentions: ["객체 저장소", "데이터베이스", "S3·Blob", "RDS·Aurora"],
    },
    {
      label: "절차",
      title: "접근 약속을 적고 실패를 가정한다",
      subtitle: "7절 · 선택",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("선택 절차", "약속→후보", "accent"), ORDER("거래 필요"), PHOTO("큰 객체"), DB("후보"), OBJ("후보"), COPY("지금 상태"), BACK("복원 시험")],
        edges: SPLIT,
        pulses: [ask("order", "db"), ask("photo", "obj")],
        zoom: ZOOM,
        highlight: ["ask"],
      },
      takeaway: "**선택 절차**는 복원 시험까지 이어진다",
      narration: "선택 절차는 읽고 쓰는 단위와 질의를 적어 후보를 고른 뒤, 실패마다 복원 시험을 연결한다.",
      mentions: ["선택 절차", "복원 시험"],
    },
    {
      label: "AWS",
      title: "AWS에서는 접근 패턴으로 좁힌다",
      subtitle: "8절 · AWS",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("접근 패턴", "운영 부담", "accent"), ORDER("거래·관계"), PHOTO("전체 읽기"), DB("RDS·Aurora", "accent"), OBJ("S3", "accent"), COPY("지금 상태"), BACK("복원 시험")],
        edges: SPLIT,
        zoom: ZOOM,
        highlight: ["db", "obj"],
      },
      takeaway: "사진은 **S3**, 주문은 **RDS·Aurora**부터",
      narration: "AWS에서는 접근 패턴과 운영 부담을 보고 사진에 S3, 주문에 RDS·Aurora를 우선 비교한다.",
      mentions: ["접근 패턴", "S3", "RDS·Aurora", "운영 부담"],
    },
    {
      label: "Azure",
      title: "Azure에서는 종류와 중복 옵션을 따로",
      subtitle: "9절 · Azure",
      diagram: {
        nodes: [REQ("상품과 주문"), ASK("중복 옵션", "장애 범위", "accent"), ORDER("거래·관계"), PHOTO("전체 읽기"), DB("Azure SQL", "accent"), OBJ("Blob", "accent"), COPY("영역·지역"), BACK("과거 시점")],
        edges: SPLIT,
        zoom: ZOOM,
        highlight: ["ask", "copy"],
      },
      takeaway: "**중복 옵션**은 장애 범위로 따로 고른다",
      narration: "Azure에서는 Blob Storage와 Azure SQL Database를 고른 다음, 중복 옵션을 견딜 장애 범위로 따로 정한다.",
      mentions: ["Blob", "Azure SQL", "중복 옵션", "장애 범위"],
    },
    {
      label: "한계",
      title: "내구성 수치만으로 복구는 모른다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("복구할 요청"), ASK("내구성 수치", "장기 손실", "warn"), ORDER("권한·버그"), PHOTO("정책 오류"), DB("복원 확인"), OBJ("복원 확인"), COPY("같은 삭제", "warn"), BACK("삭제 보호", "accent")],
        edges: SPLIT,
        zoom: ZOOM,
        highlight: ["ask", "back"],
      },
      takeaway: "**삭제 보호**와 복원 확인을 따로 둔다",
      narration: "내구성 수치는 잘못된 권한이나 앱 버그, 보존 정책 오류를 막지 않는다. 그래서 삭제 보호를 두고 복원을 확인한다.",
      mentions: ["내구성 수치", "삭제 보호", "복원 확인"],
    },
  ],
};
