import { Save, X } from 'lucide-react';

const emptyContact = {
  name: '',
  phone: '',
  email: '',
  company: '',
};

export default function ContactForm({
  formData,
  isEditing,
  isSaving,
  onChange,
  onSubmit,
  onCancel,
}) {
  const contact = formData ?? emptyContact;

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            name="name"
            value={contact.name}
            onChange={onChange}
            placeholder="Full name"
            required
          />
        </label>

        <label>
          <span>Phone</span>
          <input
            name="phone"
            value={contact.phone}
            onChange={onChange}
            placeholder="Phone number"
            required
          />
        </label>

        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={contact.email}
            onChange={onChange}
            placeholder="name@example.com"
            required
          />
        </label>

        <label>
          <span>Company</span>
          <input
            name="company"
            value={contact.company}
            onChange={onChange}
            placeholder="Company or role"
          />
        </label>
      </div>

      <div className="form-actions">
        {isEditing && (
          <button
            className="button ghost"
            type="button"
            onClick={onCancel}
            disabled={isSaving}
          >
            <X size={18} aria-hidden="true" />
            Cancel
          </button>
        )}
        <button className="button primary" type="submit" disabled={isSaving}>
          <Save size={18} aria-hidden="true" />
          {isSaving ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Contact'}
        </button>
      </div>
    </form>
  );
}
