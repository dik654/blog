import assert from "node:assert/strict";
import test from "node:test";
import { chapterArrivalFits } from "./check-book-heads.mjs";

const last = { open: true, y: 180, header: 60, margin: 80, remaining: 0, viewportHeight: 800 };

test("문서 끝에서 마지막 장이 여백보다 아래에 있어도 화면에 충분히 보이면 통과한다", () => {
  assert.equal(chapterArrivalFits(last), true);
  assert.equal(chapterArrivalFits({ ...last, y: 655, viewportHeight: 700 }), true);
  assert.equal(chapterArrivalFits({ ...last, y: 656, viewportHeight: 700 }), false);
  assert.equal(chapterArrivalFits({ ...last, y: 656, viewportHeight: 800 }), true);
});

test("마지막 장이 닫혔거나 제목이 머리글에 1px 넘게 가리면 실패한다", () => {
  assert.equal(chapterArrivalFits({ ...last, open: false }), false);
  assert.equal(chapterArrivalFits({ ...last, y: 58 }), false);
  assert.equal(chapterArrivalFits({ ...last, y: 59 }), true);
});

test("남은 스크롤이 1px를 넘으면 목표 위치보다 16px 아래까지만 허용한다", () => {
  assert.equal(chapterArrivalFits({ ...last, y: 96, remaining: 2 }), true);
  assert.equal(chapterArrivalFits({ ...last, y: 97, remaining: 2 }), false);
  assert.equal(chapterArrivalFits({ ...last, y: 97, remaining: 1 }), true);
  assert.equal(chapterArrivalFits({ ...last, y: 116, header: 100, remaining: 2 }), true);
});
