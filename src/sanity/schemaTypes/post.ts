import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Writing",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required().min(4).max(90),
    }),
    defineField({
      name: "publishedAt",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link (external post, PDF, etc.)",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt" },
  },
});
