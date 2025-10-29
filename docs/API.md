# API Documentation

This document provides detailed API documentation for the JssComponentStimulus package.

## JssComponentController

The main Stimulus controller for the package.

### Values

- `jssStatePathValue: string`
- `shaclUrlValue: string`
- `crudOperationValue: CrudOperation`

### Methods

- `connect()`
- `disconnect()`
- `jssStatePathValueChanged()`
- `crudOperationValueChanged()`

## ComponentFactory

A factory class for creating JssJurisCrudComponent instances.

### Methods

- `createComponent(operation: CrudOperation, shaclUrl: string, jssStatePath: string, element: HTMLElement): Promise<any>`
- `validateShaclMatch(jssStatePath: string, shaclUrl: string): Promise<boolean>`
- `clearCache(): void`

## ShaclValidator

A utility class for validating SHACL shapes.

### Methods

- `validateMatch(jssStatePath: string, shaclUrl: string): Promise<ValidationMatchResult>`
- `extractShapeFromPath(jssStatePath: string): Promise<any | null>`
- `loadShape(shaclUrl: string): Promise<any>`
- `compareShapes(shape1: any | null, shape2: any): boolean`

## Interfaces

- `IComponentStimulus`
- `IComponentFactory`
- `ValidationMatchResult`

## Types

- `CrudOperation`
