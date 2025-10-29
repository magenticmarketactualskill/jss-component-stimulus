import { ValidationMatchResult } from '../interfaces/ValidationMatchResult';

/**
 * Utility class for SHACL shape validation
 * 
 * Validates that SHACL references from JssStatePath and JssJurisCrudComponent match
 */
export class ShaclValidator {
  /**
   * Validates that SHACL shape from JssStatePath matches expected shape
   * 
   * @param jssStatePath - Path in JssStore to validate
   * @param shaclUrl - Expected SHACL shape URL
   * @returns Promise resolving to ValidationMatchResult
   */
  static async validateMatch(
    jssStatePath: string,
    shaclUrl: string
  ): Promise<ValidationMatchResult> {
    try {
      // Extract SHACL shape from object at JssStatePath (if exists)
      const pathShape = await this.extractShapeFromPath(jssStatePath);

      // Load expected SHACL shape
      const expectedShape = await this.loadShape(shaclUrl);

      // Compare shapes
      const matches = this.compareShapes(pathShape, expectedShape);

      return {
        matches,
        pathShape,
        expectedShape,
        error: matches ? undefined : 'SHACL shapes do not match'
      };
    } catch (error) {
      return {
        matches: false,
        pathShape: null,
        expectedShape: null,
        error: error instanceof Error ? error.message : 'Unknown validation error'
      };
    }
  }

  /**
   * Extracts SHACL shape from object at JssStatePath
   * 
   * @param jssStatePath - Path in JssStore
   * @returns Promise resolving to SHACL shape or null if not found
   */
  static async extractShapeFromPath(jssStatePath: string): Promise<any | null> {
    try {
      // Dynamically import JssStore to avoid circular dependencies
      const { default: JssStore } = await import('jss-store');

      // Parse the path and access the object in JssStore
      const pathParts = jssStatePath.split('.');
      let obj = JssStore;
      
      for (const part of pathParts) {
        obj = obj[part];
        if (obj === undefined || obj === null) {
          // Path doesn't exist yet (e.g., for create operations)
          return null;
        }
      }

      // Check if object has a getShape method (Jss instance)
      if (obj && typeof obj.getShape === 'function') {
        return obj.getShape();
      }

      // Object exists but is not a Jss instance
      return null;
    } catch (error) {
      console.warn(`Failed to extract shape from path ${jssStatePath}:`, error);
      return null;
    }
  }

  /**
   * Loads SHACL shape from URL
   * 
   * @param shaclUrl - URL or path to SHACL shape definition
   * @returns Promise resolving to SHACL shape
   */
  static async loadShape(shaclUrl: string): Promise<any> {
    try {
      // Dynamically import Jss to avoid circular dependencies
      const { Jss } = await import('jss');

      // Create a Jss class from the SHACL shape
      const JssClass = await Jss.create(shaclUrl);

      // Get the shape definition
      return JssClass.getShape();
    } catch (error) {
      throw new Error(`Failed to load SHACL shape from ${shaclUrl}: ${error}`);
    }
  }

  /**
   * Compares two SHACL shapes for equality
   * 
   * @param shape1 - First SHACL shape (can be null for new objects)
   * @param shape2 - Second SHACL shape
   * @returns True if shapes match or shape1 is null
   */
  static compareShapes(shape1: any | null, shape2: any): boolean {
    // If shape1 is null (object doesn't exist yet), consider it a match
    // This allows create operations on new paths
    if (shape1 === null) {
      return true;
    }

    // If both shapes have IDs, compare them
    if (shape1.id && shape2.id) {
      return shape1.id === shape2.id;
    }

    // If both shapes have targetClass, compare them
    if (shape1.targetClass && shape2.targetClass) {
      return shape1.targetClass === shape2.targetClass;
    }

    // Fallback: deep comparison of shape objects
    return JSON.stringify(shape1) === JSON.stringify(shape2);
  }
}
