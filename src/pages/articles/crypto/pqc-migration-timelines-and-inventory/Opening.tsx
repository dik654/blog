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
        <h2 className="mb-6 text-2xl font-bold">1. 서명은 2031년까지 바꾸라는데 RSA가 어디에 있는지부터 아무도 모릅니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            보안 담당자가 경영진에게서 양자내성 전환 계획을 내라는 요청을 받았다고 해 봅시다(설명용 가정 사례입니다). 첫 질문은 어떤 알고리즘으로 바꾸느냐가 아니라 지금 우리 시스템 어디에 RSA와 ECDSA가 쓰이는지이고, 대개 그 목록이 없습니다.
          </p>
          <p className="leading-7">
            전환은 알고리즘 선택이 아니라 재고 조사와 일정의 문제로 시작합니다. 어디에 무엇이 있는지 알아야 바꿀 순서가 서고, 순서가 서야 정해진 해에 맞춰 일을 나눌 수 있습니다.
          </p>
          <p className="leading-7">
            이 글은 2026년 12월 기준으로 공개된 기한을 먼저 읽습니다. 미국 연방의 지침, NIST 표준 문서, 영국의 시간표가 2030, 2031, 2035라는 해로 모이는 것을 보고, 그 해들에서 거꾸로 계산하는 방법과 목록 조사의 여섯 층을 다룹니다.
          </p>
          <p className="leading-7">
            앞의 두 글이 키 교환과 서명을 각각 바이트로 보았다면 이 글은 일정과 순서를 봅니다. 하이브리드 키 교환은 <Link to="/cs/crypto/hybrid-key-exchange-tls-ssh">앞의 키 교환 글</Link>이, 서명과 인증서는 <Link to="/cs/crypto/pq-certificates-and-signature-size">인증서와 서명 크기 글</Link>이 다룹니다. 위협의 근거는 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">위험 글의 10절</Link>입니다.
          </p>
        </div>
        <ContentBoundary article="pqc-migration-timelines-and-inventory" />
      </section>

      <section id="numbers" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 공개된 기한은 2030, 2031, 2035 세 해로 모입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            미국 예산관리국 메모 M-26-15(2026-06-24자)는 연방 기관이 2030-12-31까지 가능한 만큼 양자 위험을 줄이는 우선 전환을 실행하라고 요구합니다. 메모는 일을 다섯 국면으로 나눕니다. 첫 두 국면이 조사·계획과 시범이고, 셋째 국면(2028~2030)이 키 설정의 전환입니다.
          </p>
          <p className="leading-7">
            서명은 넷째 국면(2031)이고 다섯째 국면은 남은 시스템을 2035년까지 마치는 것입니다. 별도로 TLS 1.3을 2030-01-02까지 지원하라는 기한이 있는데, 하이브리드 키 교환을 얹을 바탕이기 때문이라고 메모가 적습니다. 이 메모는 국가안보시스템에는 적용되지 않습니다.
          </p>
          <p className="leading-7">
            NIST IR 8547(2026-10 최종)은 표준의 쪽에서 같은 해를 말합니다. RSA, ECDSA, EdDSA, ECDH, MQV 같은 양자 취약 알고리즘을 2030년 이후 사용 자제(deprecated)로, 2035년 이후 금지(disallowed)로 둡니다. 다만 이 창은 고가치·고영향 시스템에 적용되는 더 이른 기한을 바꾸지 않는다고 같은 문서가 적습니다.
          </p>
          <p className="leading-7">
            영국 국가사이버보안센터의 시간표(2025-03-20, 1.0판)는 같은 구조를 세 해로 보입니다. 2028년까지 조사와 평가, 초기 계획을 마치고, 2031년까지 가장 우선인 전환을, 2035년까지 전부를 끝냅니다.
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
                <td className="py-2 pr-3">TLS 1.3 지원 2030-01-02, 키 설정 전환(국면 3, 2028~2030), 가능한 위험 완화 2030-12-31</td>
                <td className="py-2 pr-3">서명 전환(국면 4)</td>
                <td className="py-2">남은 시스템 전환 완료</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">NIST IR 8547</td>
                <td className="py-2 pr-3">양자 취약 공개키 알고리즘을 2030년 이후 사용 자제</td>
                <td className="py-2 pr-3">(해당 없음)</td>
                <td className="py-2">2035년 이후 금지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">영국 NCSC</td>
                <td className="py-2 pr-3">2028 조사·평가와 초기 계획</td>
                <td className="py-2 pr-3">2031 가장 우선인 전환</td>
                <td className="py-2">전부 완료</td>
              </tr>
            </tbody>
          </table>
        </div>
        <DeadlineTimelineViz />
        <div className={PROSE}>
          <p className="leading-7">
            읽는 법은 간단합니다. 미국 문서의 기준으로는 2030년이 키 교환, 2031년이 서명, 2035년이 나머지 전부이고, 서명은 키 교환보다 한 해 뒤에 놓입니다. 앞 글에서 본 서명의 크기와 소급 위험이 없다는 점이 같은 방향의 사정으로 읽힙니다.
          </p>
          <p className="leading-7">
            이 문서들이 구속하는 대상은 미국 연방 기관과 NIST 표준을 따르는 쪽입니다. 민간 전반에 대한 강제가 어떻게 오는지, 한국과 유럽연합의 일정이 어떤지는 이 글이 원문을 열어 확인하지 못했습니다(9절).
          </p>
        </div>
      </section>
    </>
  );
}
