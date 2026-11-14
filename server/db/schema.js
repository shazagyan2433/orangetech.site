import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  numeric,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

/** @typedef {{ ku: string; ar: string; en: string }} I18nText */

export const heroSettings = pgTable("hero_settings", {
  id: serial("id").primaryKey(),
  avatarUrl: text("avatar_url").notNull().default("assets/logo.jpg"),
  brandSubtitle: jsonb("brand_subtitle").notNull().$type(),
  title: jsonb("title").notNull().$type(),
  subtitle: jsonb("subtitle").notNull().$type(),
  statusText: jsonb("status_text").notNull().$type(),
  statusDot: jsonb("status_dot").notNull().$type(),
  statistics: jsonb("statistics")
    .notNull()
    .$type(),
  ctaLinks: jsonb("cta_links")
    .notNull()
    .$type(),
  uiLabels: jsonb("ui_labels").notNull().$type(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  sortOrder: integer("sort_order").notNull().default(0),
  iconName: text("icon_name").notNull().default("layers"),
  label: jsonb("label").notNull().$type(),
  title: jsonb("title").notNull().$type(),
  description: jsonb("description").notNull().$type(),
  featureBullets: jsonb("feature_bullets").notNull().$type(),
  highlight: jsonb("highlight").notNull().$type(),
  whatsappMessage: jsonb("whatsapp_message").notNull().$type(),
  ctaLabel: jsonb("cta_label").$type(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  sortOrder: integer("sort_order").notNull().default(0),
  title: jsonb("title").notNull().$type(),
  description: jsonb("description").notNull().$type(),
  caption: jsonb("caption").$type(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull().default("campaign"),
  liveUrl: text("live_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const packages = pgTable("packages", {
  id: serial("id").primaryKey(),
  sortOrder: integer("sort_order").notNull().default(0),
  kind: text("kind").notNull().default("course"),
  name: jsonb("name").notNull().$type(),
  description: jsonb("description").notNull().$type(),
  badgeText: jsonb("badge_text").$type(),
  price: numeric("price", { precision: 12, scale: 2 }),
  currency: text("currency").notNull().default("IQD"),
  features: jsonb("features").notNull().$type(),
  featureTags: jsonb("feature_tags").$type(),
  isPopular: boolean("is_popular").notNull().default(false),
  iconName: text("icon_name").default("cpu"),
  bannerUrl: text("banner_url"),
  whatsappMessage: jsonb("whatsapp_message").$type(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  phonePrimary: text("phone_primary").notNull(),
  phoneSecondary: text("phone_secondary").notNull(),
  phonePaymentRaw: text("phone_payment_raw").notNull(),
  whatsappIntl: text("whatsapp_intl").notNull(),
  telegramUrl: text("telegram_url").notNull(),
  socialLinks: jsonb("social_links").notNull().$type(),
  footer: jsonb("footer").notNull().$type(),
  paymentMethods: jsonb("payment_methods").notNull().$type(),
  techStack: jsonb("tech_stack").notNull().$type(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});