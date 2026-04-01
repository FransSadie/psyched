import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DisclaimerCard } from "@/components/settings/disclaimer-card";

describe("DisclaimerCard", () => {
  it("shows the product boundary disclaimer", () => {
    render(<DisclaimerCard />);
    expect(screen.getByText(/not therapy, diagnosis, or crisis support/i)).toBeInTheDocument();
  });
});
