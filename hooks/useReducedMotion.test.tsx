import { render, screen } from "@testing-library/react";
import { useReducedMotion } from "./useReducedMotion";

function Probe() {
  const reduced = useReducedMotion();
  return <span data-testid="reduced">{String(reduced)}</span>;
}

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe("useReducedMotion", () => {
  it("returns false when the media query does not match", () => {
    mockMatchMedia(false);
    render(<Probe />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("false");
  });

  it("returns true when the media query matches", () => {
    mockMatchMedia(true);
    render(<Probe />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("true");
  });
});
