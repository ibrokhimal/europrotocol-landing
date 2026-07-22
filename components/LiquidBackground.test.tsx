import { render, screen } from "@testing-library/react";
import { LiquidBackground } from "./LiquidBackground";

describe("LiquidBackground", () => {
  it("renders as a decorative, non-interactive background with 4 blobs", () => {
    render(<LiquidBackground />);
    const background = screen.getByTestId("liquid-background");
    expect(background).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByTestId("liquid-blob")).toHaveLength(4);
  });
});
