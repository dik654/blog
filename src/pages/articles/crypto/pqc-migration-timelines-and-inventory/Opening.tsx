import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import DeadlineTimelineViz from "./viz/DeadlineTimelineViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(numbers). 숫자는 ../pqc-migration-timelines-and-inventory.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 전환 일정을 잡기 전에 설치한 제품부터 조사한다</h2>
        <ShortExplainer spec={SECTION_1} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            경영진이 보안 담당자에게 &ldquo;서명을 2031년까지 바꾸려면 언제 시작해야 할까?&rdquo;라고 물었다고 하자. 답을 찾으려면 먼저 설치한 제품 가운데 어디서 RSA와 ECDSA를 쓰는지 확인해야 한다. 이 가상 회사에는 아직 그 목록이 없다.
          </p>
          <p className="leading-7">
            제품 이름 옆에 사용 중인 방식과 갱신 가능 여부를 적는다. 설정을 바꿔 해결할 일과 장비 자체를 교체할 일을 가려야 필요한 기간과 순서를 정할 수 있다.
          </p>
          <p className="leading-7">
            2026년 12월 기준으로 미국 연방 지침과 NIST 표준, 영국의 시간표를 대조해 본다. 같은 2030년, 2031년, 2035년이라도 문서마다 대상과 할 일이 다르다. 여섯 범주로 나눠 자산을 조사한 뒤 각 항목에 해당하는 기한에서 거꾸로 작업 일정을 잡아 보자.
          </p>
          <p className="leading-7">
            전송하는 값의 크기는 <Link to="/cs/crypto/hybrid-key-exchange-tls-ssh">하이브리드 키 교환</Link>과 <Link to="/cs/crypto/pq-certificates-and-signature-size">인증서와 서명 크기</Link>에서 비교한다. 전환을 준비하는 배경은 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">관련 글의 10절</Link>에서 다룬다.
          </p>
        </div>
        <ContentBoundary article="pqc-migration-timelines-and-inventory" />
      </section>

      <section id="numbers" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 2030년과 2031년, 2035년의 적용 대상을 구분한다</h2>
        <DeadlineTimelineViz />
        <div className={PROSE}>
          <p className="leading-7">
            미국 예산관리국의 2026-06-24자 메모 M-26-15는 연방 기관이 2030-12-31까지 위험을 최대한 줄인다는 목표를 제시한다. 다섯 단계 중 1단계는 조사와 계획, 2단계는 시범 적용이다. 3단계(2028~2030)에는 우선 대상 자산에서 키 설정 방식을 바꾼다.
          </p>
          <p className="leading-7">
            4단계(2031)에는 서명을 바꾸고 5단계에는 2035년까지 남은 전환을 마친다. 하이브리드 키 교환을 지원하는 기반인 TLS 1.3은 별도로 2030-01-02까지 지원해야 한다. 이 메모는 미국 국가안보시스템을 제외한 연방 기관을 대상으로 한다.
          </p>
          <p className="leading-7">
            NIST IR 8547(2026-10 최종판)은 NIST 표준과 지침에서 정한 RSA, ECDSA, EdDSA, ECDH, MQV 등의 용도를 2030년 이후 사용 자제(deprecated), 2035년 이후 사용 금지(disallowed)로 분류한다. 미 연방 고가치 자산과 고영향 시스템에는 더 이른 기한이 적용된다.
          </p>
          <p className="leading-7">
            영국 국가사이버보안센터(NCSC)의 2025-03-20자 시간표(1.0판)는 2028년까지 조사·평가와 초기 계획 수립을 마치도록 권한다. 가장 중요한 자산은 2031년까지 전환하고, 2035년까지 전체 전환을 마치는 일정이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">기준</th>
                <th className="py-2 pr-3">2030 전후</th>
                <th className="py-2 pr-3">2031 전후</th>
                <th className="py-2">2035</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">미국 연방 M-26-15</td>
                <td className="py-2 pr-3">TLS 1.3 지원 2030-01-02, 우선 대상 키 설정 전환(3단계, 2028~2030), 위험 완화 목표 2030-12-31</td>
                <td className="py-2 pr-3">서명 전환(4단계)</td>
                <td className="py-2">남은 시스템 전환 완료</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">NIST IR 8547</td>
                <td className="py-2 pr-3">해당 공개키 알고리즘은 2030년 이후 사용 자제</td>
                <td className="py-2 pr-3">미 연방 우선 대상의 서명은 2031년 말까지 전환</td>
                <td className="py-2">2035년 이후 금지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">영국 NCSC</td>
                <td className="py-2 pr-3">2028 조사·평가와 초기 계획</td>
                <td className="py-2 pr-3">2031 우선 대상 전환</td>
                <td className="py-2">전부 완료</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={PROSE}>
          <p className="leading-7">
            미 연방의 우선 대상부터 살펴보자. NIST IR 8547은 고가치 자산과 고영향 시스템에 대해 키 설정은 2030-12-31까지, 전자서명은 2031-12-31까지 전환해야 한다고 명시한다. 서명은 키 설정보다 한 해 뒤다. 2035년은 나머지 시스템까지 마무리하는 목표 연도다.
          </p>
          <p className="leading-7">
            미국 문서는 연방 기관과 NIST 표준을 따르는 조직에 각각 어떤 조건이 적용되는지 구분해 읽어야 한다. 미국 민간 전체에 적용될 의무, 한국과 유럽연합의 일정은 원문에서 확인하지 못했다(9절).
          </p>
        </div>
      </section>
    </>
  );
}
