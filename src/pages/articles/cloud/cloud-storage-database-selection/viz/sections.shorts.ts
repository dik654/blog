import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 이름의 절 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절에 있는 값이다. #case·#picture·#need는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovReq = N("req", "요청 하나", "상품과 주문", 0, 0, "accent");
const ovPhoto = N("photo", "상품 사진", "잘 보임", 1, 0, "store");
const ovOrder = N("order", "주문 기록", "두 번 반영", 0, 1, "warn");
export const CSTORE_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "cstore-symptom",
  tag: "1절 증상",
  question: "무엇이 어긋났나?",
  scenes: [
    {
      label: "사진",
      title: "사진 업로드는 성공해서 잘 보인다",
      subtitle: "같은 저장 기준(가정)",
      diagram: { nodes: [ovReq, ovPhoto, N("order", "주문 기록", "같은 기준", 0, 1)], edges: [go("req", "photo")], pulses: [ask("req", "photo")], highlight: ["photo"] },
      takeaway: "**상품 사진**은 문제없이 보인다",
      narration: "(가정) 상품 사진과 주문 기록을 같은 저장 기준으로 골랐다. 요청 하나가 올린 상품 사진은 잘 보인다.",
      mentions: ["상품 사진", "요청 하나"],
    },
    {
      label: "주문",
      title: "재시도된 주문은 두 번 반영됐다",
      subtitle: "재고가 두 번 준다",
      diagram: { nodes: [ovReq, ovPhoto, ovOrder], edges: [go("req", "photo"), go("req", "order")], pulses: [ask("req", "order")], highlight: ["order"] },
      takeaway: "**주문 기록**은 같은 성공이 아니었다",
      narration: "같은 요청이 재시도되자 주문 기록이 두 번 반영되고 재고가 두 번 줄었다.",
      mentions: ["주문 기록"],
    },
    {
      label: "되돌리기",
      title: "재고와 결제를 함께 되돌릴 길이 없다",
      subtitle: "성공의 의미가 먼저",
      diagram: {
        nodes: [ovReq, ovPhoto, ovOrder, N("undo", "함께 되돌림", "방법 없음", 1, 1, "warn"), N("mean", "성공의 의미", "먼저 묻기", 0, 2, "accent")],
        edges: [go("req", "photo"), go("req", "order"), go("order", "undo", { dir: "none", dashed: true })],
        highlight: ["undo", "mean"],
      },
      takeaway: "제품명보다 **성공의 의미**를 먼저 묻는다",
      narration: "재고와 결제 기록을 함께 되돌릴 방법도 없었다. 저장소는 제품명보다 성공의 의미부터 물어야 한다.",
      mentions: ["성공의 의미"],
    },
  ],
};

/* #black-box */
const qReq = N("req", "요청 하나", "남길 기록", 0, 0, "accent");
const qWrite = N("write", "쓰기", "덮어쓰나?", 1, 0);
const qKeep = N("keep", "보존", "어느 거리", 1, 1);
const qFind = N("find", "찾기", "키·조건", 0, 1);
const qBack = N("back", "복구", "어느 시점", 0, 2);
const qEdges = [go("req", "write"), go("write", "keep"), go("keep", "find"), go("find", "back")];
export const CSTORE_QUESTIONS_SHORT: ShortExplainerSpec = {
  id: "cstore-ask",
  tag: "2절 네 질문",
  question: "무엇부터 물을까?",
  scenes: [
    {
      label: "쓰기",
      title: "한 번 쓰고 마는지 덮어쓰는지 본다",
      subtitle: "첫 질문",
      diagram: { nodes: [qReq, qWrite, { ...qKeep, role: "다음 질문", tone: "muted" }], edges: [go("req", "write")], pulses: [ask("req", "write")], highlight: ["write"] },
      takeaway: "**쓰기**는 덮어쓰는지부터 본다",
      narration: "요청 하나가 남길 기록을 두고 먼저 쓰기를 묻는다. 한 번 쓰고 거의 바꾸지 않는가, 일부를 덮어쓰는가.",
      mentions: ["쓰기", "요청 하나"],
    },
    {
      label: "보존·찾기",
      title: "어느 거리까지 견디고 무엇으로 찾을지",
      subtitle: "둘째·셋째",
      diagram: { nodes: [qReq, qWrite, qKeep, qFind], edges: qEdges.slice(0, 3), highlight: ["keep", "find"] },
      takeaway: "**보존**과 **찾기**의 조건을 정한다",
      narration: "보존은 복사본 수와 견딜 장애의 거리를, 찾기는 어떤 키와 조건인지를 정한다.",
      mentions: ["보존", "찾기", "키"],
    },
    {
      label: "복구",
      title: "삭제나 오염 뒤 어느 시점으로 갈지",
      subtitle: "넷째",
      diagram: { nodes: [qReq, qWrite, qKeep, qFind, qBack], edges: qEdges, pulses: [ask("find", "back")], highlight: ["back"] },
      takeaway: "**복구**는 돌아갈 시점을 미리 정한다",
      narration: "삭제나 오염이 일어난 뒤 어느 시점으로 돌아갈지도 복구 질문에 넣는다.",
      mentions: ["복구", "시점"],
    },
    {
      label: "구분",
      title: "안 사라짐과 지금 읽힘은 다르다",
      subtitle: "내구성과 가용성",
      diagram: {
        nodes: [qReq, qWrite, qKeep, qFind, qBack, N("dur", "내구성", "안 사라짐", 0, 3, "store"), N("avail", "가용성", "지금 읽힘", 1, 3, "accent")],
        edges: qEdges,
        highlight: ["dur", "avail"],
      },
      takeaway: "**내구성**이 높아도 **가용성**과 삭제는 따로다",
      narration: "내구성이 높아도 잠시 못 읽을 수 있다. 가용성이 좋아 지금 읽혀도 잘못된 삭제는 모든 복제본에 퍼질 수 있다.",
      mentions: ["내구성", "가용성"],
    },
  ],
};

