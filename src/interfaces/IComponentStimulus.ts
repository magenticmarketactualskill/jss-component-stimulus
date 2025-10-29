import { CrudOperation } from '../types/CrudOperation';

/**
 * Interface for the JssComponentStimulus controller
 * 
 * Defines the contract for a Stimulus controller that integrates
 * JSS, JssStore, and JssJurisCrudComponent with SHACL validation.
 */
export interface IComponentStimulus {
  /**
   * Path to the Jss Object in JssStore
   * Maps to data-jss-component-jss-state-path-value attribute
   */
  jssStatePathValue: string;

  /**
   * URL or path to the SHACL shape definition
   * Maps to data-jss-component-shacl-url-value attribute
   */
  shaclUrlValue: string;

  /**
   * The CRUD operation to perform (create, read, update, delete)
   * Maps to data-jss-component-crud-operation-value attribute
   */
  crudOperationValue: CrudOperation;

  /**
   * Called when the controller is connected to the DOM
   */
  connect(): void;

  /**
   * Called when the controller is disconnected from the DOM
   */
  disconnect(): void;

  /**
   * Called when the jssStatePath value changes
   */
  jssStatePathValueChanged(): void;

  /**
   * Called when the crudOperation value changes
   */
  crudOperationValueChanged(): void;
}
