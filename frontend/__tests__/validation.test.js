import { CONTACT_VALIDATION_RULES } from "@/utils/validation";

describe("CONTACT_VALIDATION_RULES", () => {
  test("defines required and maxLength constraints for contact fields", () => {
    expect(CONTACT_VALIDATION_RULES.first_name).toEqual({ required: true, maxLength: 80 });
    expect(CONTACT_VALIDATION_RULES.last_name).toEqual({ required: true, maxLength: 100 });
    expect(CONTACT_VALIDATION_RULES.phone).toEqual({ maxLength: 12 });
    expect(CONTACT_VALIDATION_RULES.message).toEqual({ required: true, maxLength: 998 });
  });

  test("email pattern matches valid emails and rejects invalid ones", () => {
    const { pattern } = CONTACT_VALIDATION_RULES.email;
    expect(pattern.test("ana@example.com")).toBe(true);
    expect(pattern.test("invalid-email")).toBe(false);
    expect(pattern.test("ana@")).toBe(false);
  });
});
