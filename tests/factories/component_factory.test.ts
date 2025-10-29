import { ComponentFactory } from "../../src/factories/component_factory";

describe("ComponentFactory", () => {
  let factory: ComponentFactory;

  beforeEach(() => {
    factory = new ComponentFactory();
  });

  afterEach(() => {
    jest.clearAllMocks();
    factory.clearCache();
  });

  describe("createComponent", () => {
    it("should create a create component", async () => {
      // Arrange
      const shaclUrl = "test.ttl";
      const jssStatePath = "test.path";

      // Act
      const component = await factory.createComponent(
        "create",
        shaclUrl,
        jssStatePath,
        document.createElement("div")
      );

      // Assert
      expect(require("jss-juris-crud-component").JssJurisCrudComponent.crud).toHaveBeenCalledWith(shaclUrl);
      expect(component).toBeDefined();
    });
  });
});
