import ShortExplainer from "@/components/viz/ShortExplainer";
import { LORA_CAPTIONS, LORA_DRAFT } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(captions) → 2(draft). 숫자는 ../image-lora-dataset-and-captions.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Captions() {
  return (
    <>
      <section id="captions" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 캡션에는 바뀔 것을 쓰고 배울 것은 쓰지 않는다</h2>
        <ShortExplainer spec={LORA_CAPTIONS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            캡션을 쓰는 원칙은 kohya 안내문(2026-12-25에 원문을 열어 읽었다)이 가장 분명하게 말해 준다. 사진마다 캡션을 달지 않고 특정 단어 하나에 대상을 묶는 방식은 편하지만, 머리 모양과 옷과 배경처럼 사진에 있는 모든 요소가 그 단어에 함께 묶여서 생성할 때 옷을 못 바꾸는 일이 생길 수 있다고 한다.
          </p>
          <p className="leading-7">
            캡션 방식에 대한 같은 안내문의 설명은 이렇다. 사진마다 세부를 적어 두면(흰 옷을 입은 캐릭터, 붉은 옷을 입은 캐릭터처럼) 캐릭터와 나머지 요소가 갈라져서 모델이 캐릭터만 더 정확히 배울 것으로 기대한다는 것이다. 간추리면, 바뀔 수 있어야 하는 것은 캡션에 쓰고 이름에 묶어 두려는 것은 쓰지 않는다는 규칙이 된다.
          </p>
          <p className="leading-7">
            컵 사례로 옮기면 쓰는 방식 세 가지를 견줄 수 있다. 이름만 쓰는 것이 첫째, 컵의 생김새까지 쓰는 것이 둘째, 책상·빛·각도처럼 바뀔 것을 쓰는 것이 셋째다. 아래 세 줄은 같은 사진 한 장(001.jpg)에 붙일 수 있는 캡션이며, 지어낸 예다.
          </p>
        </div>
        <pre className={PRE}>{`# 방식 1: 이름만                001.txt
a photo of sks mug

# 방식 2: 컵의 생김새까지 씀      001.txt
a photo of sks mug, white ceramic mug with blue glaze and a curved handle

# 방식 3: 바뀔 것을 씀           001.txt
a photo of sks mug on a wooden desk, morning window light, seen from the front`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            방식 1에서는 책상과 빛과 각도가 전부 이름에 묶인다. 방식 2는 컵의 색과 손잡이를 단어로 적는다. 그러면 컵의 특징이 이름이 아니라 그 단어들에 나눠 붙어서, 이름만 불렀을 때는 컵이 흐리게 나올 것으로 예상한다. 방식 3은 책상과 빛과 각도를 글 쪽으로 가져가고 컵은 이름에 남긴다. 방식 2와 3의 차이는 안내문의 논리에서 끌어낸 예상일 뿐, 이번에 직접 학습을 돌려 확인하지는 않았다.
          </p>
          <p className="leading-7">
            화풍은 같은 논리를 뒤집어서 쓴다. 그림에 무엇이 그려졌는지(고양이가 창가에 앉아 있다)는 쓰고 화풍 자체(수채 느낌, 번진 윤곽)는 쓰지 않으면, 그 화풍은 이름이나 모델 전체의 기본 그림체에 붙는다. 이 부분은 안내문이 직접 한 말이 아니라 같은 원칙을 화풍에 적용해 본 해석이라는 점을 기억해 두자.
          </p>
        </div>
        <h3 className="mt-8 text-xl font-bold">파일과 설정을 놓는 자리</h3>
        <div className={PROSE}>
          <p className="leading-7">
            ai-toolkit 안내문은 이미지 폴더 안에 이름이 같은 <code>.txt</code>를 두고(예: <code>image2.jpg</code>와 <code>image2.txt</code>) 그 파일에는 캡션만 넣으라고 한다. 이미지는 jpg, jpeg, png만 되고 webp에는 문제가 있다고 적혀 있다. 캡션 안의 <code>[trigger]</code>는 설정의 <code>trigger_word</code>로 바뀐다.
          </p>
        </div>
        <pre className={PRE}>{`mug_set/
  001.jpg
  001.txt     a photo of [trigger] mug on a wooden desk, morning window light, seen from the front
  002.jpg
  002.txt     a photo of [trigger] mug against a white wall, soft shadow, seen from above
  ...`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            kohya는 이름이 같은 캡션 파일을 읽고(확장자는 <code>caption_extension</code>으로 정한다), 쉼표로 나뉜 조각을 섞는 <code>shuffle_caption</code>, 앞쪽 조각을 고정하는 <code>keep_tokens</code>, 사진을 몇 번 되풀이할지 정하는 <code>num_repeats</code>를 설정 파일에서 받는다. 아래 TOML은 그 안내문의 설정 예를 이 사례에 맞게 줄인 것인데, 실행해서 확인하지 않은 예상 형태다. <code>[trigger]</code> 치환은 ai-toolkit 안내문에서 확인한 기능이라서, kohya로 학습할 때는 캡션 파일에 <code>sks</code>를 직접 적는다.
          </p>
        </div>
        <pre className={PRE}>{`[general]
shuffle_caption = true
caption_extension = '.txt'
keep_tokens = 1            # 쉼표로 나뉜 첫 조각("a photo of sks mug on a wooden desk")은 섞지 않음

[[datasets]]
resolution = 1024
batch_size = 2

  [[datasets.subsets]]
  image_dir = '/data/mug_set'
  num_repeats = 10         # 사진 한 장을 한 epoch에 10번 쓴다(6절 계산)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            캡션의 문체도 정해야 한다. 쉼표로 늘어놓은 태그형은 조각을 섞어도 뜻이 그대로지만 문장형은 섞으면 뜻이 흐트러진다. 길이에도 한도가 있다. diffusers의 FLUX 예제는 글 인코더가 둘(CLIP과 T5)이고 T5 쪽 기본 한도가 77토큰인데, <code>--max_sequence_length</code>로 512까지 올릴 수 있다고 적었다. kohya는 <code>--max_token_length</code>의 기본이 75이고 150이나 225로 늘릴 수 있다고 한다.
          </p>
          <p className="leading-7">
            기반 모델이 태그로 학습됐는지 문장으로 학습됐는지는 모델 카드나 논문에서 확인해야 한다. 이번에 연 안내문에는 모델마다 어느 쪽이 낫다는 일반 규칙이 없었다.
          </p>
        </div>
      </section>

      <section id="draft" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 초벌은 기계에게, 고치기는 사람에게: 캡션 한 건에 드는 값</h2>
        <ShortExplainer spec={LORA_DRAFT} />
        <div className={PROSE}>
          <p className="leading-7">
            스무 장은 손으로 써도 되지만 화풍 자료처럼 수백 장이 되면 시각 언어 모델(그림을 보고 글로 설명하는 모델)에게 초벌을 맡긴다. kohya 안내문에는 예전 캡션 생성 스크립트(BLIP)가 지금은 동작하지 않는다는 말과, 캡션 만드는 방법이 늘어나서 안내문은 형식만 정하고 생성 수단은 정하지 않는다는 말이 있었다. 초벌을 어떤 모델에게 맡길지는 직접 골라야 한다.
          </p>
          <p className="leading-7">
            지시문에는 4절의 원칙을 그대로 넣는다. 아래는 초벌용 지시문과 그 결과를 사람이 고친 예다(둘 다 지어낸 예시다).
          </p>
        </div>
        <pre className={PRE}>{`[지시문]
이 사진을 영어 한 문장으로 설명한다. 컵의 색, 무늬, 손잡이 같은 컵의 생김새는 쓰지 않는다.
배경, 조명, 카메라 각도, 컵의 위치만 쓴다. 문장은 "a photo of [trigger] mug"로 시작한다.

(예시 출력) 초벌: a photo of [trigger] mug, a white mug with blue glaze on a wooden desk near a window, a plant in the background
(예시 출력) 검수: a photo of [trigger] mug on a wooden desk, morning window light, seen from the front`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 검수에서는 세 가지를 고쳤다. 컵의 생김새(white, blue glaze)를 지웠고, 사진에 없는 식물을 지웠으며(모델이 없는 사물을 지어내는 일은 흔하다), 초벌에 빠졌던 조명과 각도를 더했다. 사람이 읽을 때는 네 가지만 보면 된다. 컵의 생김새를 쓰지 않았는지, 사진에 없는 것을 쓰지 않았는지, 바뀔 요소(배경·빛·각도)가 적혀 있는지, 이름 표지가 들어갔는지다.
          </p>
          <p className="leading-7">
            초벌에 드는 값은 호출비보다 읽는 시간이 훨씬 크다. 아래에서는 가정한 단가로 컵 20장과 화풍 300장의 값을 비교한다. 쓰는 공급자의 가격표로 단가를 바꿔 넣으면 같은 식으로 풀린다.
          </p>
        </div>
        <CalculationWalkthrough
          title="캡션 비용 손계산 (가정)"
          question="사진 한 장의 캡션에 드는 호출비와 검수 시간은 얼마일까?"
          scope="입력 단가는 백만 토큰당 1달러, 출력 단가는 4달러, 사진 한 장은 입력 1,000토큰, 지시문은 150토큰, 출력은 60토큰이고 사람 검수는 건당 30초라고 가정한다. 모두 설명용 값이다."
          steps={[
            { label: "입력 토큰", expression: "1,000 + 150", result: "1,150토큰", reason: "사진이 차지하는 토큰에 지시문 토큰을 더한다." },
            { label: "입력 값", expression: "1,150 × $1 ÷ 1,000,000", result: "$0.00115", reason: "백만 토큰당 1달러 단가를 적용한다." },
            { label: "출력 값", expression: "60 × $4 ÷ 1,000,000", result: "$0.00024", reason: "출력 단가가 더 비싸다." },
            { label: "한 장의 호출비", expression: "$0.00115 + $0.00024", result: "$0.00139", reason: "입력값과 출력값을 더한다." },
            { label: "컵 20장과 화풍 300장의 호출비", expression: "20 × $0.00139, 300 × $0.00139", result: "$0.028, $0.417", reason: "장수를 곱하기만 하면 된다." },
            { label: "사람 검수 시간", expression: "20 × 30초, 300 × 30초", result: "10분, 150분", reason: "한 장씩 읽고 고치는 데 드는 시간이다." },
          ]}
          conclusion="300장 초벌을 쓰는 호출비는 50센트가 안 되는데 사람이 읽는 시간은 2시간 반이다. 캡션의 값을 정하는 것은 호출이 아니라 검수다."
          caveats={["검수 30초는 건당 고칠 곳이 한두 군데라는 가정에서 나온 값이고, 초벌이 자주 틀리면 직접 쓰는 것과의 시간 차이가 줄어든다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            검수까지 마친 캡션은 이미지와 함께 자료 장부에 적는다. 어떤 모델이 초벌을 썼는지, 사람이 몇 건을 고쳤는지, 이미지의 출처와 이용 조건이 무엇인지를 적는 칸은 <Link to="/cs/ai/finetuning-data-sourcing#ledger">앞 글의 장부</Link>와 같다. 거르고 기록하는 일반 절차는 <Link to="/cs/ai/training-data-quality-gates">자료 품질 거르기 글</Link>에 있다.
          </p>
        </div>
      </section>
    </>
  );
}
