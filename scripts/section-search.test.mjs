import assert from "node:assert/strict";
import test from "node:test";
import { matchingSectionTitle } from "../src/lib/section-search.ts";

function search(titles, query) {
  const sections = titles.map((s, i) => typeof s === "string" ? { id: String(i), title: s } : s);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return matchingSectionTitle(sections, words);
}

test("앞 절에 공통 단어가 있어도 검색한 절 제목을 그대로 표시한다", () => {
  for (const pair of [
    ["시각을 남기고 간격을 계산한다", "서버 전체의 초당 400토큰과 한 사람이 받는 토큰의 시간 간격"],
    ["Pair 근거와 transformation 반례", "사진을 짝지은 근거와 변환 조건, 학습에 쓸 표현"],
    ["Anchor에서 두 거리 비교", "Triplet의 상대 거리 조건과 후보 선택 조건"],
  ]) {
    assert.equal(search(pair, pair[1].toUpperCase().replaceAll(" ", "  ")), pair[1]);
  }
});

test("연속된 표현과 일치하는 단어 수를 비교하고 동점이면 원래 순서를 유지한다", () => {
  const titles = ["모델의 학습 속도", "학습 중 모델 선택", "모델 선택 기준"];
  assert.equal(search(titles, "모델 선택"), titles[1]);
  assert.equal(search(titles, "선택 선택 기준"), titles[2]);
  assert.equal(search(titles, "속도 선택"), titles[0]);
  assert.equal(search(titles, "문서 제목"), undefined);
  assert.equal(search(titles, "  "), undefined);
  assert.equal(search([], "모델"), undefined);
});

test("하위 제목을 찾으면 상위 절을 표시하고 정확한 주절 제목을 우선한다", () => {
  const item = { id: "a", title: "시간", subsections: [{ id: "b", title: "출력 간격" }] };
  assert.equal(search(["평균 출력 간격", item], "출력 간격"), item.title);
  assert.equal(search([item, "출력 간격"], "출력 간격"), "출력 간격");
  assert.equal(search(["시간의 흐름", item], "시간 간격"), item.title);
  assert.equal(search([item, "간격 출력", "출력 간격 계산"], "출력 간격 계산"), "출력 간격 계산");
});
