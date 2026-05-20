# Skill: Services

## Concepto
Clases o instancias que encapsulan logica de negocio fuera de los componentes React.

## Patron: Shared Value Service
```tsx
export class SharedValueChildren {
  private value: string;

  constructor(value: string) {
    this.value = value;
  }

  getValue() {
    return this.value;
  }

  setValue(value: string) {
    if (value.length < 1) {
      throw new Error("Value must have at least one character");
    }
    this.value = value;
  }
}

// Singleton exportado
export const sharedValueChildren = new SharedValueChildren("");
```

## Ubicacion
```
src/
  services/
    service-name.service.ts
    index.ts
```

## Uso
- Para logica que no depende de React (validaciones, transformaciones, estado compartido simple)
- Patron singleton cuando se necesita una unica instancia
- Barrel export via index.ts
