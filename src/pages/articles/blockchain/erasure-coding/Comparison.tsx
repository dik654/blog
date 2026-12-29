import { CitationBlock } from "@/components/ui/citation";
import ECComparisonViz from "./viz/ECComparisonViz";

export default function Comparison() {
  return (
    <section id="comparison" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        같은 600 MiB 파일로 세 가지 복원 방식을 비교한다
      </h2>
      <ECComparisonViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          처음의 파일로 돌아가 보자. 열 조각으로 나눠 저장하고 그중 어느
          여섯 조각이 남아도 정확히 복원해야 한다면 리드·솔로몬(RS) 부호가
          적합하다. 이 (10,6) 예에서 여섯 조각은 위치가 서로 다르고 값이
          정확해야 한다.
        </p>
        <p>
          전송 중 어느 패킷이 사라질지 모르고 받는 사람마다 도착한 조각 수가
          다르면 파운틴 부호의 일종인 RaptorQ를 고려할 수 있다. 보낼 복구
          조각 수를 처음부터 고정할 필요 없이 추가로 만들 수 있다.
        </p>
        <p>
          큰 묶음을 한꺼번에 처리할 때는 저밀도 패리티 검사(LDPC) 부호도
          쓴다. 연결이 드문 패리티 검사 그래프를 따라 계산을 반복한다.
          필요한 수신량과 복원 실패율은 부호의 설정과 전송 환경, 복호기에 따라
          달라진다.
        </p>
        <h3>처리량을 비교하기 전에 맞출 조건</h3>
        <ul>
          <li>
            <strong>입력.</strong> 파일 크기 분포와 조각 크기, 전체 조각 수 n이
            고정인지 추가로 만들 수 있는지, 소실과 손상의 비율을 맞춘다.
          </li>
          <li>
            <strong>복원.</strong> 정해진 개수로 복원을 보장하는지, 확률적으로
            몇 조각이 더 필요한지 확인한다. 시간 초과와 부분 복원, 무결성 검사
            실패를 구분한다.
          </li>
          <li>
            <strong>비용.</strong> 부호화와 복호화 시간의 p50·p95, 최대 메모리
            사용량, 복구에 쓴 대역폭, 벡터 명령어 집합과 병렬 처리 수준을 기록한다.
          </li>
          <li>
            <strong>운영.</strong> 설정 버전을 기록하고 다른 버전의 조각을
            거부하는지 확인한다. 중단 후 재개와 파일 해시값 대조, 소규모 시험
            배포와 이전 버전 복귀에 필요한 자료도 점검한다.
          </li>
        </ul>
        <p>
          같은 600 MiB 파일에서 0·1·4개가 빠진 경우와 1·2개가 손상된 경우를
          비교한다. 조각이 연달아 빠지거나 중복된 경우, 번호가 잘못된 경우도
          따로 둔다. 복원한 자료가 원본과 바이트 단위로 일치하는지, 실패했을 때
          이유를 같은 기준으로 구분했는지 확인한 뒤 처리량을 비교한다.
        </p>
      </div>

      <div id="paper-rfc6330-raptorq" className="scroll-mt-24">
        <CitationBlock
          source="RFC 6330 · RaptorQ Forward Error Correction Scheme"
          href="https://www.rfc-editor.org/rfc/rfc6330.html"
          citeKey={4}
        >
          RFC 6330은 수신자마다 다른 패킷을 잃어도 복구 조각 수를 미리 고정하지
          않고 파일을 전송하는 방법을 다룬다. 원본과 복구 조각의 식별자, 원본
          조각을 그대로 포함하는 RaptorQ 부호화 방식과 복호기 요건을 규정한다.
          이 규격의 설정과 충분한 수의 조각이 필요하다. 아무 k개로 항상 복원을
          보장하지는 않으며 무결성과 출처 인증은 별도로 확인해야 한다.
        </CitationBlock>
      </div>
      <div id="paper-rfc5170-ldpc" className="scroll-mt-24">
        <CitationBlock
          source="RFC 5170 · LDPC Staircase and Triangle FEC Schemes"
          href="https://www.rfc-editor.org/rfc/rfc5170.html"
          citeKey={5}
        >
          RFC 5170은 큰 파일을 전송할 때 연결이 드문 그래프를 쓰는 LDPC
          Staircase와 Triangle 방식의 부호화, 복호화, 패킷 형식을 규정한다.
          이 문서의 행렬 구성과 수신 측 설정을 전제로 한다. 다른 LDPC 부호나
          5G·Wi-Fi 설정까지 포괄하지 않으며 모든 작업에서 리드·솔로몬보다
          빠르다고 보장하지도 않는다.
        </CitationBlock>
      </div>
    </section>
  );
}
