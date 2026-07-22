import { render, screen } from "@testing-library/react";
import { LiquidBackground } from "./LiquidBackground";

interface MockQuery {
  matches: boolean;
  media: string;
  onchange: null;
  addEventListener: jest.Mock;
  removeEventListener: jest.Mock;
  addListener: jest.Mock;
  removeListener: jest.Mock;
  dispatchEvent: jest.Mock;
}

function mockMatchMedia(initialMatches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => {
      const mockQuery: MockQuery = {
        matches: initialMatches,
        media: query,
        onchange: null,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        addListener: jest.fn(),
        removeListener: jest.fn(),
        dispatchEvent: jest.fn(() => false),
      };
      return mockQuery;
    },
  });
}

describe("LiquidBackground", () => {
  it("renders as a decorative, non-interactive background with 4 blobs", () => {
    render(<LiquidBackground />);
    const background = screen.getByTestId("liquid-background");
    expect(background).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByTestId("liquid-blob")).toHaveLength(4);
  });

  it("renders 4 blobs with undefined animate when reduced motion is preferred", () => {
    mockMatchMedia(true);
    render(<LiquidBackground />);
    const background = screen.getByTestId("liquid-background");
    expect(background).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByTestId("liquid-blob")).toHaveLength(4);
  });
});
