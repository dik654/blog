import ShortExplainer from "@/components/viz/ShortExplainer";
import { SRC_ORIGINS_SHORT, SRC_SEED_SHORT, SRC_LEDGER_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(sources) → 2(seed) → 3(ledger). 숫자는 ../finetuning-data-sourcing.tsx 머리 주석의 공유 숫자. */
export default function Sources() {
  return (
    <>
      <section id="origins" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 자료는 어디서 오나: 다섯 갈래와 갈래마다 볼 것</h2>
        <ShortExplainer spec={SRC_ORIGINS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 자료의 출처는 내 서비스에 쌓인 기록, 공개 데이터셋, 웹에서 모은 글, 사람이 직접 쓴 글, 큰 모델이 만든 글로 나뉜다. 마지막 갈래는 약관까지 따져야 해서 <Link to="/cs/ai/synthetic-training-data-recipes">다음 글</Link>에 따로 두었다.
          </p>
          <p className="leading-7">
            내 서비스 기록은 도메인에 딱 맞고 질문 분포가 실제와 같다는 점이 가장 큰 장점이다. 합성한 질문은 이용자가 쓰는 줄임말이나 오타, 앞뒤 맥락을 뺀 말투를 잘 흉내 내지 못하므로 평가셋만큼은 가능하면 실제 질문에서 뽑는다.
          </p>
          <p className="leading-7">
            대신 기록의 답이 정답이라는 보증이 없고 학습에 쓸 권리가 있는지도 따로 확인해야 한다. 수집할 때 알린 목적에 학습이 들어 있는지, 거부 표시를 한 이용자는 빠졌는지, 삭제 요청이 오면 어느 줄을 지워야 하는지 되짚을 수 있는지를 묻는다. 개인정보와 가명처리의 법적 요건은 법령 원문을 열어 확인하지 못해 기준은 적지 않고 질문만 남겼다. 실제 적용은 법령 원문과 담당 전문가에게 확인해야 하며 여기 적은 내용은 법률 조언이 아니다.
          </p>
          <p className="leading-7">
            공개 데이터셋에서는 라이선스, 수집 방법, 언어와 시기, 라벨 검수 여부, 그리고 내가 고른 기반 모델이 이미 이 자료를 학습했을 가능성을 본다. 마지막 항목이 평가에서 특히 문제가 되는 까닭은 모델이 본 문제로 평가하면 점수가 부풀기 때문이다.
          </p>
          <p className="leading-7">
            페이지에 적힌 라이선스 꼬리표는 출발점일 뿐이다. 한국어 자연어 이해 평가 모음 KLUE의 Hugging Face 페이지는 cc-by-sa-4.0이라고 밝히는데(2026-12-25 확인), 동일 조건 공유라는 조건이 학습된 모델에까지 미치는지는 정해진 답이 없는 영역이라 단정하지 않는다. 카드에 없는 값(길이와 라벨 분포, 중복률, 빈 값 비율, 섞인 언어)은 직접 세어 표 한 장으로 만들어 두면 뒤에서 무엇을 채울지가 보인다.
          </p>
          <p className="leading-7">
            웹에서 모을 때는 기술 신호(robots.txt, 로그인 뒤 자료), 사이트 약관의 자동 수집 조항, 저작권, 개인정보를 차례로 본다. 요청 사이에 간격을 두고 누구인지 알 수 있는 클라이언트 이름을 쓰는 것은 예의이면서 상대 서버의 부하를 줄이는 일이기도 하다.
          </p>
          <p className="leading-7">
            robots.txt는 오해가 많아 규격을 직접 열어 봤다. RFC 9309는 규칙이 서비스 최상위 경로의 /robots.txt에 있어야 한다고 하고, 이 규칙이 접근 허가의 한 형태가 아니라고 못 박는다(원문 &quot;These rules are not a form of access authorization&quot;, 2026-12-25 확인). 그러니 robots.txt가 막지 않았다고 약관과 저작권 확인이 끝난 것은 아니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출처</th>
                <th className="py-2 pr-3">잘하는 것</th>
                <th className="py-2 pr-3">먼저 확인할 것</th>
                <th className="py-2">흔한 함정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">내 서비스 기록</td>
                <td className="py-2 pr-3">실제 질문 분포</td>
                <td className="py-2 pr-3">알린 목적, 거부 표시, 삭제 경로</td>
                <td className="py-2">답이 정답이라고 믿음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">공개 데이터셋</td>
                <td className="py-2 pr-3">싸고 빠름</td>
                <td className="py-2 pr-3">라이선스, 원 출처, 기반 모델의 학습 여부</td>
                <td className="py-2">카드만 읽고 센 적이 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">웹 수집</td>
                <td className="py-2 pr-3">분야 글의 양</td>
                <td className="py-2 pr-3">robots.txt, 약관, 저작권, 개인정보</td>
                <td className="py-2">같은 보도자료가 여러 매체에서 중복</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">직접 쓰기</td>
                <td className="py-2 pr-3">가장 정확한 정답</td>
                <td className="py-2 pr-3">유형 목록, 작성 지침</td>
                <td className="py-2">쉬운 유형만 쌓임</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            뉴스처럼 같은 사건을 여러 곳이 싣는 자료는 중복이 생각보다 크다. 널리 쓰는 말뭉치 네 곳을 잰 한 연구는 학습 예의 0.39~13.63%가 근접 중복이었다고 보고했다(앞선 조사 노트에서 가져온 수치이고 원문은 이번에 다시 열지 못했다). 걷어 내는 방법은 <Link to="/cs/ai/training-data-quality-gates">자료 품질 글</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="seed" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 직접 쓰기: 유형 목록 먼저, 시드는 60건</h2>
        <ShortExplainer spec={SRC_SEED_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            직접 쓰는 일은 가장 비싼 대신 가장 정확하다. 사람이 고른 1,000건으로 650억 매개변수 모델을 미세조정한 한 실험(LIMA, 영어, 15에폭)이 있다. 1,000건 가운데 200건은 연구진이 직접 쓴 것이고 나머지는 질문 사이트와 안내 글, 기존 과제 모음에서 골라 다듬은 것이었다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            그 실험이 정말 보여 준 것은 직접 쓰는 양보다 고르는 일의 힘이다. 같은 출처에서 2,000건을 기준으로 16배까지 늘려도 모델 채점 점수는 더 오르지 않았고, 거른 자료와 거르지 않은 자료는 6점 척도에서 0.5점밖에 차이 나지 않았다.
          </p>
          <p className="leading-7">
            직접 쓸 때는 쓰기 전에 유형 목록부터 만든다. 목록 없이 쓰면 작성자가 쓰기 쉬운 질문만 쌓인다. 도서관 사례는 대출 기간, 연장, 연체, 열람실 시간, 예약, 회원 가입, 분실, 복사, 접근성 서비스, 행사 신청, 반납함 이용, 규칙에 없는 질문의 열두 유형을 잡았고 마지막 유형은 일부러 넣었다. 조문에 답이 없는 질문에는 모른다고 답하는 법도 가르쳐야 하는데, 이 유형이 없으면 모델은 없는 답을 지어내는 쪽으로 배우기 때문이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="직접 쓸 시드의 건수와 시간 (가정)"
          question="유형 12가지에서 시드를 몇 건 쓰고, 작성에 몇 시간이 드는가?"
          scope="유형당 5건과 한 건 4분은 설명용 가정이다. 건수의 근거는 아래 본문의 보고값 범위다."
          steps={[
            { label: "시드 건수", expression: "12종 × 5건", result: "60건", reason: "유형마다 다음 글의 생성 지시문에 예시로 보일 몫이 있어야 한다." },
            { label: "작성 시간", expression: "60건 × 4분", result: "240분 = 4시간", reason: "조문을 읽고 질문과 답을 쓰고 근거 번호를 확인하는 시간이다." },
            { label: "지침 점검용 공동 작성", expression: "작성자 2명 × 20건 × 4분", result: "160분", reason: "같은 20건을 따로 쓰고 서로 비교해 지침의 빈틈을 찾는다." },
            { label: "총 작업 시간", expression: "240 + 160", result: "400분 ≈ 6.7시간", reason: "공동 작성 20건을 시드 60건에 포함시켜도 되므로 상한으로 읽는다." },
          ]}
          conclusion="직접 쓰는 시드는 60건으로 하루 남짓 걸리는 일이다. 이 60건은 학습의 주력이 아니라 합성의 씨앗이자 평가의 기준이다."
          caveats={["유형당 5건이라는 값 자체의 근거는 없다. 보고값은 한 검색 연구가 과제당 2~8건을 예시로 보였고, 한 도구 문서가 합성을 시작하려면 최소 10건을 권한다는 범위다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            작성 지침은 한 쪽이면 된다. 말투와 길이, 금지할 것(조문에 없는 내용은 쓰지 않는다), 좋은 예 셋과 나쁜 예 셋을 적고, 두 작성자가 같은 20건을 따로 쓴 뒤 서로 읽으며 갈린 자리를 지침에 고쳐 넣는다. 이 60건을 늘리는 방법, 곧 큰 모델에게 예시로 보여 후보를 만들게 하고 거르는 절차는 <Link to="/cs/ai/synthetic-training-data-recipes#seed-expand">다음 글의 시드 확장 절</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="ledger" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 어디서 왔는지 적어 두는 장부</h2>
        <ShortExplainer spec={SRC_LEDGER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            자료가 여러 곳에서 모이면 어느 줄이 어디서 왔는지가 금방 흐려진다. 삭제 요청이 오거나 라이선스 문제가 드러났을 때 그 줄만 골라 지우려면 출처 장부가 있어야 하며, 장부는 학습 파일과 같은 id를 쓰는 별도 파일로 둔다.
          </p>
          <p className="leading-7">
            적을 칸은 출처 이름과 가져온 곳, 라이선스나 약관 조항, 가져온 날, 개인정보 처리 방법, 허락받은 범위, 건수다. 웹에서 가져왔다면 robots.txt를 본 날과 결과도 함께 적는다.
          </p>
        </div>
        <pre className={PRE}>{`# ledger.jsonl — 학습 파일(train.jsonl)과 같은 id로 짝을 짓는 관리용 파일(가상 예)
{"id":"q-0001","source":"seed-hand","doc":"rules-5","license":"자작","created":"2026-12-25","synthetic":false}
{"id":"q-0731","source":"log-consented","channel":"web-chat","license":"이용 동의 v3","created":"2026-12-25","synthetic":false}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            장부와 학습 파일이 어긋나지 않는지는 몇 줄로 확인한다. 아래는 장부를 출처별로 세는 명령이며, 출력은 이 사례의 가정 건수로 만든 예시라 실제 자료에서 얻은 값이 아니다.
          </p>
        </div>
        <pre className={PRE}>{`python3 - <<'PY'
import json, collections
led = [json.loads(l) for l in open("ledger.jsonl", encoding="utf-8")]
print(collections.Counter(r["source"] for r in led))
PY

(예시 출력) Counter({'log-consented': 2200, 'seed-hand': 60})`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 장부가 데이터 카드의 출처 칸이 된다. 다만 장부가 있다고 사용이 정당해지지는 않는다. 장부는 무엇을 근거로 썼는지 나중에 되짚게 해 줄 뿐이고, 그 근거로 충분한지는 라이선스·약관·법령을 읽는 사람이 판단할 일이다.
          </p>
        </div>
        <ProgressiveDetail
          title="삭제 요청이 오면 줄 단위로 지울 수 있어야 한다"
          preview="장부의 id가 학습 파일과 같다면 한 줄 지우기가 가능하다. 이미 학습한 모델에서 빼는 일은 다른 문제다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              장부와 학습 파일이 같은 id를 쓰면 요청받은 출처의 줄을 두 파일에서 함께 지우고 다음 학습부터 반영할 수 있다. 이미 끝난 학습의 가중치에서 특정 줄의 영향을 빼는 일은 여기서 다루지 않으며, 모델 판과 데이터 판을 짝지어 기록해 두면 어느 모델이 영향권인지는 알 수 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
