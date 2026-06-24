using ContactManager.Api.Dtos;
using ContactManager.Api.Models;
using ContactManager.Api.Repositories;

namespace ContactManager.Api.Services;

public class ContactService(IContactRepository repository) : IContactService
{
    public async Task<IEnumerable<ContactDto>> GetAllAsync()
    {
        var contacts = await repository.GetAllAsync();
        return contacts.Select(ToDto);
    }

    public async Task<ContactDto?> GetByIdAsync(int id)
    {
        var contact = await repository.GetByIdAsync(id);
        return contact is null ? null : ToDto(contact);
    }

    public async Task<ContactDto> CreateAsync(CreateContactDto contactDto)
    {
        var contact = new Contact
        {
            Name = contactDto.Name.Trim(),
            Phone = contactDto.Phone.Trim(),
            Email = contactDto.Email.Trim(),
            Company = contactDto.Company.Trim(),
            IsFavourite = contactDto.IsFavourite
        };

        var createdContact = await repository.CreateAsync(contact);
        return ToDto(createdContact);
    }

    public async Task<ContactDto?> UpdateAsync(int id, UpdateContactDto contactDto)
    {
        var contact = await repository.GetByIdAsync(id);

        if (contact is null)
        {
            return null;
        }

        contact.Name = contactDto.Name.Trim();
        contact.Phone = contactDto.Phone.Trim();
        contact.Email = contactDto.Email.Trim();
        contact.Company = contactDto.Company.Trim();
        contact.IsFavourite = contactDto.IsFavourite;

        await repository.UpdateAsync(contact);
        return ToDto(contact);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await repository.DeleteAsync(id);
    }

    private static ContactDto ToDto(Contact contact)
    {
        return new ContactDto
        {
            Id = contact.Id,
            Name = contact.Name,
            Phone = contact.Phone,
            Email = contact.Email,
            Company = contact.Company,
            IsFavourite = contact.IsFavourite
        };
    }
}
