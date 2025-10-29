import { CrudOperation } from '../types/CrudOperation';

/**
 * Interface for the component factory
 * 
 * Responsible for creating JssJurisCrudComponent instances and
 * validating SHACL references match between JssStatePath and component.
 */
export interface IComponentFactory {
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
  createComponent(
    operation: CrudOperation,
    shaclUrl: string,
    jssStatePath: string,
    element: HTMLElement
  ): Promise<any>;

  /**
   * Validates that SHACL reference from JssStatePath matches the expected SHACL shape
   * 
   * @param jssStatePath - Path in JssStore to validate
   * @param shaclUrl - Expected SHACL shape URL
   * @returns Promise resolving to true if shapes match, false otherwise
   * @throws Error if validation cannot be performed
   */
  validateShaclMatch(
    jssStatePath: string,
    shaclUrl: string
  ): Promise<boolean>;
}
