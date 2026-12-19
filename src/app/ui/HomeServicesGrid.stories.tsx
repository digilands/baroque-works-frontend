import type { Meta, StoryObj } from "@storybook/nextjs";
import HomeServicesGrid from "./HomeServicesGrid";
import type { ServiceCardData } from "@/lib/server/mappers";

const cards: ServiceCardData[] = [
  {
    id: "nearby-plumbing",
    image: "/plumbing.jpg",
    title: "Kitchen pipe repair",
    rate: "₦15,000",
    rateType: "fixed",
    priceValue: 15000,
    distanceMeters: 2400,
    profile: {
      profilePic: "/profile.png",
      name: "Adewale O.",
      availability: true,
      rating: 4.8,
    },
  },
  {
    id: "nearby-electrical",
    image: "/electrical-work.jpg",
    title: "Home electrical repairs",
    rate: "₦8,000",
    rateType: "hourly",
    priceValue: 8000,
    distanceMeters: 8700,
    profile: {
      profilePic: "/profile.png",
      name: "Chika N.",
      availability: true,
      rating: 4.6,
    },
  },
  {
    id: "far-painting",
    image: "/painting.jpg",
    title: "Interior painting",
    rate: "₦45,000",
    rateType: "fixed",
    priceValue: 45000,
    distanceMeters: 18400,
    profile: {
      profilePic: "/profile.png",
      name: "Ibrahim S.",
      availability: false,
      rating: 4.7,
    },
  },
];

const meta = {
  title: "Marketplace/Services within a radius",
  component: HomeServicesGrid,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof HomeServicesGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NearbyServices: Story = {
  args: {
    title: "Services near you",
    subtitle: "Within 10km of your location",
    cards,
    authGated: false,
    params: {
      latitude: 6.5244,
      longitude: 3.3792,
      radius: 10,
      limit: 24,
    },
    nearby: {
      latitude: 6.5244,
      longitude: 3.3792,
      radius: 10,
      category: "",
    },
  },
};
