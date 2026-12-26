import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hw/datacenter-site-readiness의 도입 수업 절(#incident·#path·#number·#why·#names·#mechanism) 머리 그림.
 * 1,800kg·1,600kg은 본문의 (가정) 사례다.
 */
const N = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[0], y: R[0], tone });

/** 상자를 쓴 순서대로 ㄹ자 자리에 놓고 잇는다. 마지막에 더한 상자를 강조한다. */
const SPOTS = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2]] as const;
function chain(items: ShortNode[]): ShortDiagram {
  const nodes = items.map((node, i) => ({ ...node, x: C[SPOTS[i][0]], y: R[SPOTS[i][1]] }));
  const last = nodes[nodes.length - 1];
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes: nodes.map((node) => (node === last && node.tone === "base" ? { ...node, tone: "accent" as const } : node)),
    edges,
    pulses: edges.length ? [{ ...edges[edges.length - 1], kind: "request" as const }] : [],
    highlight: [last.id],
  };
}

const order = N("order", "서버 발주", "끝남");
const lift = N("lift", "엘리베이터", "한계 초과", "warn");
const drawing = N("drawing", "도면 revision", "서로 다름", "warn");
const wait = N("wait", "창고 대기", "설치 못 함");

export const SITE_INCIDENT_SHORT: ShortExplainerSpec = {
  id: "site-incident",
  tag: "현장 준비",
  question: "장비는 왜 멈췄을까?",
  scenes: [
    { label: "반입", title: "포장 상태가 엘리베이터 한계를 넘었다", subtitle: "(가정) 발주는 끝났다", diagram: chain([order, lift]), takeaway: "**엘리베이터**에서 반입이 막혔다", narration: "(가정) 서버 발주는 끝났는데 포장 상태의 하중과 크기가 반입용 엘리베이터의 한계를 넘었다.", mentions: ["서버 발주", "엘리베이터"] },
    { label: "도면", title: "바닥과 냉각수 도면도 서로 어긋났다", subtitle: "승인한 판이 다르다", diagram: chain([order, lift, drawing]), takeaway: "**도면 revision**이 서로 달랐다", narration: "바닥의 국부 하중 승인과 냉각수 연결의 도면 revision이 서로 달랐다.", mentions: ["도면 revision"] },
    { label: "대기", title: "장비는 창고에서 기다렸다", subtitle: "발주 전에 닫을 일", diagram: chain([order, lift, drawing, wait]), takeaway: "**창고 대기**는 발주 전 확인으로 막는다", narration: "장비는 창고 대기에 들어갔다. 반입 경로와 하중, 전기, 열 제거, 배관·통신은 발주 전에 같은 도면에서 닫는다.", mentions: ["창고 대기"] },
  ],
};

const dock = N("dock", "하역장", "포장된 장비");
const way = N("way", "문·승강 경로", "회전 반경");
const rack = N("rack", "rack 고정", "최종 자리");
const feed = N("feed", "전원·망·냉각", "정비 공간");
const hold = N("hold", "hold point", "승인 전 중지");

export const SITE_PATH_SHORT: ShortExplainerSpec = {
  id: "site-path",
  tag: "현장 준비",
  question: "장비는 어디를 지날까?",
  scenes: [
    { label: "경로", title: "포장된 장비가 문과 승강기를 지난다", subtitle: "하역장에서 출발", diagram: chain([dock, way]), takeaway: "**문·승강 경로**를 먼저 지나야 한다", narration: "하역장의 포장된 장비는 문과 회전 반경, 엘리베이터가 있는 문·승강 경로를 지난다.", mentions: ["하역장", "문·승강 경로"] },
    { label: "고정", title: "최종 자리에서 rack에 고정한다", subtitle: "설치실", diagram: chain([dock, way, rack]), takeaway: "**rack 고정**까지가 옮기는 일이다", narration: "정해진 자리에 도착하면 rack 고정을 한다.", mentions: ["rack 고정"] },
    { label: "연결", title: "전원과 network, air·water가 닿아야 한다", subtitle: "유지보수 공간 포함", diagram: chain([dock, way, rack, feed]), takeaway: "**전원·망·냉각**과 정비 공간이 남아야 한다", narration: "전원·망·냉각이 닿고 정비 공간까지 남아야 가동할 수 있다.", mentions: ["전원·망·냉각", "정비 공간"] },
    { label: "중지", title: "승인되지 않은 항목은 넘어가지 않는다", subtitle: "한 revision의 도면", diagram: chain([dock, way, rack, feed, hold]), takeaway: "**hold point**에서는 반입·통전을 멈춘다", narration: "구간마다 담당자가 다르므로 한 도면에 hold point를 둔다. 승인 전에는 반입·통전을 중지한다.", mentions: ["hold point"] },
  ],
};

