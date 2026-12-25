/**
 * 예제 허브의 정본 데이터. 이 묶음의 모든 글과 그림이 같은 값을 쓰도록 여기에만 둡니다(전부 지어낸 가정).
 * 회사 이름: .ops-logs/l_example_names.md (노트의 한빛산업 -> 다온부품유통 등으로 바꿈).
 */
export const TODAY = "2027-01-05"; // 오늘(가정)
export const SHIP_DAYS = 2; // 입고 뒤 고객 도착까지 일수(가정)

/** ① ERP so_line: 한 행에 주문과 주문 라인이 접혀 있음 */
export const ERP_SO_LINE = [
  { so_no: "SO-1042", line_no: 1, cust_cd: "C-88", item_cd: "P-00310", qty: 10, promise_dt: "2027-01-20", status: "OPEN" },
  { so_no: "SO-1042", line_no: 2, cust_cd: "C-88", item_cd: "P-00417", qty: 40, promise_dt: "2027-01-15", status: "OPEN" },
] as const;

/** ② 구매 시스템 po: 품번 형식과 주문 참조가 ERP와 다름 */
export const PO_TABLE = [
  { po_id: "7731", vendor_id: "V-203", mat_no: "417", qty: 40, eta: "2027-01-28", state: "OPEN", so_ref: "SO-1042/2" },
  { po_id: "7740", vendor_id: "V-118", mat_no: "00310-A", qty: 10, eta: "2027-01-12", state: "OPEN", so_ref: "so1042-1" },
] as const;

/** ③ 구매팀 엑셀 공급사_조건.xlsx: 공급사 코드가 없고 이름뿐, 값이 글자 */
export const EXCEL_OFFERS = [
  { name: "청솔정밀(주)", part: "P-00417", lead: "20일", price: "15,000", ok: "Y" },
  { name: "마루씰 주식회사", part: "P-00417", lead: "7일", price: "18,500", ok: "Y" },
  { name: "(주)해오름부품", part: "P-417", lead: "5", price: "21,000", ok: "심사중" },
] as const;

/** 구매 시스템 공급사 마스터(가정). 해오름부품이 둘이라 이름 일치만으로는 하나가 안 정해진다 */
export const VENDOR_MASTER = [
  { vendor_id: "V-203", name: "청솔정밀(주)" },
  { vendor_id: "V-311", name: "(주)마루씰" },
  { vendor_id: "V-402", name: "(주)해오름부품" },
  { vendor_id: "V-405", name: "해오름부품" },
] as const;

/** 사람이 정한 뒤 대응표에 남긴 공급사 정본 키(supplierId) */
export const SUPPLIER_MAP = [
  { supplierId: "S-203", vendorId: "V-203", name: "청솔정밀", by: "이름 일치" },
  { supplierId: "S-311", vendorId: "V-311", name: "마루씰", by: "이름 일치" },
  { supplierId: "S-402", vendorId: "V-402", name: "해오름부품", by: "사람이 정함(V-405는 중복 등록으로 판정)" },
] as const;

/** 정규화한 공급 조건(SupplyOffer). 키 = supplierId + "|" + partNo */
export const OFFERS = [
  { key: "S-203|P-00417", supplierId: "S-203", partNo: "P-00417", leadDays: 20, unitPrice: 15000, approval: "APPROVED" },
  { key: "S-311|P-00417", supplierId: "S-311", partNo: "P-00417", leadDays: 7, unitPrice: 18500, approval: "APPROVED" },
  { key: "S-402|P-00417", supplierId: "S-402", partNo: "P-00417", leadDays: 5, unitPrice: 21000, approval: "IN_REVIEW" },
] as const;

export type DateStr = string;
const DAY = 86400000;
export const addDays = (d: DateStr, n: number): DateStr =>
  new Date(Date.parse(d) + n * DAY).toISOString().slice(0, 10);
export const diffDays = (a: DateStr, b: DateStr): number => Math.round((Date.parse(a) - Date.parse(b)) / DAY);

/** 손 계산의 정본(그림·본문·연습문제가 모두 이 값을 따른다) */
const lateLine = { promise: "2027-01-15", qty: 40, eta: "2027-01-28", curPrice: 15000 };
const alt = OFFERS[1];
export const HAND = {
  arrival: addDays(lateLine.eta, SHIP_DAYS), // 2027-01-30
  delayDays: diffDays(addDays(lateLine.eta, SHIP_DAYS), lateLine.promise), // 15
  altEta: addDays(TODAY, alt.leadDays), // 2027-01-12
  altArrival: addDays(addDays(TODAY, alt.leadDays), SHIP_DAYS), // 2027-01-14
  altMeets: addDays(addDays(TODAY, alt.leadDays), SHIP_DAYS) <= lateLine.promise,
  extraCost: lateLine.qty * (alt.unitPrice - lateLine.curPrice), // 140000
  line1Arrival: addDays("2027-01-12", SHIP_DAYS), // 01-14, 약속 01-20 이내
};
