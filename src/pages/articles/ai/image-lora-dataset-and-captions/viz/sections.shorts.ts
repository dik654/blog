import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #kinds — 가르칠 것에 따라 장수의 근거가 다르다. */
export const LORA_KINDS: ShortExplainerSpec = {
  id: "lora-kinds",
  tag: "장수",
  question: "몇 장이 필요한가?",
  scenes: branchSteps([
    {
      label: "물건",
      title: "물건 하나는 3~5장이 출발점이다",
      subtitle: "DreamBooth 방식",
      add: [
        ["obj", "물건 하나", "컵", 0, 0],
        ["few", "3~5장", "출발점", 1, 1],
      ],
      link: [["obj", "few"]],
      focus: ["few"],
      takeaway: "**3~5장**이면 이름과 연결된다",
      narration: "물건 하나는 3~5장이 입력이다.",
    },
    {
      label: "쏠림",
      title: "컵 일반이 내 컵으로 바뀔 수 있다",
      subtitle: "언어 표류",
      add: [["prior", "사전 보존", "같은 부류", 1, 0]],
      link: [["few", "prior", "dashed"]],
      focus: ["prior"],
      takeaway: "**사전 보존**이 컵 일반의 표류를 막는다",
      narration: "컵 사진만 넣으면 컵이라는 말이 내 컵이 된다. 사전 보존 손실은 같은 부류의 그림을 함께 학습시킨다.",
    },
    {
      label: "화풍",
      title: "화풍은 학습 곡선으로 장수를 정한다",
      subtitle: "권장 값 없음",
      add: [["style", "10·20·40", "같은 격자", 0, 1]],
      link: [["few", "style", "dashed"]],
      focus: ["style"],
      takeaway: "**10·20·40**장을 같은 격자로 견줘 본다",
      narration: "화풍은 권장 장수를 찾지 못했으므로 10·20·40장을 따로 학습해 같은 검증 격자로 비교한다.",
    },
  ]),
};

/** 본문 대응: #pick — 네 번 거른다. */
export const LORA_PICK: ShortExplainerSpec = {
  id: "lora-pick",
  tag: "거르기",
  question: "40장에서 뭘 빼나?",
  scenes: branchSteps([
    {
      label: "해상도",
      title: "짧은 변이 768 아래면 뺀다",
      subtitle: "문턱은 설계 판단",
      add: [
        ["all", "후보 40장", "컵 사진", 0, 0],
        ["res", "해상도", "6장 제외", 1, 1],
      ],
      link: [["all", "res"]],
      focus: ["res"],
      takeaway: "**해상도** 미달 6장을 먼저 뺀다",
      narration: "후보 40장에서 해상도가 모자란 6장을 뺀다.",
    },
    {
      label: "중복·글자",
      title: "같은 각도로 연달아 찍은 사진과 글자가 찍힌 사진을 뺀다",
      subtitle: "5장과 3장",
      add: [["dup", "중복·글자", "8장 제외", 1, 2]],
      link: [["res", "dup"]],
      focus: ["dup"],
      takeaway: "**중복·글자**를 빼면 26장이 남는다",
      narration: "중복 사진 5장과 글자가 찍힌 사진 3장을 빼면 26장이 남는다.",
    },
    {
      label: "배경",
      title: "책상 14장을 8장으로 줄인다",
      subtitle: "책상 40% 이하",
      add: [["bg", "배경 쏠림", "53.8→40%", 0, 2]],
      link: [["dup", "bg"]],
      focus: ["bg"],
      takeaway: "**배경 쏠림**을 고치면 20장이 남는다",
      narration: "배경 쏠림을 줄여 20장을 만든다. 40%는 이 글의 설계 판단이다.",
    },
  ]),
};

