using ContactManager.Api.Data;
using ContactManager.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ContactManager.Api.Repositories;

public class ContactRepository(ContactDbContext context) : IContactRepository
{
    public async Task<IEnumerable<Contact>> GetAllAsync()
    {
        return await context.Contacts
            .AsNoTracking()
            .OrderByDescending(contact => contact.IsFavourite)
            .ThenBy(contact => contact.Name)
            .ToListAsync();
    }

    public async Task<Contact?> GetByIdAsync(int id)
    {
        return await context.Contacts.FindAsync(id);
    }

    public async Task<Contact> CreateAsync(Contact contact)
    {
        context.Contacts.Add(contact);
        await context.SaveChangesAsync();
        return contact;
    }

    public async Task<bool> UpdateAsync(Contact contact)
    {
        context.Contacts.Update(contact);
        return await context.SaveChangesAsync() > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var contact = await context.Contacts.FindAsync(id);

        if (contact is null)
        {
            return false;
        }

        context.Contacts.Remove(contact);
        await context.SaveChangesAsync();
        return true;
    }
}
