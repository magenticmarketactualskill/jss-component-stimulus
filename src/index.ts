/**
 * JssComponentStimulus
 * 
 * A TypeScript package that creates a Stimulus controller compatible with
 * https://stimulus.hotwired.dev/
 * 
 * Integrates JSS (SHACL validation), JssStore (state management), and
 * JssJurisCrudComponent (CRUD operations) to provide a reactive, validated
 * CRUD interface where state lives in the DOM as attributes.
 * 
 * @packageDocumentation
 */

// Export main controller
import JssComponentController from './controllers/jss_component_controller';
export { JssComponentController };

// Export factories
export { ComponentFactory } from './factories/component_factory';

// Export interfaces
export { IComponentStimulus } from './interfaces/IComponentStimulus';
export { IComponentFactory } from './interfaces/IComponentFactory';
export { ValidationMatchResult } from './interfaces/ValidationMatchResult';

// Export types
export { CrudOperation, isCrudOperation } from './types/CrudOperation';

// Export utilities
export { ShaclValidator } from './utils/shacl_validator';

// Re-export for convenience
export default JssComponentController;
