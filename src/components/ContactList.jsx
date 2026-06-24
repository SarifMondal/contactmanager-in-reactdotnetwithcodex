import { Building2, Mail, Pencil, Phone, Star, Trash2 } from 'lucide-react';

export default function ContactList({
  contacts,
  searchTerm,
  onEdit,
  onDelete,
  onToggleFavorite,
}) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <h2>No contacts found</h2>
        <p>
          {searchTerm
            ? 'Try a different search term or add someone new.'
            : 'Add your first contact to start building your address book.'}
        </p>
      </div>
    );
  }

  return (
    <div className="contact-list" aria-live="polite">
      {contacts.map((contact) => (
        <article className="contact-card" key={contact.id}>
          <button
            className={`icon-button favorite ${contact.favorite ? 'active' : ''}`}
            type="button"
            onClick={() => onToggleFavorite(contact.id)}
            aria-label={
              contact.favorite
                ? `Remove ${contact.name} from favourites`
                : `Mark ${contact.name} as favourite`
            }
            title={contact.favorite ? 'Remove favourite' : 'Mark favourite'}
          >
            <Star size={20} fill="currentColor" aria-hidden="true" />
          </button>

          <div className="avatar" aria-hidden="true">
            {getInitials(contact.name)}
          </div>

          <div className="contact-main">
            <h2>{contact.name}</h2>
            <div className="contact-meta">
              <span>
                <Phone size={16} aria-hidden="true" />
                {contact.phone}
              </span>
              <span>
                <Mail size={16} aria-hidden="true" />
                {contact.email}
              </span>
              {contact.company && (
                <span>
                  <Building2 size={16} aria-hidden="true" />
                  {contact.company}
                </span>
              )}
            </div>
          </div>

          <div className="card-actions">
            <button
              className="icon-button"
              type="button"
              onClick={() => onEdit(contact)}
              aria-label={`Edit ${contact.name}`}
              title="Edit contact"
            >
              <Pencil size={18} aria-hidden="true" />
            </button>
            <button
              className="icon-button danger"
              type="button"
              onClick={() => onDelete(contact.id)}
              aria-label={`Delete ${contact.name}`}
              title="Delete contact"
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}