/* #names */
const nm = (aws: boolean) => [
  N("obj", "객체", aws ? "S3" : "Blob", 0, 0, "store"),
  N("block", "블록", aws ? "EBS" : "Disks", 1, 1),
  N("file", "공유 파일", aws ? "EFS" : "Azure Files", 1, 0),
  N("rel", "관계형", aws ? "RDS·Aurora" : "Azure SQL", 0, 1),
  N("kv", "키값·문서", aws ? "DynamoDB" : "Cosmos DB", 0, 2),
];
export const CSTORE_NAMES_SHORT: ShortExplainerSpec = {
  id: "cstore-names",
  tag: "6절 이름",
  question: "역할의 이름은?",
  scenes: [
    {
      label: "객체·블록",
      title: "AWS의 객체는 S3, 블록은 EBS",
      subtitle: "AWS",
      diagram: { nodes: nm(true).slice(0, 2), highlight: ["obj", "block"] },
      takeaway: "**객체**는 S3, **블록**은 EBS",
      narration: "AWS에서 객체 저장소는 S3이고 블록 저장소는 EBS다.",
      mentions: ["객체", "블록", "S3", "EBS"],
    },
    {
      label: "파일·관계형",
      title: "공유 파일은 EFS, 관계형은 RDS·Aurora",
      subtitle: "AWS",
      diagram: { nodes: nm(true).slice(0, 4), highlight: ["file", "rel"] },
      takeaway: "**공유 파일**은 EFS, **관계형**은 RDS·Aurora",
      narration: "공유 파일 저장소는 EFS이고, 관계형 관리 서비스는 RDS와 Aurora다.",
      mentions: ["공유 파일", "관계형", "EFS", "RDS", "Aurora"],
    },
    {
      label: "키값",
      title: "키값·문서형은 DynamoDB가 대표다",
      subtitle: "AWS",
      diagram: { nodes: nm(true), highlight: ["kv"] },
      takeaway: "**키값·문서**는 DynamoDB",
      narration: "접근 키가 분명한 키값·문서형은 DynamoDB가 대표적이다.",
      mentions: ["키값·문서", "DynamoDB"],
    },
    {
      label: "Azure",
      title: "같은 역할 축에 Azure 이름이 놓인다",
      subtitle: "Azure",
      diagram: { nodes: nm(false), highlight: ["obj", "rel"] },
      takeaway: "역할은 같고 **Azure SQL** 같은 이름이 다르다",
      narration: "Azure에서는 Blob Storage, Managed Disks, Azure Files, Azure SQL Database, Cosmos DB가 같은 역할 축에 놓인다.",
      mentions: ["Blob", "Disks", "Azure Files", "Azure SQL", "Cosmos DB"],
    },
    {
      label: "NoSQL",
      title: "NoSQL은 SQL을 안 쓴다는 뜻보다 넓다",
      subtitle: "묶음 이름",
      diagram: { nodes: [...nm(false), N("no", "NoSQL", "표 밖의 방식", 1, 2, "warn")], edges: [go("no", "kv", { dir: "none", dashed: true })], highlight: ["no"] },
      takeaway: "**NoSQL**은 질의를 모르면 재구성이 비쌀 수 있다",
      narration: "NoSQL은 관계형 표와 조인 중심 모델 밖의 방식을 묶는 이름이다. 특정 키 접근에는 유리하지만 질의를 미리 모르면 비싼 재구성이 생길 수 있다.",
      mentions: ["NoSQL", "관계형"],
    },
  ],
};

