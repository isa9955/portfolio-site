import { defineField, defineType } from "sanity";

/*
  Validation rules mirror the layout's tolerances: cards flex from 3 to
  15+ entries, but a 500-character title or 40 tags would still wreck the
  rail — so oversized/malformed entries are rejected at the Studio door.
*/
export const projectType = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required().min(2).max(60),
    }),
    defineField({
      name: "kicker",
      title: "Kicker (context line, e.g. WILDHACKS)",
      type: "string",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "blurb",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(20).max(300),
    }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string", validation: (rule) => rule.max(20) }],
      validation: (rule) => rule.required().min(1).max(6),
    }),
    defineField({
      name: "year",
      type: "string",
      validation: (rule) =>
        rule
          .required()
          .regex(/^\d{4}$/, { name: "four-digit year" }),
    }),
    defineField({
      name: "palette",
      title: "Card palette",
      type: "string",
      options: { list: ["moss", "rust"], layout: "radio" },
      initialValue: "moss",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link (live demo or repo)",
      type: "url",
      validation: (rule) =>
        rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "order",
      title: "Sort order (low numbers first)",
      type: "number",
      initialValue: 100,
      validation: (rule) => rule.required().integer().min(0).max(999),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "kicker" },
  },
});
