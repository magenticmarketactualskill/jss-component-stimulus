/**
 * Result of SHACL shape validation matching
 */
export interface ValidationMatchResult {
  /**
   * Whether the SHACL shapes match
   */
  matches: boolean;

  /**
   * SHACL shape extracted from the object at JssStatePath (if any)
   */
  pathShape: any | null;

  /**
   * Expected SHACL shape from the shaclUrl
   */
  expectedShape: any;

  /**
   * Error message if validation failed
   */
  error?: string;
}
