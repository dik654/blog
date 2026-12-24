import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Category, Subcategory } from "@/content";
import { thumbnails } from "@/components/thumbnails";
import {
  getArticlesInSubcategory,
  getSubcategoryHref,
} from "@/content/subcategory-navigation";

export default function SubcategoryCard({
  cat,
  sub,
}: {
  cat: Category;
  sub: Subcategory;
}) {
  const articles = getArticlesInSubcategory(cat, sub);
  const count = articles.length;
  const onlyArticle = count === 1 ? articles[0] : undefined;
  const Thumb = thumbnails[sub.slug];
  return (
    <Link to={getSubcategoryHref(cat, sub)} data-subcategory-card>
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="rounded-xl border bg-card hover:border-primary/40 hover:shadow-sm transition-colors h-full overflow-hidden"
      >
        <div className="bg-muted/20 flex items-center justify-center h-24 border-b border-border/50 p-3">
          {Thumb ? (
            <div className="max-h-16 max-w-[80px]">
              <Thumb />
            </div>
          ) : (
            /* 전용 썸네일이 없는 소분류는 빈 회색 칸 대신 아이콘을 보여 준다. */
            <span aria-hidden="true" className="text-3xl opacity-70">
              {sub.icon ?? "•"}
            </span>
          )}
        </div>
        <div className="p-3 sm:p-4">
          {/* 좁은 화면: 이름 16px 이상, 설명과 글 수는 14px 이상 */}
          <h3 data-subcategory-name className="mb-1 break-words text-base font-semibold leading-6 sm:text-sm sm:leading-5">
            {sub.name}
          </h3>
          <p className="break-words text-sm leading-5 text-muted-foreground sm:text-xs sm:leading-4">
            {sub.description ?? `${count}개의 글`}
          </p>
          <p className="mt-2 text-sm font-semibold text-primary/80 sm:text-xs">
            {onlyArticle ? "단일 가이드 · 바로 읽기 →" : `${count}개 글 묶음 →`}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
