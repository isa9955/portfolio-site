import { defineField, defineType } from "sanity";

export const songType = defineType({
  name: "song",
  title: "On repeat",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "artist",
      type: "string",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "cover",
      title: "Cover art (square)",
      type: "image",
      options: { hotspot: true },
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
    select: { title: "title", subtitle: "artist", media: "cover" },
  },
});
