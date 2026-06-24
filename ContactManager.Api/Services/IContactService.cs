using ContactManager.Api.Dtos;

namespace ContactManager.Api.Services;

public interface IContactService
{
    Task<IEnumerable<ContactDto>> GetAllAsync();
    Task<ContactDto?> GetByIdAsync(int id);
    Task<ContactDto> CreateAsync(CreateContactDto contactDto);
    Task<ContactDto?> UpdateAsync(int id, UpdateContactDto contactDto);
    Task<bool> DeleteAsync(int id);
}
