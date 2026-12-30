import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { pdpTree } from "./fileTrees";
import { PdpChallengeViz, PdpSampleViz, PdpApprovalViz } from "./PdpChallengeViz";
import DetectionCurveViz from "./viz/DetectionCurveViz";
import LogicalArrayViz from "./viz/LogicalArrayViz";
import PeriodRulesViz from "./viz/PeriodRulesViz";

const PDP_COMMIT = "4d6b30f95845ca5ef35f9430a3a3f435af54d291";
const CURIO_COMMIT = "409a2ab3510d65f22ae31ba1afddc911f4b315d7";
const PDP_DESIGN = `https://github.com/FilOzone/pdp/blob/${PDP_COMMIT}/docs/design.md`;
const PDP_VERIFIER = `https://github.com/FilOzone/pdp/blob/${PDP_COMMIT}/src/PDPVerifier.sol`;
const PDP_SERVICE = `https://github.com/FilOzone/pdp/blob/${PDP_COMMIT}/src/SimplePDPService.sol`;
const PDP_SCHEDULE = `https://github.com/FilOzone/pdp/blob/${PDP_COMMIT}/src/IPDPProvingSchedule.sol`;
const CURIO_PDP = `https://github.com/filecoin-project/curio/blob/${CURIO_COMMIT}/pdp/README.md`;