/* #mechanism */
const mData = N("data", "데이터 종류", "주문·사진", 0, 0, "store");
const mUnit = N("unit", "단위·질의", "먼저 적기", 1, 0, "accent");
const mSame = N("same", "함께 바뀜", "오래된 읽기", 1, 1);
const mSize = N("size", "양·증가율", "요청 지연", 0, 1);
const mFail = N("fail", "실패 가정", "장애·삭제", 0, 2, "warn");
const mGuard = N("guard", "막는 장치", "복제·버전", 1, 2);
const mTest = N("test", "복원 시험", "백업 확인", 1, 3, "store");
const mEdges = [go("data", "unit"), go("unit", "same"), go("same", "size"), go("size", "fail"), go("fail", "guard"), go("guard", "test")];
export const CSTORE_PROCEDURE_SHORT: ShortExplainerSpec = {
  id: "cstore-step",
  tag: "7절 절차",
  question: "후보를 어떻게 고를까?",
  scenes: [
    {
      label: "약속",
      title: "읽고 쓰는 단위와 자주 쓰는 질의부터",
      subtitle: "적기",
      diagram: { nodes: [mData, mUnit, mSame], edges: mEdges.slice(0, 2), highlight: ["unit", "same"] },
      takeaway: "**단위·질의**를 적고 **함께 바뀜**을 정한다",
      narration: "읽고 쓰는 단위와 가장 자주 쓰는 질의를 적은 다음, 함께 바뀌어야 할 항목과 허용할 오래된 읽기를 정한다.",
      mentions: ["단위·질의", "함께 바뀜", "오래된 읽기"],
    },
    {
      label: "규모",
      title: "양과 증가율, 지연으로 한계와 비용 확인",
      subtitle: "재기",
      diagram: { nodes: [mData, mUnit, mSame, mSize], edges: mEdges.slice(0, 3), pulses: [ask("same", "size")], highlight: ["size"] },
      takeaway: "**양·증가율**이 후보의 한계를 드러낸다",
      narration: "데이터 양과 증가율, 요청 지연을 넣어 후보의 한계와 비용을 확인한다.",
      mentions: ["양·증가율", "요청 지연"],
    },
    {
      label: "실패",
      title: "장애, 실수 삭제, 계정 침해를 따로 가정",
      subtitle: "가정하기",
      diagram: { nodes: [mData, mUnit, mSame, mSize, mFail], edges: mEdges.slice(0, 4), highlight: ["fail"] },
      takeaway: "**실패 가정**은 하나씩 떼어 놓는다",
      narration: "장치·장소·지역 장애와 실수 삭제, 계정 침해를 따로 떼어 실패 가정을 세운다.",
      mentions: ["실패 가정", "삭제"],
    },
    {
      label: "연결",
      title: "장치마다 어느 실패를 막는지 잇는다",
      subtitle: "확인하기",
      diagram: { nodes: [mData, mUnit, mSame, mSize, mFail, mGuard, mTest], edges: mEdges, pulses: [ask("guard", "test")], highlight: ["guard", "test"] },
      takeaway: "**막는 장치**마다 **복원 시험**까지 잇는다",
      narration: "복제, 버전, 백업, 복원 시험이 각각 어느 실패를 막는지 연결한다.",
      mentions: ["막는 장치", "복원 시험", "복제", "버전", "백업"],
    },
  ],
};

