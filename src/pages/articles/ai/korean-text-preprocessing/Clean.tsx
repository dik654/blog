import ShortExplainer from "@/components/viz/ShortExplainer";
import { KO_CLEAN_SHORT, KO_SERVING_SHORT, KO_LANG_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const NORM_PY = `import re, unicodedata

DROP = {"\\ufeff", "\\u200b", "\\u200c", "\\u200d", "\\u2060"}   # BOM과 폭 없는 문자

def normalize_ko(text: str) -> str:
    t = unicodedata.normalize("NFC", text)               # 1) 조합형 -> 완성형
    t = "".join(c for c in t if c not in DROP)           # 2) 보이지 않는 문자 제거
    t = t.replace("\\u00a0", " ").replace("\\r\\n", "\\n")  # 3) 줄바꿈 없는 공백, 줄바꿈 종류
    t = re.sub(r"[ \\t]+", " ", t)                        # 4) 연속 공백(줄바꿈은 남긴다)
    return t.strip()`;

const NORM_RUN = `raw = "\\ufeff근저당권\\u00a0\\u00a0설정등기를\\u200b 말소하였다.\\r\\n" + unicodedata.normalize("NFD", "한 글자가 분해된 문장입니다.")
out = normalize_ko(raw)
print(repr(out)); print(len(raw), len(out), unicodedata.is_normalized("NFC", out), normalize_ko(out) == out)
# 직접 실행한 출력:
# '근저당권 설정등기를 말소하였다.\\n한 글자가 분해된 문장입니다.'
# 57 34 True True`;

const LANG_PY = `def hangul_ratio(t: str) -> float:
    chars = [c for c in t if not c.isspace()]
    return sum("\\uac00" <= c <= "\\ud7a3" for c in chars) / len(chars) if chars else 0.0

def lang_of(par: str, min_len: int = 20, thr: float = 0.3) -> str:
    n = sum(not c.isspace() for c in par)
    if n < min_len:
        return "짧음(판별 안 함)"
    return "한국어" if hangul_ratio(par) >= thr else "그 밖"`;

const LANG_RUN = `# 직접 실행한 출력(앞에서부터 한글 비율, 판정, 문단)
# 0.91 한국어 | 근저당권 말소 절차를 설명한다. 등기소에 신청한다.
# 0.0  그 밖   | Release of mortgage requires f...
# 0.0  짧음(판별 안 함) | OK
# 0.41 한국어 | 원문: ‘Section 3. Mortgage’ 조항은 근저당 설정을 다룬다
# 조합형으로 풀어 쓴 첫 문단: 비율 0.0 -> 그 밖,  NFC를 거친 뒤 -> 한국어`;

/**
 * 본문 대응: 4(clean) → 5(serving) → 6(lang). 코드와 출력은 이 서버의 임시 가상환경(파이썬 3.12.3 표준 라이브러리만)에서 직접 실행했다.
 * 한글 비율 임계값 0.3과 최소 길이 20은 설명용 값이다.
 */
export default function Clean() {
  return (
    <>
      <section id="clean" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 통일할 것과 남길 것을 한 함수에 적는다</h2>
        <ShortExplainer spec={KO_CLEAN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            정규화 함수가 하는 일은 눈에 안 보이는 차이를 없애는 데까지다. NFC 말고도 파일 맨 앞의 바이트 순서 표지(BOM), 폭이 없는 공백, 줄바꿈 없는 공백(NBSP), Windows식 줄바꿈과 연속 공백이 같은 부류이고, 이것들을 한 파일의 함수 하나에 모아 두면 아래처럼 된다.
          </p>
        </div>
        <pre className={PRE}>{NORM_PY}</pre>
        <pre className={PRE}>{NORM_RUN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            입력은 BOM, NBSP 둘, 폭 없는 공백, Windows 줄바꿈에 조합형으로 풀어 쓴 문장까지 섞인 57글자였고 출력은 34글자의 NFC 문자열이다. 같은 함수를 한 번 더 통과시켜도 값이 같으니(멱등) 여러 번 걸려도 안전하고, 이 성질은 아래에서 서빙 쪽에 같은 함수를 쓰는 근거가 된다.
          </p>
          <p className="leading-7">
            남겨야 할 것을 정하는 쪽이 더 중요하다. 대소문자는 약어를 구별하는 데 쓰이니 그대로 두고, 숫자 표기와 줄바꿈 구조(목록, 표)도 그대로 둔다. 소문자화, 구두점 제거, 불용어 제거처럼 예전 자연어 처리의 관행은 서브워드 토크나이저로 사전학습한 모델에 쓰지 않는데, 모델이 사전학습에서 본 글과 달라진 글을 먹이게 되기 때문이다.
          </p>
          <p className="leading-7">
            띄어쓰기도 학습 입력에서는 고치지 않는다. 사용자가 실제로 &quot;할수있다&quot;처럼 붙여 쓰는 분포를 모델이 보아야 하고, 맞춤법 교정기를 앞에 세우면 교정기의 오류가 새로 섞인다. 공백을 지우고 비교하는 일은 중복을 가리거나 정답을 채점할 때의 비교 열쇠에만 쓴다.
          </p>
        </div>
      </section>

      <section id="serving" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 학습에 건 처리는 서빙에도 똑같이</h2>
        <ShortExplainer spec={KO_SERVING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 자료에만 NFC를 걸면 모델은 완성형만 보고 자란 뒤 조합형이 섞인 사용자 입력을 처음 만난다. 반대로 서빙 쪽에만 걸어도 마찬가지로 어긋난다. 그래서 정규화 함수를 파일 하나에 두고 자료 만들기 스크립트와 서빙 앱이 같은 파일을 불러 쓰게 하는 것이 가장 단순한 방법이다.
          </p>
          <p className="leading-7">
            확인은 세 곳에서 한다. 쓰는 토크나이저의 normalizer 항목을 열어 이미 NFC가 걸려 있는지 보고, 서빙 앱의 입구에서 내 함수를 거치는지 보며, 평가에서도 모델 출력과 정답을 비교하기 전에 같은 함수를 양쪽에 거는지 본다. 토크나이저에 내장되어 있어도 중복해서 걸리는 일이 해롭지 않은 것은 위의 멱등 성질 덕분이다.
          </p>
          <p className="leading-7">
            llama.cpp 같은 다른 엔진으로 옮겼을 때 변환된 모델이 토크나이저의 정규화를 그대로 이어받는지는 이번에 확인하지 못했다. 그래서 내보낸 모델을 서버에 올린 뒤 <Link to="/cs/ai/adapter-export-and-serving#verify">서빙할 모양으로 다시 재는 점검</Link>을 할 때, 조합형 입력 한 건을 일부러 넣어 완성형 입력과 같은 결과가 나오는지 보는 것도 방법이다.
          </p>
        </div>
      </section>

      <section id="lang" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 언어는 문서가 아니라 문단 단위로 가른다</h2>
        <ShortExplainer spec={KO_LANG_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한국어 문서 안에는 영어 초록, 코드 블록, 일본어 인용이 섞여 있어 문서 한 장에 언어 하나를 붙이면 틀리기 쉽다. 문단 단위로 가르되 너무 짧은 문단은 판별을 포기하는 것이 한국어와 비한국어를 가르는 가장 단순한 규칙이다. 한글 글자 수를 공백 아닌 글자 수로 나눈 비율을 쓰면 되고, 아래 임계값 0.3과 최소 길이 20은 설명용이다.
          </p>
        </div>
        <pre className={PRE}>{LANG_PY}</pre>
        <pre className={PRE}>{LANG_RUN}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            네 번째 문단처럼 영어 단어가 섞여도 한글 비율이 0.41이면 한국어로 남고, 영어 문단은 0.0으로 걸러지며, 두 글자짜리 OK는 판별 자체를 하지 않는다. 눈여겨볼 곳은 마지막 줄이다. 조합형으로 풀어 쓴 한국어 문단은 한글 음절 범위(U+AC00~U+D7A3)에 하나도 들어가지 않아 비율이 0.0이 되어 그 밖으로 판정되었고, NFC를 거친 뒤에야 한국어가 되었다.
          </p>
          <p className="leading-7">
            그래서 언어 판별은 정규화 다음에 둔다. 순서를 바꾸면 한국어 문단이 조용히 사라지는데, 사라진 것이 눈에 띄지 않는다는 점이 이 실수의 고약한 부분이다. 문자 n-gram을 쓰는 전용 판별기(fastText 계열 등)도 있지만 이번에 현재 판과 유지 상태를 확인하지 못했고, 한국어와 그 밖을 가르는 데는 이 비율 규칙으로 대개 충분하다.
          </p>
        </div>
      </section>
    </>
  );
}
