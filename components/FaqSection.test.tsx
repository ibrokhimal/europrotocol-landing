import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { FaqSection } from "./FaqSection";

describe("FaqSection", () => {
  it("renders 5 uz questions with answers collapsed by default", () => {
    render(
      <LanguageProvider initialLang="uz">
        <FaqSection />
      </LanguageProvider>
    );
    expect(screen.getAllByRole("button")).toHaveLength(5);
    expect(screen.queryByText(/Ushbu tizim O'zbekistonda/)).not.toBeInTheDocument();
  });

  it("expands and collapses an answer on click", () => {
    render(
      <LanguageProvider initialLang="uz">
        <FaqSection />
      </LanguageProvider>
    );
    const firstQuestion = screen.getByText("Yevroprotokol nima?");
    fireEvent.click(firstQuestion);
    expect(screen.getByText(/Ushbu tizim O'zbekistonda/)).toBeInTheDocument();

    fireEvent.click(firstQuestion);
    expect(screen.queryByText(/Ushbu tizim O'zbekistonda/)).not.toBeInTheDocument();
  });
});
