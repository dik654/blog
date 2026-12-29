import { DQ_DEDUP_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPLIT_SHORT } from "./viz/split.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 3(split) → 4(dedup). 숫자는 ../training-data-quality-gates.tsx 머리 주석의 공유 숫자. */
export default function Leakage() {
  return (
    <>
      <section id="split" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 나누는 단위는 쌍이 아니라 출처다</h2>
        <ShortExplainer spec={SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            점수가 부풀려진 과정을 위 그림으로 따라가 보자. 문서 두 개에서 문답이 네 쌍씩 나왔을 때 쌍마다 무작위로 나누면 무엇이 학습으로 가고 무엇이 평가로 가는지, 문서 단위로 나누면 그것이 어떻게 달라지는지가 그림의 질문이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 읽을 규칙은 출처 단위로 나누고, 시간으로 나눌 수 있으면 시간으로 나누고, 합성한 자료는 씨앗 단위로 나누고, 불리기는 분할을 확정한 뒤에 하고, 분할 뒤에는 두 쪽 사이의 근접 중복을 한 번 더 찾는 다섯 가지다. 다만 출처가 무엇이냐는 자료 종류마다 다르며, 같은 사실이 흘러 들어갈 수 있는 경계가 곧 나누는 단위가 된다.
          </p>
          
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">자료 종류</th>
                <th className="py-2 pr-3">나누는 단위</th>
                <th className="py-2">나누지 않으면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">문서에서 만든 문답</td>
                <td className="py-2 pr-3">원문서</td>
                <td className="py-2">같은 문서의 앞뒤 쌍이 양쪽에 간다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">상담·대화 기록</td>
                <td className="py-2 pr-3">고객 또는 대화 하나</td>
                <td className="py-2">한 고객의 말버릇과 사정이 양쪽에 간다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">합성한 쌍</td>
                <td className="py-2 pr-3">씨앗(만들 때 준 원문·질문)</td>
                <td className="py-2">한 씨앗의 변형이 양쪽에 간다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">운영 로그</td>
                <td className="py-2 pr-3">시간(최근 몇 주를 평가로)</td>
                <td className="py-2">미래에 일어날 일을 학습이 미리 본다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표 데이터에서 그룹·시간 분할을 왜 하는지는 <Link to="/cs/ai/domain-data-governance#group-time-split">도메인 데이터 경계</Link>에 있으니 여기서는 문서 조각, 대화, 합성 자료에서 그룹이 무엇인지만 더했다.
          </p>
          <p className="leading-7">
            순서가 중요한 까닭은 불리기에 있다. 평가에 쓸 쌍을 바꿔 쓴 것이 학습에 들어가면 겉으로는 다른 문장이어도 모델은 같은 사실을 이미 본 셈이므로, 분할을 파일로 먼저 확정하고 그 뒤에 학습 쪽에서만 불린다.
          </p>
          <p className="leading-7">
            그래도 문서가 다른데 같은 글이 양쪽에 있는 경우, 이를테면 같은 안내문이 여러 문서에 복사된 경우는 남는다. 이것을 찾는 일이 중복 제거이며 분할 앞뒤에서 한 번씩 한다.
          </p>
        </div>
      </section>

      <section id="dedup" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 같은 글을 글자, 조각, 뜻의 세 겹으로 찾는다</h2>
        <ShortExplainer spec={DQ_DEDUP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            중복은 학습 안에서는 모델이 그 문장을 외우게 하고, 학습과 평가 사이에서는 점수를 부풀린다. 중복 제거 연구는 널리 쓰는 자료의 검증셋 4퍼센트 넘게가 학습셋과 겹쳤고, 중복을 지우자 외운 글을 그대로 내놓는 빈도가 열 분의 일로 줄었다고 보고한다(초록 확인, 2026-12-25).
          </p>
          <p className="leading-7">
            찾는 일은 값싼 것부터 세 겹으로 한다. 첫 겹은 글자 모양을 통일한 뒤 해시를 비교하는 정확 중복이라 코드 몇 줄이면 되고, 가장 먼저 지난다.
          </p>
        </div>
        <pre className={PRE}>{`import hashlib, re, unicodedata

def key(text):
    t = unicodedata.normalize("NFKC", text)      # 전각 문자·호환 문자를 통일
    t = re.sub(r"\\s+", " ", t).strip().lower()     # 공백 하나로, 영문은 소문자
    return hashlib.sha256(t.encode("utf-8")).hexdigest()[:12]

a = "환불은  구매 후 7일 이내에 신청할 수 있습니다."
b = "환불은 구매 후 ７일 이내에 신청할 수 있습니다. "   # 전각 숫자 ７, 끝 공백
c = "환불은 구매 후 7일 이내에 신청하실 수 있습니다."
print(key(a) == key(b), key(a) == key(c))
# 직접 실행한 출력: True False`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            a와 b는 전각 숫자 하나와 공백만 달라 정규화하면 같아지지만, c는 어미가 한 글자 바뀌어 해시가 달라진다. 이렇게 거의 같은데 해시로는 못 잡는 쌍이 근접 중복이고, 두 번째 겹이 맡는다.
          </p>
          <p className="leading-7">
            근접 중복은 글을 낱말 n개짜리 조각(n-gram)의 집합으로 보고 두 집합이 얼마나 겹치는지를 자카드(교집합 ÷ 합집합)로 잰다. 위의 a와 c를 띄어쓰기 단위 낱말로 나눠 손으로 세어 보자.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">조각 길이 n</th>
                <th className="py-2 pr-3">a의 조각 수</th>
                <th className="py-2 pr-3">같은 조각</th>
                <th className="py-2">자카드</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">5</td>
                <td className="py-2 pr-3">8 − 5 + 1 = 4</td>
                <td className="py-2 pr-3">1개</td>
                <td className="py-2">1 ÷ (4 + 4 − 1) = 1 ÷ 7 ≈ 0.14</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">8 − 3 + 1 = 6</td>
                <td className="py-2 pr-3">3개</td>
                <td className="py-2">3 ÷ (6 + 6 − 3) = 3 ÷ 9 ≈ 0.33</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            낱말 하나만 바뀌었는데도 짧은 문장에서는 자카드가 0.14, 0.33으로 떨어져 문턱 0.8에 걸리지 않는다. 긴 문서에서는 낱말 하나가 전체 조각의 작은 몫이라 이 방법이 잘 듣지만, 한 줄짜리 질문과 답에서는 조각을 더 짧게 잡거나 다음 겹으로 넘어가야 한다.
          </p>
          <p className="leading-7">
            문서가 수만 건이면 모든 쌍의 자카드를 구할 수 없어 최소 해시(MinHash)로 후보만 추린다. 최소 해시가 자카드를 어떻게 근사하는지는 원리 글에 있고, 쓰는 모양은 datasketch 문서의 예를 줄이면 이렇다.
          </p>
        </div>
        <pre className={PRE}>{`from datasketch import MinHash, MinHashLSH

m1, m2 = MinHash(num_perm=128), MinHash(num_perm=128)
for w in set1: m1.update(w.encode("utf8"))      # set1·set2는 조각 집합
for w in set2: m2.update(w.encode("utf8"))

lsh = MinHashLSH(threshold=0.5, num_perm=128)   # 자카드 문턱 0.5 이상을 후보로
lsh.insert("m2", m2)
print(lsh.query(m1))                            # 문턱을 넘는 키 목록`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 조각은 datasketch 문서(2026-12-25 확인)의 예를 줄인 것인데, 이 서버에 라이브러리가 없어 실행하지 않았고 문서에도 출력이 없어 출력은 적지 않았다. 후보는 근사값이므로 후보끼리는 실제 유사도를 한 번 더 재서 문턱을 정한다.
          </p>
          <p className="leading-7">
            세 번째 겹은 뜻이 같은 쌍이다. 바꿔 쓴 합성 질문처럼 낱말이 거의 겹치지 않아도 같은 질문이라면 문장 임베딩의 코사인 유사도로 찾을 수 있다. 문턱에는 정답이 없어 유사도 구간마다 쌍을 20개씩 뽑아 눈으로 읽고 같은 질문이 나오기 시작하는 값으로 정한다.
          </p>
          <p className="leading-7">
            찾은 뒤에는 어느 쪽을 지울지가 문제다. 학습 안의 중복은 한 쌍만 남기고, 학습과 평가 사이의 중복은 언제나 학습 쪽에서 지우며, 잠가 둔 평가셋은 건드리지 않는다.
          </p>
        </div>
      </section>
    </>
  );
}
