/**
 * CRUD operation types supported by JssComponentStimulus
 * 
 * - create: Create a new object
 * - read: Display an existing object in read-only mode
 * - update: Modify an existing object
 * - delete: Remove an existing object
 */
export type CrudOperation = 'create' | 'read' | 'update' | 'delete';

/**
 * Type guard to check if a string is a valid CrudOperation
 */
export function isCrudOperation(value: string): value is CrudOperation {
  return ['create', 'read', 'update', 'delete'].includes(value);
}
