import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_CONTACTS_API_URL ?? 'http://localhost:5226/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

function toContact(apiContact) {
  return {
    id: apiContact.id,
    name: apiContact.name,
    phone: apiContact.phone,
    email: apiContact.email,
    company: apiContact.company ?? '',
    favorite: Boolean(apiContact.isFavourite),
  };
}

function toApiContact(contact) {
  return {
    name: contact.name,
    phone: contact.phone,
    email: contact.email,
    company: contact.company,
    isFavourite: Boolean(contact.favorite),
  };
}

export async function getContacts() {
  const response = await apiClient.get('/contacts');
  return response.data.map(toContact);
}

export async function createContact(contact) {
  const response = await apiClient.post('/contacts', toApiContact(contact));
  return toContact(response.data);
}

export async function updateContact(id, contact) {
  const response = await apiClient.put(`/contacts/${id}`, toApiContact(contact));
  return toContact(response.data);
}

export async function deleteContact(id) {
  await apiClient.delete(`/contacts/${id}`);
}
