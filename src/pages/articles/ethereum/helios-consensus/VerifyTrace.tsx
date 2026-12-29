import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";

interface Props { onCodeRef: (key: string, ref: CodeRef) => void }

export default function VerifyTrace({ title, onCodeRef }: Props & { title: string }) {
  return (
    <section id="verify-trace" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_2} />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p><code>T0</code>의 확정 슬롯은 8,191이고 현재 위원회는 <code>K0</code>, 다음 위원회는 <code>K1</code>이다. 갱신 자료 <code>u-8193</code>에서 위원회가 지지한 헤더와 확정 헤더의 슬롯은 모두 8,192다. 서명 슬롯은 8,193이다.</p>
        <p>헬리오스는 참여자가 있는지와 헤더가 유효한지 살펴본다. 현재 슬롯을 8,200으로 놓으면 8,200 ≥ 8,193 &gt; 8,192 ≥ 8,192로 시간 순서가 맞는다. 서명 기간이 저장된 위원회와 이어지는지, 자료에 갱신할 내용이 있는지도 확인한다. 확정 기록과 다음 위원회의 경로를 검증한 뒤 <code>K1</code>에서 참여 비트에 맞는 공개 키를 골라 집계 서명을 확인한다. 그래야 <code>u-8193</code>이 적용 후보가 된다.</p>
      </div>

      <ExplainedFormula
        question="512칸 중 몇 칸이 참여해야 2/3 이상일까?"
        idea="양쪽에 정수를 곱해 반올림 차이를 없앤다. 명세에 따라 두 값이 같을 때도 통과한다."
        formula={String.raw`3p\ge 2N\qquad\Longrightarrow\qquad p_{min}=\left\lceil\frac{2N}{3}\right\rceil=342\;(N=512)`}
            mobileFormula={String.raw`\begin{aligned}3p&\ge2N\\p_{min}&=\left\lceil\frac{2N}{3}\right\rceil\\&=342\;(N=512)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{3p\ge2N}_{\text{정수로 2/3 판정}}&\\p_{min}&=\underbrace{\left\lceil\frac{2N}{3}\right\rceil}_{\text{최소 참여 칸 수}}\\&=342\;(N=512)\end{aligned}`}
        operations={[
          { expression: String.raw`3p\ge 2N`, annotation: ["참여 칸 수 p의 3배가 2N 이상인지 본다", "정수만 비교한다", "341칸이면 1,023<1,024로 탈락한다"] },
          { expression: String.raw`\left\lceil\frac{2N}{3}\right\rceil`, annotation: ["N=512이면 1024/3≈341.3을 올려 342가 된다", "342칸이면 1,026≥1,024로 통과한다", "비트를 센 뒤에도 BLS와 경로를 검사한다"] },
        ]}
        terms={[
          { symbol: "N", name: "위원회 칸 수", description: "네트워크 기본값이 정한다. 이 예는 512칸이다." },
          { symbol: "p", name: "참여 칸 수", description: "sync_committee_bits에서 1인 비트의 개수다." },
          { symbol: "3p\\ge2N", name: "2/3 참여 판정", description: "반올림 없이 2/3 이상인지 정수로 비교한 결과다." },
          { symbol: "p_{min}", name: "최소 참여 칸 수", description: "N=512일 때 ceil(1024/3)=342칸이다." },
        ]}
        assumptions={[
          "비트열과 위원회 공개 키 목록은 같은 네트워크 설정을 따른다. 중복된 자리도 그대로 센다.",
          "각 키는 신뢰하는 현재 위원회나 다음 위원회의 검증된 명단에서 고른다.",
          "선택한 공개 키로 서명을 따로 확인해야 한다.",
          "2/3 기준은 갱신 후보의 우선순위와 확정 상태 전환을 판단할 때 쓴다. 유효한 모든 갱신 자료에 요구하는 최소 참여 수는 아니다.",
        ]}
        interpretation="341칸이면 3×341=1,023으로 1,024에 못 미친다. 342칸이면 1,026≥1,024로 통과한다. 참여 비트가 342개여도 BLS 서명과 증명 경로, 슬롯을 확인해야 한다."
      />

      <ExplainedFormula
        question="참여한 칸의 서명이 이 네트워크와 포크의 헤더에 대한 것인지 어떻게 확인할까?"
        idea="참여 비트가 1인 자리의 공개 키를 모은다. 헤더 루트와 동기화 위원회 도메인으로 만든 서명 대상 루트에 대해 집계 서명의 페어링 등식을 확인한다."
        formula={String.raw`PK_A=\sum_{i:b_i=1}PK_i,\quad m=HTR(H,D_{sync}),\quad e(PK_A,H_2(m))\stackrel{?}{=}e(G_1,\Sigma)`}
            mobileFormula={String.raw`\begin{gathered}PK_A=\sum_{i:b_i=1}PK_i\\m=HTR(H,D_{sync})\\e(PK_A,H_2(m))\\\stackrel{?}{=}e(G_1,\Sigma)\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}PK_A&=\underbrace{\sum_{i:b_i=1}PK_i}_{\text{선택한 공개 키의 합}}\\m&=\underbrace{HTR(H,D_{sync})}_{\text{헤더와 서명 도메인}}\\e(PK_A,H_2(m))&\\&\underbrace{\stackrel{?}{=}e(G_1,\Sigma)}_{\text{집계 서명 대조}}\end{aligned}`}
        operations={[
          { expression: String.raw`\sum_{i:b_i=1}PK_i`, annotation: ["sync_committee_bits가 1인 칸을 고른다", "신뢰하는 위원회 공개 키를 G1에서 더한다", "17번 비트를 끄면 PK_A가 달라진다"] },
          { expression: String.raw`HTR(H,D_{sync})`, annotation: ["서명한 헤더의 루트에 도메인을 반영한다", "유형과 포크 버전, 최초 루트를 함께 쓴다", "네트워크의 최초 루트가 다르면 m도 달라진다"] },
          { expression: String.raw`e(PK_A,H_2(m))\stackrel{?}{=}e(G_1,\Sigma)`, annotation: ["집계 서명 Σ가 PK_A에 대응하는 키로 m에 서명한 결과인지 본다", "페어링 등식으로 확인한다", "확정 기록과 실행 상태는 따로 살핀다"] },
        ]}
        terms={[
          { symbol: "b_i", name: "참여 비트", description: "i번째 칸이 집계 서명에 참여했는지 나타낸다." },
          { symbol: "PK_i", name: "칸별 공개 키", description: "신뢰하는 동기화 위원회의 i번째 BLS 공개 키다." },
          { symbol: "PK_A", name: "집계 공개 키", description: "비트가 1인 자리의 G1 공개 키 점을 더한 값이다." },
          { symbol: "H", name: "서명한 헤더", description: "위원회가 지지한 대상으로 갱신 자료에 들어 있는 헤더다." },
          { symbol: "D_{sync}", name: "동기화 위원회 도메인", description: "도메인 유형과 포크 버전, 최초 검증인 집합의 루트가 역할과 체인을 구분한다." },
          { symbol: "m", name: "서명 대상 루트", description: "SSZ SigningData에 헤더 객체 루트와 도메인을 넣어 구한 32바이트 값이다." },
          { symbol: "H_2", name: "G2로 보내는 함수", description: "사용하는 BLS 규격에 따라 서명 대상 루트를 서명 그룹의 점으로 옮긴다." },
          { symbol: "e", name: "페어링", description: "G1과 G2의 스칼라 관계를 대상 그룹에서 대조하는 쌍선형 사상이다." },
          { symbol: String.raw`\Sigma`, name: "집계 서명", description: "참여한 칸의 G2 서명을 더한 점이다." },
        ]}
        assumptions={[
          "공개 키와 서명은 표준 인코딩, 곡선, 부분군 검사를 통과했고 항등원이 아니다.",
          "참여한 모든 칸에서 바이트까지 같은 루트에 서명했다. 이더리움의 키 등록과 위원회 구성 규칙을 따른다.",
          "포크 버전은 서명 슬롯에 적용하는 명세 규칙을 따른다. 로컬 시계로 고르지 않는다.",
        ]}
        interpretation="17번 비트를 끄면 집계 공개 키가 달라진다. 다른 네트워크의 최초 루트를 넣으면 서명 대상 루트가 달라져 등식이 성립하지 않는다. 등식은 서명과 그 입력이 맞는지만 알려 준다. 확정 기록과 실행 상태는 따로 확인해야 한다."
      />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>어느 검사를 먼저 하느냐에 따라 계산량이 달라진다</h3>
        <p>슬롯과 기간, 증명 경로부터 살피면 이 단계에서 잘못된 자료를 걸러 낼 수 있다. 비용이 큰 BLS 페어링 계산은 앞선 검사를 통과한 자료에만 쓴다.</p>
        <p>BLS에서 곡선과 점, 도메인이 뜻하는 바는 <Link to="/cs/blockchain/prysm-bls#sign-verify">BLS 검증 글</Link>에서 살펴볼 수 있다. 여기서는 <code>u-8193</code>을 맡은 위원회와 서명 대상 헤더를 구분하면 된다.</p>
      </div>
      <div className="not-prose mt-5">
        <CodeViewButton label="verify_generic_update 코드 보기" onClick={() => onCodeRef("hl-verify-update", codeRefs["hl-verify-update"])} />
      </div>
    </section>
  );
}
