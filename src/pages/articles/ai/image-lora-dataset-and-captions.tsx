import Opening from "./image-lora-dataset-and-captions/Opening";
import Captions from "./image-lora-dataset-and-captions/Captions";
import Training from "./image-lora-dataset-and-captions/Training";

/**
 * 이미지 LoRA의 자료: 고르기, 캡션, 검증 그림 (4권, 공개 모델을 내 도메인에 맞춘다)
 *
 * 쇼츠형 설명: viz/caption.shorts.ts(spec id img-caption). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25에 직접 열어 읽음): diffusers DreamBooth FLUX 안내와 학습 스크립트, DreamBooth 원 논문(ar5iv), kohya sd-scripts 학습 안내·데이터셋 설정,
 *   ostris ai-toolkit README, SDXL LICENSE(CreativeML Open RAIL++-M), Hugging Face 모델 정보 API(라이선스 표기). FLUX.1-dev LICENSE 본문은 로그인 필요로 못 열었다.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 컵 후보 40장 → 해상도 -6 → 중복 -5 → 글자 -3 = 26장. 배경 책상 14·흰 벽 5·야외 4·선반 3.
 *   책상 비율 14/26 = 53.8%, 40% 이하 조건 x/(12+x) ≤ 0.4 → x ≤ 8 → 총 20장.
 *   캡션 호출: 입력 1,150토큰·출력 60토큰, 단가 $1·$4/백만 → $0.00139/장, 20장 $0.028, 300장 $0.417, 검수 30초/건 → 10분·150분.
 *   스텝: 문서 예제 5장·배치 1·누적 4·500스텝 → 2,000장 노출·장당 400번. 컵 20장·반복 10·배치 2·8에폭 → 에폭당 100, 800스텝, 장당 80번.
 *   검증 격자 4문장 × 4시점 × 3시드 = 48장(격자 칸의 값은 읽는 법을 보이는 예시).
 */
export default function ImageLoraDatasetAndCaptionsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Captions />
      <Training />
    </div>
  );
}