export default function ModernFilecoinPdp() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article className="min-w-0 space-y-14 wrap-anywhere">
        <section id="overview" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            조각 A의 리프 60개와 B의 40개
          </p>
          <h2 className="break-keep text-3xl font-bold tracking-tight">
            PDP는 파일의 어느 부분을 보관하고 있는지 어떻게 확인할까?
          </h2>
          <PdpChallengeViz />

          <p className="text-lg leading-8 text-foreground/90">
            맡긴 파일을 바로 읽어 쓸 수 있도록 보관하는 서비스를 핫스토리지라고 한다. 제공자가 데이터를 계속 보관하고 있는지 확인하는 방법이 <strong>PDP(Provable Data Possession)</strong>다. 계약이 고른 위치마다 제공자는 정해진 시간 안에 머클 증명을 제출한다. 검사할 데이터의 기본 단위를 리프(leaf)라고 한다. 리프가 총 100개인 예에서 어느 조각의 어떤 위치를 검사하는지 따라가 보자. 이때 표본 몇 개가 맞았다는 기록으로 파일 전체의 보관 여부를 판단할 수 있는지도 따져 본다.
          </p>

          <ContentBoundary article="filecoin-pdp" />
        </section>

        <section id="dataset-artifact" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            01 · 검사할 데이터 묶음
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold">
            조각을 등록한 순서에 따라 전체 73번이 가리키는 위치가 달라진다
          </h2>
          <LogicalArrayViz />

          <p>
            데이터 묶음에 조각(piece) A를 먼저 등록하고 B를 그 뒤에 등록했다. A에는 리프가 60개 있으므로 전체 번호 0–59를 차지한다. B에는 40개가 있어 60–99를 차지한다. 따라서 전체 73번은 B 안의 13번이다. 각 조각을 대표하는 값인 루트가 같아도 조각의 순서나 리프 수가 바뀌면 같은 번호가 다른 데이터를 가리킨다.
          </p>

          <p>
            조각을 등록한 순서대로 이어 붙인 하나의 배열로 생각하면 된다. 앞에 있는 조각의 리프 수를 모두 더하면 다음 조각의 시작점을 알 수 있다. PDP v3.5.0 계약은 조각을 추가하거나 삭제한 뒤에도 위치를 빨리 찾기 위해 <strong>합계 트리(Fenwick/BIT 계열의 sum-tree)</strong>를 쓴다. 아래 식은 번호가 가리키는 구간을 설명한다. 실제 코드에서는 이 구간을 이진 탐색으로 찾는다.
          </p>

          <ExplainedFormula
            question="전체 73번 리프를 조각 안의 번호로 어떻게 바꿀까?"
            idea={
              <>
                해당 조각 앞에 놓인 리프 수를 모두 더한 뒤 전체 번호에서 뺀다.
              </>
            }
            formula={String.raw`o_i=\sum_{j<i}L_j,\qquad o_i\le c<o_i+L_i,\qquad local=c-o_i`}
            mobileFormula={String.raw`\begin{gathered}o_i=\sum_{j<i}L_j\\o_i\le c<o_i+L_i\\local=c-o_i\end{gathered}`}
            annotatedFormula={String.raw`\begin{gathered}\underbrace{o_i}_{\text{조각 시작점}}=\underbrace{\sum_{j<i}L_j}_{\text{앞 조각들의 리프 수}}\\[6pt]\underbrace{o_i\le c<o_i+L_i}_{\text{c가 속한 구간}}\qquad\underbrace{local=c-o_i}_{\text{조각 안 위치}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`o_B=L_A=60`,
                annotation: [
                  "B 앞에는 A만 있다.",
                  "A의 리프 60개를 지나면 B가 시작한다.",
                ],
              },
              {
                expression: String.raw`60\le73<100`,
                annotation: [
                  "73은 B가 차지하는 구간에 있다.",
                  "따라서 조각 B를 선택한다.",
                ],
              },
              {
                expression: String.raw`local=73-60=13`,
                annotation: ["B 안에서 검사할 위치는 13번이다."],
              },
            ]}
            terms={[
              {
                symbol: "o_i",
                name: "조각의 시작점",
                description: "i번째 조각 앞에 있는 리프의 총수다.",
              },
              {
                symbol: "L_j",
                name: "조각의 리프 수",
                description: "j번째 조각의 머클 트리에 있는 리프 수다.",
              },
              {
                symbol: "c",
                name: "전체 검사 번호",
                description:
                  "데이터 묶음 전체를 0부터 셌을 때 검사할 위치다.",
              },
              {
                symbol: "local",
                name: "조각 안 위치",
                description: "선택된 조각 안에서 검사할 리프 번호다.",
              },
            ]}
            assumptions={[
              "계약에 조각 순서와 리프 수를 먼저 기록한 뒤 검사할 위치를 뽑는다.",
              "제공자와 검증기가 같은 머클 트리 구조와 리프 인코딩을 사용한다.",
            ]}
            interpretation="A=60, B=40인 묶음에서 전체 73번은 B의 13번 리프다. 실제 계약은 합계 트리에서 이진 탐색으로 해당 구간을 찾는다."
          />

          <div id="paper-pdp-design">
            <CitationBlock
              type="code"
              citeKey={1}
              source="FilOzone PDP design · v3.5.0"
              href={PDP_DESIGN}
            >
              <p>
                <strong>문제</strong> 머클 트리로 관리하는 여러 조각을 한 묶음으로 등록하고 무작위 표본으로 보관 여부를 반복해서 확인해야 한다.
              </p>
              <p>
                <strong>핵심</strong> 공식 설계는 논리 배열과 Fenwick/BIT 계열의 탐색, 체인의 난수, 증명 기간과 통지를 받는 프로그램의 누락 처리 절차를 설명한다.
              </p>
              <p>
                <strong>근거 범위</strong> PDP v3.5.0 태그의 설계와 계약에서 확인할 수 있는 동작만 다룬다.
              </p>
              <p>
                <strong>한계</strong> 보관 증명만으로는 PoRep의 복제본 전용 인코딩을 확인하거나 파일 전체를 즉시 내려받을 수 있다고 보장할 수 없다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="challenge-proof" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            02 · 계약이 정하는 검사 위치
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold">
            계약은 이번에 검사할 리프 번호를 어떻게 정할까?
          </h2>
          <PdpSampleViz />

          <p>
            제공자가 직접 번호를 고르면 자신이 보관한 부분만 골라 보여 줄 수 있다. 그래서 검증기는 검사하기로 예약한 시점(에포크)의 Filecoin 비콘에서 난수를 읽는다. 이 난수를 시드로 삼아 데이터 묶음 ID와 증명 순번을 함께 해시한다. 그 값을 전체 리프 수로 나눈 나머지가 이번에 검사할 전체 번호다.
          </p>

          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="PDPVerifier.sol · 번호 선택과 머클 검증"
              onClick={() =>
                sidebar.open("pdp-verifier", codeRefs["pdp-verifier"])
              }
            />
          </div>

          <ExplainedFormula
            question="해시값을 데이터 묶음 안의 번호로 어떻게 바꿀까?"
            idea={
              <>
                시드·데이터 묶음 ID·순번을 함께 해시해 얻은 정수를 전체 리프 수로 나눈 뒤 나머지를 쓴다.
              </>
            }
            formula={String.raw`c_i=\operatorname{uint}(keccak256(seed\|setId\|i))\bmod L`}
            mobileFormula={String.raw`\begin{gathered}c_i=\operatorname{uint}\bigl(\\keccak256(seed\|setId\|i)\\\bigr)\bmod L\end{gathered}`}
            annotatedFormula={String.raw`\begin{gathered}\underbrace{c_i}_{\text{검사 번호}}=\operatorname{uint}\bigl(keccak256(\\[2pt]\underbrace{seed}_{\text{비콘 난수}}\|\underbrace{setId}_{\text{묶음 ID}}\|\underbrace{i}_{\text{증명 순번}})\bigr)\underbrace{\bmod L}_{\text{0부터 L-1까지}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`keccak256(seed\|setId\|i)`,
                annotation: [
                  "같은 기간에도 데이터 묶음이나 순번이 다르면 입력이 달라진다.",
                  "제공자가 자신이 보관한 위치만 골라서 제출하기 어렵게 한다.",
                ],
              },
              {
                expression: String.raw`h\bmod100=73`,
                annotation: [
                  "이 예에서 해시 정수 h를 100으로 나눈 나머지는 73이다.",
                  "앞 절에서 찾은 조각 B의 13번 리프를 검사한다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: "c_i",
                name: "검사 번호",
                description:
                  "i번째 증명에서 확인할 리프의 전체 번호다.",
              },
              {
                symbol: "seed",
                name: "이번 기간의 시드",
                description:
                  "예약된 에포크에 Filecoin 비콘에서 가져온 난수다.",
              },
              {
                symbol: "setId",
                name: "데이터 묶음 ID",
                description: "등록된 묶음 중 무엇을 검증하는지 구별한다.",
              },
              {
                symbol: "i",
                name: "증명 순번",
                description:
                  "한 번에 제출한 검사 항목을 구별하기 위해 0부터 붙인 번호다.",
              },
              {
                symbol: "L",
                name: "검사 범위",
                description:
                  "이번 기간에 검사 대상으로 고를 수 있는 전체 리프 수다.",
              },
            ]}
            assumptions={[
              "검사 범위 L은 0보다 크고 이번 기간 동안 고정돼 있다.",
              "비콘에서 난수를 읽을 에포크와 계약 버전이 정해져 있다.",
            ]}
            interpretation="L=100이고 해시 정수를 100으로 나눈 나머지가 73이면 제공자와 검증기 모두 B의 13번 리프에 대한 같은 증명을 계산한다."
          />

          <div id="paper-pdp-verifier">
            <CitationBlock
              type="code"
              citeKey={2}
              source="PDPVerifier.sol · v3.5.0"
              href={PDP_VERIFIER}
            >
              <p>
                <strong>문제</strong> 계약이 같은 검사 위치를 다시 구하고, 제출된 리프와 머클 경로를 등록한 루트와 대조해야 한다.
              </p>
              <p>
                <strong>핵심</strong> 코드는 검사 시점을 확인하고 비콘의 시드를 읽는다. keccak256과 나머지 연산으로 번호를 정한 뒤 합계 트리와 머클 검증기를 호출한다.
              </p>
              <p>
                <strong>근거 범위</strong> v3.5.0 계약이 체인에서 수행하는 검증만 다룬다.
              </p>
              <p>
                <strong>한계</strong> 계약 검증이 성공해도 제공자의 디스크 상태나 다운로드 대역폭을 직접 측정한 것은 아니다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="period-state" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            03 · 증명 개수와 제출 기한
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold">
            머클 증명이 맞아도 제출 시간을 놓치면 이번 기간의 검사에 통과하지 못한다
          </h2>
          <PeriodRulesViz />

          <p>
            PDPVerifier는 리프와 머클 경로를 검증한 뒤 결과를 받는 프로그램(리스너)의 <code>possessionProven</code>을 호출한다. 기본 리스너인 SimplePDPService는 같은 기간에 증명을 두 번 내거나 검사한 위치 수가 부족하면 거부한다. 증명 기간이 시작되기 전, 허용 구간보다 이른 때, 마감이 지난 뒤의 제출도 거부한다. 다음 기간으로 넘어갈 때 직전 기간에 증명이 없었거나 여러 기간을 건너뛰었다면 누락 기록인 FaultRecord를 남긴다.
          </p>

          <p>
            검증기는 제출한 리프가 등록한 루트에 속하는지 확인한다. 리스너는 제출이 서비스 일정에 맞는지 확인한다. 두 판단이 같은 거래 안에서 이어져도 각각 확인하는 사실은 다르다.
          </p>

          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="SimplePDPService.sol · 제출 가능 시간과 누락 기록"
              onClick={() =>
                sidebar.open("pdp-schedule", codeRefs["pdp-schedule"])
              }
            />
          </div>

          <DetectionCurveViz />

          <ExplainedFormula
            question="데이터의 10%를 잃은 제공자를 T period 안에 찾을 가능성은? 먼저 한 period(T=1)로 계산하면?"
            idea={
              <>
                KT번 모두 손실 구간을 피할 확률을 먼저 구하고, 이를 1에서
                뺍니다. 아래 계산은 T=1이라 K번만 봅니다.
              </>
            }
            formula={String.raw`P_{detect}=1-(1-\alpha)^{KT}`}
            annotatedFormula={String.raw`\underbrace{P_{detect}}_{\text{T period 안에 발견}}=\underbrace{1}_{\text{전체 경우}}-\underbrace{(1-\alpha)^{KT}}_{\text{KT번 모두 손실을 피함}}`}
            operations={[
              {
                expression: String.raw`1-\alpha=1-0.1=0.9`,
                annotation: ["한 sample이 남아 있는 데이터를 뽑을 확률입니다"],
              },
              {
                expression: String.raw`0.9^5\approx0.59049`,
                annotation: [
                  "K=5인 한 period에서 다섯 번 모두 손실을 피할 확률입니다",
                ],
              },
              {
                expression: String.raw`1-0.59049=0.40951`,
                annotation: [
                  "한 번이라도 손실 leaf를 뽑을 확률은 약 41%입니다",
                ],
              },
            ]}
            terms={[
              {
                symbol: "P_{detect}",
                name: "발견 확률",
                description:
                  "T periods 안에 적어도 한 sample이 손실 영역을 맞힐 확률입니다.",
              },
              {
                symbol: String.raw`\alpha`,
                name: "손실 비율",
                description: "Dataset 전체 leaf 가운데 열 수 없는 비율입니다.",
              },
              {
                symbol: "K",
                name: "Period당 challenge 수",
                description: "한 period에 검증하는 sample 수입니다.",
              },
              {
                symbol: "T",
                name: "관찰한 period 수",
                description: "같은 손실 상태를 반복 검사한 횟수입니다.",
              },
            ]}
            assumptions={[
              "각 challenge가 독립적이고 dataset 전체에서 균등하게 뽑힌다고 단순화합니다.",
              "손실 비율이 관찰 기간 동안 변하지 않고 제공자가 중간에 복구하지 않는다고 봅니다.",
            ]}
            interpretation="α=0.1, K=5, T=1이면 발견 확률은 약 41%입니다. 이는 한 period의 통계적 발견 가능성이지 데이터가 100% 안전하다는 보장이 아닙니다."
          />

          <div id="paper-pdp-schedule">
            <CitationBlock
              type="code"
              citeKey={3}
              source="PDP proving schedule · v3.5.0"
              href={PDP_SCHEDULE}
            >
              <p>
                <strong>문제</strong> 클라이언트는 최대 증명 기간과 제출 가능 시간, 검사할 위치 수, 다음 제출 가능 시간을 같은 기준으로 읽어야 한다.
              </p>
              <p>
                <strong>핵심</strong> IPDPProvingSchedule은 설정과 다음 제출 가능 시간을 조회하는 방법을 정한다. 기본 구현인 SimplePDPService는 마감과 누락 기록을 처리한다.
              </p>
              <p>
                <strong>구현 확인</strong>{" "}
                <a className="text-primary hover:underline" href={PDP_SERVICE}>
                  SimplePDPService.sol
                </a>
                에서 증명 개수와 제출 가능 시간, FaultRecord를 다루는 코드를 확인할 수 있다.
              </p>
              <p>
                <strong>한계</strong> 호출 규약(ABI)이 거래의 체인 포함이나 확정, 운영자의 재시도 성공을 보장하지는 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="release-gate" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            04 · 보관 확인과 파일 전달
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold">
            이번 기간에 성공해도 전체 파일을 받을 수 있는지는 따로 확인한다
          </h2>
          <PdpApprovalViz />

          <p>
            운영 장부에 성공으로 기록하기 전에 데이터 묶음의 버전과 일정, 모든 머클 증명, 현재 체인에 남은 거래를 대조한다. 여기까지 확인한 영수증은 제공자가 선택된 리프를 제시할 수 있었다는 기록이다.
          </p>

          <p>
            사용자가 전체 파일을 실제로 받을 수 있는지, 속도는 어느 정도인지는 별도의 파일 전달 시험과 서비스 지표로 확인한다. Curio의 업로드나 데이터 묶음 API가 성공했다는 응답도 체인에서 증명 검증에 성공했다는 뜻은 아니다.
          </p>

          <ExplainedFormula
            question="이번 PDP 기간에 성공했다고 기록하려면 무엇이 모두 맞아야 할까?"
            idea={
              <>
                데이터 묶음, 제출 일정, K개의 증명, 현재 체인에 남은 거래를 모두 확인한다. 파일 전달은 따로 판정한다.
              </>
            }
            formula={String.raw`A=D_{ok}\land S_{ok}\land\left(\bigwedge_{i=0}^{K-1}M_i\right)\land T_{final}`}
            mobileFormula={String.raw`\begin{aligned}A&=D_{ok}\land S_{ok}\\&\land\left(\bigwedge_{i=0}^{K-1}M_i\right)\\&\land T_{final}\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}\underbrace{A}_{\text{기간 승인}}&=\underbrace{D_{ok}}_{\text{묶음 일치}}\land\underbrace{S_{ok}}_{\text{시간 일치}}\\&\land\underbrace{\left(\bigwedge_{i=0}^{K-1}M_i\right)}_{\text{머클 증명 K개 모두}}\land\underbrace{T_{final}}_{\text{체인에 남은 거래}}\end{aligned}`}
            operations={[
              {
                expression: String.raw`\bigwedge_{i=0}^{K-1}M_i`,
                annotation: [
                  "요구한 K개 가운데 하나라도 증명이 틀리면 제출 전체가 실패한다.",
                ],
              },
              {
                expression: String.raw`A=1\ \text{이려면 모든 항이 1}`,
                annotation: [
                  "증명이 맞아도 데이터 묶음의 버전이나 제출 가능 시간이 다르면 승인하지 않는다.",
                  "파일을 받을 수 있는지는 이 식과 별개로 검사한다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: "A",
                name: "기간 승인",
                description:
                  "이번 보관 영수증을 운영 장부에 반영하면 1이다.",
              },
              {
                symbol: "D_{ok}",
                name: "데이터 묶음 일치",
                description:
                  "묶음 ID, 조각 순서와 루트, 리프 수와 버전이 같으면 1이다.",
              },
              {
                symbol: "S_{ok}",
                name: "일정 일치",
                description: "검사 시점과 제출 가능 시간이 맞으면 1이다.",
              },
              {
                symbol: "M_i",
                name: "머클 증명",
                description: "i번째 리프와 경로에서 구한 값이 등록한 루트와 일치하면 1이다.",
              },
              {
                symbol: "T_{final}",
                name: "거래 확정",
                description:
                  "요구한 확정 기준을 채운 뒤에도 거래가 현재 체인에 남아 있으면 1이다.",
              },
            ]}
            assumptions={[
              "로컬 영수증과 체인의 검증기가 같은 ABI와 데이터 묶음 버전을 사용한다.",
              "거래 확정 기준과 파일 전달 서비스 수준 목표(SLO)는 배포 환경의 운영 정책으로 따로 정한다.",
            ]}
            interpretation="머클 증명이 모두 맞아도 데이터 묶음의 버전이 잘못됐거나 체인 재구성으로 거래가 빠지면 A=0이다. A=1이어도 파일 전달 시험 결과는 따로 기록한다."
          />

          <div id="paper-curio-pdp">
            <CitationBlock
              type="code"
              citeKey={4}
              source="Curio PDP provider API · v1.29.0"
              href={CURIO_PDP}
            >
              <p>
                <strong>문제</strong> 제공자는 데이터 조각을 올리고 묶음을 생성하거나 조각을 추가한다. 자료를 가져오는 작업과 종료 처리까지 계약의 진행 단계에 맞춰야 한다.
              </p>
              <p>
                <strong>핵심</strong> 해당 버전의 Curio README는 제공자의 HTTP API와 데이터 조각·묶음을 다루는 작업의 범위를 설명한다.
              </p>
              <p>
                <strong>근거 범위</strong> Curio v1.29.0의 제공자 연동 문서에 한정한다. 체인에서 각 기록이 뜻하는 바는 PDP 계약에서 확인한다.
              </p>
              <p>
                <strong>한계</strong> API가 성공해도 장기 내구성, 일정한 업로드 속도, 파일 전달 SLO나 다음 기간의 증명 성공을 보장하지 않는다.
              </p>
            </CitationBlock>
          </div>

          <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground">
            <strong className="text-foreground">보관 영수증을 읽는 기준</strong> PDP는 데이터 묶음 전체에서 미리 예측하기 어려운 위치를 뽑고 등록한 조각의 루트까지 머클 경로를 확인한다. 이 검사를 기간마다 반복한다. 성공 영수증으로 알 수 있는 것은 이번 기간에 검사한 표본의 보관 여부다. 전체 파일을 지금 내려받을 수 있는지, 나중에도 받을 수 있는지는 별도의 기록이 필요하다.
          </aside>
        </section>
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ pdp: pdpTree }}
        projectMetas={{
          pdp: {
            id: "pdp",
            label: "FilOzone PDP · Solidity",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </>
  );
}
