import { IComponentFactory } from '../interfaces/IComponentFactory';
import { CrudOperation } from '../types/CrudOperation';
import { ShaclValidator } from '../utils/shacl_validator';

/**
 * Factory for creating JssJurisCrudComponent instances
 * 
 * Handles SHACL validation and component instantiation
 */
export class ComponentFactory implements IComponentFactory {
  /**
   * Cache for CRUD factories to avoid repeated SHACL loading
   */
  private crudFactoryCache: Map<string, any> = new Map();

  /**
   * Creates an appropriate CRUD component based on the operation type
   * 
   * @param operation - The CRUD operation (create, read, update, delete)
   * @param shaclUrl - URL or path to the SHACL shape definition
   * @param jssStatePath - Path in JssStore where the object is/will be stored
   * @param element - HTML element where the component will render
   * @returns Promise resolving to the created component instance
   * @throws Error if SHACL validation fails or component creation fails
   */
  async createComponent(
    operation: CrudOperation,
    shaclUrl: string,
    jssStatePath: string,
    element: HTMLElement
  ): Promise<any> {
    // Validate SHACL match
    const isValid = await this.validateShaclMatch(jssStatePath, shaclUrl);
    if (!isValid) {
      throw new Error(
        `SHACL validation failed: Shape at ${jssStatePath} does not match expected shape from ${shaclUrl}`
      );
    }

    // Get or create CRUD factory
    const crudFactory = await this.getCrudFactory(shaclUrl);

    // Create appropriate component based on operation
    let ComponentClass;
    switch (operation) {
      case 'create':
        ComponentClass = crudFactory.get_create_component();
        break;
      case 'read':
        ComponentClass = crudFactory.get_read_component();
        break;
      case 'update':
        ComponentClass = crudFactory.get_update_component();
        break;
      case 'delete':
        ComponentClass = crudFactory.get_delete_component();
        break;
      default:
        throw new Error(`Unknown CRUD operation: ${operation}`);
    }

    // Instantiate component with configuration
    const component = new ComponentClass({
      jssStatePath,
      onSuccess: () => {
        element.dispatchEvent(
          new CustomEvent('jss-component:success', {
            detail: { operation, jssStatePath },
            bubbles: true
          })
        );
      },
      onCancel: () => {
        element.dispatchEvent(
          new CustomEvent('jss-component:cancel', {
            detail: { operation, jssStatePath },
            bubbles: true
          })
        );
      }
    });

    return component;
  }

  /**
   * Validates that SHACL reference from JssStatePath matches the expected SHACL shape
   * 
   * @param jssStatePath - Path in JssStore to validate
   * @param shaclUrl - Expected SHACL shape URL
   * @returns Promise resolving to true if shapes match, false otherwise
   */
  async validateShaclMatch(
    jssStatePath: string,
    shaclUrl: string
  ): Promise<boolean> {
    const result = await ShaclValidator.validateMatch(jssStatePath, shaclUrl);
    
    if (!result.matches) {
      console.error('SHACL validation failed:', result.error);
      return false;
    }

    return true;
  }

  /**
   * Gets or creates a CRUD factory for the given SHACL URL
   * 
   * @param shaclUrl - URL or path to SHACL shape definition
   * @returns Promise resolving to CRUD factory
   */
  private async getCrudFactory(shaclUrl: string): Promise<any> {
    // Check cache first
    if (this.crudFactoryCache.has(shaclUrl)) {
      return this.crudFactoryCache.get(shaclUrl);
    }

    try {
      // Dynamically import JssJurisCrudComponent
      const { JssJurisCrudComponent } = await import('jss-juris-crud-component');

      // Create CRUD factory
      const crudFactory = await JssJurisCrudComponent.crud(shaclUrl);

      // Cache for future use
      this.crudFactoryCache.set(shaclUrl, crudFactory);

      return crudFactory;
    } catch (error) {
      throw new Error(
        `Failed to create CRUD factory for ${shaclUrl}: ${error}`
      );
    }
  }

  /**
   * Clears the CRUD factory cache
   * Useful for testing or when SHACL definitions change
   */
  clearCache(): void {
    this.crudFactoryCache.clear();
  }
}
