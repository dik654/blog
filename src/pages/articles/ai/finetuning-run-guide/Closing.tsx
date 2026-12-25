const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: sources(10절) → prediction-questions(11절). 주소는 여기와 등록 모듈 EVIDENCE에만 둔다. */
const SOURCES = [
  { label: "Hugging Face TRL · SFT Trainer 문서(v1.20.0)", href: "https://huggingface.co/docs/trl/sft_trainer", note: "2026-12-25 열어 확인(요약 도구). 데이터 형식 네 종류, SFTConfig 기본값(max_length 1,024, 학습률 2e-5, 에폭 3, gradient_checkpointing 켜짐), assistant_only_loss의 생성 구간 표지 조건, 어댑터에는 학습률 1e-4 안팎, 로그 지표 이름" },
  { label: "Hugging Face PEFT · LoRA 참조(v0.22.0)", href: "https://huggingface.co/docs/peft/package_reference/lora", note: "2026-12-25 열어 확인(요약 도구, 본문 앞 10만 자). LoraConfig 기본값 r 8·alpha 8·dropout 0.0, target_modules 규칙과 all-linear, rsLoRA의 배율 alpha ÷ √r" },
  { label: "Hugging Face transformers · bitsandbytes 문서(v5.27.0)", href: "https://huggingface.co/docs/transformers/en/quantization/bitsandbytes", note: "2026-12-25 열어 확인(요약 도구). BitsAndBytesConfig의 4비트 옵션, NF4, 이중 양자화가 매개변수당 약 0.4비트를 아낌, 4비트·8비트 학습은 추가 매개변수만 가능" },
];

export default function Closing() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것, 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 메모리 견적, 스텝 수, 로그 값은 설명하려고 만든 가정과 계산이지 학습을 돌려 얻은 값이 아닙니다. 아래 문서는 2026-12-25에 열어 확인했고 옵션 이름과 기본값도 그 날짜의 판 기준입니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">이 글의 설정 조각은 실행하지 않았습니다. 이 서버에는 GPU가 없고, datasets의 json 적재 호출과 PEFT 모델의 print_trainable_parameters()는 문서를 열어 확인하지 못했습니다.</li>
            <li className="list-disc">설정 파일형·화면형 학습 도구(Unsloth, Axolotl, LLaMA-Factory 등)의 옵션과 현재 판은 이 글에서 문서를 열지 않았습니다. 학습률 2e-4 출발, 랭크 16 또는 32 같은 값이 어느 도구 문서나 논문에서 나왔는지도 이번에 원문을 다시 열어 대조하지 못해 근거로 쓰지 않았습니다.</li>
            <li className="list-disc">활성값의 텐서 개수(층마다 은닉 크기 10개와 MLP 크기 3개), 로짓을 32비트로 올린다는 가정, 4비트에서 양자화되지 않는 임베딩의 몫은 구현마다 다릅니다. 견적은 한 스텝을 돌려 잰 최대 메모리와 대조해야 합니다.</li>
            <li className="list-disc">첫 손실 1~3, 손실 곡선 네 모양과 원인 후보의 순서는 일반적 경험을 정리한 것이고 인용할 원문이 없습니다. 손실이 0.2 아래면 과적합이라는 식의 경험칙은 확인하지 못해 적지 않았습니다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 설정에서 최대 길이를 2,048에서 4,096으로 늘리면 활성값과 로짓은 얼마가 될까요? (답: 둘 다 2배라 3.3 → 6.6GiB, 3.9 → 7.8GiB이고 합계는 3.8 + 0.63 + 6.6 + 7.8 = 18.8GiB, 2절)
          </p>
          <p className="leading-7">
            학습 1,500건, 실효 배치 20, 3에폭이면 스텝은 몇이고 에폭은 몇 스텝마다 끝날까요? (답: 1,500 ÷ 20 = 75스텝마다 한 에폭, 3에폭 225스텝, 7절)
          </p>
          <p className="leading-7">
            LoraConfig를 비워 둔 채 학습률만 1e-4로 두면 배율은 얼마일까요? (답: r 8, alpha 8이라 alpha ÷ r = 1, 5절)
          </p>
          <p className="leading-7">
            학습 손실이 0.4까지 내려가는데 검증 손실이 90스텝 뒤 오르기 시작하면 어떤 체크포인트를 고를까요? (답: 검증 손실 바닥 근처인 90스텝 안팎, 9절)
          </p>
          <p className="leading-7">
            첫 손실이 11.7로 찍혔다면 무엇을 먼저 의심할까요? (답: ln(128,000) ≈ 11.8에 가까워 아무렇게나 고르는 수준이므로 템플릿과 토큰 번호, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
