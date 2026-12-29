import ShortExplainer from "@/components/viz/ShortExplainer";
import { AX_VERSIONS_SHORT, AX_RETRAIN_SHORT } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const RELEASE = `{
  "release": "legal-qa-v2",
  "base":     {"id": "<기반 모델 ID>", "revision": "<저장소 커밋 해시>"},
  "adapter":  {"dir": "legal-qa-lora-v2", "sha256": "<adapter_model.safetensors 해시>"},
  "template": {"file": "chat_template.jinja", "sha256": "<해시>"},
  "data":     {"version": "train-v3", "sha256": "<학습 파일 해시>"},
  "export":   {"path": "병합(bf16) -> Q4_K_M", "llama_cpp_build": "<빌드 번호>"},
  "eval":     {"set": "test200-v1", "served_as": "Q4_K_M", "correct": 149, "of": 200,
               "generation": {"temperature": 0, "max_tokens": 256}},
  "previous": "legal-qa-v1"
}`;

const SOURCES = [
  { label: "PEFT · Checkpoint format 안내 (main)", href: "https://github.com/huggingface/peft/blob/main/docs/source/developer_guides/checkpoint.md", note: "2026-12-25 확인. 어댑터 폴더의 설정 파일 필수 항목, merge_and_unload 저장법, 합친 뒤 잃는 기능과 파일 크기" },
  { label: "PEFT · Quantization 안내 (main)", href: "https://github.com/huggingface/peft/blob/main/docs/source/developer_guides/quantization.md", note: "2026-12-25 확인. 양자화 가중치에 병합하면 풀고 더하고 다시 양자화하며 반복 시 반올림 오차가 쌓일 수 있음" },
  { label: "PEFT · merge_and_unload 소스 (main)", href: "https://github.com/huggingface/peft/blob/main/src/peft/tuners/tuners_utils.py", note: "2026-12-25 확인. 시그니처, 제자리 변경이 아니라 새 모델을 돌려줌, safe_merge 옵션" },
  { label: "Transformers · Models (main)", href: "https://github.com/huggingface/transformers/blob/main/docs/source/en/models.md", note: "2026-12-25 확인. from_pretrained의 dtype 인자" },
  { label: "llama.cpp · tools/quantize/README.md (master)", href: "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md", note: "2026-12-25 확인. 변환 후 양자화 두 번 작업, outtype auto, Q4_K_M 예, --imatrix, --dry-run, --allow-requantize 경고, --pure" },
  { label: "llama.cpp · convert_lora_to_gguf.py (master)", href: "https://github.com/ggml-org/llama.cpp/blob/master/convert_lora_to_gguf.py", note: "2026-12-25 확인. --base, --base-model-id, --outtype 선택지와 기본 f32, 입력 폴더의 파일" },
  { label: "llama.cpp · tools/server/README.md (master)", href: "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md", note: "2026-12-25 확인. --lora, --lora-scaled, --lora-init-without-apply, /lora-adapters, 요청별 lora 필드, /apply-template, /props, stop_type, 기본 포트 9931" },
  { label: "vLLM · LoRA Adapters (main docs/features/lora.md)", href: "https://github.com/vllm-project/vllm/blob/main/docs/features/lora.md", note: "2026-12-25 확인. --enable-lora, --lora-modules, --max-lora-rank 안내, 런타임 적재 환경 변수와 두 엔드포인트, load_inplace, 보안 경고" },
] as const;

