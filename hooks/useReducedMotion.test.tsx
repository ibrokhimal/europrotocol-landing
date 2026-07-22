import { render, screen, waitFor, act } from "@testing-library/react";
import { useReducedMotion } from "./useReducedMotion";

function Probe() {
  const reduced = useReducedMotion();
  return <span data-testid="reduced">{String(reduced)}</span>;
}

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

let capturedHandler: ((event: MediaQueryListEvent) => void) | null = null;

function mockMatchMedia(initialMatches: boolean) {
  capturedHandler = null;
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => {
      const mockQuery: MockQuery = {
        matches: initialMatches,
        media: query,
        onchange: null,
        addEventListener: jest.fn((event: string, handler: (event: MediaQueryListEvent) => void) => {
          if (event === "change") {
            capturedHandler = handler;
          }
        }),
        removeEventListener: jest.fn(),
        addListener: jest.fn(),
        removeListener: jest.fn(),
        dispatchEvent: jest.fn(() => false),
      };
      return mockQuery;
    },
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

  it("updates the returned value when the media query changes", async () => {
    mockMatchMedia(false);
    render(<Probe />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("false");

    // Simulate a change event
    act(() => {
      if (capturedHandler) {
        capturedHandler({ matches: true } as MediaQueryListEvent);
      }
    });

    await waitFor(() => {
      expect(screen.getByTestId("reduced")).toHaveTextContent("true");
    });
  });

  it("removes the event listener on unmount", () => {
    let removeListenerSpy: jest.Mock | null = null;
    let addListenerSpy: jest.Mock | null = null;

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: (query: string) => {
        const mockQuery: MockQuery = {
          matches: false,
          media: query,
          onchange: null,
          addEventListener: jest.fn((event: string, handler: (event: MediaQueryListEvent) => void) => {
            if (event === "change") {
              capturedHandler = handler;
            }
          }),
          removeEventListener: jest.fn(),
          addListener: jest.fn(),
          removeListener: jest.fn(),
          dispatchEvent: jest.fn(() => false),
        };
        addListenerSpy = mockQuery.addEventListener;
        removeListenerSpy = mockQuery.removeEventListener;
        return mockQuery;
      },
    });

    const { unmount } = render(<Probe />);

    expect(addListenerSpy).toHaveBeenCalledWith("change", expect.any(Function));
    const [, registeredHandler] = addListenerSpy!.mock.calls[0];

    unmount();

    expect(removeListenerSpy).toHaveBeenCalledWith("change", registeredHandler);
  });
});
