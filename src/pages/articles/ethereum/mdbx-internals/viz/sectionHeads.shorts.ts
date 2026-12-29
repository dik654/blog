import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// page-map
export const PAGES: ShortExplainerSpec = {
  id: "bc40-pages", tag: "주소", question: "100GB 파일이 모두 올라올까?",
  scenes: hardwareScenes(["파일 크기", "100GB"], [
    ["주소 연결", "mmap", "주소 연결만 해 둔다", "주소 연결을 마치면 프로그램은 파일의 위치를 가상 주소로 찾을 수 있다."],
    ["세 페이지", "1→8→42", "세 페이지를 찾는다", "세 페이지를 차례로 따라간다. 뿌리 1에서 가지 8을 거쳐 잎 42를 찾는다."],
    ["첫 접근", "읽기 가능성", "첫 접근에 시간이 걸릴 수 있다", "첫 접근 때 42가 메모리에 없다면 운영체제가 저장 장치에서 가져올 수 있다. 100GB가 한꺼번에 올라갈 필요는 없다."],
  ]),
};

// transaction
export const WRITE: ShortExplainerSpec = {
  id: "bc40-write", tag: "쓰기", question: "새 경로는 어디부터 만들까?",
  scenes: hardwareScenes(["쓰기 작업", "101번"], [
    ["잎", "42→52", "잎 52에 쓴다", "새 잎 52에 바뀐 값을 쓴다. R1이 보는 42는 그대로 둔다."],
    ["가지", "8→18", "가지 18에서 52를 가리킨다", "새 가지 18이 잎 52를 가리키게 한다. 뿌리도 2로 바꾼다."],
    ["시작점", "2→18→52", "시작점은 마지막에 알린다", "새 경로를 준비한 뒤 시작점을 바꾼다. 101번을 고른 읽기 작업은 뿌리 2에서 출발한다."],
  ]),
};

// failure
export const ERROR: ShortExplainerSpec = {
  id: "bc40-error", tag: "오류", question: "같은 주소를 너무 일찍 쓰면?",
  scenes: hardwareScenes(["읽는 중", "R1"], [
    ["기존 잎", "42", "기존 잎에 A가 있다", "R1은 기존 잎 42의 A를 다시 읽을 수 있어야 한다."],
    ["잘못된 갱신", "같은 42", "잘못된 갱신이 답을 바꾼다", "잘못된 갱신의 예로 42를 제자리에서 덮으면 R1이 읽을 값까지 바뀐다."],
    ["보존", "R1 종료까지", "보존 기간을 확인한다", "먼저 시작한 쪽이 읽을 수 있는 페이지는 보존한다. 정전 뒤에도 기록이 남는지는 따로 확인한다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc40-source", tag: "근거", question: "논문만 보고 정전 뒤를 알까?",
  scenes: hardwareScenes(["근거", "두 종류"], [
    ["설계 논문", "MDB", "설계 논문으로 원리를 짚는다", "설계 논문은 한 번에 한 쪽만 쓰고 여러 쪽이 읽는 원리를 설명한다."],
    ["공개 헤더", "0.14.3", "공개 헤더에서 조건을 찾는다", "libmdbx의 공개 헤더에서 동기화 설정과 커서의 기능을 확인한다."],
    ["장비 시험", "별도 확인", "장비 시험은 따로 한다", "어느 시점의 기록이 정전 뒤에도 남는지 알려면 설정과 파일 시스템을 맞춰 장비 시험을 해야 한다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc40-review", tag: "복습", question: "누가 42를 계속 읽을까?",
  scenes: hardwareScenes(["첫 조회", "R1"], [
    ["첫 뿌리", "1→8→42", "첫 뿌리는 1이다", "R1이 고른 첫 뿌리는 100번의 1이다. 42가 메모리에 있는지는 따로 확인한다."],
    ["새 뿌리", "2→18→52", "새 뿌리로 다음 조회를 받는다", "101번을 공개하면 새로 시작한 R2는 새 뿌리에서 52로 간다."],
    ["이전 경로", "42 유지", "이전 경로를 남긴다", "R1이 42를 다시 찾을 수 있어야 한다. 이전 경로를 쓸 작업이 사라지면 페이지를 회수할 조건을 살핀다."],
  ]),
};
