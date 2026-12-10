import type { CreateJobInput, JobUrgency, UploadedFile } from "@/lib/api";

export interface JobFormValues {
  title: string;
  description: string;
  category: string;
  minBudget: string;
  maxBudget: string;
  urgency: JobUrgency | "";
}

export interface JobLocation {
  latitude: number;
  longitude: number;
}

export function buildJobPayload(
  values: JobFormValues,
  location: JobLocation,
  images: UploadedFile[],
): CreateJobInput {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    category: values.category,
    budget: {
      min: Number(values.minBudget),
      max: Number(values.maxBudget),
    },
    urgency: values.urgency as JobUrgency,
    ...(images.length > 0 && {
      image: images.map((file) => ({
        url: file.secureUrl || file.url,
        public_id: file.publicId,
      })),
    }),
    location: {
      coordinates: [location.longitude, location.latitude],
    },
  };
}
