
import { defineField, defineType } from "sanity";

// Previous specification row structure retained for reference.
/*
const specificationRow = {
  type: "object" as const,
  name: "technicalSpecificationRow",
  title: "Specification Row",
  fields: [
    defineField({
      name: "label",
      title: "Specification Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "unit",
      title: "Unit",
      type: "string",
      description: "Example: mm, kW, kN, SPM.",
    }),
    defineField({
      name: "value",
      title: "Value",
      type: "string",
      description: "Example: 1250 × 800 or On request.",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "label",
      value: "value",
      unit: "unit",
    },
    prepare({
      title,
      value,
      unit,
    }: {
      title?: string;
      value?: string;
      unit?: string;
    }) {
      return {
        title: title || "Untitled specification",
        subtitle: [value, unit].filter(Boolean).join(" "),
      };
    },
  },
};
*/

export const productSpecifications = defineType({
  name: "productSpecifications",
  title: "Technical Specifications",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Technical Specifications",
      validation: (Rule) => Rule.required(),
    }),

    // Subtitle input no longer required.
    /*
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),
    */

    // Previous Models and structured specification inputs retained.
    /*
    defineField({
      name: "capacities",
      title: "Models",
      description: "Add one configuration for each available model.",
      type: "array",
      validation: (Rule) => Rule.required().min(1),
      of: [
        // Previous model configuration structure goes here.
      ],
    }),
    */

    // New single input field for technical specifications.
    defineField({
      name: "content",
      title: "Specifications",
      type: "text",
      rows: 15,
      description:
        "Enter technical specifications using HTML table markup.",
    }),
  ],
  preview: {
    select: {
      title: "heading",
      // subtitle: "subtitle",
    },
    prepare({ title }) {
      return {
        title: title || "Technical Specifications",
        // subtitle,
      };
    },
  },
});