/* #source */
const aPhoto = N("photo", "상품 사진", "전체 읽기", 0, 0, "store");
const aS3 = N("s3", "S3", "객체", 1, 0, "accent");
const aDisk = N("ebs", "EBS", "실행 디스크", 0, 1);
const aShare = N("efs", "EFS", "파일 공유", 1, 1);
const aOrder = N("order", "주문 기록", "거래·관계", 0, 2, "store");
const aRds = N("rds", "RDS·Aurora", "우선 비교", 1, 2, "accent");
export const CSTORE_AWS_SHORT: ShortExplainerSpec = {
  id: "cstore-aws",
  tag: "8절 AWS",
  question: "어느 서비스로 좁힐까?",
  scenes: [
    {
      label: "사진",
      title: "키로 통째로 읽는 사진은 S3가 후보",
      subtitle: "객체",
      diagram: { nodes: [aPhoto, aS3, { ...aOrder, tone: "muted" }], edges: [go("photo", "s3")], pulses: [ask("photo", "s3")], highlight: ["s3"] },
      takeaway: "**상품 사진**은 **S3**가 자연스럽다",
      narration: "상품 사진은 키로 객체 전체를 읽고 대량으로 늘어나니 S3가 자연스러운 후보다.",
      mentions: ["상품 사진", "S3"],
    },
    {
      label: "디스크",
      title: "디스크는 EBS, 여러 서버의 경로는 EFS",
      subtitle: "블록과 파일",
      diagram: { nodes: [aPhoto, aS3, aDisk, aShare], edges: [go("photo", "s3")], highlight: ["ebs", "efs"] },
      takeaway: "**EBS**와 **EFS**는 필요가 다를 때 본다",
      narration: "실행 디스크가 필요하면 EBS를, 여러 서버가 파일 경로를 공유하면 EFS를 본다.",
      mentions: ["EBS", "EFS", "실행 디스크"],
    },
    {
      label: "주문",
      title: "주문 거래와 관계 질의는 RDS·Aurora부터",
      subtitle: "관계형",
      diagram: { nodes: [aPhoto, aS3, aDisk, aShare, aOrder, aRds], edges: [go("photo", "s3"), go("order", "rds")], pulses: [ask("order", "rds")], highlight: ["order", "rds"] },
      takeaway: "**주문 기록**은 **RDS·Aurora**를 먼저 비교한다",
      narration: "주문 기록의 거래와 관계 질의에는 RDS·Aurora를 우선 비교한다.",
      mentions: ["주문 기록", "RDS·Aurora"],
    },
    {
      label: "DynamoDB",
      title: "DynamoDB에 두려면 키와 패턴을 먼저",
      subtitle: "설계가 앞선다",
      diagram: { nodes: [aPhoto, aS3, aDisk, aShare, aOrder, aRds, N("ddb", "DynamoDB", "파티션 키", 0, 3, "accent"), N("check", "검토", "핫 키·인덱스", 1, 3, "warn")], edges: [go("photo", "s3"), go("order", "rds"), go("ddb", "check")], highlight: ["ddb", "check"] },
      takeaway: "**DynamoDB**는 무한 확장이 아니라 **검토** 대상이다",
      narration: "DynamoDB에 두려면 파티션 키와 접근 패턴을 먼저 설계하고, 핫 키·보조 인덱스·일관성까지 검토한다.",
      mentions: ["DynamoDB", "파티션 키", "검토", "핫 키"],
    },
  ],
};

/* #comparison */
const zPhoto = N("photo", "사진", "Blob", 0, 0, "store");
const zDisk = N("disk", "VM 디스크", "Disks", 1, 1);
const zShare = N("share", "공유 경로", "Azure Files", 1, 0);
const zOrder = N("order", "주문 거래", "Azure SQL", 0, 1, "accent");
export const CSTORE_AZURE_SHORT: ShortExplainerSpec = {
  id: "cstore-azure",
  tag: "9절 Azure",
  question: "Azure에서는 어디에?",
  scenes: [
    {
      label: "사진·디스크",
      title: "사진은 Blob, VM 디스크는 Disks",
      subtitle: "저장 종류",
      diagram: { nodes: [zPhoto, zDisk], highlight: ["photo", "disk"] },
      takeaway: "**사진**과 **VM 디스크**는 후보가 다르다",
      narration: "Azure에서는 사진에 Blob Storage, VM 디스크에 Managed Disks가 후보다.",
      mentions: ["사진", "VM 디스크", "Blob", "Disks"],
    },
    {
      label: "파일·주문",
      title: "공유 경로와 주문 거래의 자리",
      subtitle: "저장 종류",
      diagram: { nodes: [zPhoto, zDisk, zShare, zOrder], highlight: ["share", "order"] },
      takeaway: "**공유 경로**는 Files, **주문 거래**는 SQL",
      narration: "공유 경로는 Azure Files, 주문의 관계와 거래는 Azure SQL Database를 본다.",
      mentions: ["공유 경로", "주문 거래", "Azure Files", "Azure SQL"],
    },
    {
      label: "Cosmos DB",
      title: "분산 문서와 키 접근은 Cosmos DB",
      subtitle: "모델까지",
      diagram: { nodes: [zPhoto, zDisk, zShare, zOrder, N("cos", "Cosmos DB", "분할·일관성", 0, 2, "accent")], highlight: ["cos"] },
      takeaway: "**Cosmos DB**는 분할·일관성·처리량을 본다",
      narration: "전 세계 분산 문서와 키 접근에는 Cosmos DB의 분할·일관성·처리량 모델을 검토한다.",
      mentions: ["Cosmos DB", "분할·일관성"],
    },
    {
      label: "중복",
      title: "중복 옵션은 견딜 장애 범위로 고른다",
      subtitle: "따로 고르기",
      diagram: { nodes: [zPhoto, zDisk, zShare, zOrder, N("cos", "Cosmos DB", "분할·일관성", 0, 2), N("copy", "중복 옵션", "장애 범위", 1, 2, "warn")], highlight: ["copy"] },
      takeaway: "**중복 옵션**은 비용과 전환 조건도 함께 본다",
      narration: "중복 옵션은 같은 데이터센터, 가용 영역, 다른 지역 중 어느 장애 범위를 견딜지로 갈린다. 비용과 쓰기·전환 조건도 함께 본다.",
      mentions: ["중복 옵션", "장애 범위"],
    },
  ],
};

