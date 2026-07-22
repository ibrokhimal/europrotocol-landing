import { dictionary } from "./dictionary";

describe("dictionary", () => {
  it("has both uz and ru languages", () => {
    expect(Object.keys(dictionary).sort()).toEqual(["ru", "uz"]);
  });

  it("has matching structural shape between uz and ru", () => {
    expect(dictionary.uz.conditions.items).toHaveLength(7);
    expect(dictionary.ru.conditions.items).toHaveLength(7);
    expect(dictionary.uz.services.steps).toHaveLength(4);
    expect(dictionary.ru.services.steps).toHaveLength(4);
    expect(dictionary.uz.services.cards).toHaveLength(4);
    expect(dictionary.ru.services.cards).toHaveLength(4);
    expect(dictionary.uz.faq.items).toHaveLength(5);
    expect(dictionary.ru.faq.items).toHaveLength(5);
  });

  it("carries the real extracted condition text", () => {
    expect(dictionary.uz.conditions.items[4]).toBe(
      "Faqat 2 ta avtomobil ishtirok etgan, uchinchi tomon mulkiga zarar yetkazilmagan"
    );
    expect(dictionary.ru.conditions.items[4]).toBe(
      "В ДТП участвуют только 2 автомобиля, ущерб третьим лицам не нанесён"
    );
  });
});
