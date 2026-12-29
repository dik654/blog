import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCOPE, RELEASE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { MeasuredBootViz } from "../tee-foundations-viz";
import AppraisalGateViz from "./viz/AppraisalGateViz";
import PcrExtendOrderViz from "./viz/PcrExtendOrderViz";

export default function ModernTcbArticle() {
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6">
        <p className="text-sm font-semibold text-primary">급여 파일을 여는 키와 신뢰 범위</p>
        <h2 className="text-3xl font-bold tracking-tight">부팅 기록을 믿으려면 누가 그 기록을 만드는지 살펴야 한다</h2>
        <MeasuredBootViz />

        <p className="text-lg leading-8 text-foreground/90">
          급여를 계산하는 기밀 가상 머신의 실행 이미지가 예상한 해시값과 일치한다고 하자. 그 값을 계산한 부팅 펌웨어나 증명 키를 다루는 모듈이 누군가의 손에 바뀔 수 있다면 이 결과를 믿기 어렵다. 이처럼 보안 목표를 지키려면 반드시 제대로 작동해야 하는 하드웨어와 펌웨어, 소프트웨어를 통틀어 <strong>신뢰 컴퓨팅 기반(Trusted Computing Base, TCB)</strong>이라고 한다.
        </p>

        <ContentBoundary article="tee-tcb" />
      </section>

      <section id="tcb-closure" className="space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 신뢰 범위</p>
        <h2 className="mt-2 text-2xl font-bold">급여 키를 지킬 때와 계산을 끝낼 때 믿어야 할 대상이 다르다</h2>
        <ShortExplainer spec={SCOPE} />

        <p>
          급여 파일을 여는 키를 비밀로 지키려면 어디까지 믿어야 할까? CPU 패키지와 메모리 암호화 키 관리자부터 신뢰 실행 환경(TEE)의 펌웨어와 모듈, 증명 키를 다루는 경로, 검증자와 기준 명세까지 차례로 짚어 본다. 이들 각각이 의존하는 대상도 포함해야 하므로 코드 줄 수만으로 TCB가 작다고 판단하기 어렵다.
        </p>
        <p>
          호스트의 가상 머신 관리자(VMM)를 믿지 않고도 키를 보호할 수 있는 설계라도, 호스트는 공유 입출력 데이터를 해석하는 과정과 서비스 가용성에 영향을 준다. 보안 목표를 바꾸면 TCB도 달라진다.
        </p>
        <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
          {[
            ["키 보호에 꼭 필요한 대상", "CPU의 보안 회로와 TEE 모듈, 증명 키, 검증자의 정책이 여기에 속한다."],
            ["기밀성을 위해 믿지 않아도 되는 대상", "호스트 운영체제와 VMM이 전용 메모리의 평문을 직접 읽지 못하도록 설계한다."],
            ["다른 목표에 영향을 주는 대상", "호스트가 언제 실행 시간을 주고 입출력과 메모리 페이지를 어떻게 제공하는지에 따라 가용성과 입력의 무결성이 달라진다."],
            ["남겨 둘 버전 기록", "펌웨어 보안 버전 번호(SVN), 마이크로코드, 모듈, 이미지, 정책과 보증 자료의 버전을 남긴다."],
          ].map(([title, body]) => <div key={title} className="min-w-0 rounded-lg border border-border p-4 [overflow-wrap:anywhere]"><p className="text-sm font-semibold">{title}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div>)}
        </div>
      </section>

      <section id="secure-measured-boot" className="space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 보안 부팅과 측정 부팅</p>
        <h2 className="mt-2 text-2xl font-bold">보안 부팅은 실행을 허가하고 측정 부팅은 실제 선택을 기록한다</h2>
        <PcrExtendOrderViz />

        <p>
          보안 부팅(Secure Boot)은 서명과 허용·철회 정책을 확인해 다음 이미지를 실행할지 정한다. 측정 부팅(Measured Boot)은 펌웨어와 설정, 부트로더, 커널에서 측정 대상으로 정한 항목을 순서대로 처리한다. 각 항목의 해시값을 플랫폼 구성 레지스터(PCR)에 누적하고, 어떤 항목이었는지는 이벤트 로그에 남긴다.
        </p>
        <p>
          허용한 이미지가 두 개라면 보안 부팅은 어느 쪽이든 실행을 허가할 수 있다. 어느 이미지를 어떤 순서로 선택했는지는 측정 기록으로 구별한다.
        </p>
        <ExplainedFormula
          question="같은 두 항목을 측정해도 순서에 따라 PCR 값이 달라지는 까닭은 뭘까?"
          idea={<>PCR을 갱신하는 연산을 확장(extend)이라고 한다. 직전 값 뒤에 새 항목의 해시값을 붙여 전체의 해시값을 다시 계산하므로 이전까지의 순서가 결과에 반영된다.</>}
          formula={String.raw`\mathrm{PCR}_{i}=H\!\left(\mathrm{PCR}_{i-1}\,\|\,H(e_i)\right)`}
          mobileFormula={String.raw`\begin{aligned}\mathrm{PCR}_{i}=H\!\big(&\mathrm{PCR}_{i-1}\\&\|\,H(e_i)\big)\end{aligned}`}
          annotatedFormula={String.raw`\mathrm{PCR}_{i}=H\!\left(\underbrace{\mathrm{PCR}_{i-1}}_{\text{직전 누적값}}\,\|\,\underbrace{H(e_i)}_{\text{새 해시값}}\right)`}
          operations={[
          { expression: String.raw`\mathrm{PCR}_{i-1}`, annotation: ["직전 확장까지 누적한 값", "펌웨어와 부트로더의 순서가 바뀌면 보통 결과도 달라진다"] },
          { expression: String.raw`H(e_i)`, annotation: ["새 항목의 해시값을 뒤에 붙인다", "어떤 항목인지는 로그가 있어야 안다"] },
        ]}
          terms={[
            { symbol: "e_i", name: "i번째 측정 항목", description: "이번에 측정한 펌웨어 이미지나 설정, 부트로더 등의 바이트열 또는 규격에서 정한 이벤트다." },
            { symbol: "H", name: "암호학적 해시 함수", description: "선택한 PCR 뱅크에서 쓰는 암호학적 해시 함수다." },
            { symbol: String.raw`\|`, name: "이어 붙이기", description: "직전 PCR 값 뒤에 새 항목의 해시값을 규격이 정한 순서대로 붙인다." },
            { symbol: String.raw`\mathrm{PCR}_i`, name: "확장한 PCR 값", description: "i번째 항목까지 측정한 순서에 따라 달라지는 누적값이다." },
          ]}
          assumptions={["검증자는 측정할 때와 같은 해시 뱅크와 PCR 초기값을 쓰며, 각 항목을 같은 방식으로 바이트열로 바꾼다.", "이벤트 로그에 적힌 순서와 실제로 PCR을 확장한 순서가 같다.", "해시 함수에 충돌 저항성이 있어도 항목의 의미와 기준 정책의 정확성은 따로 확인한다."]}
          interpretation="펌웨어 다음에 부트로더를 측정할 때와 그 반대일 때는 같은 두 해시값을 써도 보통 PCR 값이 다르다. 최종 PCR 값만으로 측정한 항목을 복원할 수 없으므로 이벤트 로그도 필요하다."
        />
        <div id="paper-tcg-pc-client-pfp"><CitationBlock source="TCG PC Client Platform Firmware Profile 1.06" citeKey={1} href="https://trustedcomputinggroup.org/resource/pc-client-specific-platform-firmware-profile-specification/">
          <p><strong>문제:</strong> PC 펌웨어가 부팅 측정값을 신뢰 플랫폼 모듈(TPM)의 PCR과 이벤트 로그에 남길 때 순서와 형식을 맞춰야 한다.</p>
          <p><strong>기여:</strong> 각 항목의 해시값을 구하고 PCR을 확장해 로그에 기록하는 절차와 PCR별 사용 규칙을 정한다.</p>
          <p><strong>전제:</strong> TPM 2.0 PC Client Platform Firmware Profile 1.06 계열을 적용한다.</p>
          <p><strong>근거 범위:</strong> 부팅 측정값의 형식과 PCR 뱅크, 기록 순서를 확인할 수 있다.</p>
          <p><strong>하지 않는 주장:</strong> 해당 항목이 안전한지, 정책에서 기준값을 승인했는지는 별도로 판단한다.</p>
        </CitationBlock></div>
      </section>

      <section id="pcr-log-appraisal" className="space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 기록 검증</p>
        <h2 className="mt-2 text-2xl font-bold">서명과 최신성, 기록의 일치 여부, 승인 기준을 차례로 확인한다</h2>
        <AppraisalGateViz />

        <ol className="space-y-3 text-sm leading-6">
          <li><strong>1. 출처 확인.</strong> TPM이 서명한 측정 보고서(quote)나 TEE 증거의 서명을 검증한다. 인증서와 보증 자료가 신뢰할 수 있는 발급자까지 이어지는지도 확인한다.</li>
          <li><strong>2. 최신성 확인.</strong> 이번 요청의 일회용 값(nonce)과 시기 구분값(epoch)이 증거에 묶여 있는지 확인한다.</li>
          <li><strong>3. 로그 재계산.</strong> 같은 PCR 초기값에서 출발해 이벤트 로그 순서대로 계산하고 서명된 보고서의 PCR 값과 대조한다.</li>
          <li><strong>4. 승인 기준 대조.</strong> 각 해시값과 설정을 버전별 기준 명세와 비교하고, 승인을 철회한 항목과 허용할 최소 TCB 버전을 확인한다.</li>
        </ol>

        <p>
          악성 이미지도 측정한 그대로 보고하면 로그와 PCR 값이 일치한다. 기록이 일관돼도 그 이미지를 승인해도 되는지는 별개의 문제다. 반대로 기준 명세에 새로 승인한 업데이트를 반영하지 않으면 정상 요청을 잘못 거부할 수 있다. 그래서 TCB를 운영할 때는 기준값의 서명과 관리 주체, 유효 기간, 이전 버전으로 되돌릴 절차까지 관리한다.
        </p>
        <div id="paper-tcg-rim"><CitationBlock source="TCG PC Client Reference Integrity Manifest Specification" citeKey={2} href="https://trustedcomputinggroup.org/resource/tcg-pc-client-reference-integrity-manifest-specification/">
          <p><strong>문제:</strong> 검증자가 이벤트 로그와 TPM의 서명된 보고서를 평가하려면 무결성을 판단할 기준값이 필요하다.</p>
          <p><strong>기여:</strong> PC의 부팅 측정값을 검증할 때 쓰는 기준 무결성 명세(Reference Integrity Manifest)에 어떤 정보를 담고 어디까지 배포하는지 정한다.</p>
          <p><strong>전제:</strong> PC의 한 부팅 주기 동안 모은 측정값과 TPM 보고서 검증을 다룬다.</p>
          <p><strong>근거 범위:</strong> 기준값을 표현하고 서명하는 방식과 검증에 쓰는 방법을 확인할 수 있다.</p>
          <p><strong>하지 않는 주장:</strong> 실행 중의 모든 상태나 응용 프로그램이 올바르게 작동하는지까지 보증하지는 않는다.</p>
        </CitationBlock></div>
      </section>

      <section id="release-gate" className="space-y-6">
        <p className="text-sm font-semibold text-primary">04 · 배포 조건</p>
        <h2 className="mt-2 text-2xl font-bold">순서가 바뀐 기록과 누락된 항목, 업데이트 오류를 시험한다</h2>
        <ShortExplainer spec={RELEASE} />

        <p>
          기초 여섯 문제에서는 보안 목표별 TCB와 두 부팅 방식의 차이, PCR 확장, 이벤트 로그, 서명된 보고서와 기준 명세의 역할을 짚는다. 심화 네 문제에서는 기록 순서가 달라졌거나 항목이 빠진 경우, 기준 명세가 낡았거나 펌웨어의 승인이 철회된 경우를 다룬다. 잘못 허용하거나 거부한 원인을 찾고 TCB를 업데이트한 뒤 이전 버전으로 돌아갈 절차를 설계한다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">기존 구성과 후보 구성의 비교 시험.</strong> 기존 구성과 후보 구성에 같은 PCR 초기값과 해시 뱅크, 펌웨어 표본을 쓴다. 정상 순서, 순서가 바뀐 로그, 항목 누락, PCR 값 변경, 새로 승인한 업데이트, 승인을 철회한 옛 이미지를 각각 시험한다. 보고서 서명과 일회용 값, 로그로 다시 계산한 PCR 값, 기준 명세에 따른 판정과 사유 코드를 빠짐없이 기록한다. 알 수 없는 값을 신뢰하거나 정상 업데이트를 설명 없이 거부하면 배포를 멈춘다.</aside>
      </section>
    </article>
  );
}
