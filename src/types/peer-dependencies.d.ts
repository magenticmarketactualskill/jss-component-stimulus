/**
 * Type declarations for peer dependencies
 * These are placeholder declarations to allow TypeScript compilation
 * The actual implementations should be provided by the consuming application
 */

declare module 'jss' {
  export class Jss {
    static create(shaclUrl: string, config?: any): Promise<typeof Jss>;
    static createAll(shaclUrl: string, config?: any): Promise<Map<string, typeof Jss>>;
    to_jss(obj: any): Jss;
    validate(obj: any): any;
    getShape(): any;
  }
}

declare module 'jss-store' {
  const JssStore: any;
  export default JssStore;
}

declare module 'jss-juris-crud-component' {
  export class JssJurisCrudComponent {
    static crud(shaclUrl: string): any;
  }
}
