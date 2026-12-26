import ShortExplainer from "@/components/viz/ShortExplainer";
import { KO_TABLE_SHORT, KO_MORPH_SHORT, KO_PARSE_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const WON_RUN = `def won(t):                                   # 금액 표기를 숫자 하나로 (평가의 정답 비교용)
    t = t.replace(",", "").replace(" ", "").replace("원", "")
    m = re.fullmatch(r"(\\d+)천만", t)
    if m: return int(m.group(1)) * 10**7
    m = re.fullmatch(r"(\\d+)만", t)
    if m: return int(m.group(1)) * 10**4
    return int(t)
print([won(x) for x in ["3천만 원", "30,000,000원", "3000만원"]])
# 직접 실행한 출력: [30000000, 30000000, 30000000]`;

const KIWI_RUN = `from kiwipiepy import Kiwi                    # kiwipiepy 0.26.0, 기본 모델
k = Kiwi()
q = "근저당권"
for d in ["근저당권설정등기를 말소하였다", "근저당권을 말소하려면 어떻게 해야 하나요", "저당권 설정 등기를 했다", "근저당권이 말소되었다"]:
    forms = [t.form for t in k.tokenize(d)]
    print(d, "| 공백 분절 일치:", q in d.split(), "| 형태소 일치:", q in forms)
# 직접 실행한 출력(형태소 목록은 본문 표):
# 근저당권설정등기를 말소하였다 | 공백 분절 일치: False | 형태소 일치: False
# 근저당권을 말소하려면 어떻게 해야 하나요 | 공백 분절 일치: False | 형태소 일치: False
# 저당권 설정 등기를 했다 | 공백 분절 일치: False | 형태소 일치: False
# 근저당권이 말소되었다 | 공백 분절 일치: False | 형태소 일치: False

k.add_user_word("근저당권", "NNG")              # 사용자 사전에 낱말을 더한 뒤 같은 네 문장
# 직접 실행한 출력: 형태소 일치가 False, True, False, True`;

const PARSE_RUN = `# 가상의 3쪽(머리말 "민법 해설서 | 제2장 담보물권"과 쪽 번호 "- 12 -" 형태)을 아래 규칙으로 정리한 결과
# 규칙: 쪽 절반 넘게 되풀이되는 줄과 쪽 번호 줄을 지움, 줄 끝이 문장부호가 아니면 다음 줄과 이음
근저당권은 채권자가 채무자의 부동산을 담보로 잡는 권리이다. 설정 등기를 해야 효력이 생긴다.
말소 등기는 등기소에 신청한다. 채무를 다 갚은 뒤에 신청하는 것이 보통이다.
채권최고액은 등기부에 적힌 한도이다.`;

/**
 * 본문 대응: 7(table) → 8(morph) → 9(parsing). 코드와 출력은 이 서버의 임시 가상환경에서 직접 실행했다(파이썬 3.12.3, kiwipiepy 0.26.0 기본 모델).
 * 문체 비율 예(6문장: 합쇼체 2, 해요체 3, 한다체 1)와 3쪽 파싱 예는 직접 만든 가상 자료다.
 */
export default function Korean() {
  return (
    <>
      <section id="table" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 한국어에서 따로 챙길 여섯 가지</h2>
        <ShortExplainer spec={KO_TABLE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            영어용 전처리 안내를 그대로 따라 하면 한국어에서 헛걸음하는 곳이 있다. 아래 표는 흔한 여섯 가지를 언제 문제가 되는지와 어떻게 다루는지로 나눈 것이며, 처리 열은 학습 입력을 되도록 건드리지 않고(조합형을 NFC로 맞추는 것만 예외) 비교·평가에서만 손댄다는 방향을 따른다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문제</th>
                <th className="py-2 pr-3">예</th>
                <th className="py-2 pr-3">언제 걸리나</th>
                <th className="py-2">처리</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">띄어쓰기 흔들림</td><td className="py-2 pr-3">할수있다 / 할 수 있다</td><td className="py-2 pr-3">어휘 검색, 정확 일치 평가, 중복 판정</td><td className="py-2">비교할 때만 공백을 지운다. 학습 입력은 그대로</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">자모 분리·초성체</td><td className="py-2 pr-3">ㅋㅋㅋ, ㄱㅅ, 조합형</td><td className="py-2 pr-3">토큰 수 증가, 처음 보는 조각</td><td className="py-2">조합형은 NFC로. 초성체는 대화 도메인의 실제 분포라 남긴다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">한자·영문 혼용</td><td className="py-2 pr-3">根抵當, MRI 촬영, IL-6</td><td className="py-2 pr-3">같은 개념이 표기 여럿</td><td className="py-2">학습 자료를 일괄 치환하지 않는다. 검색은 동의어 사전이나 임베딩에 맡긴다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">조사·어미 결합</td><td className="py-2 pr-3">근저당권을 / 이 / 에</td><td className="py-2 pr-3">어휘 검색에서 다른 낱말이 된다</td><td className="py-2">색인에는 형태소 분석(8절). 모델 입력에는 불필요</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">높임·문체</td><td className="py-2 pr-3">합니다 / 해요 / 한다</td><td className="py-2 pr-3">말투 학습의 목표 자체</td><td className="py-2">학습 파일의 비율을 재서 운영 목표와 맞춘다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">숫자·단위 표기</td><td className="py-2 pr-3">3천만 원 / 30,000,000원 / 3000만원</td><td className="py-2 pr-3">추출·평가의 정확 일치</td><td className="py-2">정규화한 값으로 비교한다</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            문체는 말투를 어느 쪽으로 학습시킬지에 직접 닿는 곳이라 비율부터 센다. 가상의 6문장을 끝맺음으로 갈라 세어 보면 합쇼체(~습니다) 2, 해요체(~요) 3, 한다체(~다) 1이 나온다. 만약 운영 챗봇이 해요체를 쓰기로 했다면 이 파일의 절반만 목표와 맞는 셈이다(직접 실행한 간단한 끝맺음 규칙이라 예외가 있을 수 있다).
          </p>
          <p className="leading-7">
            숫자 표기는 모델에게 가르칠 문제가 아니라 채점 쪽 문제다. 모델이 &quot;3천만 원&quot;이라고 답했는데 정답이 &quot;30,000,000원&quot;이면 같은 값인데도 정확 일치로는 틀린 것이 되니, 평가에서 둘 다 숫자로 바꿔 비교한다.
          </p>
        </div>
        <pre className={PRE}>{WON_RUN}</pre>
      </section>

      <section id="morph" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 형태소 분석이 필요한 때와 필요 없는 때</h2>
        <ShortExplainer spec={KO_MORPH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            형태소 분석은 글을 뜻의 최소 조각(낱말 뿌리, 조사, 어미)으로 나누는 일이다. 필요한 곳은 사실 많지 않아 낱말 단위로 글을 다루는 네 경우로 좁혀진다. 어휘 기반 검색 색인(BM25)과 하이브리드 검색, 낱말 빈도 통계와 핵심어 추출, 한국어 요약 평가에서 겹침 지표를 잴 때(공백으로 자르면 조사 때문에 겹침이 낮게 나온다), 그리고 전통적인 기계학습 피처를 만들 때다.
          </p>
          <p className="leading-7">
            반대로 서브워드 토크나이저를 쓰는 사전학습 모델(생성 모델, 인코더, 임베딩 모델)에 넣을 입력에는 필요 없다. 모델이 사전학습에서 본 적 없는 방식으로 미리 쪼갠 글을 넣으면 오히려 어긋난다. 어휘 검색 쪽 길에만 분석기를 놓는다는 것이 1절 그림의 마지막 장면이었다.
          </p>
          <p className="leading-7">
            분석기가 무엇을 내는지는 직접 돌려 보는 편이 빠르다. 오픈소스 Kiwi(kiwipiepy 0.26.0, 기본 모델)에 같은 질의 &quot;근저당권&quot;과 네 문장을 넣었더니 공백으로 자른 경우와 형태소로 자른 경우 모두 일치가 하나도 없었다. 분석기가 근저당권을 근저당과 권 둘로 쪼갰기 때문이다.
          </p>
        </div>
        <pre className={PRE}>{KIWI_RUN}</pre>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문장(가상)</th>
                <th className="py-2 pr-3">기본 모델의 형태소</th>
                <th className="py-2">사용자 사전 뒤</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">근저당권설정등기를 말소하였다</td><td className="py-2 pr-3">근저당 / 권 / 설정 / 등기 / 를 / 말소 / 하 / 었 / 다</td><td className="py-2">달라지지 않음(붙여 쓴 입력)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">근저당권을 말소하려면 어떻게 해야 하나요</td><td className="py-2 pr-3">근저당 / 권 / 을 / 말소 / 하 / 려면 / …</td><td className="py-2">근저당권 / 을 / 말소 / … 로 일치</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">근저당권이 말소되었다</td><td className="py-2 pr-3">근저당 / 권 / 이 / 말소 / 되 / 었 / 다</td><td className="py-2">근저당권 / 이 / 말소 / … 로 일치</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">저당권 설정 등기를 했다</td><td className="py-2 pr-3">저당 / 권 / 설정 / 등기 / 를 / 하 / 었 / 다</td><td className="py-2">질의와 다른 낱말이라 불일치(정상)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            전문 용어 합성어는 기본 사전에 없으면 쪼개지니 분야 용어를 사용자 사전에 더해야 한다. 더해도 띄어쓰기 없이 붙여 쓴 입력에서는 여전히 쪼개질 수 있으니 결과를 눈으로 확인해야 한다. 색인할 때와 질의할 때 같은 분석기와 같은 사전을 써야 한다는 점도 이 결과에서 나온다.
          </p>
          <p className="leading-7">
            분석기가 띄어쓰기 흔들림은 잘 흡수한다는 것도 확인했다. &quot;할수있다&quot;와 &quot;할 수 있다&quot;는 같은 형태소 열(하, ㄹ, 수, 있, 다)로 나왔고, 띄어쓰기 복원 함수는 앞의 것을 뒤의 것으로 고쳐 주었다(직접 실행). 어느 도구가 어떤 라이선스이고 지금도 유지되는지는 이번에 확인하지 못했으니 쓰기 전에 직접 봐 두는 편이 좋다.
          </p>
        </div>
      </section>

      <section id="parsing" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 문서에서 뽑은 글을 학습 자료로 쓸 때</h2>
        <ShortExplainer spec={KO_PARSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            검색에 쓸 때는 조각이 조금 깨져도 사람이 원문을 열어 볼 수 있지만, 학습에서는 깨진 줄바꿈이나 쪽마다 되풀이되는 머리말을 모델이 그대로 흉내 낸다. 같은 파서를 쓰더라도 기준이 더 엄격해지는 것인데, 파서를 고르는 법 자체는 <Link to="/cs/ai/document-parsing-and-table-extraction">문서 파싱과 표 추출</Link>이 다룬다.
          </p>
          <p className="leading-7">
            할 일은 다섯 가지다. 쪽 머리말, 꼬리말, 쪽 번호를 지우고, 줄이 문장 중간에서 끊긴 곳을 이어 붙이며, 표는 마크다운이나 HTML 표로 살리거나 통째로 빼고, 스캔본은 글자 인식 신뢰도가 낮은 쪽을 제외하며, 파서마다 같은 20쪽을 돌려 눈으로 비교한 뒤 고른다.
          </p>
        </div>
        <pre className={PRE}>{PARSE_RUN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            위 결과는 가상의 3쪽에 두 규칙만 적용한 것이다. 머리말은 세 쪽에 모두 나온 줄이라 지워졌고 쪽 번호도 지워졌으며, 마침표나 다로 끝나지 않는 줄은 다음 줄과 이어졌다. 이런 규칙은 문서마다 어긋나는 곳이 있어, 전체에 적용하기 전에 몇 쪽을 직접 읽어 이어진 문장이 어색하지 않은지 확인하는 것이 필수다.
          </p>
        </div>
      </section>
    </>
  );
}
