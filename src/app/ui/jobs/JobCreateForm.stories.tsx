import type { Meta, StoryObj } from "@storybook/nextjs";
import { mockCreationFormHooks } from "../../../../.storybook/creation-form-mocks";
import JobCreateForm from "./JobCreateForm";

const meta = {
  title: "Creation/Post a job",
  component: JobCreateForm,
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
  },
} satisfies Meta<typeof JobCreateForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EmptyForm: Story = {
  beforeEach: mockCreationFormHooks,
};

export const ReadyToPost: Story = {
  beforeEach: mockCreationFormHooks,
  args: {
    initial: {
      title: "Repair a leaking kitchen pipe",
      description:
        "Replace the damaged pipe below the sink and check the connection for leaks.",
      category: "category-plumbing",
      minBudget: 5000,
      maxBudget: 15000,
      urgency: "NORMAL",
      location: { latitude: 6.5244, longitude: 3.3792 },
    },
  },
};
