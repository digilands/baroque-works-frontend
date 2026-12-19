import type { Meta, StoryObj } from "@storybook/nextjs";
import { mockCreationFormHooks } from "../../../../.storybook/creation-form-mocks";
import ServiceCreateForm from "./ServiceCreateForm";

const meta = {
  title: "Creation/Create a service",
  component: ServiceCreateForm,
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
  },
} satisfies Meta<typeof ServiceCreateForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EmptyForm: Story = {
  beforeEach: mockCreationFormHooks,
  args: { handymanId: "demo-handyman" },
};

export const ReadyToList: Story = {
  beforeEach: mockCreationFormHooks,
  args: {
    handymanId: "demo-handyman",
    initial: {
      category: "category-electrical",
      subCategory: "subcategory-wiring",
      description: "Professional residential electrical wiring and repairs.",
      price: 15000,
      pricingModel: "fixed",
      dateISO: "2027-02-15T10:00",
      estimatedTime: "09:00 AM",
      estimatedDuration: "4 hours",
      materialsIncluded: false,
      existingImages: [],
    },
  },
};
