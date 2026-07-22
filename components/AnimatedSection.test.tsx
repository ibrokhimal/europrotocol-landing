import { render, screen } from "@testing-library/react";
import { AnimatedSection } from "./AnimatedSection";

describe("AnimatedSection", () => {
  it("renders children inside a section with the given id", () => {
    render(
      <AnimatedSection id="conditions" className="px-4">
        <p>content</p>
      </AnimatedSection>
    );
    const section = screen.getByText("content").closest("section");
    expect(section).toHaveAttribute("id", "conditions");
  });
});
