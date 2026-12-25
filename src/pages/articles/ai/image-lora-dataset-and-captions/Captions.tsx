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
        <div className={PROSE}>
          <p className="text-lg leading-8">
            캡션 쓰는 원칙은 kohya 안내문(2026-12-25에 원문을 열어 읽었습니다)이 가장 분명하게 말합니다. 사진마다 캡션을 두지 않고 특정 단어에 대상을 묶는 방식은 편하지만, 머리 모양과 옷과 배경 같은 사진 속 모든 요소가 그 단어에 함께 묶여서 생성할 때 옷을 못 바꾸는 일이 생길 수 있다고 합니다.
          </p>
          <p className="leading-7">
            같은 안내문은 캡션 방식을 이렇게 설명합니다. 사진마다 세부를 적어 두면(흰 옷을 입은 캐릭터, 붉은 옷을 입은 캐릭터처럼) 캐릭터와 나머지 요소가 갈라져서 모델이 캐릭터만 더 정확히 배울 것으로 기대한다는 것입니다. 정리하면 바뀔 수 있어야 하는 것은 캡션에 쓰고, 이름에 묶어 두려는 것은 쓰지 않는다는 규칙이 됩니다.
          </p>
          <p className="leading-7">
            컵 사례에 옮기면 세 가지 쓰기 방식을 비교할 수 있습니다. 첫째는 이름만 쓰고, 둘째는 컵의 생김새까지 쓰고, 셋째는 책상·빛·각도처럼 바뀔 것을 씁니다. 아래 세 줄은 같은 사진 한 장(001.jpg)에 붙일 수 있는 캡션이고 지어낸 예입니다.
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
            방식 1은 책상과 빛과 각도가 전부 이름에 묶이는 경우입니다. 방식 2는 컵의 색과 손잡이를 단어로 적어서, 컵의 특징이 이름이 아니라 그 단어들에 나눠 붙으므로 이름만 불렀을 때 컵이 흐리게 나올 것으로 예상됩니다. 방식 3은 책상과 빛과 각도를 글로 가져가고 컵은 이름에 남깁니다. 방식 2와 3의 차이는 안내문의 논리에서 나온 예상이고 이번에 직접 학습을 돌려 확인한 것은 아닙니다.
          </p>
          <p className="leading-7">
            화풍은 같은 논리를 뒤집어 씁니다. 그림에 무엇이 그려졌는지(고양이가 창가에 앉아 있다)는 쓰고 화풍 자체(수채 느낌, 번진 윤곽)는 쓰지 않으면, 그 화풍이 이름이나 모델 전체의 기본 그림체에 붙게 됩니다. 이쪽은 안내문이 직접 말한 것이 아니라 같은 원칙을 화풍에 적용한 해석이라는 점을 기억해 두세요.
          </p>
        </div>
        <h3 className="mt-8 text-xl font-bold">파일과 설정은 이렇게 놓는다</h3>
        <div className={PROSE}>
          <p className="leading-7">
            ai-toolkit은 이미지 폴더 안에 같은 이름의 <code>.txt</code>를 두고(예: <code>image2.jpg</code>와 <code>image2.txt</code>) 파일에는 캡션만 넣으라고 안내합니다. 이미지는 jpg, jpeg, png만 되고 webp에는 문제가 있다고 적혀 있으며, 캡션 안의 <code>[trigger]</code>는 설정의 <code>trigger_word</code>로 바뀝니다.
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
            kohya는 같은 이름의 캡션 파일을 읽고(확장자는 <code>caption_extension</code>으로 정함), 쉼표로 나뉜 조각을 섞는 <code>shuffle_caption</code>, 앞쪽 조각을 고정하는 <code>keep_tokens</code>, 사진을 몇 번 반복할지 정하는 <code>num_repeats</code>를 설정 파일에서 받습니다. 아래는 그 안내문의 설정 예를 이 사례에 맞게 줄인 TOML이고, 실행해서 확인한 것이 아니라 예상 형태입니다. <code>[trigger]</code> 치환은 ai-toolkit 안내문에서 확인한 기능이라, kohya로 학습할 때는 캡션 파일에 <code>sks</code>를 직접 적습니다.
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
            캡션의 문체도 정해야 합니다. 쉼표로 나열한 태그형은 조각을 섞어도 뜻이 변하지 않지만, 문장형은 섞으면 뜻이 흐트러집니다. 그리고 길이에도 한도가 있어서, diffusers의 FLUX 예제는 글 인코더가 둘(CLIP과 T5)이고 T5 쪽 기본 한도가 77토큰이며 <code>--max_sequence_length</code>로 512까지 올릴 수 있다고 적었습니다. kohya는 <code>--max_token_length</code>의 기본이 75이고 150이나 225로 늘릴 수 있다고 합니다.
          </p>
          <p className="leading-7">
            기반 모델이 태그로 학습됐는지 문장으로 학습됐는지는 모델 카드나 논문에서 확인할 일입니다. 이번에 연 안내문에서는 모델마다 어느 쪽이 낫다는 일반 규칙을 찾지 못했습니다.
          </p>
        </div>
      </section>

      <section id="draft" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 초벌은 기계가 쓰고 고치는 것은 사람이: 캡션 한 건에 드는 값</h2>
        <div className={PROSE}>
          <p className="leading-7">
            스무 장은 손으로 써도 되지만 화풍 자료처럼 수백 장이면 시각 언어 모델(그림을 보고 글로 설명하는 모델)에게 초벌을 맡깁니다. kohya 안내문에는 예전 캡션 생성 스크립트(BLIP)가 지금은 동작하지 않는다는 말과, 캡션 만드는 방법이 늘어서 안내문이 형식만 정하고 생성 수단은 정하지 않는다는 말이 있었습니다. 어떤 모델로 초벌을 쓸지는 직접 골라야 합니다.
          </p>
          <p className="leading-7">
            지시문에는 4절의 원칙을 그대로 넣습니다. 아래는 초벌용 지시문과, 그 결과를 사람이 고친 예입니다(둘 다 지어낸 예시입니다).
          </p>
        </div>
        <pre className={PRE}>{`[지시문]
이 사진을 영어 한 문장으로 설명한다. 컵의 색, 무늬, 손잡이 같은 컵의 생김새는 쓰지 않는다.
배경, 조명, 카메라 각도, 컵의 위치만 쓴다. 문장은 "a photo of [trigger] mug"로 시작한다.

(예시 출력) 초벌: a photo of [trigger] mug, a white mug with blue glaze on a wooden desk near a window, a plant in the background
(예시 출력) 검수: a photo of [trigger] mug on a wooden desk, morning window light, seen from the front`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 검수에서 고친 것은 세 가지입니다. 컵의 생김새(white, blue glaze)를 지웠고, 사진에 없는 식물을 지웠고(모델이 없는 사물을 지어내는 일은 흔합니다), 초벌에 빠졌던 조명과 각도를 더했습니다. 사람이 읽을 때 볼 것을 넷으로 줄이면 컵의 생김새를 쓰지 않았는지, 사진에 없는 것을 쓰지 않았는지, 바뀔 요소(배경·빛·각도)가 쓰여 있는지, 이름 표지가 들어갔는지입니다.
          </p>
          <p className="leading-7">
            초벌 비용은 호출 값보다 읽는 시간이 훨씬 큽니다. 아래 계산은 가정한 단가로 컵 20장과 화풍 300장의 값을 비교하는데, 단가를 쓰는 공급자의 가격표로 바꿔 넣으면 같은 식으로 풀립니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="캡션 비용 손계산 (가정)"
          question="사진 한 장의 캡션에 드는 호출비와 검수 시간은?"
          scope="입력 단가 백만 토큰당 1달러, 출력 단가 4달러, 사진 한 장은 입력 1,000토큰, 지시문 150토큰, 출력 60토큰, 사람 검수는 건당 30초라고 가정합니다. 모두 설명용 값입니다."
          steps={[
            { label: "입력 토큰", expression: "1,000 + 150", result: "1,150토큰", reason: "사진이 차지하는 토큰과 지시문 토큰을 더합니다." },
            { label: "입력 값", expression: "1,150 × $1 ÷ 1,000,000", result: "$0.00115", reason: "백만 토큰당 1달러 단가를 적용합니다." },
            { label: "출력 값", expression: "60 × $4 ÷ 1,000,000", result: "$0.00024", reason: "출력 단가가 더 비쌉니다." },
            { label: "한 장의 호출비", expression: "$0.00115 + $0.00024", result: "$0.00139", reason: "입력과 출력을 더합니다." },
            { label: "컵 20장과 화풍 300장의 호출비", expression: "20 × $0.00139, 300 × $0.00139", result: "$0.028, $0.417", reason: "장수만 곱합니다." },
            { label: "사람 검수 시간", expression: "20 × 30초, 300 × 30초", result: "10분, 150분", reason: "한 장씩 읽고 고치는 시간입니다." },
          ]}
          conclusion="300장을 초벌로 쓰는 값은 50센트가 안 되지만 사람이 읽는 시간은 2시간 반입니다. 캡션의 값은 호출이 아니라 검수가 정합니다."
          caveats={["검수 30초는 건당 고칠 곳이 한두 군데일 때의 가정이고, 초벌이 자주 틀리면 직접 쓰는 것과 시간 차이가 줄어듭니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            검수까지 마친 캡션은 이미지와 함께 자료 장부에 기록합니다. 어떤 모델이 초벌을 썼는지, 사람이 몇 건 고쳤는지, 이미지의 출처와 이용 조건이 무엇인지를 적는 칸은 <Link to="/cs/ai/finetuning-data-sourcing#ledger">앞 글의 장부</Link>와 같습니다. 거름과 기록의 일반 절차는 <Link to="/cs/ai/training-data-quality-gates">자료 품질 거르기 글</Link>을 보세요.
          </p>
        </div>
      </section>
    </>
  );
}
