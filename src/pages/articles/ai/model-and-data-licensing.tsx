import Opening from "./model-and-data-licensing/Opening";
import Model from "./model-and-data-licensing/Model";
import Data from "./model-and-data-licensing/Data";
import Terms from "./model-and-data-licensing/Terms";
import Privacy from "./model-and-data-licensing/Privacy";
import Close from "./model-and-data-licensing/Close";

/**
 * 모델·자료·출력의 이용 조건 읽기 (4권 "공개 모델을 내 도메인에 맞춘다")
 *
 * 법률 조언이 아니라 확인할 자리를 짚는 글이다. 쇼츠형 설명 한 묶음: viz/terms.shorts.ts(spec id model-data-output-terms).
 * 근거(모두 2026-12-25에 원문을 내려받거나 조회해 읽음): EXAONE 4.5·Kanana 2·Llama 4 LICENSE, Gemma Terms of Use(Last modified April 1, 2026),
 *   Gemma 4 license 페이지와 저장소 정보, FLUX [dev] Non-Commercial License v2.0, OpenAI Services Agreement·Anthropic Commercial Terms·Gemini API Additional Terms 페이지 HTML,
 *   Creative Commons 4.0 안내 페이지, Hugging Face 데이터셋 정보, 정책브리핑의 개인정보보호위원회 브리핑(2024-07-17).
 * 열리지 않은 것: 저작권법 조문 본문, 인공지능기본법 조문, 개인정보보호위원회 안내서 본문, 가명정보 처리 가이드라인, Gemma 금지 사용 정책.
 * 공유 확인값:
 *   - Llama 4 1.b.i 이름 접두, Kanana Derivative Works 정의에 증류·합성 출력 포함, EXAONE 3.1 경쟁 모델 개발 금지, Gemma Terms 1.1(e)와 3.1, FLUX Outputs 경쟁 모델 학습 금지.
 *   - OpenAI 3.3(e)·17절 Permitted Exception, Anthropic D.4(a), Gemini Use Restrictions.
 *   - 꼬리표 여섯: klue cc-by-sa-4.0, miracl apache-2.0, wikipedia cc-by-sa-3.0+gfdl, KorQuAD cc-by-nd-4.0, nsmc cc-by-2.0, lbox_open cc-by-nc-4.0. NC·ND 걸림 둘.
 */
export default function ModelAndDataLicensingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Model />
      <Data />
      <Terms />
      <Privacy />
      <Close />
    </div>
  );
}
