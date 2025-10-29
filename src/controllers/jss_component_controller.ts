import { Controller } from '@hotwired/stimulus';
import { IComponentStimulus } from '../interfaces/IComponentStimulus';
import { CrudOperation, isCrudOperation } from '../types/CrudOperation';
import { ComponentFactory } from '../factories/component_factory';

/**
 * JssComponentController
 * 
 * A Stimulus controller that integrates JSS (SHACL validation), JssStore (state management),
 * and JssJurisCrudComponent (CRUD operations) to provide a reactive, validated CRUD interface.
 * 
 * Per Stimulus principles: "A Stimulus application's state lives as attributes in the DOM"
 * 
 * Usage:
 * ```html
 * <div data-controller="jss-component"
 *      data-jss-component-jss-state-path-value="users.john"
 *      data-jss-component-shacl-url-value="/shapes/person.ttl"
 *      data-jss-component-crud-operation-value="create">
 * </div>
 * ```
 */
export default class JssComponentController extends Controller implements IComponentStimulus {
  /**
   * Stimulus value definitions
   * These map to data attributes on the controller element
   */
  static override values = {
    jssStatePath: String,
    shaclUrl: String,
    crudOperation: String
  };

  /**
   * Declare value properties for TypeScript
   */
  declare jssStatePathValue: string;
  declare shaclUrlValue: string;
  declare crudOperationValue: CrudOperation;

  /**
   * Component factory for creating CRUD components
   */
  private componentFactory: ComponentFactory;

  /**
   * Current component instance
   */
  private currentComponent: any | null = null;

  /**
   * Flag to prevent re-initialization during value changes
   */
  private isInitializing = false;

  /**
   * Constructor
   * Initializes the component factory
   */
  constructor(context: any) {
    super(context);
    this.componentFactory = new ComponentFactory();
  }

  /**
   * Called when the controller is connected to the DOM
   * Validates configuration and initializes the component
   */
  override async connect(): Promise<void> {
    try {
      // Validate required values
      this.validateConfiguration();

      // Initialize component
      await this.initializeComponent();
    } catch (error) {
      this.handleError('Connection failed', error);
    }
  }

  /**
   * Called when the controller is disconnected from the DOM
   * Cleans up the component
   */
  override disconnect(): void {
    this.destroyComponent();
  }

  /**
   * Called when jssStatePath value changes
   * Reinitializes the component with the new path
   */
  async jssStatePathValueChanged(): Promise<void> {
    if (this.isInitializing) return;

    try {
      await this.initializeComponent();
    } catch (error) {
      this.handleError('Failed to handle state path change', error);
    }
  }

  /**
   * Called when crudOperation value changes
   * Reinitializes the component with the new operation
   */
  async crudOperationValueChanged(): Promise<void> {
    if (this.isInitializing) return;

    try {
      await this.initializeComponent();
    } catch (error) {
      this.handleError('Failed to handle operation change', error);
    }
  }

  /**
   * Validates the controller configuration
   * @throws Error if configuration is invalid
   */
  private validateConfiguration(): void {
    if (!this.jssStatePathValue) {
      throw new Error('jssStatePath value is required');
    }

    if (!this.shaclUrlValue) {
      throw new Error('shaclUrl value is required');
    }

    if (!this.crudOperationValue) {
      throw new Error('crudOperation value is required');
    }

    if (!isCrudOperation(this.crudOperationValue)) {
      throw new Error(
        `Invalid crudOperation: ${this.crudOperationValue}. Must be one of: create, read, update, delete`
      );
    }
  }

  /**
   * Initializes the component
   * Destroys existing component and creates a new one
   */
  private async initializeComponent(): Promise<void> {
    this.isInitializing = true;

    try {
      // Destroy existing component
      this.destroyComponent();

      // Create new component
      this.currentComponent = await this.componentFactory.createComponent(
        this.crudOperationValue,
        this.shaclUrlValue,
        this.jssStatePathValue,
        this.element as HTMLElement
      );

      // Render component
      if (this.currentComponent && typeof this.currentComponent.render === 'function') {
        this.currentComponent.render(this.element as HTMLElement);
      }

      // Dispatch initialized event
      this.element.dispatchEvent(
        new CustomEvent('jss-component:initialized', {
          detail: {
            operation: this.crudOperationValue,
            jssStatePath: this.jssStatePathValue,
            shaclUrl: this.shaclUrlValue
          },
          bubbles: true
        })
      );
    } finally {
      this.isInitializing = false;
    }
  }

  /**
   * Destroys the current component
   */
  private destroyComponent(): void {
    if (this.currentComponent) {
      // Call destroy method if available
      if (typeof this.currentComponent.destroy === 'function') {
        this.currentComponent.destroy();
      }

      // Clear reference
      this.currentComponent = null;

      // Clear element content
      (this.element as HTMLElement).innerHTML = '';
    }
  }

  /**
   * Handles errors by logging and dispatching error event
   */
  private handleError(message: string, error: unknown): void {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`[JssComponentController] ${message}:`, error);

    // Display error in element
    (this.element as HTMLElement).innerHTML = `
      <div class="jss-component-error" style="color: red; padding: 1rem; border: 1px solid red;">
        <strong>Error:</strong> ${message}<br>
        <small>${errorMessage}</small>
      </div>
    `;

    // Dispatch error event
    this.element.dispatchEvent(
      new CustomEvent('jss-component:error', {
        detail: { message, error: errorMessage },
        bubbles: true
      })
    );
  }
}