/** 본문 대응: #captions — 같은 사진에 붙이는 세 가지 캡션. */
export const LORA_CAPTIONS: ShortExplainerSpec = {
  id: "lora-captions",
  tag: "캡션 방식",
  question: "무엇을 적어야 하나?",
  scenes: branchSteps([
    {
      label: "이름만",
      title: "이름만 쓰면 모두 이름에 묶인다",
      subtitle: "방식 1",
      add: [
        ["pic", "001.jpg", "같은 사진", 0, 0],
        ["m1", "이름만", "모두 묶임", 1, 1],
      ],
      link: [["pic", "m1"]],
      focus: ["m1"],
      takeaway: "**이름만** 쓰면 책상과 빛도 따라온다",
      narration: "001.jpg에 이름만 붙이면 책상과 빛과 각도가 모두 이름에 묶인다.",
    },
    {
      label: "생김새",
      title: "컵의 생김새를 쓰면 특징이 단어에 나뉜다",
      subtitle: "방식 2 · 예상",
      add: [["m2", "생김새 씀", "컵이 흐림", 1, 0, "warn"]],
      link: [["pic", "m2", "dashed"]],
      focus: ["m2"],
      takeaway: "**생김새 씀**은 이름의 컵이 흐려질 수 있다",
      narration: "생김새 씀 방식은 컵의 특징이 색과 손잡이 단어에 붙는다. 학습으로 확인한 것은 아니다.",
    },
    {
      label: "바뀔 것",
      title: "바뀔 것만 쓰고 컵은 이름에 남긴다",
      subtitle: "방식 3",
      add: [["m3", "바뀔 것 씀", "책상·빛·각도", 0, 1]],
      link: [["pic", "m3"]],
      focus: ["m3"],
      takeaway: "**바뀔 것 씀**이 컵만 이름에 남긴다",
      narration: "바뀔 것 씀 방식은 책상·빛·각도를 글로 옮긴다.",
    },
  ]),
};

/** 본문 대응: #draft — 초벌과 검수의 값. */
export const LORA_DRAFT: ShortExplainerSpec = {
  id: "lora-draft",
  tag: "초벌·검수",
  question: "값은 어디서 드나?",
  scenes: branchSteps([
    {
      label: "초벌",
      title: "시각 언어 모델이 초벌을 쓴다",
      subtitle: "입력 1,150·출력 60",
      add: [
        ["vlm", "초벌 모델", "그림→글", 0, 0],
        ["fee", "호출비", "$0.00139/장", 1, 1],
      ],
      link: [["vlm", "fee"]],
      focus: ["fee"],
      takeaway: "**호출비**는 한 장에 $0.00139다",
      narration: "가정한 단가에서 초벌 모델의 호출비는 한 장에 $0.00139다.",
    },
    {
      label: "검수",
      title: "사람이 사진과 맞춰 읽고 고친다",
      subtitle: "건당 30초",
      add: [["human", "사람 검수", "30초/건", 0, 1]],
      link: [["vlm", "human"]],
      focus: ["human"],
      takeaway: "**사람 검수**는 생김새와 없는 사물을 지운다",
      narration: "사람 검수는 컵의 생김새와 사진에 없는 사물을 지우고 빠진 빛과 각도를 더한다.",
    },
    {
      label: "합계",
      title: "300장의 호출비는 $0.417이고 검토 시간은 150분이다",
      subtitle: "모두 가정값",
      add: [["sum", "300장", "150분", 1, 2, "warn"]],
      link: [["human", "sum"], ["fee", "sum"]],
      focus: ["sum"],
      takeaway: "**300장**에서 값을 정하는 것은 시간이다",
      narration: "300장 호출비는 50센트가 안 되는데 읽는 시간은 2시간 반이다.",
    },
  ]),
};

/** 본문 대응: #steps — 장당 노출 환산. */
export const LORA_STEPS: ShortExplainerSpec = {
  id: "lora-steps",
  tag: "장당 노출",
  question: "몇 번 보게 되나?",
  scenes: branchSteps([
    {
      label: "문서 예제",
      title: "5장 500스텝은 장당 400번이다",
      subtitle: "배치 1·누적 4",
      add: [
        ["ex", "예제 5장", "500스텝", 0, 0],
        ["e400", "400번", "장당 노출", 0, 1],
      ],
      link: [["ex", "e400"]],
      focus: ["e400"],
      takeaway: "**400번**은 개 사진 예제의 값이다",
      narration: "예제 5장은 갱신 500번에 4장씩 2,000장을 보아 한 장을 400번 본다.",
    },
    {
      label: "컵 설정",
      title: "20장 800스텝은 장당 80번이다",
      subtitle: "반복 10·배치 2·8에폭",
      add: [
        ["mine", "컵 20장", "800스텝", 1, 0],
        ["e80", "80번", "장당 노출", 1, 1],
      ],
      link: [["mine", "e80"]],
      focus: ["e80"],
      takeaway: "**80번**만 보는데 스텝은 더 많다",
      narration: "컵 20장은 에폭당 100스텝, 모두 800스텝이며 한 장을 80번 본다.",
    },
    {
      label: "기록",
      title: "장수와 장당 노출을 함께 적는다",
      subtitle: "과학습 정도",
      add: [["rec", "함께 기록", "장수·노출", 0, 2, "warn"]],
      link: [["e400", "rec", "dashed"], ["e80", "rec"]],
      focus: ["rec"],
      takeaway: "**함께 기록**해야 과학습을 견줄 수 있다",
      narration: "스텝만 적으면 과학습 정도를 견줄 수 없으므로 장수와 노출을 함께 기록한다.",
    },
  ]),
};

