import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// phase-chain
export const PIPE: ShortExplainerSpec = {
  id: "gp33-pipe", tag: "전달", question: "어느 단계의 결과를 쓸까?",
  scenes: hardwareScenes(["증명 요청", "세 번째 시도"], [
    ["PC1", "CommD", "PC1이 데이터의 커밋값을 낸다", "PC1에서 레이블과 저장 설정, 데이터의 커밋값 CommD를 얻는다."],
    ["PC2", "CommR", "PC2가 복제본의 커밋값을 낸다", "PC2는 같은 시도의 레이블과 캐시를 받아 CommR과 데이터의 커밋값을 돌려준다."],
    ["C1", "기본 증명", "C1이 기본 증명을 확인한다", "C1에서 조각을 확인하고 기본 증명을 만든 뒤 복제본 식별자와 시드, 티켓을 함께 넘긴다."],
    ["C2", "증명 바이트", "C2는 같은 세대의 결과를 쓴다", "C2는 같은 시도의 입력과 파라미터로 만든 증명 바이트를 검증한다."],
  ]),
};

// parameter-binding
export const CACHE: ShortExplainerSpec = {
  id: "gp33-cache", tag: "캐시", question: "32GiB 표시가 같으면 될까?",
  scenes: hardwareScenes(["증명 요청", "섹터 41"], [
    ["32GiB", "섹터 크기", "32GiB는 섹터 크기다", "32GiB용이라는 표시만으로는 실제 파일의 크기나 내용을 알 수 없다."],
    ["티켓 변경", "입력이 다름", "티켓 변경으로 세대가 갈린다", "티켓 변경 전후에는 입력이 달라져서 세대를 구분한다."],
    ["이전 캐시", "사용 중지", "이전 캐시는 받지 않는다", "이전 캐시는 이름이 같아도 받지 않는다. 파일의 형식과 크기, 요약값을 해당 세대의 목록과 맞춘다."],
  ]),
};