/** 본문 대응: 8(versions) → 9(retrain) → 10(sources) → 11(prediction-questions). 판 묶음 파일은 직접 만든 가상 모양이고 점수는 6절·7절과 같은 가정이다. */
export default function Operate() {
  return (
    <>
      <section id="versions" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 한 묶음으로 적어 두면 되돌리기가 이름 바꾸기가 된다</h2>
        <ShortExplainer spec={AX_VERSIONS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            서버에 올라가는 것은 어댑터 파일 하나가 아니라 기반 모델, 어댑터, 채팅 템플릿, 양자화 방식, 생성 설정이 맞물린 한 벌이다. 이 가운데 하나만 바뀌어도 결과가 달라지니 한 벌을 설명하는 파일을 어댑터 옆에 두어, 나중에 점수가 왜 달라졌는지 거슬러 갈 수 있게 한다. 아래는 직접 만든 가상 모양이다.
          </p>
        </div>
        <pre className={PRE}>{RELEASE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 파일에서 눈여겨볼 것은 평가 항목에 어떤 모양(Q4_K_M)으로 서빙해 쟀는지를 적어 둔 것과, 해시가 있어서 같은 이름의 파일이 슬쩍 바뀌었는지 알 수 있다는 것이다. 판 번호와 산출물을 묶어 보관하는 방법 자체는 <Link to="/cs/ai/model-artifact-registry">모델 레지스트리</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            어댑터를 얹어 서빙한다면 새 판을 옆에 올리는 것이 되돌리기의 기본이다. 이름에 판을 넣어 legal-qa-v1과 legal-qa-v2를 함께 올려 두고 요청이 부르는 이름만 바꾸면 되고, 요청의 일부만 새 판으로 보내 보는 것도 앞단 라우터나 앱에서 모델 이름을 고르는 식으로 할 수 있다. 엔진 안에서 비율로 나누는 기능은 확인한 문서에서는 찾지 못했다.
          </p>
          <p className="leading-7">
            같은 이름을 새 가중치로 교체하는 load_inplace는 편하지만 옛 판을 서버에서 지워 버린다. 쓰려면 옛 어댑터 폴더를 따로 남겨 두어야 하고, 병합한 모델이라면 이전 GGUF 파일을 지우지 말고 서버가 읽는 파일 이름만 바꿔 되돌린다. 임베딩 모델은 색인과 한 묶음이어서 모델을 되돌리면 색인도 함께 되돌려야 하는데, 그 이야기는 <Link to="/cs/ai/embedding-finetuning-walkthrough">검색 임베딩 맞추기</Link> 쪽에 있다.
          </p>
        </div>
      </section>

      <section id="retrain" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 언제 다시 학습할까</h2>
        <ShortExplainer spec={AX_RETRAIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분기마다 한 번처럼 달력으로 재학습을 걸면 바뀐 것이 없는데 돌리거나 바뀐 줄 모르고 지나간다. 신호로 거는 쪽이 낫고, 신호는 운영에서 얻는 값과 평가에서 얻는 값으로 나뉜다. 앞의 것은 입력의 모양이 달라졌다는 징후이고 뒤의 것은 모델이 이미 틀린다는 증거라서 뒤의 것이 더 강한 이유가 된다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">보는 값</th>
                <th className="py-2 pr-3">어떻게 얻나</th>
                <th className="py-2">재학습을 검토하는 조건(가정)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">입력 분포 변화</td><td className="py-2 pr-3">새 범주나 새 용어가 든 질문의 비율</td><td className="py-2">학습 때 없던 용어가 질문의 5퍼센트를 넘음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">형식 통과율</td><td className="py-2 pr-3">출처 번호가 붙었는지 같은 기계 검사</td><td className="py-2">통과율이 합격 기준 아래로 내려감</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">거절·모름 비율</td><td className="py-2 pr-3">&quot;근거 없음&quot; 답의 비율</td><td className="py-2">갑자기 두 배가 되거나 0으로 떨어짐</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">사용자 반응</td><td className="py-2 pr-3">재질문과 다시 만들기를 누른 비율</td><td className="py-2">꾸준히 오름</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">표본 검수</td><td className="py-2 pr-3">사람이 매주 고른 30건에 매긴 점수</td><td className="py-2">합격선 아래</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">회귀 묶음</td><td className="py-2 pr-3">운영에서 나온 새 실패를 정답과 함께 쌓음</td><td className="py-2">새 실패가 20건 쌓임</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 숫자는 모두 설명용 가정이라 내 서비스에서는 기준 문서에 내 값을 적어야 한다. 이 가운데 가장 단단한 것은 마지막 줄이다. 운영에서 틀린 사례를 정답과 함께 쌓아 두면 다음 학습 자료이자 다음 회귀 시험이 되기 때문이다.
          </p>
          <p className="leading-7">
            근거로 삼는 문서가 개정되었을 때는 먼저 모델이 아니라 검색할 문서를 갱신해서 풀리는지 본다. 모델이 배운 것이 형식과 버릇이고 지식은 검색이 넣는 구조라면 재학습이 필요한 경우는 훨씬 드물다. 감시 지표를 세우는 법은 <Link to="/cs/ai/llm-monitoring-observability-and-drift">LLM 모니터링과 드리프트</Link>에, 새 자료를 계속 반영하면서 예전 능력을 지키는 문제는 <Link to="/cs/ai/continual-learning-foundations">지속 학습 기초</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            명령과 옵션, 엔드포인트 이름은 아래 문서와 소스를 2026-12-25에 직접 열어 확인한 것이고, 확인한 쪽은 저장소의 주 개발 가지(main, master)라서 배포판에 아직 없는 옵션이 섞여 있을 수 있다.
          </p>
          <p className="leading-7">
            작성 환경에는 GPU 학습 장비도 llama.cpp와 vLLM도 없어서 이 글의 명령은 하나도 실행하지 않았고, 출력은 문서에 나온 모양이나 예상 형태로만 적었다. 크기와 점수, 문항 수는 설명용 가정이거나 식으로 계산한 값이며, 반올림 표만 표준 라이브러리로 직접 돌려 얻었다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            답을 찾지 못한 것도 있다. PEFT가 병합할 때 어떤 정밀도로 더하는지, convert_hf_to_gguf가 채팅 템플릿을 GGUF에 어떻게 옮기는지, 양자화한 기반 위에 어댑터를 얹었을 때의 품질, vLLM 서버가 쓰는 템플릿을 문자열로 보여 주는 엔드포인트, vLLM의 --max-loras와 --max-cpu-loras의 현재 기본값은 확인하지 못했다. 판 번호와 기본 포트처럼 빨리 낡는 값은 쓰는 판의 문서로 다시 확인해야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="허브 서비스로 올리는 법, TensorRT-LLM 같은 다른 엔진, 어댑터 여러 개를 합치는 병합 방법은 다루지 않았다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              여러 어댑터를 가중치 평균 같은 방식으로 한 어댑터로 합치는 일(PEFT의 add_weighted_adapter)은 모델 병합이라는 다른 주제이고, 한 엔진에서 어댑터 수천 개를 돌리는 내부는 여러 어댑터 서빙 글이 다룬다. 서빙 엔진의 선택 기준 자체도 이 글의 범위가 아니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            층 32개, 은닉 4,096, 키·값 출력 1,024인 모델에 랭크 16으로 q, k, v, o를 붙이면 어댑터는 매개변수가 몇 개이고 16비트로 몇 MiB일까? (답: 한 층 425,984개, 32층에 13,631,488개, 약 26MiB, 3절)
          </p>
          <p className="leading-7">
            W=I, 랭크 1, 배율 2, B=[0.5, −0.25]ᵀ, A=[1, 2]를 합친 W′에 x=[1, 1]을 넣으면 출력은 얼마일까? (답: [4, −0.5], 합치기 전에 따로 계산한 값과 같다, 4절)
          </p>
          <p className="leading-7">
            bfloat16으로 저장한 가중치 1.0에 0.001을 더하면 어떻게 될까? (답: 간격 0.0078125보다 작아 1.0 그대로 남는다, 4절)
          </p>
          <p className="leading-7">
            학습 직후 156, 병합 155, Q4_K_M 149문항이고 합격선이 150문항일 때 어느 지점에서 무엇을 해야 할까? (답: 양자화에서 6문항이 빠져 합격선 미달이니 Q5_K_M 같은 한 칸 위 파일을 만들어 같은 시험을 다시 풀고, 합격선은 낮추지 않는다, 7절)
          </p>
          <p className="leading-7">
            운영 중 어댑터 v2에 문제가 생겼을 때 가장 빨리 되돌리려면 무엇이 서버에 남아 있어야 할까? (답: 이름에 판이 들어간 v1 어댑터 또는 이전 GGUF 파일, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
