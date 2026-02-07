import { mockBulbasaur, mockCharmander, mockSquirtle } from "./mocks/pokemon";

describe("Pokemon Types", () => {
  describe("Bulbasaur", () => {
    it("should have Grass type", () => {
      expect(mockBulbasaur.types).toContain("Grass");
    });

    it("should have the correct name", () => {
      expect(mockBulbasaur.name).toBe("Bulbasaur");
    });

    it("should have the correct number", () => {
      expect(mockBulbasaur.number).toBe("001");
    });

    it("should have evolutions", () => {
      expect(mockBulbasaur.evolutions).not.toBeNull();
      expect(mockBulbasaur.evolutions?.length).toBeGreaterThan(0);
    });

    it("should have attacks", () => {
      expect(mockBulbasaur.attacks.fast.length).toBeGreaterThan(0);
      expect(mockBulbasaur.attacks.special.length).toBeGreaterThan(0);
    });
  });

  describe("Charmander", () => {
    it("should have Fire type", () => {
      expect(mockCharmander.types).toContain("Fire");
    });

    it("should have the correct name", () => {
      expect(mockCharmander.name).toBe("Charmander");
    });

    it("should have the correct number", () => {
      expect(mockCharmander.number).toBe("004");
    });

    it("should have evolutions", () => {
      expect(mockCharmander.evolutions).not.toBeNull();
      expect(mockCharmander.evolutions?.length).toBeGreaterThan(0);
    });

    it("should have attacks", () => {
      expect(mockCharmander.attacks.fast.length).toBeGreaterThan(0);
      expect(mockCharmander.attacks.special.length).toBeGreaterThan(0);
    });
  });

  describe("Squirtle", () => {
    it("should have Water type", () => {
      expect(mockSquirtle.types).toContain("Water");
    });

    it("should have the correct name", () => {
      expect(mockSquirtle.name).toBe("Squirtle");
    });

    it("should have the correct number", () => {
      expect(mockSquirtle.number).toBe("007");
    });

    it("should have evolutions", () => {
      expect(mockSquirtle.evolutions).not.toBeNull();
      expect(mockSquirtle.evolutions?.length).toBeGreaterThan(0);
    });

    it("should have attacks", () => {
      expect(mockSquirtle.attacks.fast.length).toBeGreaterThan(0);
      expect(mockSquirtle.attacks.special.length).toBeGreaterThan(0);
    });
  });

  describe("Type Validation", () => {
    it("Bulbasaur should be Grass type, not Fire or Water", () => {
      expect(mockBulbasaur.types).toContain("Grass");
      expect(mockBulbasaur.types).not.toContain("Fire");
      expect(mockBulbasaur.types).not.toContain("Water");
    });

    it("Charmander should be Fire type, not Grass or Water", () => {
      expect(mockCharmander.types).toContain("Fire");
      expect(mockCharmander.types).not.toContain("Grass");
      expect(mockCharmander.types).not.toContain("Water");
    });

    it("Squirtle should be Water type, not Grass or Fire", () => {
      expect(mockSquirtle.types).toContain("Water");
      expect(mockSquirtle.types).not.toContain("Grass");
      expect(mockSquirtle.types).not.toContain("Fire");
    });
  });
});
