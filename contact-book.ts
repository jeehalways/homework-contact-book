interface Contact {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  tags?: string[]; // e.g. ['family','work'] \
}

var contacts: Contact[] = [];

function addContact(contact: Contact): void {
  console.log("addContact", contact);
  contacts.push(contact);
}

function listContacts(): void {
  console.log("listContacts", contacts);
}

function findByName(name: string): Contact[] {
  return contacts.filter((c) => c.name.toLowerCase() === name.toLowerCase());
}

function removeById(id: number): boolean {
  const index = contacts.findIndex((c) => c.id === id);
  if (index !== -1) {
    contacts.splice(index, 1);
    return true;
  }
  return false;
}

listContacts();
addContact({ id: 0, name: "Bella" });
addContact({ id: 1, name: "Daisy" });
addContact({ id: 2, name: "Tony" });
addContact({ id: 3, name: "Yellow" });
addContact({ id: 4, name: "Yellow" });
listContacts();

console.log("Search for 'Yellow':", findByName("Yellow"));

console.log("Removing contact with id=3:", removeById(3));
listContacts();