/** 본문 대응: #terms — 조건이 붙는 세 곳. */
export const LORA_TERMS: ShortExplainerSpec = {
  id: "lora-terms",
  tag: "이용 조건",
  question: "어디를 읽어야 하나?",
  scenes: branchSteps([
    {
      label: "기반 모델",
      title: "기반 모델의 라이선스 원문을 읽는다",
      subtitle: "SDXL RAIL++-M",
      add: [["base", "기반 모델", "라이선스", 0, 0], ["lora", "LoRA·출력", "제한 승계", 1, 1]],
      focus: ["base"],
      takeaway: "**기반 모델** 조건이 먼저다",
      narration: "기반 모델의 LICENSE 원문을 읽는다. 카드 표기만 본 모델은 구분해 적는다.",
    },
    {
      label: "내 LoRA",
      title: "어댑터와 출력에도 조건이 따른다",
      subtitle: "배포와 사용 제한",
            link: [["base", "lora"]],
      focus: ["lora"],
      takeaway: "**LoRA·출력**도 사용 제한을 어길 수 없다",
      narration: "배포할 때는 사용 제한을 계약에 넣는다. LoRA·출력이 파생에 드는지는 읽는 사람이 판단한다.",
    },
    {
      label: "사진",
      title: "사진마다 촬영자와 허락 범위를 적는다",
      subtitle: "얼굴·작품·상표",
      add: [["photo", "학습 사진", "한 줄 기록", 0, 1, "store"]],
      link: [["photo", "lora"]],
      focus: ["photo"],
      takeaway: "**학습 사진**의 조건은 따로 남는다",
      narration: "학습 사진마다 누가 찍었고 무엇이 찍혔는지, 학습 허락 범위를 적는다.",
    },
  ]),
};

/** 본문 대응: #sources-check — 가정·예상·미확인을 가른다. */
export const LORA_SOURCES: ShortExplainerSpec = {
  id: "lora-sources",
  tag: "확인 범위",
  question: "어디까지 확인했나?",
  scenes: branchSteps([
    {
      label: "읽음",
      title: "안내문과 소스는 2026-12-25에 읽었다",
      subtitle: "원문 확인",
      add: [["read", "읽은 원문", "안내문·소스", 0, 0], ["assume", "설명 가정", "장수·단가", 1, 1]],
      focus: ["read"],
      takeaway: "**읽은 원문**에 있는 것만 인용한다",
      narration: "읽은 원문은 안내문과 학습 스크립트, 라이선스 일부다.",
    },
    {
      label: "가정",
      title: "장수와 단가는 설명용 가정이다",
      subtitle: "실측 아님",
            focus: ["assume"],
      takeaway: "**설명 가정**은 학습 결과가 아니다",
      narration: "설명 가정은 컵 40장·20장, 호출 단가, 격자 칸의 값이다.",
    },
    {
      label: "미확인",
      title: "열지 못한 것은 비워 둔다",
      subtitle: "법률 조언 아님",
      add: [["open", "못 연 것", "라이선스 일부", 0, 1, "warn"]],
      focus: ["open"],
      takeaway: "**못 연 것**은 결론에 쓰지 않는다",
      narration: "못 연 것은 FLUX.1-dev의 LICENSE 본문과 저작권·초상·개인정보 조문이다.",
    },
  ]),
};
