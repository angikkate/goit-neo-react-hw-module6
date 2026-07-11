import css from "./ContactForm.module.css";

import { useDispatch, useSelector } from "react-redux";
import { addContact } from "../../redux/contactsSlice";
import { nanoid } from "nanoid";
import { useState } from "react";

export default function ContactForm() {
  const dispatch = useDispatch();

  const contacts = useSelector(state => state.contacts.items);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = event => {
    event.preventDefault();

    const normalizedName = name.trim().toLowerCase();

    const isExist = contacts.some(
      contact => contact.name.toLowerCase() === normalizedName
    );

    if (isExist) {
      alert(`${name} is already in contacts.`);
      return;
    }

    dispatch(
      addContact({
        id: nanoid(),
        name,
        number,
      })
    );

    setName("");
    setNumber("");
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </label>

      <label>
        Number
        <input
          type="tel"
          value={number}
          onChange={e => setNumber(e.target.value)}
          required
        />
      </label>

      <button type="submit">
        Add contact
      </button>
    </form>
  );
}