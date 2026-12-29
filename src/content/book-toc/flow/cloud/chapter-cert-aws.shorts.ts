import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(4권 2부 3장, cert-aws). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(222, 25)다.
 * 장면 i ↔ 본문 절: aws-clf-c02-fast-study, aws-saa-c03-fast-study, aws-developer-cloudops-paths (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_cert-aws_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["운영과 자격", "자격 확인", "AWS 범위"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "CLF 기초", role: "역할과 책임", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "SAA 설계", role: "제약을 채움", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "개발·운영", role: "두 시험 선택", x: C[0], y: R[1], tone });

export const CLOUD_CHAPTER_CERT_AWS_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-cert-aws",
  tag: "4권 2부 3장",
  question: "AWS 시험은 무엇을 묻나?",
  scenes: [
    {
      label: "출발",
      title: "앞에서 본 변경을 시험 범위에 대 본다",
      subtitle: "장의 흐름: 빈칸 찾기",
      diagram: {
        nodes: [REQ("빈칸 확인"), S1(), S2(), S3()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**를 시험 범위에 대고 빈칸을 찾는다",
      narration: "변경 하나를 다루며 본 것들을 공식 시험 범위에 대 본다. CLF 기초, SAA 설계, 개발·운영 순서로 묻는 깊이가 달라진다.",
      mentions: ["변경 하나", "CLF 기초", "SAA 설계", "개발·운영"],
    },
    {
      label: "CLF",
      title: "이름보다 역할·시점·책임을 가른다",
      subtitle: "CLF-C02",
      diagram: {
        nodes: [REQ("65문항 90분"), S1("accent"), S2(), S3()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**CLF 기초**는 역할과 책임으로 보기를 지운다",
      narration: "CLF 기초는 CLF-C02의 네 영역을 다룬다. 65문항 90분이면 한 문항에 약 83초이고, 배포 전 추정인지 이미 쓴 비용 분석인지처럼 시점으로 보기를 지운다.",
      mentions: ["CLF 기초", "65문항 90분"],
    },
    {
      label: "SAA",
      title: "요구를 숫자로 바꿔 구조를 고른다",
      subtitle: "SAA-C03",
      diagram: {
        nodes: [REQ("피크 10배"), S1(), S2("accent"), S3()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**SAA 설계**는 제약을 못 채운 보기를 탈락시킨다",
      narration: "SAA 설계의 가정 사례는 평소 100 req/s가 행사 때 1,000 req/s로 뛰는 가게다. 피크 10배와 데이터 손실 15분, 복구 60분을 채우는 구조만 남긴다.",
      mentions: ["SAA 설계", "피크 10배"],
    },
    {
      label: "DVA·SOA",
      title: "같은 배포를 개발과 운영이 나눠 본다",
      subtitle: "DVA-C03과 SOA-C03",
      diagram: {
        nodes: [REQ("실패 10분"), S1(), S2(), S3("accent")],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**개발·운영**은 자주 하는 일로 시험을 고른다",
      narration: "개발·운영 글의 가정 사례는 하루 10번 배포 가운데 한 번 난 실패 10분 복구다. 코드를 짜는 일이 많으면 DVA-C03, 지켜보고 복구하는 일이 많으면 SOA-C03을 먼저 본다.",
      mentions: ["개발·운영", "실패 10분"],
    },
  ],
};
