# JssComponentStimulus

JssComponentStimulus is a TypeScript package that provides a Stimulus controller for integrating JSS (SHACL validation), JssStore (state management), and JssJurisCrudComponent (CRUD operations). It enables you to build reactive, validated CRUD interfaces where the application state is stored in the DOM as data attributes, following the principles of the Stimulus framework.

This package is designed to enhance server-rendered HTML with just enough structure to create powerful, reusable components without the complexity of a full front-end framework.

## Features

- **Stimulus Integration**: A fully compatible Stimulus controller that connects to your HTML with simple data attributes.
- **State in the DOM**: Manages state through Stimulus values, keeping your controllers stateless and your HTML as the single source of truth.
- **SHACL Validation**: Leverages the JSS library to validate data against SHACL shapes before performing CRUD operations.
- **CRUD Components**: Integrates with JssJurisCrudComponent to provide pre-built, reactive components for Create, Read, Update, and Delete operations.
- **Reactive State Management**: Uses JssStore for intuitive, path-based access to your application state.
- **TypeScript Support**: Fully written in TypeScript with comprehensive type definitions for a better developer experience.

## Installation

This package is designed to be used in a project that is already set up with Yarn and Stimulus. You will also need to have the peer dependencies installed.

```bash
yarn add jss-component-stimulus
```

### Peer Dependencies

You must have the following packages installed in your project:

- `@hotwired/stimulus`
- `jss`
- `jss-store`
- `jss-juris-crud-component`

```bash
yarn add @hotwired/stimulus jss jss-store jss-juris-crud-component
```

## Usage

First, register the `JssComponentController` with your Stimulus application.

**`src/application.js`**
```javascript
import { Application } from "@hotwired/stimulus"
import { JssComponentController } from "jss-component-stimulus"

window.stimulus = Application.start()
stimulus.register("jss-component", JssComponentController)
```

Next, add the controller to your HTML with the required data attributes.

### Example

Here is a basic example of how to use the controller to create a new user.

```html
<div
  data-controller="jss-component"
  data-jss-component-jss-state-path-value="users.newUser"
  data-jss-component-shacl-url-value="/shapes/person.ttl"
  data-jss-component-crud-operation-value="create"
></div>
```

This will render a form for creating a new user. When the form is submitted, the data will be validated against the `person.ttl` SHACL shape and then stored in the JssStore at the `users.newUser` path.

## API and Configuration

The controller is configured through Stimulus values, which are passed as `data` attributes on the controller element.

| Attribute                                       | Type     | Description                                                                 |
| ----------------------------------------------- | -------- | --------------------------------------------------------------------------- |
| `data-jss-component-jss-state-path-value`       | `string` | The path in the JssStore where the object is stored or will be stored.      |
| `data-jss-component-shacl-url-value`          | `string` | The URL or path to the SHACL shape definition file.                         |
| `data-jss-component-crud-operation-value`     | `string` | The CRUD operation to perform. Can be `create`, `read`, `update`, or `delete`. |

### CRUD Operations

- **`create`**: Renders a form to create a new object. On submission, it validates the data and stores it at the specified `jssStatePath`.
- **`read`**: Renders a read-only view of the object at the specified `jssStatePath`.
- **`update`**: Renders a form to edit the object at the specified `jssStatePath`. On submission, it validates the data and updates the object in the JssStore.
- **`delete`**: Renders a confirmation to delete the object at the specified `jssStatePath`. On confirmation, it removes the object from the JssStore.

### Custom Events

The controller dispatches the following custom events on the controller element:

- **`jss-component:initialized`**: Fired when the component has been successfully initialized.
- **`jss-component:success`**: Fired when a CRUD operation completes successfully.
- **`jss-component:cancel`**: Fired when a CRUD operation is canceled by the user.
- **`jss-component:error`**: Fired when an error occurs.

The `detail` property of the event object contains information about the operation that was performed.

## Development

To build the package from source, clone the repository and run the following commands:

```bash
# Install dependencies
yarn install

# Build the project
yarn build

# Run tests
yarn test
```

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
