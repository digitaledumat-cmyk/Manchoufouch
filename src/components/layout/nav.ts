import type { CategorySlug } from "@/data/annonces";

export type NavItem = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  navLabel: string;
};