const weight = N("weight", "rack 설치 중량", "1,800kg");
const limit = N("limit", "허용 하중", "1,600kg");
const block = N("block", "반입 불가", "그 경로로는", "warn");
const other = N("other", "분해·우회", "일정이 달라짐");

export const SITE_NUMBER_SHORT: ShortExplainerSpec = {
  id: "site-number",
  tag: "현장 준비",
  question: "이 무게가 지나갈까?",
  scenes: [
    { label: "비교", title: "랙 1,800kg을 1,600kg 승강기에 댄다", subtitle: "(가정) 설치 중량", diagram: chain([weight, limit]), takeaway: "**rack 설치 중량**을 **허용 하중**과 견준다", narration: "(가정) rack 설치 중량은 1,800kg이고 엘리베이터 허용 하중은 1,600kg이다.", mentions: ["rack 설치 중량", "허용 하중", "1,800kg", "1,600kg"] },
    { label: "불가", title: "바닥이 충분해도 그 경로는 못 쓴다", subtitle: "경로 한 곳이 막는다", diagram: chain([weight, limit, block]), takeaway: "경로 한 곳이 작으면 **반입 불가**다", narration: "최종 바닥이 충분해도 그 경로로는 반입 불가다.", mentions: ["반입 불가"] },
    { label: "대안", title: "분해하거나 다른 길을 쓰면 조건이 바뀐다", subtitle: "포장·조립·보증", diagram: chain([weight, limit, block, other]), takeaway: "**분해·우회**는 일정과 보증을 바꾼다", narration: "분해·우회를 고르면 포장·조립·보증과 일정이 달라진다.", mentions: ["분해·우회", "일정"] },
  ],
};

const floor = N("floor", "바닥 하중", "최종 위치만");
const rolling = N("rolling", "이동 하중", "경로에서 집중", "warn");
const mismatch = N("mismatch", "다른 revision", "전기·냉각 문서", "warn");
const again = N("again", "재승인", "모든 산출물");

export const SITE_WHY_SHORT: ShortExplainerSpec = {
  id: "site-why",
  tag: "현장 준비",
  question: "왜 따로 확인할까?",
  scenes: [
    { label: "이동", title: "설치 위치만 보면 옮기는 하중을 놓친다", subtitle: "rolling load", diagram: chain([floor, rolling]), takeaway: "**이동 하중**은 따로 확인한다", narration: "최종 위치의 바닥 하중만 보면 반입 경로의 이동 하중과 순간 집중 하중을 놓친다.", mentions: ["바닥 하중", "이동 하중"] },
    { label: "문서", title: "문서 판이 다르면 같은 랙인지 알 수 없다", subtitle: "전기 · 냉각", diagram: chain([floor, rolling, mismatch]), takeaway: "**다른 revision**의 계산은 맞댈 수 없다", narration: "전기 문서와 냉각 문서가 다른 revision이면 같은 rack 구성을 계산했는지 알 길이 없다.", mentions: ["다른 revision"] },
    { label: "변경", title: "변경이 생기면 다시 승인받는다", subtitle: "한 건이라도", diagram: chain([floor, rolling, mismatch, again]), takeaway: "변경 한 건에도 **재승인**이 필요하다", narration: "변경이 한 건이라도 생기면 모든 현장 산출물의 재승인을 받는다.", mentions: ["재승인"] },
  ],
};

