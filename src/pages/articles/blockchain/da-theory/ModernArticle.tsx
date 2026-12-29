import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_4, SECTION_5, SECTION_8, SECTION_13, SECTION_14 } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import DataAvailabilityLocator, { DataAvailabilityMapReturn } from "./DataAvailabilityLocator";
import { DAArchitectureViz, DataAvailabilityTraceViz, ErasureGridViz } from "./viz/ModernDAViz";
import RsCurveViz from "./viz/RsCurveViz";
import BlobSidecarViz from "./viz/BlobSidecarViz";
import PeerDasColumnViz from "./viz/PeerDasColumnViz";
import CelestiaSquareViz from "./viz/CelestiaSquareViz";
import SamplingMissViz from "./viz/SamplingMissViz";

function Boundary({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-l-2 border-primary/45 pl-4">
      <h3 className="break-keep text-sm font-bold text-foreground">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-muted-foreground">{children}</div>
    </div>
  );
}

export default function ModernDAArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6 scroll-mt-20">
        <h2 className="mt-2 break-keep text-3xl font-bold tracking-tight">받은 네 조각으로 원본 네 조각을 되찾는다</h2>
        <DataAvailabilityTraceViz />
        <p className="text-lg leading-8 text-foreground/90">롤업이 거래 묶음을 게시했다. 원본을 D0~D3 네 조각으로 나누고 P4~P7을 더해 여덟 조각을 만들었다고 하자. 검증자가 서로 다른 보관자에게서 받은 조각은 D1·P4·P6·P7이다. 이 네 조각만으로 빠진 D0·D2·D3을 되찾을 수 있을까?</p>
        <p>검증자는 게시자가 남긴 약속값에 조각을 하나씩 대조한 뒤 실제로 원본을 복원한다. 한 조각이 맞아도 다른 조각은 못 받을 수 있다. 조각이 많아도 만든 규칙이 다르면 복원에 실패한다. <Link to="/cs/blockchain/da-validation#overview">다음 글</Link>에서 이 차이로 버전 변경을 시험하고 되돌리는 법을 살펴본다.</p>
        <DataAvailabilityLocator current="da-theory" />
      </section>

      <section id="black-box" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">원본을 늘리고 나눠 보관한 뒤 복원한다</h2>
        <ShortExplainer spec={SECTION_2} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm sm:grid-cols-5">
          {[
            ["1", "늘리기", "D0~D3 → P4~P7"],
            ["2", "약속하기", "나중에 대조할 짧은 값 공개"],
            ["3", "나누기", "서로 다른 보관 경로"],
            ["4", "확인하기", "위치·증거·응답 시간"],
            ["5", "복원하기", "유효 조각 4개 → 원본"],
          ].map(([number, title, body]) => (
            <li key={number} className="min-w-0 bg-background p-3">
              <span className="font-mono text-xs font-black text-primary">{number}</span>
              <strong className="mt-1 block break-keep text-xs">{title}</strong>
              <span className="mt-2 block break-keep text-xs leading-5 text-muted-foreground">{body}</span>
            </li>
          ))}
        </ol>
        <p>게시자는 어떤 자료를 올렸는지 나중에 대조할 수 있도록 짧은 값 하나를 공개한다. 이 약속값으로 받은 조각을 검사하고, 복원 규칙으로 빠진 값을 계산한다. 보관 경로를 나누는 이유는 일부 경로가 막혀도 다른 곳에 자료를 요청하기 위해서다.</p>
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">8개 중 4개로 복원할 수 있는 조건</h2>
        <ErasureGridViz />
        <p>원본과 크기가 같은 여분 네 조각을 더하면 저장 공간이 두 배로 늘어난다. 그 대가로 빠진 자리를 알고 손상된 값을 걸러 낼 수 있다면 여덟 자리 중 서로 다른 네 자리의 값으로 원본을 되찾을 수 있다. 이때 “절반을 잃어도 된다”는 말이 성립한다.</p>
      </section>

      <section id="separation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조각과 복원 규칙과 응답을 따로 확인하는 이유</h2>
        <ShortExplainer spec={SECTION_4} />
        <div className="not-prose grid gap-5 md:grid-cols-3">
          <Boundary title="받은 조각은 약속값과 맞을까?">
            <p>받은 조각과 증거를 약속값에 대조한다. D1이 맞아도 P4를 누가 보관하는지는 모른다.</p>
          </Boundary>
          <Boundary title="같은 규칙으로 만든 조각일까?">
            <p>조각 번호와 인코딩 규칙을 고정한 뒤 원본을 복원해 본다. 잘못 만든 여분 조각은 많아도 쓸 수 없다.</p>
          </Boundary>
          <Boundary title="마감 전에 충분히 받았을까?">
            <p>서로 다른 위치와 경로에서 받은 응답을 기록한다. 한 보관자가 모든 요청을 통제하면 경로가 독립적이라고 볼 수 없다.</p>
          </Boundary>
        </div>
      </section>

      <section id="names" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조각 하나의 진위와 자료 전체의 가용성</h2>
        <ShortExplainer spec={SECTION_5} />
        <dl className="not-prose space-y-4">
          <div className="border-y border-border py-4"><dt className="font-bold">받은 조각의 진위 확인 → 진위성(authenticity)</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">KZG 증명이나 머클 증명으로 받은 값이 약속한 자료에 속하는지 확인한다.</dd></div>
          <div className="border-b border-border pb-4"><dt className="font-bold">복원용 조각이 같은 규칙을 따름 → 인코딩 유효성(encoding validity)</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">리드·솔로몬 부호의 규칙, 조각 번호와 부호 설정이 맞는지 확인한다.</dd></div>
          <div className="border-b border-border pb-4"><dt className="font-bold">자료를 제때 다시 얻을 수 있음 → 데이터 가용성(data availability)</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">정해진 네트워크·표본·응답 시간 조건에서 복원에 필요한 수만큼 조각을 얻을 수 있는 성질이다.</dd></div>
          <div className="border-b border-border pb-4"><dt className="font-bold">전체 대신 일부 위치를 요청함 → 데이터 가용성 표본 추출(DAS)</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">무작위로 뽑거나 프로토콜이 정한 위치를 요청해 누락을 놓칠 가능성을 낮춘다.</dd></div>
        </dl>
        <p>실행 결과가 올바른지 묻는 유효성(validity) 검사는 따로 한다. 모든 자료를 받아도 계산은 틀릴 수 있고, 계산 증명이 맞아도 자료를 못 받을 수 있다.</p>
      </section>

      <section id="erasure-code" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">리드·솔로몬 부호로 여분 네 조각을 만드는 법</h2>
        <RsCurveViz />
        <p>리드·솔로몬(Reed–Solomon) 부호의 계산을 따라가 보자. 유한체에서 D0~D3 네 값을 지나는 3차 이하 다항식을 정한다. 다른 네 지점에서 값을 구하면 P4~P7이다. 전체 8개 중 원본이 4개라서 (8,4) 부호라고 부른다. 원본이 차지하는 비율(부호율)은 4÷8=1/2이고 원본 대비 추가 공간의 비율은 (8−4)÷4=1이다.</p>
        <p>빠진 위치를 아는 경우를 누락(erasure)이라고 한다. 서로 다른 네 지점의 정확한 값으로 다항식을 되찾는 과정을 보간이라 부른다. 그렇다면 오류(error)가 난 위치도 모르면 어떨까? 위치와 값을 함께 찾아야 해서 같은 수의 여분으로 고칠 수 있는 오류가 줄어든다. <Link to="/cs/blockchain/erasure-coding#reed-solomon">소거 부호 글</Link>로 넘어가 다항식과 거리 계산도 살펴보자.</p>
      </section>

      <section id="eip4844" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">EIP-4844에서 합의 노드가 받는 블롭 한 개의 크기</h2>
        <BlobSidecarViz />
        <p>EIP-4844의 3번 형식(Type-3) 거래는 큰 자료 묶음인 블롭(blob)을 버전 해시(versioned hash) 목록으로 가리킨다. 합의 계층에서는 블롭 원문과 KZG 약속값(commitment), 증명(proof)을 사이드카(sidecar)에 담아 전파한다.</p><p>프로토콜은 거래의 버전 해시와 약속값의 연결을 검사한다. 이더리움 가상 머신(EVM)의 계약은 BLOBHASH로 버전 해시를 읽을 수 있다. 블롭 원문은 이 명령으로 읽을 수 없다.</p>
        <ExplainedFormula
          question="EIP-4844에서 블롭 하나는 몇 바이트일까?"
          idea={<>블롭에는 유한체 원소가 4,096개 들어간다. 하나마다 32바이트를 배정하므로 총 131,072바이트, 곧 128 KiB다.</>}
          formula={String.raw`B_{blob}=4096\;\text{elements}\times32\;\text{bytes/element}=131072\;\text{bytes}=128\;\text{KiB}`}
            mobileFormula={String.raw`\begin{aligned}B_{blob}&=4096\times32\;\text{B}\\&=131072\;\text{B}\\&=128\;\text{KiB}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}B_{blob}&=\underbrace{4096}_{\text{자리 수}}\times\underbrace{32}_{\text{바이트/자리}}\\&=\underbrace{131072\;\text{B}}_{128\;\text{KiB}}\end{aligned}`}
          operations={[
            { expression: String.raw`4096\;\text{elements}\times32\;\text{bytes/element}`, annotation: ["4,096개 자리에", "자리마다 32바이트를 곱한다", "각 값은 유한체의 범위를 따라야 한다"] },
            { expression: String.raw`131072\;\text{bytes}=128\;\text{KiB}`, annotation: ["131,072÷1,024=128", "임의 파일 128 KiB를 그대로 넣는다는", "뜻은 아니다"] },
          ]}
          terms={[
            { symbol: "B_{blob}", name: "블롭의 크기", description: "EIP-4844에서 정한 블롭 한 개의 직렬화 길이다." },
            { symbol: "4096", name: "유한체 원소 수", description: "FIELD_ELEMENTS_PER_BLOB가 정한 자리 수다." },
            { symbol: "32", name: "원소당 바이트 수", description: "BYTES_PER_FIELD_ELEMENT가 정한 각 자리의 길이다." },
          ]}
          assumptions={["EIP-4844의 블롭 직렬화 상수를 쓴다.", "원소 값은 BLS 모듈러스보다 작아야 하므로 임의의 32바이트를 모두 쓸 수는 없다.", "블록당 블롭 수와 가격 설정은 포크별로 따로 정한다."]}
          interpretation="블롭 한 개의 크기는 고정돼 있어도 블록당 허용량과 가격은 달라질 수 있다. EIP-4844에서 합의 노드는 사이드카 전체를 받는다. 표본 검사는 뒤에 나온 방식이다."
        />
        <div id="paper-eip4844">
          <CitationBlock source="EIP-4844 · Shard Blob Transactions" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-4844">
            <p><strong>문제</strong> 롤업 자료를 EVM 상태에 저장할 때보다 적은 비용으로 합의 계층에서 임시로 운반하려면 어떻게 해야 할까?</p>
            <p><strong>기여</strong> 블롭 거래와 사이드카의 구성을 정하고 KZG 약속값과 버전 해시의 관계, 블롭 가스의 계산 규칙을 명시했다.</p>
            <p><strong>범위</strong> 이 명세는 EIP-4844의 운반과 검증을 다룬다. 후속 표본 검사나 롤업 실행 결과는 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="kzg" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">KZG 증명으로 확인하는 값은 어디까지일까?</h2>
        <ShortExplainer spec={SECTION_8} />
        <p>KZG 다항식 약속은 큰 다항식을 고정 길이의 군 원소 하나로 나타낸다. 특정 위치의 값에는 그 값이 약속과 일치함을 보이는 짧은 증명(opening proof)이 붙는다. PeerDAS에서 검증자는 셀(cell) 증명으로 받은 셀과 확장한 블롭의 다항식이 일치하는지 확인한다.</p>
        <p>검사를 통과한 범위는 받은 조각까지다. 다른 열의 보관자와 요청 경로의 독립성, 응답 마감 시각은 따로 확인한다. 실제로 충분한 조각을 받아 복원할 수 있는지도 살핀다.</p>
        <div id="paper-kzg">
          <CitationBlock source="Kate–Zaverucha–Goldberg · Constant-Size Commitments to Polynomials" citeKey={2} href="https://www.iacr.org/archive/asiacrypt2010/6477178/6477178.pdf">
            <p><strong>문제</strong> 다항식에 대한 약속값과 특정 위치의 값을 뒷받침할 증명을 모두 짧게 만들려면 어떻게 해야 할까?</p>
            <p><strong>기여</strong> 쌍선형 페어링과 구조화한 참조 정보를 이용해 크기가 일정한 다항식 약속을 제시했다.</p>
            <p><strong>범위</strong> 논문의 보안 가정과 초기 설정 모형에서 성립하는 약속의 성질을 다룬다. 네트워크에서 자료를 구할 수 있는지는 따로 확인한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="peerdas" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">PeerDAS는 각 행을 늘린 뒤 같은 번호의 칸을 모은다</h2>
        <PeerDasColumnViz />
        <p>PeerDAS에서는 블롭 하나를 한 행에 놓고 1차원 리드·솔로몬 부호로 가로 길이를 두 배로 늘린다. 각 행에서 같은 번호의 셀을 하나씩 모은 묶음이 데이터 열(data column)이다. 노드는 자신의 식별자(ID)로 정해지는 열을 맡아 보관하고, 다른 노드에 열을 요청해 각 슬롯에서 표본을 검사한다.</p>
        <p>서로 다른 유효한 열을 전체의 절반 이상 확보하면 각 행의 다항식을 보간해 확장한 행 전체를 되찾을 수 있다. 행을 쌓으면 표처럼 보이지만 세로 방향으로는 여분의 행을 만들지 않는다.</p>
        <div id="paper-peerdas">
          <CitationBlock source="Ethereum consensus-specs v1.6.1 · Fulu DAS core" citeKey={3} href="https://github.com/ethereum/consensus-specs/blob/v1.6.1/specs/fulu/das-core.md">
            <p><strong>문제</strong> 모든 합의 노드가 모든 블롭을 받느라 쓰는 대역폭을 줄이면서 복원 가능성을 어떻게 확인할까?</p>
            <p><strong>기여</strong> 데이터 열을 구성하는 법과 보관할 열을 정하는 규칙, 표본 검사와 열 50%로 복원하는 조건을 제시했다.</p>
            <p><strong>범위</strong> Fulu 규격 v1.6.1을 기준으로 삼았다. 이후 버전의 설정값과 셀레스티아식 2차원 부호는 별개다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="celestia" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">셀레스티아는 행과 열을 모두 늘려 2차원으로 확장한다</h2>
        <CelestiaSquareViz />
        <p>셀레스티아(Celestia)의 자료를 4×4 정사각형에 담았다고 하자. 원본 16칸에서 각 행을 8칸으로 늘리고 그 결과의 각 열도 8칸으로 늘리면 8×8, 총 64칸이 된다. 부호율은 16÷64=1/4이다. 가로와 세로로 복원할 수 있어 좌표로 표본 조각(share)을 요청하고 행과 열을 따라 값을 되찾는다.</p>
        <p>부호율만 보고 아무 16칸이나 받으면 된다고 결론 내릴 수는 없다. 어느 행과 열에 조각이 모였는지도 중요하다. 이 2차원 확장 정사각형의 비율이나 표본 단위를 각 행만 한 방향으로 늘리는 PeerDAS에 그대로 적용할 수도 없다.</p>
        <div id="paper-celestia-2d">
          <CitationBlock source="Celestia App v10.5.0 · Data square layout" citeKey={4} href="https://github.com/celestiaorg/celestia-app/blob/v10.5.0/specs/src/data_square_layout.md">
            <p><strong>문제</strong> 이름 공간으로 구분한 블록 자료를 어떤 정사각형에 담아야 표본을 뽑고 원본을 복원할 수 있을까?</p>
            <p><strong>기여</strong> 공식 애플리케이션 명세에서 자료를 행과 열에 배치하고 정사각형을 확장하는 규칙을 설명한다.</p>
            <p><strong>범위</strong> 여기서 다룬 구조는 v10.5.0 기준이다. 다른 네트워크에서는 배치와 표본 수가 달라질 수 있다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="sampling" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">자료의 절반이 빠졌는데 열 번 모두 놓칠 확률</h2>
        <SamplingMissViz />
        <ExplainedFormula
          question="전체에서 f만큼을 숨겼을 때 표본을 s번 뽑고도 놓칠 확률은 얼마일까?"
          idea={<>모든 자리를 같은 확률로 뽑으면 한 번에 보이는 자리를 뽑을 확률은 1−f다. 매번 같은 조건에서 독립적으로 뽑으면 s번 연속으로 누락을 놓칠 확률은 1−f를 s번 곱한 값이다.</>}
          formula={String.raw`P_{miss}=(1-f)^s,\qquad f=\tfrac12,\;s=10 \Rightarrow P_{miss}=\tfrac1{1024}\approx0.0977\%`}
            mobileFormula={String.raw`\begin{aligned}P_{miss}&=(1-f)^s\\&=(1-\tfrac12)^{10}\\&=\tfrac1{1024}\\&\approx0.0977\%\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}P_{miss}&=\underbrace{(1-f)^s}_{\text{모두 놓칠 확률}}\\&=\underbrace{(1-\tfrac12)^{10}}_{f=1/2,\ s=10}\\&=\underbrace{\tfrac1{1024}}_{\approx0.0977\%}\end{aligned}`}
          operations={[
            { expression: String.raw`(1-f)^s`, annotation: ["한 표본이 숨기지 않은 곳에 떨어질", "확률 1−f를 독립 표본 s번 곱한다"] },
            { expression: String.raw`P_{miss}=\tfrac1{1024}`, annotation: ["(1/2)¹⁰=1/1,024", "탐지 확률은 약 99.9023%", "한 노드가 응답을 통제하면 쓸 수 없다"] },
          ]}
          terms={[
            { symbol: "f", name: "숨긴 비율", description: "전체 조각 중 숨겼다고 가정한 비율이다." },
            { symbol: "s", name: "표본 수", description: "균등하고 독립이라고 가정한 표본 수다." },
            { symbol: "P_{miss}", name: "놓칠 확률", description: "모든 표본이 보이는 영역에만 떨어져 숨김을 놓칠 확률이다." },
          ]}
          assumptions={["모든 위치를 같은 확률로 매번 다시 뽑고 응답자는 위치를 미리 모른다.", "응답 노드와 경로가 충분히 독립적이고 네트워크 고립(eclipse)과 경로 간 상관관계를 따로 점검한다.", "실제 값에 적용할 때는 인코딩 규칙과 복원 임계값에서 숨김 비율 f를 구한다.", "조각 증거와 응답 마감 시간을 별도로 확인한다."]}
          interpretation="이 예에서 누락을 찾아낼 확률은 약 99.9023%다. 열 번 모두 응답을 받아도 전체 시스템이 안전하다고 단정할 수 없다. 실제로는 표본 단위와 보관 규칙, 노드를 고르는 법과 복원 임계값이 이 모형의 전제에 맞는지 따져야 한다."
        />
        <div id="paper-fraud-da">
          <CitationBlock source="Al-Bassam et al. · Fraud and Data Availability Proofs" citeKey={5} href="https://arxiv.org/abs/1809.09044">
            <p><strong>문제</strong> 가벼운 클라이언트가 블록 전체를 받지 않고도 자료가 빠졌거나 인코딩이 잘못된 사실을 어떻게 알아챌까?</p>
            <p><strong>기여</strong> 2차원 소거 부호를 적용한 머클 트리에 무작위 표본 검사와 잘못을 입증하는 증명(fraud proof)을 결합했다.</p>
            <p><strong>범위</strong> 논문에서 정한 2차원 부호와 네트워크, 표본 모형을 전제로 한다. EIP-4844와 PeerDAS는 자료를 주고받는 단위부터 다르다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="comparison" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">세 방식에서 노드가 보관하고 요청하는 단위</h2>
        <DAArchitectureViz />
        <p>EIP-4844에서는 거래와 사이드카를 분리해 보내고 합의 노드는 블롭 전체를 받는다. PeerDAS에서는 블롭 행을 가로로 늘린 뒤 열 단위로 보관하고 표본을 뽑는다. 셀레스티아에서는 정사각형을 가로와 세로로 늘리고 좌표로 조각을 요청한다.</p>
      </section>

      <section id="failure-boundaries" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">자료를 되찾아도 실행 결과는 따로 검증한다</h2>
        <ShortExplainer spec={SECTION_13} />
        <ul className="space-y-3 pl-5 text-sm leading-7">
          <li>조각의 증거가 맞아도 나머지 조각이 있는지, 여러 노드가 자료를 보관하는지는 알 수 없다.</li>
          <li>복원에 성공해도 거래 실행 결과와 상태 변화는 따로 검증한다.</li>
          <li>한 검증자가 표본을 얻어도 네트워크에서 고립된 다른 검증자는 같은 자료를 받지 못할 수 있다.</li>
          <li>설명용 (8,4) 코드와 10회 표본 수를 실제 프로토콜의 고정 매개변수로 사용하지 않는다.</li>
        </ul>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">복원과 표본 검사를 구분하는 세 질문</h2>
        <ShortExplainer spec={SECTION_14} />
        <ol className="space-y-3 pl-5 text-sm leading-7">
          <li>한 조각을 검증하고도 전체 자료를 받을 수 있다고 단정하기 어려운 이유는 무엇일까? <span className="text-muted-foreground">(4절의 세 가지 검사)</span></li>
          <li>PeerDAS와 셀레스티아의 표는 어떤 방향으로 늘어날까? <span className="text-muted-foreground">(9절과 10절의 행과 열)</span></li>
          <li>어떤 네트워크 조건에서 표본 누락 확률 식을 쓸 수 없을까? <span className="text-muted-foreground">(11절의 확률 가정)</span></li>
        </ol>
      </section>

      <DataAvailabilityMapReturn current="da-theory" />
    </article>
  );
}
