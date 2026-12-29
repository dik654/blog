import ShortExplainer from "@/components/viz/ShortExplainer";
import { RULE, TRIAL } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { HardwareBoundaryViz } from "../tee-foundations-viz";
import ReleaseDecisionViz from "./viz/ReleaseDecisionViz";
import TrustChainRecoveryViz from "./viz/TrustChainRecoveryViz";

const propertyRows = [
  ["기밀성", "호스트가 급여 파일의 키와 평문을 읽을 수 있을까?", "메모리 암호화와 접근 제어", "프로그램이 스스로 로그에 키를 적는 경우"],
  ["무결성", "호스트가 코드나 메모리 페이지, 주소 변환 정보를 몰래 바꿀 수 있을까?", "서명, 측정, 무결성 정보", "검사를 통과한 코드 안의 논리 오류"],
  ["최신성", "예전에 유효했던 증거와 이번 증거를 구분할 수 있을까?", "일회용 값, 기간, 보호된 계수기", "예측 가능한 일회용 값을 재사용하는 경우"],
  ["가용성", "호스트가 실행을 멈추거나 늦출 수 있을까?", "복제, 시간 제한, 예비 장치로 전환", "호스트가 전원을 끄면 TEE만으로 막을 수 없다"],
] as const;

export default function ModernHardwareSecurityArticle() {
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6">
        <p className="text-sm font-semibold text-primary">급여 파일을 처리하는 가상 머신</p>
        <h2 className="text-3xl font-bold tracking-tight">급여 파일을 처리할 때 하드웨어에 어디까지 맡길 수 있을까?</h2>
        <HardwareBoundaryViz />

        <p className="text-lg leading-8 text-foreground/90">
          회사가 클라우드의 기밀 가상 머신(VM)에 급여 계산 한 건을 맡긴다고 가정하자. 회사는 가상 머신을 관리하는 호스트 운영체제나 하이퍼바이저가 침해돼도 급여 파일의 키를 지키려 한다. 그런데 프로그램의 버그나 잘못된 접근 정책은 CPU가 고쳐 주지 못한다. “어떤 TEE가 더 안전한가?”를 따지기 전에 <strong>누구에게서 무엇을 어떻게 보호해야 할까?</strong>
        </p>

        <ContentBoundary article="hw-security" />
      </section>

      <section id="threat-properties" className="space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 위협 모델</p>
        <h2 className="mt-2 text-2xl font-bold">급여 파일을 누가 읽거나 바꿀 수 있는지부터 따진다</h2>
        <ShortExplainer spec={RULE} />

        <p>
          지킬 자산은 급여 파일의 키와 평문이다. 공격자가 호스트 관리자 권한을 갖고 메모리(DRAM)와 입출력(I/O)을 관찰할 수 있지만 CPU 포장을 뜯어 내부를 조사하지는 않는다고 가정한다. 부채널과 서비스 거부, 프로그램 오류가 “없다”고 단정할 수 없어 별도 위험으로 남긴다. 이런 가정과 <strong>무엇을 어디까지 지킬지</strong>를 함께 적은 것이 위협 모델이다.
        </p>
        <div className="min-w-0 rounded-lg border border-border"><table className="w-full table-fixed border-collapse text-[13px] leading-5 sm:table-auto sm:text-sm"><thead className="bg-muted/50 text-left"><tr><th className="p-1.5 sm:p-3">성질</th><th className="p-1.5 sm:p-3">검증 질문</th><th className="p-1.5 sm:p-3">보호 방법</th><th className="p-1.5 sm:p-3">한계와 반례</th></tr></thead><tbody className="divide-y divide-border">{propertyRows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="p-1.5 sm:p-3 align-top text-muted-foreground">{cell}</td>)}</tr>)}</tbody></table></div>
        <ExplainedFormula
          question="급여 파일의 키를 자동으로 주려면 어떤 조건이 모두 맞아야 할까?"
          idea={<>기밀성과 측정값의 무결성, 증거의 최신성, 업무 규칙을 각각 확인한다. 네 조건을 논리곱으로 묶으므로 하나라도 0이면 자동 지급 결과도 0이다.</>}
          formula={String.raw`A=C\land I\land F\land P`}
          mobileFormula={String.raw`A=C\land I\land F\land P`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{A}_{\text{key 자동 지급}}=\underbrace{C}_{\text{기밀성}}\land\underbrace{I}_{\text{measurement 무결성}}\\\land\underbrace{F}_{\text{freshness}}\land\underbrace{P}_{\text{업무 policy}}\end{gathered}`}
          operations={[
          { expression: String.raw`C\land I\land F\land P`, annotation: ["네 조건이 모두 1이어야 한다.", "C=1이어도 F=0이면 예전 증거일 수 있어 A=0이다.", "암호화한 VM이라는 이름만으로 키를 주지 않는다."] },
        ]}
          terms={[
            { symbol: "C", name: "기밀성", description: "이 환경에서 호스트가 가상 머신 전용 메모리를 직접 읽을 수 없는지 확인한다." },
            { symbol: "I", name: "무결성 검사", description: "실행 이미지와 신뢰해야 하는 구성 요소(TCB), 설정이 허용한 기준값과 맞는지 확인한다." },
            { symbol: "F", name: "최신성", description: "증거가 이번 요청에만 쓰는 값(nonce)이나 허용한 기간(epoch)에 연결돼 있는지 확인한다." },
            { symbol: "P", name: "업무 규칙", description: "고객과 지역, 디버그 설정, 최소 패치 버전 등 업무상 조건을 확인한다." },
            { symbol: "A", name: "자동 지급", description: "1이면 자동으로 키를 준다. 0이면 요청을 거부하거나 담당자가 검토한다." },
          ]}
          assumptions={["같은 원격 증명 요청과 같은 버전의 정책을 기준으로 네 값을 구한다.", "판정 불명, 해석 오류, 검증용 보조 자료의 유효 기간 만료는 통과로 보지 않는다.", "이 결과만으로는 가용성이나 부채널에 대한 안전성, 프로그램의 정확성을 보장할 수 없다."]}
          interpretation="호스트가 읽을 수 없어 C=1이어도 최신성을 확인하지 못해 F=0이면 예전 증거를 재사용했을 수 있다. 따라서 A=0이다. ‘암호화된 VM’이라고만 적힌 제품에 바로 키를 주지 않는 이유다."
        />
      </section>

      <section id="roots-resilience" className="space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 부팅과 복구</p>
        <h2 className="mt-2 text-2xl font-bold">처음 무엇을 믿고 변경을 어떻게 알아낼까?</h2>
        <TrustChainRecoveryViz />

        <p>신뢰의 뿌리(Root of Trust, RoT)는 첫 검증이나 첫 측정을 맡는 작고 고정된 출발점이다. 먼저 부팅용 읽기 전용 메모리(Boot ROM)나 CPU가 보호하는 키로 다음 펌웨어를 검증한다. 그 펌웨어는 이어서 실행할 코드를 검증하거나 측정한다.</p>
        <p>서명을 확인한 뒤에도 실행 중에 상태가 바뀔 수 있다. 펌웨어를 보호하고 변경을 찾아내며 정상 상태로 복구하는 세 절차가 모두 필요하다.</p>
        <ul className="grid gap-3 md:grid-cols-3">
          <li className="rounded-lg border border-border p-4"><strong>보호</strong><p className="mt-2 text-sm text-muted-foreground">승인한 업데이트만 허용한다. 이전 버전으로 되돌리거나 새로 쓸 수 있는 경로를 제한한다.</p></li>
          <li className="rounded-lg border border-border p-4"><strong>탐지</strong><p className="mt-2 text-sm text-muted-foreground">부팅 측정값과 실행 중 상태, 검증 실패 기록을 살핀다.</p></li>
          <li className="rounded-lg border border-border p-4"><strong>복구</strong><p className="mt-2 text-sm text-muted-foreground">실패 기록을 확인하고 따로 보관한 정상 이미지로 되돌린다.</p></li>
        </ul>
        <div id="paper-nist-sp800-193"><CitationBlock source="NIST SP 800-193 · Platform Firmware Resiliency Guidelines" citeKey={1} href="https://csrc.nist.gov/pubs/sp/800/193/final">
          <p><strong>문제</strong> 원격 공격으로 장치의 펌웨어가 바뀌면 부팅과 복구가 모두 어려워질 수 있다.</p>
          <p><strong>기여</strong> 펌웨어와 중요 데이터를 보호하고 변경을 탐지해 복구하는 세 원칙을 제시한다.</p>
          <p><strong>전제</strong> 2018년 최종본에서 다룬 플랫폼 펌웨어와 중요 데이터에 한정한다.</p>
          <p><strong>근거 범위</strong> 운영자가 복구 대책을 구성하고 장비 구매를 판단할 때 쓸 수 있다.</p>
          <p><strong>한계</strong> 특정 TEE가 실행할 프로그램의 기밀성을 보장하거나 부채널에 안전하다고 인증하는 문서는 아니다.</p>
        </CitationBlock></div>
      </section>

      <section id="memory-boot-attestation" className="space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 세 가지 확인</p>
        <h2 className="mt-2 text-2xl font-bold">메모리 보호와 보안 부팅, 원격 증명은 각각 무엇을 확인할까?</h2>
        <ReleaseDecisionViz />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border p-5"><h3 className="font-semibold">메모리 보호</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">실행 중 전용 메모리의 기밀성과 무결성, 소유권을 지킨다. 입출력에 쓰는 공유 페이지의 내용은 다시 검사해야 한다.</p></div>
          <div className="rounded-lg border border-border p-5"><h3 className="font-semibold">보안 부팅</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">다음 구성 요소의 서명과 정책을 보고 실행을 허용하거나 거부한다. 실제로 무엇이 어떤 순서로 실행됐는지는 따로 기록해야 한다.</p></div>
          <div className="rounded-lg border border-border p-5"><h3 className="font-semibold">원격 증명</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">측정한 상태와 증거의 최신성을 확인할 자료를 원격 검증자에게 보낸다. 최종 허가 여부는 검증 결과를 이용하는 쪽의 정책에 달려 있다.</p></div>
        </div>

        <p>급여 사례에서는 실행 이미지와 신뢰 기반(TCB)의 기준값을 어느 버전으로 쓸지 먼저 정한다. 최신 원격 증명을 검증해 통과한 경우에만 해당 통신 채널에 묶어 세션 키를 준다. 디버그 기능이 켜졌거나 최소 패치 버전에 못 미치거나 기준 명세가 없으면 키를 주지 않는다.</p>
        <p>호스트가 실행을 멈췄다면 두 가지 결과를 남겨야 한다. 키가 나가지 않아 비밀을 지켰어도 급여 계산을 끝내지 못해 가용성에는 문제가 생겼기 때문이다.</p>
      </section>

      <section id="release-gate" className="space-y-6">
        <p className="text-sm font-semibold text-primary">04 · 도입 조건</p>
        <h2 className="mt-2 text-2xl font-bold">어떤 시험 결과가 나오면 도입을 멈춰야 할까?</h2>
        <ShortExplainer spec={TRIAL} />

        <p>먼저 급여 사례에서 위협을 일으키는 주체와 자산, 지킬 성질과 가정의 범위를 정한다. 기밀성, 무결성, 최신성, 가용성의 차이와 신뢰의 출발점을 짚는다. 이어서 보호와 탐지, 복구의 역할을 나누고 세 가지 확인이 키를 주는 조건에 어떻게 쓰이는지 살핀다.</p>
        <p>다음으로 예전 증거와 오래된 펌웨어, 신뢰할 수 없는 공유 버퍼, 서비스 중단을 시험한다. 어떤 경우에 바로 거부하고 언제 담당자 검토나 복구 절차로 넘길지 구분한다.</p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">두 구성의 비교</strong> 같은 실행 이미지와 호스트 펌웨어, 정책 명세로 기존 구성과 후보 구성을 시험한다. 정상일 때와 이미지 변경, 구형 TCB, 일회용 값 재사용, 디버그 활성화, 잘못된 증거 형식, 호스트 정지 때를 비교한다. 키 지급 건수, 오승인과 오거부, 판정 시간의 95백분위수(p95), 복구 시간과 증거 요약값을 기록한다. 허가 없는 지급이 한 건이라도 있으면 기존 구성으로 되돌린다.</aside>
      </section>
    </article>
  );
}
