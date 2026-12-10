import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs";
import HomeFilters, { EMPTY_FEED_FILTERS } from "./HomeFilters";
import type { FeedFilterValues } from "@/lib/service-filters";

function InteractiveRadiusFilters() {
  const [draft, setDraft] = useState<FeedFilterValues>(EMPTY_FEED_FILTERS);
  const [applied, setApplied] = useState<FeedFilterValues>(EMPTY_FEED_FILTERS);

  return (
    <div className="relative min-h-[400px] max-w-sm">
      <HomeFilters
        draft={draft}
        onDraftChange={setDraft}
        onApply={() => setApplied(draft)}
        onClear={() => {
          setDraft(EMPTY_FEED_FILTERS);
          setApplied(EMPTY_FEED_FILTERS);
        }}
        onClose={() => undefined}
      />
      <p className="mt-5 text-sm text-gray-600">
        Applied radius: {applied.radius ? `${applied.radius} km` : "Any distance"}
      </p>
    </div>
  );
}

const meta = {
  title: "Marketplace/Location radius filter",
  component: InteractiveRadiusFilters,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof InteractiveRadiusFilters>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
