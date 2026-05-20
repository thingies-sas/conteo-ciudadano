# Skill: useCallback

## Concepto
Memoriza una INSTANCIA de funcion (no el resultado). Evita que componentes hijos se re-rendericen innecesariamente cuando el padre se actualiza.

## Analogia
Guardar un numero de telefono en contactos en vez de marcarlo cada vez.

## Sintaxis
```tsx
const memoizedFn = useCallback(
  (params) => { /* logica */ },
  [/* dependencias */]
);
```

## Patron: Lista con callback memorizado
```tsx
interface Contact {
  id: number;
  name: string;
  phone: string;
}

interface ContactProps {
  contact: Contact;
  onCall: (phone: string) => void;
}

const ContactCart = ({ contact, onCall }: ContactProps) => {
  console.log(`Renderizing contact ${contact.name}`);
  return (
    <div>
      <h3>{contact.name}</h3>
      <button onClick={() => onCall(contact.phone)}>Call</button>
    </div>
  );
};

export const PhoneBook = () => {
  const [contacts, setContacts] = useState<Contact[]>([...]);
  const [log, setLog] = useState("");

  // Se memoriza la funcion para que los hijos no re-rendericen
  const makeCall = useCallback(
    (phone: string) => setLog(`Calling to: ${phone}`),
    [], // Sin dependencias = misma referencia siempre
  );

  return (
    <div>
      {contacts.map((c) => (
        <ContactCart key={c.id} contact={c} onCall={makeCall} />
      ))}
    </div>
  );
};
```

## Patron: useCallback con useEffect
```tsx
const fetchData = useCallback(async () => {
  // logica de fetch
}, [dependencias]);

useEffect(() => {
  fetchData();
}, [fetchData]); // Ahora es seguro poner fetchData como dependencia
```

## Cuando usarlo
- Cuando pasas funciones como props a componentes hijos
- Cuando una funcion es dependencia de un useEffect
- NO lo uses para funciones que solo se usan localmente sin pasar a hijos
