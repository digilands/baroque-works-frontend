import { sb } from "storybook/test";
import { definePreview } from "@storybook/nextjs";
import "../src/app/globals.css";

sb.mock(import("../src/hooks/useMarketplace.ts"));
sb.mock(import("../src/hooks/useUpload.ts"));

export default definePreview({
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
