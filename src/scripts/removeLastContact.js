import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";

export const removeLastContact = async () => {
  const contacts = await readContacts();
  if (contacts.length === 0) {
    console.log("No contacts available for deletion");
    return;
  }
  contacts.pop();
  await writeContacts(contacts);
  console.log("Last contact has been removed");
};

removeLastContact();
