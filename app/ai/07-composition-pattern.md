# Skill: Composition Pattern (Proyeccion de Contenido)

## Concepto
Pasar componentes hijos a un componente padre para que los renderice. Es la forma correcta de compartir informacion de padre a hijo.

## Regla
- Padre a hijo -> Composition Pattern (children)
- Entre hermanos -> Context API

## Patron: children con ReactNode
```tsx
interface Props {
  children: ReactNode;
  parentMethod: () => void;
}

export const Button = ({ children, parentMethod }: Props) => {
  return (
    <button className="custom-button" onClick={parentMethod}>
      {children}
    </button>
  );
};
```

## Uso: Composicion flexible
```tsx
function App() {
  const handleClick = () => console.log("clicked");
  const sayHey = () => alert("Hey!!!");

  return (
    <>
      {/* Componente simple con texto */}
      <Button parentMethod={handleClick}>
        <div>My Label</div>
      </Button>

      {/* Componentes anidados */}
      <ColorRed>
        <Button parentMethod={sayHey}>Say hey!!!</Button>
      </ColorRed>

      {/* Composicion profunda */}
      <Button parentMethod={handleClick}>
        <div>
          <ColorRed>
            <div>My Label</div>
          </ColorRed>
        </div>
      </Button>

      {/* Form con contenido proyectado */}
      <AppForm>
        <button type="submit" onClick={submit}>Submit</button>
      </AppForm>
    </>
  );
}
```

## Principio
- La logica del boton la tiene el boton (estilos, estructura)
- La logica de QUE PASA cuando tocas el boton es del padre (parentMethod)
- La logica del formulario (validacion, campos) es del Form
- El contenido proyectado es flexible y reutilizable

## Patron: Wrapper de estilo
```tsx
interface ChildrenProps {
  children: ReactNode;
}

export const ColorRed = ({ children }: ChildrenProps) => {
  return <div className="color-red">{children}</div>;
};
```
