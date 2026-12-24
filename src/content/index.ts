export type { Section, Article, Subcategory, Category } from "./types";
export type { DomainSlug, DomainMeta } from "./domains";

import type { Category } from "./types";
import { DOMAIN_META, domainOf, type DomainSlug } from "./domains";
import ai from "./ai";
import blockchain from "./blockchain";
import crypto from "./crypto";
import p2p from "./p2p";
import gpu from "./gpu";
import tee from "./tee";
import ismsAml from "./isms-aml";
import saas from "./saas";
import cloud from "./cloud";
import scarcity from "./scarcity";
import firms from "./firms";
import labor from "./labor";
import prices from "./prices";
import marketFailure from "./market-failure";
import macro from "./macro";
import business from "./business";
import property from "./property";
import institutions from "./institutions";
import infrastructure from "./infrastructure";
import money from "./money";
import banking from "./banking";
import markets from "./markets";
import risk from "./risk";
import polity from "./polity";
import constitution from "./constitution";
import elections from "./elections";
import governance from "./governance";
import legalSystem from "./legal-system";
import privateLaw from "./private-law";
import criminalLaw from "./criminal-law";
import disputeResolution from "./dispute-resolution";
import testimony from "./testimony";
import recordNumbers from "./record-numbers";
import inferenceFromSources from "./inference-from-sources";
import globalHistory from "./global-history";
import economicHistory from "./economic-history";
import reasoning from "./reasoning";
import epistemology from "./epistemology";
import ethics from "./ethics";
import politicalPhilosophy from "./political-philosophy";
import philosophyOfScience from "./philosophy-of-science";
import mindAndLanguage from "./mind-and-language";
import philosophyTopics from "./philosophy-topics";
import philosophicalTraditions from "./philosophical-traditions";
import philosophyHistory from "./philosophy-history";
import circuits from "./circuits";
import semiconductors from "./semiconductors";
import quantum from "./quantum";
import devices from "./devices";
import embedded from "./embedded";

export const categories = [
  ai,
  blockchain,
  crypto,
  p2p,
  gpu,
  tee,
  ismsAml,
  saas,
  cloud,
  scarcity,
  prices,
  marketFailure,
  macro,
  business,
  property,
  institutions,
  infrastructure,
  firms,
  labor,
  money,
  banking,
  markets,
  risk,
  polity,
  constitution,
  elections,
  governance,
  legalSystem,
  privateLaw,
  criminalLaw,
  disputeResolution,
  testimony,
  recordNumbers,
  inferenceFromSources,
  globalHistory,
  economicHistory,
  reasoning,
  epistemology,
  ethics,
  politicalPhilosophy,
  philosophyOfScience,
  mindAndLanguage,
  philosophyTopics,
  philosophicalTraditions,
  philosophyHistory,
  circuits,
  semiconductors,
  quantum,
  devices,
  embedded,
];

export interface DomainGroup {
  slug: DomainSlug;
  name: string;
  description: string;
  categories: Category[];
}

/**
 * 상단 네비게이션·사이드바·홈이 공유하는 대분류 묶음입니다. 카테고리 순서는
 * 위 `categories` 배열의 큐레이션을 그대로 보존합니다.
 */
export const domains: DomainGroup[] = DOMAIN_META.map((meta) => ({
  ...meta,
  categories: categories.filter(
    (category) => domainOf(category.slug) === meta.slug,
  ),
}));

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getArticle(categorySlug: string, articleSlug: string) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const article = category.articles.find((a) => a.slug === articleSlug);
  if (!article) return null;
  return { category, article };
}
