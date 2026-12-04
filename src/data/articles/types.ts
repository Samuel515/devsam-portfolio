import type { GuideSection } from "../guides/types";

export type Article = {
  slug: string;
  /** Page heading. */
  title: string;
  /** <title> tag; defaults to the heading. */
  metaTitle?: string;
  description: string;
  /** ISO date, e.g. 2026-12-04. */
  published: string;
  updated: string;
  intro: string;
  sections: GuideSection[];
  /** Hub slugs of the tools this article uses. */
  tools: string[];
  /** External sources for facts the article states. */
  sources: { label: string; url: string }[];
};
