import { DQ_DIST_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PII_SHORT } from "./viz/pii.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 5(pii) → 6(distribution). 정규식 출력은 가상 입력으로 직접 실행한 값, 분포 숫자는 설명용 가정. */
export default function Privacy() {
  return (
    <>
      <section id="pii" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 개인정보: 찾고, 표지로 바꾸고, 남은 걸 읽어서 센다</h2>
        <ShortExplainer spec={PII_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            개인정보는 검수자가 쌍을 읽기 전에, 그리고 파일이 학습 도구로 넘어가기 전에 가린다. 일은 찾기, 바꾸기, 남은 것 세기로 이어지는데, 가상의 문의 한 줄이 이 길을 지나면 어디까지 가려지고 무엇이 남는지 위 그림으로 따라가 보자.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            전화·주민등록번호·카드·이메일은 모양이 정해져 있어 정규식으로 잘 찾지만, 이름·주소·기관은 모양이 없어 개체명 인식 모델이 필요하고 그 모델도 놓친다. 아래는 직접 짠 최소 예이며, 가상의 입력 네 줄로 실제로 실행한 결과를 함께 적었다.
          </p>
        </div>
        <pre className={PRE}>{`import re
PATTERNS = [
    ("[주민번호]", r"(?<!\\d)\\d{6}-[1-4]\\d{6}(?!\\d)"),
    ("[카드]",     r"(?<!\\d)\\d{4}-\\d{4}-\\d{4}-\\d{4}(?!\\d)"),
    ("[전화]",     r"(?<!\\d)01[016789]-?\\d{3,4}-?\\d{4}(?!\\d)"),
    ("[이메일]",   r"[\\w.+-]+@[\\w-]+\\.[\\w.]+"),
]
def mask(text):
    for tag, pat in PATTERNS:
        text = re.sub(pat, tag, text)
    return text`}</pre>
        <pre className={PRE}>{`입력: 문의: 김철수가 010-1234-5678로 전화했고 회신은 chulsoo@example.com 으로 요청함.
출력: 문의: 김철수가 [전화]로 전화했고 회신은 [이메일] 으로 요청함.

입력: 주민번호 900101-1234567 확인 요청, 번호 공일공 일이삼사 오육칠팔도 있음.
출력: 주민번호 [주민번호] 확인 요청, 번호 공일공 일이삼사 오육칠팔도 있음.

입력: 카드 1234-5678-9012-3456 도난 신고
출력: 카드 [카드] 도난 신고

입력: 접수번호 20261225123 는 전화가 아님
출력: 접수번호 20261225123 는 전화가 아님`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            출력을 읽으면 이름 김철수는 그대로 남았고 한글로 풀어 쓴 번호도 남았지만, 번호가 아닌 접수번호는 건드리지 않았다. 앞의 둘은 잔존이고 마지막은 정상이다.
          </p>
          <p className="leading-7">
            처음에는 번호 앞뒤에 낱말 경계(\b)를 썼다가 010-1234-5678로처럼 조사가 바로 붙은 번호를 놓쳤다. 한글도 낱말 글자로 취급되어 경계가 생기지 않기 때문이었고, 앞뒤에 숫자가 없다는 조건(앞뒤 숫자 부정 탐색)으로 바꾸자 잡혔다. 한국어 자료에서 번호에 조사가 붙는 일은 흔하니 먼저 이런 입력으로 시험해 볼 만하다.
          </p>
          <p className="leading-7">
            바꾸는 방식도 고를 수 있다. 지우면 문장이 깨진 채로 학습되는 반면, 유형 표지로 바꾸면 모델이 여기에 전화번호가 온다는 구조를 배우고 같은 사람을 문서 안에서 같은 표지([이름1])로 바꾸면 누가 누구인지의 관계도 남는다. 표지 뒤의 조사가 어색해져도 고치지 않고 두는 편이 낫다.
          </p>
          <p className="leading-7">
            도구로는 Presidio가 있고 문서(2026-12-25 확인)가 소개하는 연산자는 replace, redact, mask, hash, encrypt이며, replace에 바꿀 값을 주지 않으면 <code>&lt;PHONE_NUMBER&gt;</code>처럼 유형 이름이 꺾쇠에 든 값이 기본이라고 설명한다. 한국어 인식기를 기본으로 주는지는 확인하지 못해 직접 짠 정규식 예만 실었다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">연산자</th>
                <th className="py-2 pr-3">하는 일</th>
                <th className="py-2">학습 자료에서의 쓰임</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">replace</td>
                <td className="py-2 pr-3">정한 값으로 바꿈</td>
                <td className="py-2">유형 표지. 문장 구조가 남는다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">redact</td>
                <td className="py-2 pr-3">통째로 지움</td>
                <td className="py-2">문장이 깨진다. 학습 자료에는 부적합</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">mask</td>
                <td className="py-2 pr-3">일부 글자를 별표 등으로</td>
                <td className="py-2">길이가 남아 원래 값을 짐작할 단서가 된다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">hash</td>
                <td className="py-2 pr-3">소금을 넣은 해시로</td>
                <td className="py-2">같은 값이 같은 문자열이 되어 관계는 남지만 읽을 수 없다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            마지막이 잔존 검사다. 치환본에서 표본 500건을 사람이 읽어 남은 개인정보를 세고, 잔존율이 미리 정한 기준을 넘는 출처는 통째로 뺀 뒤 다시 가린다. 500건에서 0건이 나와도 잔존율이 0이라는 뜻은 아니어서 대략 3 ÷ 500 = 0.6퍼센트 아래라고 말할 수 있을 뿐이다(0건일 때 쓰는 3의 규칙).
          </p>
          <p className="leading-7">
            가렸다고 끝나지도 않는다. 희귀한 병명에 지역과 나이가 함께 있으면 이름이 없어도 한 사람이 특정될 수 있고 자유 서술 칸이 특히 그렇다. 처리 근거와 가명처리의 법적 기준은 원문을 열어 확인하지 못했고 법률 조언도 아니므로, 실제 자료는 담당 부서나 전문가의 판단을 받아야 한다. 권리와 삭제 요청의 흐름은 <Link to="/cs/ai/domain-data-governance#rights-lineage">도메인 데이터 경계</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="distribution" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 학습 파일과 운영 질문을 한 표에 나란히</h2>
        <ShortExplainer spec={DQ_DIST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            깨끗한 자료도 운영과 모양이 다를 수 있으므로, 학습 전에 표 한 장을 만들고 같은 칸을 운영 질문 표본에서도 채워 나란히 둔다. 차이가 큰 칸이 곧 보강할 자리이며, 아래 숫자는 모두 설명용 가정이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">칸</th>
                <th className="py-2 pr-3">학습 파일 1,457쌍</th>
                <th className="py-2 pr-3">운영 질문 표본 200건</th>
                <th className="py-2">읽는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">길이 중앙값 / 95% / 최대(토큰)</td>
                <td className="py-2 pr-3">310 / 720 / 1,450</td>
                <td className="py-2 pr-3">280 / 990 / 2,300</td>
                <td className="py-2">운영의 긴 쪽이 학습보다 길다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">환불 문의 비율</td>
                <td className="py-2 pr-3">38%</td>
                <td className="py-2 pr-3">22%</td>
                <td className="py-2">환불이 운영보다 많이 나온다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">근거에 없는 질문</td>
                <td className="py-2 pr-3">1%</td>
                <td className="py-2 pr-3">12%</td>
                <td className="py-2">모른다고 답하는 법을 배울 쌍이 모자란다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">답이 &quot;물론입니다&quot;로 시작</td>
                <td className="py-2 pr-3">41%</td>
                <td className="py-2 pr-3">해당 없음</td>
                <td className="py-2">합성한 답의 말버릇이 쏠렸다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">합성 비율</td>
                <td className="py-2 pr-3">60%</td>
                <td className="py-2 pr-3">해당 없음</td>
                <td className="py-2">평가는 실제 질문으로만 만든다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            길이 칸은 학습 설정으로 이어진다. 최대 길이를 학습 파일의 95퍼센트 값 720에 맞추면 운영에서 흔한 990짜리 입력은 학습 때 본 적이 없고, 최대 길이를 넘는 예는 뒤가 잘리는데 응답의 끝 표지가 잘려 나가면 모델은 끝내는 법을 배우지 못한다.
          </p>
          <p className="leading-7">
            토큰 수는 쓸 모델의 토크나이저로 세어야 한다. 같은 한국어 문장도 토크나이저에 따라 길이가 크게 갈리기 때문이다. 잘림과 끝 표지의 관계는 <Link to="/cs/ai/chat-format-and-loss-masking#mistakes">자료 모으기 ④</Link>에서 증상과 확인법으로 다룬다.
          </p>
          <p className="leading-7">
            답의 첫 낱말 상위 20개를 세어 보는 것도 싸고 잘 듣는다. 한 낱말이 40퍼센트를 넘으면 합성의 말버릇이 모델에 그대로 옮겨 간다는 신호이므로, 생성 지시문을 고치거나 그 말버릇을 가진 쌍을 줄인다.
          </p>
        </div>
      </section>
    </>
  );
}
