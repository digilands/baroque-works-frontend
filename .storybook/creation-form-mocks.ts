import { fn, mocked } from "storybook/test";
import {
  useCategories,
  useCreateJob,
  useCreateService,
  useSubcategories,
  useUpdateJob,
  useUpdateService,
} from "../src/hooks/useMarketplace";
import { useUploadImages } from "../src/hooks/useUpload";

const categories = [
  { _id: "category-electrical", displayName: "Electrical" },
  { _id: "category-plumbing", displayName: "Plumbing" },
];

const subcategories = [
  { _id: "subcategory-wiring", displayName: "Residential wiring" },
  { _id: "subcategory-repair", displayName: "Repairs" },
];

function createMutationResult(id: string) {
  return {
    mutateAsync: fn().mockResolvedValue({ id, raw: { success: true } }),
    isPending: false,
    error: null,
  };
}

export function mockCreationFormHooks() {
  mocked(useCategories).mockReturnValue({
    data: categories,
    isLoading: false,
  } as unknown as ReturnType<typeof useCategories>);

  mocked(useSubcategories).mockReturnValue({
    data: subcategories,
    isLoading: false,
    isError: false,
    refetch: fn(),
  } as unknown as ReturnType<typeof useSubcategories>);

  mocked(useCreateJob).mockReturnValue(
    createMutationResult("demo-job") as unknown as ReturnType<typeof useCreateJob>,
  );
  mocked(useUpdateJob).mockReturnValue(
    createMutationResult("demo-job") as unknown as ReturnType<typeof useUpdateJob>,
  );
  mocked(useCreateService).mockReturnValue(
    createMutationResult("demo-service") as unknown as ReturnType<typeof useCreateService>,
  );
  mocked(useUpdateService).mockReturnValue(
    createMutationResult("demo-service") as unknown as ReturnType<typeof useUpdateService>,
  );
  mocked(useUploadImages).mockReturnValue({
    mutate: fn(),
    isPending: false,
    isError: false,
    error: null,
  } as unknown as ReturnType<typeof useUploadImages>);
}
