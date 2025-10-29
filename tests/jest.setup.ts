jest.mock('jss', () => ({
  Jss: {
    create: jest.fn().mockResolvedValue({
      getShape: jest.fn().mockReturnValue({ id: 'test-shape' }),
    }),
  },
}), { virtual: true });

const store: { [key: string]: any } = {};
jest.mock('jss-store', () => ({
  __esModule: true,
  default: {
    get: jest.fn((path) => {
      const parts = path.split('.');
      let current = store;
      for (const part of parts) {
        if (current[part] === undefined) {
          return undefined;
        }
        current = current[part];
      }
      return current;
    }),
    set: jest.fn((path, value) => {
      const parts = path.split('.');
      let current = store;
      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (current[part] === undefined) {
          current[part] = {};
        }
        current = current[part];
      }
      current[parts[parts.length - 1]] = value;
    }),
    clear: jest.fn(() => {
      for (const key in store) {
        delete store[key];
      }
    }),
  },
}), { virtual: true });

const mockComponent = {
  render: jest.fn(),
  destroy: jest.fn(),
};

const crudFactory = {
  get_create_component: jest.fn(() => jest.fn(() => mockComponent)),
  get_read_component: jest.fn(() => jest.fn(() => mockComponent)),
  get_update_component: jest.fn(() => jest.fn(() => mockComponent)),
  get_delete_component: jest.fn(() => jest.fn(() => mockComponent)),
};

jest.mock('jss-juris-crud-component', () => ({
  JssJurisCrudComponent: {
    crud: jest.fn().mockResolvedValue(crudFactory),
  },
}), { virtual: true });
