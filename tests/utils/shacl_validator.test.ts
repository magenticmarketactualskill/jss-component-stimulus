import { ShaclValidator } from "../../src/utils/shacl_validator";

describe("ShaclValidator", () => {
  afterEach(() => {
    jest.clearAllMocks();
    require("jss-store").default.clear();
  });

  describe("validateMatch", () => {
    it("should return true when shapes match", async () => {
      // Arrange
      const jssStatePath = "test.path";
      const shaclUrl = "test.ttl";
      require("jss-store").default.set(jssStatePath, { getShape: () => ({ id: "test-shape" }) });

      // Act
      const result = await ShaclValidator.validateMatch(jssStatePath, shaclUrl);

      // Assert
      expect(result.matches).toBe(true);
      expect(require("jss").Jss.create).toHaveBeenCalledWith(shaclUrl);
    });
  });
});
