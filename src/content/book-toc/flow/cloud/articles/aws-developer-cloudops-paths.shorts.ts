// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/aws-developer-cloudops-paths. 장 흐름의 "개발·운영" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 "변경 하나"(C0·R0)이고, 개발 경로와 운영 경로에 무엇이 붙는지를 절 순서대로 더한다.
 * 숫자(10회·1회, 5분·10분, 20개, 30%·26%·22%, 16%·18%)는 글에 있는 값이다. 계약: .ops-logs/flow_cloud_cert-aws_contract.md
 */
const ZOOM = { path: ["자격 확인", "AWS 범위", "개발·운영"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CHANGE = (role: string, tone: Tone = "accent") => N("chg", "변경 하나", role, 0, 0, tone);
const PATH = (role: string, tone: Tone = "base") => N("path", "공통 경로", role, 1, 0, tone);
const DEV = (role: string, tone: Tone = "base") => N("dev", "개발 경로", role, 0, 1, tone);
const OPS = (role: string, tone: Tone = "base") => N("ops", "운영 경로", role, 1, 1, tone);
const GOAL = (role: string, tone: Tone = "base") => N("goal", "복구 목표", role, 0, 2, tone);
const MEET = (role: string, tone: Tone = "base") => N("meet", "배포 지점", role, 1, 2, tone);
const DUP = (role: string, tone: Tone = "base") => N("dup", "중복 피해", role, 0, 3, tone);
const TASKS = (role: string, tone: Tone = "base") => N("task", "업무 기록", role, 1, 3, tone);
const LAB = (role: string, tone: Tone = "base") => N("lab", "공동 실습", role, 1, 3, tone);

const E_PATH: ShortEdge = { from: "chg", to: "path" };
const E_DEV: ShortEdge = { from: "chg", to: "dev" };
const E_DEVM: ShortEdge = { from: "dev", to: "goal" };
const E_OPSM: ShortEdge = { from: "ops", to: "meet" };
const E_TASK: ShortEdge = { from: "meet", to: "task", dashed: true };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cdevops",
  tag: "1장 개발·운영",
  question: "어느 시험을 먼저 볼까?",
  scenes: [
    {
      label: "증상",
      title: "배포는 됐는데 아무도 되돌리지 못했다",
      subtitle: "1절 · 빈칸",
      diagram: {
        nodes: [CHANGE("오류율 상승"), DEV("경보를 모름", "warn"), OPS("API를 모름", "warn")],
        edges: [E_DEV],
        zoom: ZOOM,
        highlight: ["dev", "ops"],
      },
      takeaway: "**변경 하나**에서 두 역할의 판단이 비었다",
      narration: "(가정) 변경 하나가 빌드와 배포를 통과한 뒤 오류율이 올랐다. 개발 경로 쪽은 경보를, 운영 경로 쪽은 바뀐 API 호출을 몰라 복구가 늦었다.",
      mentions: ["변경 하나", "개발 경로", "운영 경로", "경보"],
    },
    {
      label: "경로",
      title: "같은 길을 지나지만 맡는 결정이 다르다",
      subtitle: "2절 · 코드에서 복구까지",
      diagram: {
        nodes: [CHANGE("한 번의 배포"), PATH("코드→복구", "accent"), DEV("코드에 넣기"), OPS("자원 관리")],
        edges: [E_PATH, E_DEV],
        pulses: [ask("chg", "path")],
        zoom: ZOOM,
        highlight: ["path"],
      },
      takeaway: "**공통 경로** 위에서 개발 경로와 운영 경로가 갈린다",
      narration: "코드, 빌드, 배포, 관측, 복구가 공통 경로다. 개발 경로는 코드에 넣는 일을, 운영 경로는 자원을 관리하는 일을 맡는다.",
      mentions: ["공통 경로", "개발 경로", "운영 경로"],
    },
    {
      label: "목표",
      title: "하루 10회 중 1회를 10분 안에 되돌린다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [CHANGE("10회 중 1회", "warn"), PATH("코드→복구"), DEV("중복 처리"), OPS("경보·중단"), GOAL("5분·10분", "accent")],
        edges: [E_PATH, E_DEV, E_DEVM],
        zoom: ZOOM,
        highlight: ["goal"],
      },
      takeaway: "**복구 목표**는 두 쪽이 모두 준비해야 지켜진다",
      narration: "(가정) 하루 10번 배포 중 1번이 문제다. 5분 안에 알고 10분 안에 되돌리는 복구 목표를 두고, 개발은 중복 처리를, 운영은 경보와 중단을 준비한다.",
      mentions: ["복구 목표", "10분", "경보"],
    },
    {
      label: "만남",
      title: "코드 경로와 운영 경로는 배포에서 만난다",
      subtitle: "4절 · 동사",
      diagram: {
        nodes: [CHANGE("10회 중 1회"), PATH("코드→복구"), DEV("구현·SDK", "accent"), OPS("망·백업", "accent"), GOAL("5분·10분"), MEET("둘이 만남", "accent")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM],
        zoom: ZOOM,
        highlight: ["meet"],
      },
      takeaway: "**배포 지점**에서 만나지만 자주 쓰는 동사는 다르다",
      narration: "두 쪽은 배포 지점에서 만난다. 구현과 SDK 호출이 많으면 개발 경로가, 망과 백업을 다루는 일이 많으면 운영 경로가 가깝다.",
      mentions: ["배포 지점", "개발 경로", "운영 경로"],
    },
    {
      label: "중복",
      title: "재시도와 자동 배포는 피해도 키운다",
      subtitle: "5절 · 실패 처리",
      diagram: {
        nodes: [CHANGE("10회 중 1회"), PATH("코드→복구"), DEV("구현·SDK"), OPS("망·백업"), GOAL("5분·10분"), MEET("작은 비율 먼저"), DUP("고유 키로", "warn")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM],
        zoom: ZOOM,
        highlight: ["dup", "meet"],
      },
      takeaway: "**중복 피해**는 고유 키와 작은 비율 배포로 줄인다",
      narration: "재시도는 같은 결제를 두 번 처리하는 중복 피해를 낼 수 있다. 고유 키를 두고, 배포 지점에서는 작은 비율 먼저 내보낸다.",
      mentions: ["중복 피해", "고유 키", "배포 지점", "작은 비율 먼저"],
    },
    {
      label: "이름",
      title: "두 경로에 DVA-C03과 SOA-C03이 붙는다",
      subtitle: "6절 · 시험 이름",
      diagram: {
        nodes: [CHANGE("10회 중 1회"), PATH("코드→복구"), DEV("DVA-C03", "accent"), OPS("SOA-C03", "accent"), GOAL("5분·10분"), MEET("작은 비율 먼저"), DUP("고유 키로")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM],
        zoom: ZOOM,
        highlight: ["dev", "ops"],
      },
      takeaway: "**개발 경로**는 DVA-C03, **운영 경로**는 SOA-C03이다",
      narration: "새로 준비한다면 개발 경로는 DVA-C03을 본다. 운영 경로에 해당하는 SOA-C03의 현행 명칭은 CloudOps Engineer다.",
      mentions: ["개발 경로", "운영 경로", "DVA-C03", "SOA-C03"],
    },
    {
      label: "고르기",
      title: "최근 작업 20개의 동사를 센다",
      subtitle: "7절 · 선택 절차",
      diagram: {
        nodes: [CHANGE("10회 중 1회"), PATH("코드→복구"), DEV("DVA-C03"), OPS("SOA-C03"), GOAL("5분·10분"), MEET("작은 비율 먼저"), DUP("고유 키로"), TASKS("20개 동사", "accent")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM, E_TASK],
        zoom: ZOOM,
        highlight: ["task"],
      },
      takeaway: "**업무 기록**에서 많은 쪽 시험부터 본다",
      narration: "업무 기록에서 20개 동사를 뽑아 센다. 비슷하면 지원 공고의 필수 항목과 증명하기 어려운 빈칸을 보고 하나를 먼저 끝낸다.",
      mentions: ["업무 기록", "20개 동사"],
    },
    {
      label: "DVA",
      title: "개발 30%와 보안 26%가 절반을 넘는다",
      subtitle: "8절 · DVA-C03",
      diagram: {
        nodes: [CHANGE("10회 중 1회"), PATH("코드→복구"), DEV("30%·26%", "accent"), OPS("SOA-C03"), GOAL("5분·10분"), MEET("작은 비율 먼저"), DUP("고유 키로"), TASKS("20개 동사")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM, E_TASK],
        zoom: ZOOM,
        highlight: ["dev"],
      },
      takeaway: "**개발 경로**의 DVA-C03은 코드만으로 모자란다",
      narration: "개발 경로의 DVA-C03은 개발 30%, 보안 26%에 시험·배포와 문제 해결이 각각 22%다. 권한과 배포까지 한 길로 연습한다.",
      mentions: ["개발 경로", "30%", "26%"],
    },
    {
      label: "SOA",
      title: "관측·신뢰성·자동화가 각각 22%",
      subtitle: "9절 · SOA-C03",
      diagram: {
        nodes: [CHANGE("10회 중 1회"), PATH("코드→복구"), DEV("30%·26%"), OPS("22% 셋", "accent"), GOAL("5분·10분"), MEET("작은 비율 먼저"), DUP("고유 키로"), TASKS("20개 동사")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM, E_TASK],
        zoom: ZOOM,
        highlight: ["ops"],
      },
      takeaway: "**운영 경로**는 경보에서 검증까지 연습한다",
      narration: "운영 경로의 SOA-C03은 22% 셋에 보안 16%, 네트워크 18%가 더해진다. 경보, 진단, 조치, 검증을 이어서 연습한다.",
      mentions: ["운영 경로", "22% 셋"],
      textOnly: ["SOA-C03"],
    },
    {
      label: "남기기",
      title: "변경 경로를 설명할 기록을 남긴다",
      subtitle: "10절 · 공동 실습",
      diagram: {
        nodes: [CHANGE("되돌린 기록", "store"), PATH("코드→복구"), DEV("코드·보안"), OPS("경보·복구"), GOAL("5분·10분"), MEET("오류 올려 중단"), DUP("안전 처리"), LAB("이벤트 API", "accent")],
        edges: [E_PATH, E_DEV, E_DEVM, E_OPSM, { from: "meet", to: "lab", dashed: true }],
        pulses: [ask("meet", "lab")],
        zoom: ZOOM,
        highlight: ["lab", "chg"],
      },
      takeaway: "**공동 실습** 하나가 두 시험의 설명거리가 된다",
      narration: "공동 실습은 작은 이벤트 API를 배포하고 중복을 안전 처리한 뒤 오류를 올려 중단시키는 것이다. 변경 하나를 되돌린 기록이 남는다.",
      mentions: ["공동 실습", "이벤트 API", "안전 처리", "변경 하나", "되돌린 기록"],
    },
  ],
};
