import Opening from "./adapter-export-and-serving/Opening";
import Convert from "./adapter-export-and-serving/Convert";
import Serve from "./adapter-export-and-serving/Serve";
import Operate from "./adapter-export-and-serving/Operate";

/**
 * 내보내기: 병합, 변환, 적재, 되돌리기 (4권 "공개 모델을 내 도메인에 맞춘다" 마무리 장)
 *
 * 쇼츠형 그림: viz/export.shorts.ts(spec id adapter-export, 감사: node scripts/audit-short-explainer.mjs).
 * 근거(2026-12-25에 열어 확인): PEFT main의 developer_guides/checkpoint.md·quantization.md와 tuners_utils.py(merge_and_unload),
 *   transformers main의 models.md(dtype), llama.cpp master의 tools/quantize/README.md·convert_lora_to_gguf.py·tools/server/README.md,
 *   vLLM main의 docs/features/lora.md. 이 서버에는 GPU·llama.cpp·vLLM이 없어 명령은 실행하지 않았고 문서의 모양만 인용했다.
 * 직접 계산한 것: 2x2 병합 손 계산, bfloat16·float16 비트 반올림 표(파이썬 struct), 어댑터 크기 견적, 짝 비교의 이항 확률(4 대 10 → 0.180).
 * 공유 숫자(모두 설명용 가정): 시험 200문항, 학습 직후 156 / 병합 155 / Q4_K_M 149, 합격선 75퍼센트(150문항).
 *   어댑터 13,631,488개 = 층 32 × 425,984(q 131,072 + k 81,920 + v 81,920 + o 131,072), 약 26MiB.
 * 관련 글: lora-training-and-release(병합 동치), multi-adapter-serving, llama-cpp-local-inference, finetune-evaluation-and-acceptance(합격 기준).
 */
export default function AdapterExportAndServingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Convert />
      <Serve />
      <Operate />
    </div>
  );
}
