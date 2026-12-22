import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { joinWaitlist } from "@/lib/api";
import { WAITLIST_CITIES } from "@/lib/waitlist";
import WaitlistPage from "./page";

vi.mock("@/lib/api", () => ({
  joinWaitlist: vi.fn(),
}));

describe("WaitlistPage", () => {
  beforeEach(() => {
    vi.mocked(joinWaitlist).mockReset();
    vi.mocked(joinWaitlist).mockResolvedValue({});
  });

  it("keeps the existing role options and city picker in the details step", () => {
    render(<WaitlistPage />);

    expect(screen.getAllByRole("radio")).toHaveLength(2);
    expect(screen.queryByText(/sell materials/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: /I offer a service/i }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByLabelText("City")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(WAITLIST_CITIES.length + 1);
    expect(screen.getByText("0 / 8 selected")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Delta" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Abuja" })).toBeInTheDocument();
    expect(screen.queryByText(/launching in Abuja|start in Abuja/i)).not.toBeInTheDocument();
  });

  it("submits the current waitlist payload and shows the confirmation step", async () => {
    render(<WaitlistPage />);

    fireEvent.click(screen.getByRole("radio", { name: /I offer a service/i }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Ada Obi" },
    });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText("WhatsApp number"), {
      target: { value: "08031234567" },
    });
    fireEvent.change(screen.getByLabelText("City"), {
      target: { value: "Lagos" },
    });
    fireEvent.click(screen.getByRole("checkbox", { name: "Plumbing" }));
    fireEvent.click(screen.getByRole("button", { name: "Join the waitlist" }));

    await waitFor(() => {
      expect(joinWaitlist).toHaveBeenCalledWith({
        name: "Ada Obi",
        email: "ada@example.com",
        phone: "08031234567",
        city: "Lagos",
        intent: "offer",
        services: ["plumbing"],
      });
    });
    expect(
      await screen.findByRole("heading", { name: "You're on the list." }),
    ).toBeInTheDocument();
  });
});
