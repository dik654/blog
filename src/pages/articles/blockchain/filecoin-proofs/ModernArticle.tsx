import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { FilecoinProofStackViz, ProofPurposeViz, ProofReleaseViz } from "./FilecoinProofStackViz";
import PhaseChainViz from "./viz/PhaseChainViz";
import AcceptGateViz from "./viz/AcceptGateViz";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { filProofsTree } from "./fileTree";

const RFP =
  "https://github.com/filecoin-project/rust-fil-proofs/tree/d451d23ba6dcabd107e66b2f9c6531887b17fd3d/filecoin-proofs/src/api";
const SEAL =
  "https://github.com/filecoin-project/rust-fil-proofs/blob/d451d23ba6dcabd107e66b2f9c6531887b17fd3d/filecoin-proofs/src/api/seal.rs";
const POS_SPEC =
  "https://github.com/filecoin-project/specs/tree/a95002835b34d4042c007feda3fecf5e68e79dfa/content/algorithms/pos";

export default function ModernFilecoinProofs() {
  const sidebar = useCodeSidebar();
  return (
    <>
      <article className="min-w-0 space-y-14 wrap-anywhere">
        <section id="overview" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            시험용 저장 구역 한 곳 · 섹터 A
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            처음 만든 복제본을 지금도 보관하고 있는지 어떻게 알까?
          </h2>
          <FilecoinProofStackViz />
          <p className="text-lg leading-8 text-foreground/90">
            파일코인은 데이터를 맡아 보관하는 저장 구역을 <strong>섹터</strong>라고 부른다. 어제 섹터 A에 데이터를 맡겼다면 오늘 확인할 내용은 어제와 다르다. 먼저 제공자가 맡은 데이터로 전용 복제본을 만들었는지 확인하는 증명이 <strong>PoRep</strong>다. 시간이 흐른 뒤 새 난수로 검사할 대상을 정해 그때도 복제본을 갖고 있는지 확인하는 증명은 <strong>PoSt</strong>다.
          </p>
          <p className="text-lg leading-8 text-foreground/90">
            PoSt에는 두 가지 용도가 있다. <strong>WindowPoSt</strong>는 마감이 정해진 기간마다 보관 상태를 확인할 때 쓴다. <strong>WinningPoSt</strong>는 한 에포크(블록 생성 기회를 따지는 시간 단위)에 블록을 만들 후보의 자격을 확인할 때 쓴다. PoRep까지 세 증명을 한 함수에 넣고 옵션만 바꿔 쓸 수는 없다.
          </p>
          <p className="text-lg leading-8 text-foreground/90">
            <a
              className="text-primary hover:underline"
              href="/cs/blockchain/pos-theory"
            >
              저장 증명 이론 글
            </a>
            은 각 증명이 어떤 사실을 확인하는지 설명한다.{" "}
            <a
              className="text-primary hover:underline"
              href="/cs/gpu/filecoin-gpu-proofs"
            >
              GPU의 증명 처리 과정
            </a>
            에서는 단계별 결과와 매개변수 캐시, 마감 시간 측정을 다룬다. 여기서는{" "}
            <code>rust-fil-proofs</code>에서 세 가지 요청에 따라 설정, 호출할 함수(API), 단계별 출력과 검증기가 어떻게 달라지는지 한 섹터의 기록을 따라가며 살펴본다.
          </p>
          <ContentBoundary article="filecoin-proofs" />
        </section>

        <section id="proof-profile" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            01 · 질문에 맞는 API 고르기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            세 증명을 각각 어떤 함수로 보낼까?
          </h2>
          <ProofPurposeViz />
          <p>
            처음 복제본을 만들 때는 원본과 복제본의 관계를 확인한다. 정기 검사라면 마감 기준 시점의 섹터 목록과 보관 상태가 필요하다. 블록 생성 자격을 확인하려면 해당 에포크에 뽑힌 섹터가 필요하다. 세 경우에 머클 경로나 회로를 이용한 짧은 증명(SNARK)을 쓰더라도 각각 확인할 사실이 다르다.
          </p>
          <p>
            예를 들어 정기 점검 요청이라면 <code>WindowPoStConfig.type</code>을 먼저 확인하고 <code>window_post</code>의 해당 함수를 고른다. 요청을 분류한 기록에는 등록한 증명 종류, 섹터 크기, API 기능, 매개변수 목록을 적는다. 누가 어느 섹터를 맡았는지, 난수를 어떤 용도로 쓰는지, 어느 버전의 코드를 실행했는지도 남긴다.
          </p>
          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="generate_window_post_sector_proofs()"
              onClick={() =>
                sidebar.open("window-post", codeRefs["window-post"])
              }
            />
          </div>
          <ExplainedFormula
            question="증명 종류 k를 알면 어느 API를 호출해야 할까?"
            idea={
              <>
                증명할 내용과 설정 자료형이 맞는지 확인하고 그 조합에 해당하는 함수를 고른다.
              </>
            }
            formula={String.raw`R(k)=\begin{cases}seal_*&,k=PoRep\\window\_post&,k=WindowPoSt\\winning\_post&,k=WinningPoSt\end{cases}`}
            mobileFormula={String.raw`\begin{gathered}R(k)\\k=\mathrm{PoRep}\\\to seal_*\\k=\mathrm{WindowPoSt}\\\to window\_post\\k=\mathrm{WinningPoSt}\\\to winning\_post\end{gathered}`}
            annotatedFormula={String.raw`R(k)=\begin{cases}\underbrace{seal_*}_{\text{PC1·PC2·C1·C2}}&,k=PoRep\\\underbrace{window\_post}_{\text{정기 보관 확인}}&,k=WindowPoSt\\\underbrace{winning\_post}_{\text{블록 후보 자격}}&,k=WinningPoSt\end{cases}`}
            operations={[
              {
                expression: String.raw`seal_*`,
                annotation: [
                  "k=PoRep이면 원본과 복제본의 관계를 확인한다.",
                  "PC1·PC2·C1·C2 단계별 함수를 쓴다.",
                ],
              },
              {
                expression: String.raw`window\_post`,
                annotation: [
                  "k=WindowPoSt이면 마감 기준 시점에 정한 섹터들의 보관 상태를 확인한다.",
                  "WindowPoStConfig에 맞는 함수로 보낸다.",
                ],
              },
              {
                expression: String.raw`winning\_post`,
                annotation: [
                  "k=WinningPoSt이면 해당 에포크의 블록 생성 자격을 확인한다.",
                  "Window 설정으로는 질문이 달라지므로 거부한다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: "R",
                name: "API 선택",
                description:
                  "승인한 증명 작업을 해당 종류의 함수로 보낸다.",
              },
              {
                symbol: "k",
                name: "증명 종류",
                description:
                  "작업에서 확인할 PoRep, WindowPoSt, WinningPoSt 가운데 하나다.",
              },
              {
                symbol: "seal_*",
                name: "실링 단계",
                description: "복제본을 만들고 증명하는 PC1·PC2·C1·C2 단계의 함수다.",
              },
              {
                symbol: "window_post",
                name: "정기 보관 확인",
                description:
                  "이번 마감에 해당하는 섹터들의 보관 상태를 증명할 때 호출한다.",
              },
              {
                symbol: "winning_post",
                name: "블록 후보 자격 확인",
                description:
                  "블록 후보를 정할 때 뽑힌 섹터의 증명을 만드는 함수다.",
              },
            ]}
            assumptions={[
              "설정 자료형, 등록한 증명 버전, 매개변수 목록은 같은 설정을 가리켜야 한다.",
              "알 수 없는 유형이거나 증명 종류와 설정이 맞지 않으면 함수를 호출하기 전에 거부한다.",
            ]}
            interpretation="WindowPoStConfig로 winning_post를 호출하려는 요청은 정기 보관 확인과 블록 후보 자격 확인이 뒤섞인 경우다. 다른 함수로 대신 처리하지 않고 거부한다."
          />
          <div id="paper-rust-fil-proofs-api">
            <CitationBlock
              type="code"
              citeKey={1}
              source="rust-fil-proofs API · commit d451d23"
              href={RFP}
            >
              <p><strong>문제</strong> 증명할 내용마다 공개 함수와 설정 자료형을 구분하고 호출 규약을 일정하게 유지해야 한다.</p>
              <p><strong>핵심 기여</strong> 실링, WindowPoSt, WinningPoSt 증명을 만들고 검증하는 함수와 공통 자료형을 제공한다.</p>
              <p><strong>중요 가정</strong> 커밋 d451d23의 등록된 증명 종류, 매개변수, 의존성과 기능 구성을 함께 고정한다.</p>
              <p><strong>근거 범위</strong> 지정한 버전의 rust-fil-proofs 공개 API 소스에서 확인한 동작에 한정한다.</p>
              <p><strong>일반화 금지</strong> API가 존재해도 현재 네트워크에서의 활성 여부, 매개변수의 출처, 일정한 성능과 파일 전달 서비스 수준(SLA)은 따로 확인해야 한다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="phase-envelope" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            02 · 같은 작업의 결과인지 확인하기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            파일 이름이 같으면 다음 단계에서 그대로 써도 될까?
          </h2>
          <PhaseChainViz />
          <p>
            섹터 B의 PC1에서 만든 레이블을 섹터 A의 PC2에 넣었다고 하자. 출력의 자료형 이름이 맞아도 두 결과는 서로 다른 작업에서 나왔다. 예전에 쓰던 매개변수 캐시를 불러왔을 때도 같은 문제가 생긴다. 이를 구별하려면 각 단계마다 앞 단계 결과의 요약값, 출력 형식과 요약값, 캐시 파일의 이름과 크기를 기록한다.
          </p>
          <p>
            증명 설정, 섹터와 제공자의 식별 정보, 난수를 얻은 에포크와 용도, 실행 파일 버전과 작업 완료 여부도 남긴다. 한 번의 실링에 쓰인 설정, 단계별 입력과 결과, 캐시, 실행 파일 버전을 한 작업 세대로 묶는다.{" "}
            <a
              className="text-primary hover:underline"
              href="/cs/gpu/filecoin-gpu-proofs#phase-chain"
            >
              GPU에서 단계별 결과를 연결하는 원칙
            </a>
            을 Rust 함수가 실제로 돌려주는 값에 적용한 것이다.
          </p>
          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="StackedGraph"
              onClick={() =>
                sidebar.open("stacked-graph", codeRefs["stacked-graph"])
              }
            />
            <CodeViewButton
              label="PC1 — labeling"
              onClick={() => sidebar.open("seal-pc1", codeRefs["seal-pc1"])}
            />
            <CodeViewButton
              label="PC2 — TreeC/TreeR"
              onClick={() => sidebar.open("seal-pc2", codeRefs["seal-pc2"])}
            />
            <CodeViewButton
              label="C2 — Groth16 SNARK"
              onClick={() => sidebar.open("seal-c2", codeRefs["seal-c2"])}
            />
          </div>
          <ExplainedFormula
            question="각 단계의 작업 기록을 구별하는 값은 어떻게 정할까?"
            idea={
              <>
                증명 설정에 앞 단계의 기록을 연결하면 더 앞선 입력까지 추적할 수 있다. 여기에 현재 단계의 입력과 출력, 캐시 목록, 코드 버전을 정해진 형식으로 묶어 요약값을 구한다.
              </>
            }
            formula={String.raw`J_i=H(P\|J_{i-1}\|H(I_i)\|H(O_i)\|H(C_i)\|v)`}
            mobileFormula={String.raw`\begin{aligned}J_i=H(&P\|J_{i-1}\\&\|H(I_i)\\&\|H(O_i)\\&\|H(C_i)\|v)\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}J_i=H(&\underbrace{P}_{\text{증명 설정}}\|\underbrace{J_{i-1}}_{\text{앞 단계 기록}}\\&\|\underbrace{H(I_i)\|H(O_i)}_{\text{입력·출력 요약값}}\\&\|\underbrace{H(C_i)}_{\text{캐시 목록}}\|\underbrace{v}_{\text{버전}})\end{aligned}`}
            operations={[
              {
                expression: String.raw`P\|J_{i-1}`,
                annotation: [
                  "증명 종류와 섹터, 매개변수에 직전 단계에서 승인한 기록을 연결한다.",
                  "다른 섹터의 PC1 결과가 PC2에 들어가면 작업 기록이 맞지 않는다.",
                ],
              },
              {
                expression: String.raw`H(I_i)\|H(O_i)`,
                annotation: [
                  "자료형이 정해진 입력과 레이블, 커밋값, 증명 바이트 같은 출력의 요약값을 쓴다.",
                ],
              },
              {
                expression: String.raw`H(C_i)\|v`,
                annotation: [
                  "캐시 파일의 이름, 크기, 요약값과 실행 파일 버전을 확인한다.",
                  "오래된 매개변수 캐시를 쓰면 출력이 같아도 J_i가 달라진다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: "J_i",
                name: "단계별 작업 식별값",
                description: "i번째 API 실행 결과를 구별하는 값이다.",
              },
              {
                symbol: "P",
                name: "증명 설정",
                description: "증명 종류와 섹터, API, 매개변수를 식별하는 정보다.",
              },
              {
                symbol: "J_{i-1}",
                name: "앞 단계의 결과",
                description: "바로 앞 단계에서 승인한 작업 기록의 식별값이다.",
              },
              {
                symbol: "I_i",
                name: "단계별 입력",
                description:
                  "공개 입력과 비공개 입력을 자료형별로 정해진 형식에 맞춰 표현한 값이다.",
              },
              {
                symbol: "O_i",
                name: "단계별 출력",
                description:
                  "레이블, 커밋값, 기본 증명에 쓰는 입력이나 증명 바이트다.",
              },
              {
                symbol: "C_i",
                name: "캐시 목록",
                description: "캐시 파일마다 이름과 크기, 내용의 요약값을 적은 목록이다.",
              },
              {
                symbol: "v",
                name: "버전",
                description: "실행 파일과 소스, 자료 형식의 버전이다.",
              },
            ]}
            assumptions={[
              "모든 항목은 자료형과 길이를 고정하고 정해진 형식으로 표현한다.",
              "요약값만으로는 캐시 내용이 작업에 적합한지, 증명이 검증을 통과하는지 알 수 없다.",
            ]}
            interpretation="결과 바이트가 같아도 매개변수 목록이나 앞 단계의 섹터 기록이 다르면 작업 식별값 J_i도 달라야 한다."
          />
        </section>

        <section id="verification-router" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            03 · 원래 요청과 증명 대조하기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            증명 바이트를 읽을 수 있으면 승인해도 될까?
          </h2>
          <AcceptGateViz />
          <p>
            검증기는 증명의 길이를 확인한 뒤 원래 요청에서 확인하려던 공개 정보를 다시 구성한다. 증명 종류에 따라 필요한 정보가 달라진다.
          </p>
          <ul className="grid grid-cols-1 gap-3 wrap-anywhere sm:grid-cols-3">
            <li className="rounded-lg border border-border p-4">
              <strong>PoRep</strong>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                원본의 커밋값 CommD, 복제본의 커밋값 CommR, 제공자, 섹터, 난수와 설정을 묶는다.
              </p>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>PoSt</strong>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                난수, 제공자, 섹터 ID, CommR와 PoSt 종류를 묶는다.
              </p>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>묶음 증명</strong>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                공개 입력을 나열한 순서와 증명을 묶을 때 쓴 설정까지 고정한다.
              </p>
            </li>
          </ul>
          <p>
            증명 바이트를 정해진 형식으로 읽고 공개 정보가 요청과 같은지 대조한다. 매개변수와 검증 키(VK)가 허용된 조합인지 확인하고 실제 증명 검증까지 통과해야 승인 기록을 남긴다.
          </p>
          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="FallbackPoSt PublicInputs"
              onClick={() =>
                sidebar.open("fallback-vanilla", codeRefs["fallback-vanilla"])
              }
            />
          </div>
          <ExplainedFormula
            question="증명을 승인하려면 어떤 네 가지 조건이 필요할까?"
            idea={
              <>
                허용된 설정인지, 바이트 형식이 맞는지, 요청한 내용과 일치하는지, 검증에 성공했는지 확인한다. 네 조건이 모두 참이어야 한다.
              </>
            }
            formula={String.raw`A=P_{ok}\land D_{ok}\land S_{expected}\land V(\pi,S,P)`}
            mobileFormula={String.raw`\begin{aligned}A&=P_{ok}\land D_{ok}\\&\land S_{expected}\\&\land V(\pi,S,P)\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}A&=\underbrace{P_{ok}}_{\text{설정·검증 키}}\land\underbrace{D_{ok}}_{\text{형식 일치}}\\&\land\underbrace{S_{expected}}_{\text{요청과 일치}}\land\underbrace{V(\pi,S,P)}_{\text{검증 성공}}\end{aligned}`}
            operations={[
              {
                expression: String.raw`P_{ok}\land D_{ok}`,
                annotation: [
                  "증명 종류와 매개변수, 검증 키, 버전이 허용 목록에 있어야 한다.",
                  "길이와 체·군 원소의 표현 형식도 맞아야 한다.",
                ],
              },
              {
                expression: String.raw`S_{expected}`,
                annotation: [
                  "해당 증명이 요구하는 CommD·CommR, 증명자와 섹터, 난수가 요청과 같아야 한다.",
                  "PoSt는 검사 대상 섹터의 순서가 달라도 이 값이 0이다.",
                ],
              },
              {
                expression: String.raw`V(\pi,S,P)`,
                annotation: [
                  "설정 P의 검증기가 증명 π와 공개 정보 S를 검사한다.",
                  "통과해도 마감 전에 체인에 포함됐는지는 따로 확인한다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: "A",
                name: "승인 여부",
                description: "증명 기록을 승인하면 1이다.",
              },
              {
                symbol: "P_{ok}",
                name: "설정 허용 여부",
                description:
                  "증명 종류, 매개변수, 검증 키, 버전이 모두 허용되면 1이다.",
              },
              {
                symbol: "D_{ok}",
                name: "표현 형식 확인",
                description:
                  "길이와 체·군 원소의 표현 형식이 유효하면 1이다.",
              },
              {
                symbol: "S_{expected}",
                name: "요청과의 일치 여부",
                description:
                  "요청에 명시한 식별 정보와 커밋값, 난수와 순서가 일치하면 1이다.",
              },
              {
                symbol: "V",
                name: "검증기",
                description:
                  "설정 P에 따라 증명 π와 공개 정보 S를 검사한다.",
              },
              {
                symbol: String.raw`\pi`,
                name: "증명 바이트",
                description: "정해진 형식으로 표현한 검증 대상 증명이다.",
              },
            ]}
            assumptions={[
              "응용 프로그램은 신뢰할 수 있는 작업 기록이나 체인 상태에서 원래 확인하려던 공개 정보를 구성한다.",
              "증명 검증에 성공하더라도 마감 내 포함 여부나 서비스 이용 가능성은 따로 확인한다.",
            ]}
            interpretation="다른 섹터 순서나 다른 난수로 만든 증명이 그 자체로 유효해도 원래 요청과 일치하지 않는다. 이때 S_expected가 0이므로 승인을 거부한다."
          />
          <div id="paper-rust-fil-proofs-seal">
            <CitationBlock
              type="code"
              citeKey={2}
              source="rust-fil-proofs seal API · commit d451d23"
              href={SEAL}
            >
              <p><strong>문제</strong> PoRep 단계마다 자료형에 맞는 결과와 증명 바이트를 만들고 원래 확인하려던 공개 입력으로 검증해야 한다.</p>
              <p><strong>핵심 기여</strong> PC1·PC2·C1·C2와 커밋값 확인, NI-PoRep 증명 묶기, 검증에 쓰는 함수를 구현한다.</p>
              <p><strong>중요 가정</strong> 지정한 커밋의 트리 유형, PoRepConfig, 매개변수 캐시와 순서가 정해진 묶음 입력을 쓴다.</p>
              <p><strong>근거 범위</strong> rust-fil-proofs에서 실링과 검증을 조율하는 소스에 한정한다.</p>
              <p><strong>일반화 금지</strong> 이 코드만으로 초기 설정 절차의 신뢰성, 모든 네트워크에서의 활성 여부, GPU 가속 효과, 모든 비정상 입력에 대한 파서의 안전성을 보장할 수 없다.</p>
            </CitationBlock>
          </div>
          <div id="paper-filecoin-pos-spec">
            <CitationBlock
              type="code"
              citeKey={3}
              source="Filecoin proof-of-storage spec · commit a950028"
              href={POS_SPEC}
            >
              <p><strong>문제</strong> PoRep와 PoSt가 각각 무엇을 증명하는지 구분해야 한다.</p>
              <p><strong>핵심 기여</strong> PoRep로 확인하는 복제본의 관계와 PoSt, Window, Winning의 증명 목적을 구분해 설명한다.</p>
              <p><strong>중요 가정</strong> 네트워크 버전별 액터 규칙과 매개변수는 지정한 구현에서 따로 확인한다.</p>
              <p><strong>근거 범위</strong> Filecoin 저장 증명 프로토콜의 정의에 한정한다.</p>
              <p><strong>일반화 금지</strong> 현재 Lotus 스케줄러나 PDP의 동작, 파일 전달 성공, 일정한 처리 시간은 이 명세만으로 알 수 없다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="release-gate" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            04 · 운영에 쓸 버전 고르기
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            저장 증명 프로그램의 새 버전을 언제 채택할까?
          </h2>
          <ProofReleaseViz />
          <p>
            성공 사례를 확인한 다음에는 증명 종류마다 한 조건씩 어긋나는 시험 자료를 넣어 본다.
          </p>
          <ul className="grid grid-cols-1 gap-3 wrap-anywhere sm:grid-cols-3">
            <li className="rounded-lg border border-border p-4">
              <strong>PoRep</strong>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                CommD, CommR, 섹터, 티켓, 캐시 중 하나를 바꾼다.
              </p>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>WindowPoSt</strong>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                마감, 난수, 해당 시점의 섹터 목록, 건너뛸 섹터 중 하나를 바꾼다.
              </p>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>WinningPoSt</strong>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                에포크, 증명 종류, 섹터 수 중 하나를 바꾼다.
              </p>
            </li>
          </ul>
          <p>각 사례를 독립된 검증기로 다시 확인해 거부 판정이 일치하는지 본다.</p>
          <p>
            같은 설정에서 매개변수를 처음 읽을 때와 캐시에 둔 뒤 다시 읽을 때를 나눠 측정한다. 입출력, 기본 증명(vanilla proof), SNARK, 검증, 대기에 걸린 시간과 최대 메모리 사용량을 기록한다. 새 실행 파일을 일부에 먼저 적용해 보고 문제가 생기면 실행 파일과 매개변수 목록, 검증 키 허용 목록을 모두 이전 버전으로 되돌린다.
          </p>
          <ExplainedFormula
            question="증명 작업 한 건이 끝나기까지 걸린 시간을 어떻게 기록할까?"
            idea={
              <>
                접수부터 검증을 마칠 때까지 실제로 흐른 시간과 단계별 시간을 함께 보고한다. 여러 단계가 겹치면 전체 완료 시점을 결정한 작업 순서도 기록한다.
              </>
            }
            formula={String.raw`T_{job}=T_{admit}+T_{io}+T_{vanilla}+T_{snark}+T_{verify}+T_{queue}`}
            mobileFormula={String.raw`\begin{aligned}T_{job}&=T_{admit}+T_{io}\\&+T_{vanilla}\\&+T_{snark}\\&+T_{verify}+T_{queue}\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}T_{job}&=\underbrace{T_{admit}}_{\text{설정·캐시 확인}}+\underbrace{T_{io}}_{\text{복제본·트리 읽기}}\\&+\underbrace{T_{vanilla}+T_{snark}}_{\text{머클 경로·회로 증명}}\\&+\underbrace{T_{verify}}_{\text{독립 검증}}+\underbrace{T_{queue}}_{\text{작업 대기}}\end{aligned}`}
            operations={[
              {
                expression: String.raw`T_{admit}+T_{io}`,
                annotation: [
                  "설정과 매개변수, 입력, 캐시를 확인한 뒤 복제본과 트리, 캐시를 읽고 쓴다.",
                  "입출력 시간이 늘어나면 GPU 커널에서 아낀 시간을 상쇄할 수 있다.",
                ],
              },
              {
                expression: String.raw`T_{vanilla}+T_{snark}`,
                annotation: [
                  "레이블과 머클 경로를 처리하고 회로 증명을 만들거나 여러 증명을 묶는다.",
                ],
              },
              {
                expression: String.raw`T_{verify}+T_{queue}`,
                annotation: [
                  "원래 요청에 대한 독립 검증 시간과 자원 배정을 기다린 시간을 센다.",
                  "단계가 겹치면 전체 완료 시점을 결정한 경로의 실제 소요 시간도 따로 기록한다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: "T_{job}",
                name: "작업 완료 시간",
                description:
                  "접수부터 검증을 마친 기록이 생길 때까지 실제로 흐른 시간이다.",
              },
              {
                symbol: "T_{admit}",
                name: "접수",
                description:
                  "설정, 매개변수, 입력과 캐시를 확인하는 시간이다.",
              },
              {
                symbol: "T_{io}",
                name: "입출력",
                description: "복제본과 트리, 캐시를 읽고 쓰는 시간이다.",
              },
              {
                symbol: "T_{vanilla}",
                name: "기본 증명",
                description:
                  "레이블, 머클 경로와 기본 증명을 처리하는 시간이다.",
              },
              {
                symbol: "T_{snark}",
                name: "SNARK",
                description: "회로 증명을 만들거나 여러 증명을 묶는 시간이다.",
              },
              {
                symbol: "T_{verify}",
                name: "검증",
                description:
                  "원래 요청과 맞는지 독립된 검증기로 확인하는 시간이다.",
              },
              {
                symbol: "T_{queue}",
                name: "대기",
                description:
                  "자원 배정과 스케줄러의 작업 시작을 기다린 시간이다.",
              },
            ]}
            assumptions={[
              "여러 단계가 겹치면 각 시간을 단순히 더할 때 중복이 생기므로 실제 완료까지 걸린 시간도 기록한다.",
              "증명 목적과 설정, 입력 분포, 캐시가 비어 있는지 이미 준비돼 있는지가 같은 경우끼리 비교한다.",
            ]}
            interpretation="GPU 커널이 빨라져도 입출력이나 대기 시간이 늘면 전체 시간 Tjob은 줄지 않을 수 있다. 증명 종류마다 지켜야 할 마감의 목적이 다르므로 시간을 한 숫자로 합치지 않는다."
          />
          <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground">
            <strong className="text-foreground">복습 문제 10개</strong>를 풀 때는 세 증명의 목적과 설정별 함수, 단계별 작업 기록과 캐시 세대, 공개 정보와 증명을 묶는 순서를 먼저 대조한다. 잘못된 입력에 대한 판정, 단계별 시간과 전체 경과 시간(e2e), 이전 버전으로 돌아갈 조건까지 정리하면 10개 모두 이 글에서 답을 찾을 수 있다.
          </aside>
        </section>
      </article>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ "rust-fil-proofs": filProofsTree }}
        projectMetas={{
          "rust-fil-proofs": {
            id: "rust-fil-proofs",
            label: "rust-fil-proofs · Rust",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </>
  );
}
