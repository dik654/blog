import { CitationBlock } from "@/components/ui/citation-block";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import KohakuProviderLocator, { KohakuProviderMapReturn } from "../kohaku-provider/KohakuProviderLocator";
import { kohakuProviderCodeRefs } from "../kohaku-provider/codeRefsReal";
import ReadComparisonViz from "../kohaku-provider/viz/ReadComparisonViz";
import KohakuValidationViz from "./viz/KohakuValidationViz";
import ReceiptPollingTimelineViz from "./viz/ReceiptPollingTimelineViz";

const KOHAKU_SHA = "b4ad096ef738a06f3f7025aa2870875527f9e6c7";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function KohakuProviderValidationArticle({ onCodeRef }: Props) {
  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold tracking-tight">설정을 바꿔도 17이 보이면 시험을 통과한 걸까?</h2>
        <KohakuValidationViz />
        <p className="max-w-3xl break-keep text-lg leading-8">
          앞 글에서 지갑의 활동 기록 한 건을 읽었다. 이번에는 두 시험 화면을 나란히 놓는다.
          왼쪽은 지금 쓰는 설정이고 오른쪽은 바꾼 설정이다. 두 화면 모두 블록 17의 같은 로그를 보여 준다고 하자(가정).
          이 두 줄만으로 새 설정을 채택해도 될까?
        </p>
        <p>
          같은 체인과 블록에 똑같은 조건을 넣고 답한 곳을 기록한다. 이어서 빈 결과를 받았을 때와 오류가 났을 때
          화면이 두 경우를 구별하는지 살핀다. 문제가 발견됐을 때 이전 설정으로 돌아갈 수 있는지도 시험한다.
        </p>
        <p>
          확인한 코드는 Kohaku Provider <strong>0.1.0-alpha.13</strong>의 커밋 <code>b4ad096e</code>다.
          블록 17을 두 번 조회하는 과정은 시험 설계 예시다. 대상 서비스에서 직접 잰 결과가 없어 현재 판단은 제안 단계(<code>proposed</code>)다.
        </p>
        <KohakuProviderLocator current="kohaku-provider-validation" />
      </section>

      <section id="ownership" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">입력과 응답 출처는 누가 기록할까?</h2>
        <ReadComparisonViz
          caption="요청 이름 logs-17로 세 기록을 연결한다(가정)."
          headings={["기록하는 곳", "남길 내용"]}
          rows={[
            ["무엇을 물었나?", "시험 도구", "체인과 블록 17"],
            ["어디서 답했나?", "호출을 관찰한 코드", "실제 응답 출처"],
            ["무엇과 비교하나?", "독립된 비교 도구", "기대하는 로그 한 건"],
          ]}
        />
        <p>
          예를 들어 앱이 <code>17n</code>을 읽어 화면에 17을 표시해도, 받은 로그에서는 누가 답했는지 알 수 없다.
          그래서 조회를 감싼 코드에서 어떤 함수를 불렀고 어느 서버가 실제로 응답했는지 남긴다.
          둘을 같은 요청의 기록으로 연결할 때 <code>logs-17</code>이라는 설명용 이름을 쓴다.
        </p>
        <p>
          시험 도구는 설정과 입력 자료의 식별값을 기록한다. 독립된 비교 도구는 같은 블록에서 기대할 값과 오류를 정한다.
          후보가 돌려준 값을 그대로 정답으로 삼으면 두 화면에 같은 잘못된 값이 표시돼도 알아내기 어렵다.
        </p>
        <p>
          각 기록을 최종적으로 관리할 곳은 한 곳씩 정한다. 사용자의 승인 기록은 지갑 앱이 맡고, 설정 채택 여부와
          복구 결과는 서비스 담당 팀이 남긴다. 조회 시험에서는 이미 있는 기록만 읽는다.
        </p>
      </section>

      <section id="baseline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어떤 조건을 그대로 두고 무엇을 바꿀까?</h2>
        <ReadComparisonViz
          caption="한 번의 시험에서는 한 줄만 고른다."
          headings={["바꾸는 조건", "그대로 두는 조건"]}
          paired
          rows={[
            ["제공자 버전 시험", "패키지와 의존 버전", "서버와 조회 기준"],
            ["응답 출처 시험", "비교할 연결", "패키지와 입력"],
            ["영수증 대기 시험", "조회 간격", "전체 대기 시간"],
          ]}
        />
        <p>
          지금 쓰는 설정을 기준으로 정한다. 패키지와 함께 설치한 라이브러리 버전, 각 서버가 맡는 역할을 기록한다.
          함수별로 정한 응답 경로와 대기 옵션을 적고, 지갑의 승인 기능이 어디에 연결되는지도 구별한다.
          이렇게 한꺼번에 보존한 버전과 설정을 이 글에서는 설정 묶음이라고 부른다.
        </p>
        <p>
          비교 후보가 0.1.0-alpha.13이면 커밋과 실제 설치 버전을 고정한 파일의 식별값도 남긴다.
          Node.js 22 이상이라는 조건과 Helios, Colibri, Ethers의 호환 버전 범위를 확인한다.
          라이브러리가 허용하는 버전 범위와 실제 설치한 버전은 다를 수 있다.
        </p>
        <p>
          예를 들어 영수증을 다시 물을 때까지 기다리는 간격만 바꾼다면 전체 시간 제한은 그대로 둔다.
          시간 제한 자체가 미치는 영향은 따로 시험한다. 제공자 버전과 경로까지 함께 바꾸면 무엇이 결과에 영향을 줬는지 가리기 어렵다.
          승인 기능의 변경도 조회 시험과 별개로 검토한다. 문제가 생기면 복원할 설정은 시험 전에 정해 둔다.
        </p>
      </section>

      <section id="experiment" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 로그를 받았는데 판정이 다른 이유</h2>
        <ReadComparisonViz
          caption="Helios에서 확인한 로그만 쓰기로 한 시험 화면(가정)"
          headings={["기준 설정", "후보 설정"]}
          paired
          rows={[
            ["logs-17 · 같은 조건", "블록 17", "블록 17"],
            ["기대하는 로그와 대조", "한 건 일치", "한 건 일치"],
            ["답한 곳", "Helios", "실행 RPC"],
            ["이 시험의 판정", "경로 일치", "경로 불일치"],
          ]}
        />
        <p>
          먼저 시험용 체인에서 두 경로 모두 조회할 수 있는 블록 17을 고른다.
          번호가 같아도 서로 다른 블록일 수 있어 체인의 식별 번호와 블록을 구별하는 값인 해시를 기록한다.
          조회할 주소와 필터, 입력 자료의 식별값도 맞춘다. 실행할 때마다 달라지는 최신 블록을 기준으로 삼지 않는다.
        </p>
        <p>
          같은 자료를 일반 RPC와 Helios의 기본 경로, 실행 RPC가 로그에 답한 경로와 평가할 어댑터에서 각각 확인한다.
          반환된 로그의 주소와 주제 목록, 데이터와 순번까지 비교해야 한다. 건수와 블록 번호만 같아도 내용은 다를 수 있다.
          잔액과 코드, 기존 영수증도 각 함수에 맞는 기준값과 대조한다.
        </p>
        <p>
          위 예에서는 두 값이 같아도 오른쪽 기록은 요구한 경로를 거치지 않았다.
          반대로 실행 RPC의 응답도 허용하는 함수라면 출처가 다르다는 이유만으로 탈락시키지 않는다.
          어떤 경우든 실제 경로와 판단 근거가 기록에 남아야 한다.
        </p>
        <p>
          오류가 난 사례도 수집한다. 지원하지 않는 요청과 시간 초과, RPC가 돌려준 오류를 구별해 기대한 오류와 비교한다.
          잘못된 경로를 성공으로 표시하거나 오류를 빈 목록으로 표시하면 이 시험을 통과할 수 없다.
        </p>
      </section>

      <section id="receipt-wait" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">영수증을 10초 동안 기다리면 무엇을 알 수 있을까?</h2>
        <ReceiptPollingTimelineViz />
        <p>
          블록 17의 로그 조회와 별도로, 이미 기록된 거래의 식별값으로 영수증을 찾는 시험을 보자.
          영수증은 그 거래가 블록에 포함됐을 때 볼 수 있는 기록이다.
          아직 영수증이 없으면 일정한 간격을 두고 다시 묻는다. 이렇게 반복해서 조회하는 방식을 폴링이라고 한다.
        </p>
        <p>
          이 버전의 공통 대기 코드를 쓰는 일반 RPC, Helios, Colibri의 기본 간격은 100ms이고 전체 제한은 10초다.
          첫 조회에서 영수증이 없다는 답을 받은 시점부터 100ms를 센다. 한 번의 대기 안에서 앞의 조회가 끝나기 전에 다음 조회를 시작하지 않는다.
        </p>
        <p>
          전체 10초는 대기를 시작한 순간부터 센다. 둘째 요청에서 응답이 오지 않아도 시간은 흐른다.
          제한 시간이 지나면 대기 함수가 타이머를 정리하고 더는 조회하지 않는다. 이미 진행 중인 요청까지 취소하지는 못한다.{" "}
          <CodeViewButton
            label="영수증을 기다리는 함수와 타이머"
            onClick={() => onCodeRef("kohaku-receipt-wait", kohakuProviderCodeRefs["kohaku-receipt-wait"])}
          />
        </p>
        <p>
          <code>waitForTransaction</code>은 영수증을 발견하면 기다리기를 끝낸다. 이 함수 자체는 영수증을 반환하지 않는다.
          실행 결과는 따로 조회한 영수증의 상태에서 확인한다. 블록에 포함됐어도 실행이 실패한 <code>status=0</code>인 경우가 있다.
        </p>
        <p>
          원본 영수증에 상태 값이 없을 때도 이 버전의 변환 함수는 0을 넣는다. 그래서 변환된 숫자 0만으로 실행 실패를 단정하지 않는다.{" "}
          <CodeViewButton
            label="상태 값이 빠진 영수증의 변환"
            onClick={() => onCodeRef("kohaku-raw-normalize", kohakuProviderCodeRefs["kohaku-raw-normalize"])}
          />
        </p>
        <p>
          영수증을 본 뒤 블록이 몇 개 더 쌓였는지, 기록이 최종 확정됐는지도 따로 확인해야 한다.
          시간 초과로 끝났다면 정해진 시간 안에 영수증을 확인하지 못했다는 사실만 남는다.
        </p>
      </section>

      <section id="failure-recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">17을 요청했는데 18이 오면 어떻게 돌아갈까?</h2>
        <ReadComparisonViz
          caption="시험 중에만 쓰는 후보 설정에서 잘못된 번호가 보인 경우(가정)"
          headings={["관찰한 기록", "다음 조치"]}
          rows={[
            ["1 · 차이 발견", "17을 요청해 18을 받음", "후보 사용 중지"],
            ["2 · 설정 복구", "이전 설정을 복원함", "같은 조건으로 재확인"],
            ["3 · 다시 시험할 조건", "수정 이유와 결과", "담당 팀 검토"],
          ]}
        />
        <p>
          요청과 실제 응답을 함께 보관한다. 후보 설정을 쓰는 시험을 멈추고 이전에 승인한 설정 묶음으로 돌아간다.
          패키지 버전과 의존 버전을 고정한 파일, 서버의 역할을 함께 되돌린다.
          응답 경로와 대기 옵션, 지갑의 승인 기능을 연결한 상태도 이전 기록과 대조한다.
        </p>
        <p>
          영수증 대기가 끝났다면 이미 기록된 거래 해시와 계정의 순번을 대조하고 같은 해시로 영수증이 보이는지 확인한다.
          대기 시간이 지났다는 이유로 같은 거래를 다시 요청하지 않는다.
          이 기록에서 중복이 없었는지 확인하고 수정한 시험 자료와 복구 결과를 검토한 뒤 다시 시험한다.
        </p>
      </section>

      <section id="decision" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">아직 제안 단계인 이유는 무엇일까?</h2>
        <ReadComparisonViz
          caption="기록이 얼마나 갖춰졌는지에 따라 판단을 나눈다."
          headings={["확인한 상태", "판정"]}
          rows={[
            ["현재", "대상 환경 미측정", "제안 단계"],
            ["가정 1", "블록이나 경로 불일치", "채택 보류"],
            ["가정 2", "조회와 복구 모두 통과", "채택 검토 가능"],
          ]}
        />
        <p>
          지금은 제안 단계다. 실제 환경과 분리한 시험에서 현재 설정과 후보를 비교해 필수 조회의 값과 오류 종류, 출처가 모두 기준에 맞아야 한다.
          영수증을 기다리다 응답이 끊긴 경우와 이전 설정으로 복구하는 시험까지 통과해야 채택을 검토할 수 있다.
        </p>
        <p>
          다른 블록의 값을 표시하거나 경로가 달라진 사실을 놓치면 후보를 받아들이지 않는다. 오류 종류가 예상과 달라도 채택을 보류한다.
          시간 초과를 실행 실패로 표시하거나 진행 중인 요청을 취소했다고 적어도 마찬가지다.
          중복 기록이 생기거나 이전 설정으로 복원했음을 확인할 수 없는 경우에도 시험을 중단한다.
        </p>
        <p>
          제공자와 연결된 라이브러리의 버전, Helios가 지원하는 기능이 바뀌면 다시 비교한다.
          서비스가 함수별로 허용하는 출처나 최종 확정 기준을 바꿀 때도 이전 판정을 그대로 쓰지 않는다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 코드와 시험 화면에서 각각 확인한 것</h2>
        <ReadComparisonViz
          caption="기본값은 코드에서 읽고, 시험 결과는 실행 기록에서 찾는다."
          headings={["근거", "확인할 수 있는 범위"]}
          rows={[
            ["대기 코드", "기본값", "100ms 간격과 10초 제한"],
            ["설명용 시험 화면", "logs-17", "응답을 비교하는 방법"],
            ["대상 서비스", "아직 측정 전", "채택 여부 미정"],
          ]}
        />
        <CitationBlock
          source="ethereum/kohaku provider · 0.1.0-alpha.13"
          citeKey={1}
          type="code"
          href={"https://github.com/ethereum/kohaku/tree/" + KOHAKU_SHA + "/packages/provider"}
        >
          <p>비교할 코드를 특정하려면 제공자 패키지 외에 연결한 라이브러리와 설정도 알아야 한다.
            커밋 <code>{KOHAKU_SHA.slice(0, 8)}</code>의 패키지 정보와 어댑터에서 요청과 응답을 확인한다.</p>
          <p>공식 구현에서 어떤 값을 변환하는지는 알 수 있다. 특정 지갑과 서버 조합의 속도나 가용성은 그 환경에서 직접 재야 한다.</p>
        </CitationBlock>
        <CitationBlock
          source="Kohaku provider CHANGELOG · alpha.13"
          citeKey={2}
          type="code"
          href={"https://github.com/ethereum/kohaku/blob/" + KOHAKU_SHA + "/packages/provider/CHANGELOG.md"}
        >
          <p>변경 이력과 대기 함수에서 조회 간격과 시간 제한을 구분한다.
            응답이 늦는 시간도 제한에 들어가며, 대기 함수가 정리할 수 있는 것은 자신이 만든 타이머다.</p>
          <p>실행 성공과 최종 확정은 별개다. 대상 환경에서 응답의 일치 여부와 지연 시간, 시간 초과와 복구를 측정한 기록은 아직 없다.</p>
        </CitationBlock>
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-6">
          <li>블록 17의 로그는 같지만 출처가 다르다면 무엇을 기준으로 판단할까? <strong>(답: 4절)</strong></li>
          <li>둘째 조회가 10초를 넘기면 이미 보낸 요청은 어떻게 될까? <strong>(답: 5절)</strong></li>
          <li>측정한 기록이 없다면 채택 상태를 어떻게 표시할까? <strong>(답: 7절)</strong></li>
        </ol>
      </section>
      <KohakuProviderMapReturn current="kohaku-provider-validation" />
    </article>
  );
}
