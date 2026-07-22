import { render, screen } from "@testing-library/react";
import { GlassCard } from "./GlassCard";

describe("GlassCard", () => {
  it("renders children", () => {
    render(<GlassCard>hello</GlassCard>);
    expect(screen.getByText("hello")).toBeInTheDocument();
  });

  it("applies hover classes only when hoverable is true", () => {
    render(<GlassCard hoverable>content</GlassCard>);
    expect(screen.getByTestId("glass-card").className).toContain("hover:scale-[1.02]");
  });

  it("does not apply hover classes by default", () => {
    render(<GlassCard>content</GlassCard>);
    expect(screen.getByTestId("glass-card").className).not.toContain("hover:scale-[1.02]");
  });
});