/* #limits */
const lNum = N("num", "내구성 수치", "장기 손실", 0, 0, "accent");
const lPerm = N("perm", "잘못된 권한", "안 막음", 1, 0, "warn");
const lBug = N("bug", "앱 버그", "안 막음", 1, 1, "warn");
const lPolicy = N("policy", "보존 정책", "오류 가능", 1, 2, "warn");
const lPath = N("path", "복구 경로", "독립·보호", 0, 1, "store");
const lCost = N("move", "옮길 때", "요청·전송", 0, 2);
const lTime = N("time", "시간", "변환·중단", 0, 3);
export const CSTORE_LIMITS_SHORT: ShortExplainerSpec = {
  id: "cstore-limit",
  tag: "10절 남는 판단",
  question: "수치면 충분할까?",
  scenes: [
    {
      label: "수치",
      title: "높은 내구성 수치는 장기 손실 이야기다",
      subtitle: "범위",
      diagram: { nodes: [lNum, lPerm, { ...lBug, tone: "muted", role: "다음 빈틈" }], edges: [go("num", "perm", { dir: "none", dashed: true })], highlight: ["perm"] },
      takeaway: "**내구성 수치**가 **잘못된 권한**까지 막지 않는다",
      narration: "내구성 수치는 설계된 장기 데이터 손실 가능성을 말할 뿐, 잘못된 권한까지 자동으로 막지는 않는다.",
      mentions: ["내구성 수치", "잘못된 권한"],
    },
    {
      label: "빈틈",
      title: "앱 버그와 보존 정책 오류도 남는다",
      subtitle: "자동이 아니다",
      diagram: { nodes: [lNum, lPerm, lBug, lPolicy], edges: [go("num", "perm", { dir: "none", dashed: true })], highlight: ["bug", "policy"] },
      takeaway: "**앱 버그**와 **보존 정책**은 따로 본다",
      narration: "애플리케이션 버그, 즉 앱 버그와 보존 정책 오류도 수치가 막아 주지 않는다.",
      mentions: ["앱 버그", "보존 정책"],
    },
    {
      label: "대비",
      title: "독립된 복구 경로와 삭제 보호를 둔다",
      subtitle: "대응",
      diagram: { nodes: [lNum, lPerm, lBug, lPolicy, lPath], edges: [go("num", "path")], pulses: [ask("num", "path")], highlight: ["path"] },
      takeaway: "**복구 경로**와 삭제 보호를 따로 둔다",
      narration: "그래서 독립된 복구 경로와 삭제 보호를 둔다.",
      mentions: ["복구 경로", "보호"],
    },
    {
      label: "이전",
      title: "옮길 때는 시간과 요청까지 계산한다",
      subtitle: "마이그레이션",
      diagram: { nodes: [lNum, lPerm, lBug, lPolicy, lPath, lCost, lTime], edges: [go("num", "path"), go("path", "move"), go("move", "time")], highlight: ["move", "time"] },
      takeaway: "**옮길 때**는 **시간**도 비용이다",
      narration: "옮길 때는 저장 비용뿐 아니라 읽기 요청, 데이터 전송, 변환·중단 시간을 계산하고 작은 대표 데이터로 복원과 질의를 먼저 재현한다.",
      mentions: ["옮길 때", "시간", "요청", "전송"],
    },
  ],
};
