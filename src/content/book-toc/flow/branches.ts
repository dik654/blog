import { AI_BRANCHES } from "./ai-branches.ts";
import { CLOUD_BRANCHES } from "./cloud-branches.ts";

/** 모든 책의 곁가지 글 위치. key는 route("ai/slug", "cloud/slug"). */
export const BOOK_BRANCHES: typeof AI_BRANCHES = { ...AI_BRANCHES, ...CLOUD_BRANCHES };
