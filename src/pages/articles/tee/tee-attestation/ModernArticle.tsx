import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AttestationViz } from "../tee-foundations-viz";
import FreshnessBindingViz from "./viz/FreshnessBindingViz";
import PairedGateViz from "./viz/PairedGateViz";
import { REPORTS, ROLES } from "./viz/sectionHeads.shorts";

export default function ModernTeeAttestationArticle() {
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6">
        <p className="text-sm font-semibold text-primary">급여 파일을 열기 전의 원격 증명</p>
        <h2 className="text-3xl font-bold tracking-tight">실행 환경을 확인한 뒤 급여 키를 줄지 판단한다</h2>
        <AttestationViz />
        <p className="text-lg leading-8 text-foreground/90">
          다른 컴퓨터에서 급여 앱을 다시 시작했다. 이 앱이 파일을 열려고 키를 요청한다. 어제 확인한 보고서가 있어도 오늘 같은 프로그램이 실행 중인지, 디버그용 이미지를 쓰는지까지는 알 수 없다.
        </p>
        <p>
          <strong>원격 증명</strong>은 상대 컴퓨터가 보낸 실행 환경의 증거를 미리 정한 조건과 대조하는 절차다. 증명자가 증거를 만들고 검증자가 기준값과 최신성을 확인한다. 검증 결과를 받은 키 관리 서비스는 어떤 업무에 키를 내줘도 되는지 따로 판단한다.
        </p>
        <ContentBoundary article="tee-attestation" />
      </section>

      <section id="roles-artifacts" className="space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 세 역할과 네 가지 자료</p>
        <h2 className="mt-2 text-2xl font-bold">보고서 작성과 증거 평가, 키 지급은 누가 맡을까?</h2>
        <ShortExplainer spec={ROLES} />
        <p>
          급여 앱이 실행되는 환경을 보고하는 쪽이 증명자(Attester), 제출한 자료를 평가하는 쪽이 검증자(Verifier)다. 키 관리 서비스처럼 평가 결과를 바탕으로 행동을 정하는 주체를 의존 당사자(Relying Party)라고 한다.
        </p>
        <div className="grid grid-cols-1 gap-3 wrap-anywhere md:grid-cols-2">
          {[
            ["증거(Evidence)", "증명자가 실행 환경의 측정값과 설정, 신뢰 컴퓨팅 기반(TCB)의 상태를 보고한 자료다. 이번 요청과의 연결을 확인할 값도 담는다."],
            ["보증 자료(Endorsement)", "제조사 등 보증 주체가 서명 키나 플랫폼의 특성을 뒷받침하기 위해 제공하는 인증서나 확인서다."],
            ["기준값(Reference Value)", "검증자가 증거와 대조할 값이다. 허용한 이미지의 해시값과 최소 보안 버전 번호(SVN), 설정값이 여기에 속한다."],
            ["증명 결과(Attestation Result)", "검증자가 증거에 평가 정책을 적용해 내린 판정이다. 지급 주체는 그 판정에 업무 정책을 적용한다."],
          ].map(([title, body]) => (
            <div key={title} className="min-w-0 rounded-lg border border-border p-4">
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          서명이 맞으면 해당 증명 키로 증거를 보호했다는 점을 확인할 수 있다. 검증자는 그 키의 인증서 체인을 신뢰할지, 측정값이 허용 목록에 있는지, TCB의 승인이 철회됐는지, 디버그 설정이 허용되는지를 따로 확인한다.
        </p>
        <p>
          지급 주체는 요청한 조직(테넌트)과 실행 지역, 실제로 실행한 프로그램을 식별할 정보까지 확인한다. 평가를 통과한 프로그램과 키를 받을 통신 상대가 같은지도 대조한다.
        </p>
        <div id="paper-rfc9334">
          <CitationBlock source="RFC 9334 · RATS Architecture" citeKey={1} href="https://www.rfc-editor.org/rfc/rfc9334.html">
            <p>프로세서와 통신 규약이 달라도 보고서 작성, 증거 평가, 권한 판단을 맡는 주체는 구분할 수 있다. 2023년에 나온 RFC 9334는 이 세 역할과 증거, 보증 자료, 기준값, 증명 결과, 최신성의 관계를 정리한다.</p>
            <p>이 문서는 특정 제조사에 의존하지 않는 정보 제공용 아키텍처 문서다. 역할과 자료, 신뢰 관계와 최신성을 설명하는 공통 용어의 근거로 쓴다. 특정 보고서의 인코딩이나 전송 규약을 표준화하거나 TEE의 보안 수준을 인증하지는 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="freshness-binding" className="space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 요청과 수신자 확인</p>
        <h2 className="mt-2 text-2xl font-bold">서명된 보고서에서 이번 요청을 확인하고 검증한 프로그램에만 키를 보낸다</h2>
        <FreshnessBindingViz />
        <p>
          지급 주체가 이번 요청에만 쓸 예측하기 어려운 값(nonce)을 발급한다. 검증자는 서명으로 보호한 보고서(quote) 안에 그 값이 있는지 확인한다. 서명 범위 밖의 값이나 이미 쓴 값으로는 증거가 이번 요청과 연결됐는지 확인할 수 없다.
        </p>
        <p>
          키를 평문 HTTP 응답으로 보내면 검증받은 프로그램이 실제 수신자인지 확인할 수 없다. 보고서의 애플리케이션 데이터에 담긴 공개키와 실제 TLS 세션의 통신 상대를 대조한다. 이처럼 검증한 프로그램과 전달 경로를 연결하는 일을 채널 바인딩이라고 한다.
        </p>
        <ExplainedFormula
          question="보고서 서명이 유효해도 급여 키 지급을 거부하는 이유는 무엇일까?"
          idea={<>서명, 최신성, 측정값, 신뢰 컴퓨팅 기반, 수신자 확인을 각각 1 또는 0으로 표시한다. 다섯 조건이 모두 1이어야 논리곱(∧)의 결과가 1이다.</>}
          formula={String.raw`R=S\land N\land M\land T\land B`}
          mobileFormula={String.raw`R=S\land N\land M\land T\land B`}
          annotatedFormula={String.raw`\underbrace{R}_{\text{키 지급}}=\underbrace{S}_{\text{서명 체인}}\land\underbrace{N}_{\text{최신성}}\land\underbrace{M}_{\text{측정값}}\land\underbrace{T}_{\text{TCB}}\land\underbrace{B}_{\text{수신자}}`}
          operations={[
            { expression: String.raw`S\land N\land M\land T\land B`, annotation: ["서명은 다섯 조건 중 하나다", "S=1이어도 이미 쓴 값이면 N=0 → R=0", "허용하지 않은 디버그 이미지면 M 또는 T가 0이다"] },
          ]}
          terms={[
            { symbol: "S", name: "서명 체인", description: "증거의 서명과 보증 자료, 인증서 체인을 허용된 신뢰 기준점까지 검증했다." },
            { symbol: "N", name: "최신성", description: "증거가 이번에 발급한 미사용 확인값이나 정책이 허용한 기간에 속한다." },
            { symbol: "M", name: "측정값", description: "실행 이미지와 설정이 해당 버전의 기준에 부합한다." },
            { symbol: "T", name: "신뢰 컴퓨팅 기반", description: "보안 버전과 검증용 보조 자료, 승인 철회 여부와 디버그 상태가 최소 요건을 충족한다." },
            { symbol: "B", name: "수신자 확인", description: "키를 받을 쪽의 공개키와 검증한 프로그램의 식별 정보가 같은 통신 세션에 연결돼 있다." },
            { symbol: "R", name: "지급 판정", description: "이 사례의 다섯 조건이 모두 1일 때만 급여 키를 지급한다." },
          ]}
          assumptions={[
            "모든 조건에 같은 증거와 일회용 값, 같은 판의 정책을 적용한다.",
            "만료됐거나 빠졌거나 의미를 알 수 없는 보고 항목을 자동으로 허용하지 않는다.",
            "R=1이어도 서비스의 가용성과 애플리케이션의 업무 처리 정확성까지 보장하지는 않는다.",
          ]}
          interpretation="S=1이어도 일회용 값을 재사용했다면 N=0이라 R=0이다. 허용하지 않은 디버그 이미지면 M 또는 T가 0이라 역시 지급을 거부한다. 정책상 거부와 운영 오류를 구별할 수 있도록 사유 코드를 남긴다."
        />
      </section>

      <section id="vendor-appraisal" className="space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 제조사별 보고서</p>
        <h2 className="mt-2 text-2xl font-bold">보고서 형식이 달라도 실행 대상과 플랫폼 상태, 요청과의 연결을 확인한다</h2>
        <ShortExplainer spec={REPORTS} />
        <p>
          어떤 프로그램이 실행됐는지 알아보려면 보고서의 어느 항목을 읽어야 할까? Intel 계열은 인클레이브나 신뢰 도메인(TD)의 측정값을 확인한다. AMD SEV-SNP에서는 시작할 때의 측정값을 읽는다.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-muted/50 text-left">
              <tr><th className="p-3">질문</th><th className="p-3">Intel 계열의 예</th><th className="p-3">AMD SNP의 예</th><th className="p-3">공통 판단 기준</th></tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              <tr><td className="p-3">무엇을 측정했나?</td><td className="p-3">인클레이브 또는 TD 측정값</td><td className="p-3">시작 측정값</td><td className="p-3">실행 프로그램의 식별 정보</td></tr>
              <tr><td className="p-3">플랫폼 상태는 어떤가?</td><td className="p-3">TCB 보안 버전(SVN)과 검증용 보조 자료의 상태</td><td className="p-3">보고한 TCB와 확정한 TCB</td><td className="p-3">최소 TCB 요건과 승인 철회 여부</td></tr>
              <tr><td className="p-3">이번 요청과 연결됐나?</td><td className="p-3">보고서 데이터와 일회용 값 확인 절차</td><td className="p-3">보고서 데이터</td><td className="p-3">최신성과 채널 바인딩</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          제조사별 보고서를 해석할 때는 원문과 해석 프로그램의 버전, 보조 자료의 요약값, 정책의 판을 함께 보관한다. 값이 없는 항목을 0이나 ‘정상’으로 채우지 않는다. 누락과 미지원, 만료와 폐기를 각각 구분한다.
        </p>
        <p>
          저장한 보조 자료를 오프라인에서 쓰면 외부 서비스가 일시적으로 멈춰도 판정을 이어 가는 데 도움이 된다. 다만 만료일을 확인하고 폐기 목록을 갱신해야 한다. 확인할 수 없는 상태를 자동으로 승인하지 않는다. 유예 정책을 검토할 때도 버전과 적용 기한, 판정 근거와 갱신 재시도 기록을 남긴다.
        </p>
        <div id="paper-amd-snp-attestation">
          <CitationBlock source="AMD SEV-SNP Firmware ABI Specification 1.59" citeKey={2} href="https://docs.amd.com/v/u/en-US/56860_PUB_SEV_SNP">
            <p>SNP 게스트가 보고서를 요청하고 검증자가 각 항목과 서명 체인을 읽으려면 펌웨어와 주고받는 규약(ABI)이 필요하다. AMD는 증명 보고서의 요청과 응답, 보고서 데이터와 TCB 관련 항목을 이 규격에서 정의한다.</p>
            <p>여기서는 2026년 8월에 공개된 1.59판과 그에 맞는 플랫폼 버전을 기준으로 삼는다. <a href="https://docs.amd.com/v/u/en-US/56860_PUB_1.58_SEV_SNP">1.58판</a>을 쓰는 환경에서는 해당 판의 항목을 확인한다.</p>
            <p>이 규격은 SNP 보고서의 항목과 요청, 서명 인터페이스를 해석하는 근거다. RATS에서 지급 주체가 맡는 권한 판단이나 Intel과 Arm의 항목 해석까지 대신하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release-gate" className="space-y-6">
        <p className="text-sm font-semibold text-primary">04 · 배포 전 확인</p>
        <h2 className="mt-2 text-2xl font-bold">여덟 가지 표본에서 잘못 허용한 사례가 한 건이라도 있으면 배포를 멈춘다</h2>
        <PairedGateViz />
        <p>
          검증 프로그램을 바꾸기 전에 기존 구성과 후보 구성에 같은 증거 원문을 넣는다. 신뢰 기준점과 시각, 정책도 같게 둔다. 표본은 정상 자료 한 건과 허용하지 않아야 할 일곱 건이다. 서명 오류와 일회용 값 재사용, 측정값 불일치, 오래된 TCB를 먼저 점검한다. 디버그 설정과 보조 자료 만료, 알 수 없는 제조사 항목도 각각 확인한다.
        </p>
        <p>
          표본마다 판정과 사유, 원문의 요약값, 해석 프로그램과 정책의 버전, 판정 시간을 남긴다. 증거 평가 정책과 지급 정책은 버전을 따로 관리한다. 한쪽만 갱신하거나 되돌려도 같은 증명 결과를 해석할 수 있는지 확인한다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">배포를 중단할 조건</strong>
          <p>잘못된 허용은 0건이어야 한다. 예를 들어 만료된 보조 자료를 한 번이라도 허용했다면 검증이 빨라져도 배포를 멈춘다. 이전 검증 프로그램의 실행 파일과 기준값 목록, 보조 자료의 사본을 함께 복구한다.</p>
        </aside>
        <p>
          기초 여섯 문제에서는 세 역할과 네 가지 자료, 서명과 평가의 차이, 일회용 값과 수신자 확인, 제조사별 항목을 짚는다. 심화 네 문제에서는 자료 재사용과 만료, 누락, 정책 복구, 검증자와 지급 주체의 역할 분리를 살핀다.
        </p>
      </section>
    </article>
  );
}
