import Opening from "./lora-variants-and-settings/Opening";
import Scale from "./lora-variants-and-settings/Scale";
import Direction from "./lora-variants-and-settings/Direction";
import Choose from "./lora-variants-and-settings/Choose";

/**
 * LoRA 변형 고르기: 배율, 크기와 방향 나누기, 초기화 (공개 모델 적응 묶음, 적응 방법)
 *
 * 근거(2026-12-25 확인): PEFT main 소스(LoraConfig, 층 배율, DoRA, LoRA+ 옵티마이저, save_pretrained 변환),
 *   rsLoRA·LoRA+·DoRA·PiSSA 논문(arXiv HTML, 요약 도구로 확인).
 * 공유 숫자:
 *   - 배율: 알파 16이면 랭크 8 → 2, 64 → 0.25, 256 → 0.0625(알파÷랭크), 알파÷√랭크는 랭크 64 → 2, 256 → 1. 알파 = 2 × 랭크면 늘 2.
 *   - 매개변수: 4,096 × 4,096 랭크 8은 65,536(+크기 4,096 = 69,632). 80억급(32층, 은닉 4,096, K·V 1,024, MLP 14,336, 선형 7종):
 *     랭크 16 → 41,943,040, 랭크 8 → 20,971,520, 랭크 64 → 167,772,160. DoRA 크기 벡터 +1,376,256(랭크 16 대비 +3.28%).
 *   - 장난감(numpy, 256 × 256 한 층, 정답 랭크 32, Adam 1e-3, 300스텝, 알파 16, 시작 손실 1,139): 표는 Scale.tsx.
 *     첫 스텝 변화량 알파÷랭크 0.037·0.020·0.012(랭크 16·64·256), 알파÷√랭크 0.149·0.159·0.190.
 *     랭크 16에서 배율 4 = B 학습률 4배(둘 다 0.149, 손실 358.4). B 학습률 16배는 342.0.
 *   - DoRA 손 계산: 열 (3, 4) 크기 5 → 어댑터 후 (3, 5), DoRA (2.57, 4.29). PiSSA 손 계산: W = diag(3, 1), 랭크 1.
 *   - 점수 읽기: 정확도 0.8, 200문항 → 표준오차 0.0283, 95% 반폭 5.5점.
 * 코드는 소스·문서에서 확인한 이름을 쓴 것이며, 장난감 실험을 뺀 학습 코드는 이 서버에서 실행하지 않았다.
 */
export default function LoraVariantsAndSettingsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Scale />
      <Direction />
      <Choose />
    </div>
  );
}