const survey = N("survey", "hold point", "멈춰 확인", "store");
const proof = N("proof", "담당자·증거", "revision 포함");
const sld = N("sld", "SLD", "전력 한 선 도면", "store");
const pid = N("pid", "P&ID", "배관·계측·제어", "store");

export const SITE_NAMES_SHORT: ShortExplainerSpec = {
  id: "site-names",
  tag: "현장 준비",
  question: "역할의 이름은?",
  scenes: [
    { label: "중지", title: "반입·설치 전에 멈춰 확인하는 지점", subtitle: "Site survey · hold point", diagram: chain([survey, proof]), takeaway: "**hold point**는 증거가 있어야 연다", narration: "멈춰 확인하는 지점이 hold point다. 체크 표시 하나가 담당자·revision·측정 증거를 대신하지 않는다.", mentions: ["hold point"] },
    { label: "전력", title: "전력 경로를 한 선으로 보이는 도면", subtitle: "Single-line diagram", diagram: chain([survey, proof, sld]), takeaway: "**SLD**로 상류 보호와 이중화를 본다", narration: "전력 경로를 한 선으로 그린 도면이 SLD다. rack outlet 표만으로는 upstream 보호와 이중화를 설명할 수 없다.", mentions: ["SLD"] },
    { label: "배관", title: "배관에 계측과 제어까지 이은 도면", subtitle: "P&ID", diagram: chain([survey, proof, sld, pid]), takeaway: "**P&ID**는 위치도보다 많이 담는다", narration: "배관·계측·제어를 연결한 도면이 P&ID다. 배관 위치도만으로는 유량·밸브·sensor와 failover를 닫을 수 없다.", mentions: ["P&ID"] },
  ],
};

const enter = N("enter", "반입·바닥", "경로와 하중");
const quake = N("quake", "내진 고정", "흔들림 대비");
const power = N("power", "회로 용량", "지속 부하");
const cool = N("cool", "냉각 방식", "열을 빼는 길");
const gate = N("gate", "발주 판정", "건물 제약부터");

export const SITE_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "site-mech",
  tag: "현장 준비",
  question: "어떤 순서로 열까?",
  scenes: [
    { label: "바닥", title: "바꾸기 어려운 건물 조건부터 본다", subtitle: "경로 · 하중 · 내진", diagram: chain([enter, quake]), takeaway: "**반입·바닥** 조건을 먼저 닫는다", narration: "반입 경로에서 시작해 바닥 하중까지 반입·바닥 조건을 보고 내진 고정을 본다.", mentions: ["반입·바닥", "내진 고정"] },
    { label: "전력", title: "그다음 회로가 랙의 부하를 받는지 본다", subtitle: "명판과 지속 부하", diagram: chain([enter, quake, power]), takeaway: "**회로 용량**은 지속 부하로 잡는다", narration: "회로 용량은 명판이 아니라 지속 부하를 기준으로 잡는다.", mentions: ["회로 용량", "지속 부하"] },
    { label: "냉각", title: "먹은 전력을 열로 빼는 길을 정한다", subtitle: "공기 · 액체", diagram: chain([enter, quake, power, cool]), takeaway: "**냉각 방식**은 전산실 설비가 정한다", narration: "냉각 방식은 전산실이 감당할 수 있는 설비 안에서 고른다.", mentions: ["냉각 방식"] },
    { label: "판정", title: "건물 숫자 안에서 서버 구성을 고른다", subtitle: "발주 전에", diagram: chain([enter, quake, power, cool, gate]), takeaway: "**발주 판정**은 건물 제약에서 거꾸로 온다", narration: "마지막 발주 판정에서는 건물이 정한 제약 안에서 서버 구성을 고른다.", mentions: ["발주 판정"] },
  ],
};
