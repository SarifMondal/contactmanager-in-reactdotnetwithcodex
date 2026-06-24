import { Search, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';
import {
  createContact,
  deleteContact,
  getContacts,
  updateContact,
} from './services/contactService.js';

const blankForm = {
  name: '',
  phone: '',
  email: '',
  company: '',
};

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function loadContacts() {
      try {
        setErrorMessage('');
        const apiContacts = await getContacts();
        setContacts(apiContacts);
      } catch {
        setErrorMessage('Unable to load contacts. Make sure the API is running.');
      } finally {
        setIsLoading(false);
      }
    }

    loadContacts();
  }, []);

  const visibleContacts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return contacts
      .filter((contact) => {
        if (!normalizedSearch) {
          return true;
        }

        return [contact.name, contact.phone, contact.email, contact.company]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch);
      })
      .sort((first, second) => {
        if (first.favorite !== second.favorite) {
          return first.favorite ? -1 : 1;
        }

        return first.name.localeCompare(second.name);
      });
  }, [contacts, searchTerm]);

  const favouriteCount = contacts.filter((contact) => contact.favorite).length;

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanContact = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
    };

    try {
      setIsSaving(true);
      setErrorMessage('');

      if (editingId) {
        const existingContact = contacts.find((contact) => contact.id === editingId);
        const updatedContact = await updateContact(editingId, {
          ...existingContact,
          ...cleanContact,
        });

        setContacts((current) =>
          current.map((contact) =>
            contact.id === editingId ? updatedContact : contact,
          ),
        );
      } else {
        const createdContact = await createContact({
          ...cleanContact,
          favorite: false,
        });

        setContacts((current) => [createdContact, ...current]);
      }

      resetForm();
    } catch {
      setErrorMessage('Unable to save contact. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  function handleEdit(contact) {
    setEditingId(contact.id);
    setFormData({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      company: contact.company,
    });
  }

  async function handleDelete(contactId) {
    try {
      setErrorMessage('');
      await deleteContact(contactId);
      setContacts((current) =>
        current.filter((contact) => contact.id !== contactId),
      );

      if (editingId === contactId) {
        resetForm();
      }
    } catch {
      setErrorMessage('Unable to delete contact. Please try again.');
    }
  }

  async function handleToggleFavorite(contactId) {
    const currentContact = contacts.find((contact) => contact.id === contactId);

    if (!currentContact) {
      return;
    }

    const nextContact = {
      ...currentContact,
      favorite: !currentContact.favorite,
    };

    try {
      setErrorMessage('');
      const updatedContact = await updateContact(contactId, nextContact);
      setContacts((current) =>
        current.map((contact) =>
          contact.id === contactId ? updatedContact : contact,
        ),
      );
    } catch {
      setErrorMessage('Unable to update favourite status. Please try again.');
    }
  }

  function resetForm() {
    setEditingId(null);
    setFormData(blankForm);
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">
              <Users size={26} aria-hidden="true" />
            </div>
            <div>
              <p>Address Book</p>
              <h1>Contacts</h1>
            </div>
          </div>

          <div className="stats-grid" aria-label="Contact statistics">
            <div>
              <strong>{contacts.length}</strong>
              <span>Total</span>
            </div>
            <div>
              <strong>{favouriteCount}</strong>
              <span>Favourites</span>
            </div>
          </div>

          <ContactForm
            formData={formData}
            isEditing={Boolean(editingId)}
            onChange={handleInputChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            isSaving={isSaving}
          />
        </aside>

        <section className="contacts-panel">
          <div className="panel-header">
            <div>
              <p>Manage your network</p>
              <h2>{editingId ? 'Editing contact' : 'All contacts'}</h2>
            </div>
            <label className="search-box">
              <Search size={18} aria-hidden="true" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name, phone, email, company"
                aria-label="Search contacts"
              />
            </label>
          </div>

          {errorMessage && <p className="status-message error">{errorMessage}</p>}
          {isLoading ? (
            <p className="status-message">Loading contacts...</p>
          ) : (
            <ContactList
              contacts={visibleContacts}
              searchTerm={searchTerm}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </section>
      </section>
    </main>
  );
}
