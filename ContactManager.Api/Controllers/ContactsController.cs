using ContactManager.Api.Dtos;
using ContactManager.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ContactManager.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactsController(IContactService contactService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ContactDto>>> GetContacts()
    {
        var contacts = await contactService.GetAllAsync();
        return Ok(contacts);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ContactDto>> GetContact(int id)
    {
        var contact = await contactService.GetByIdAsync(id);

        if (contact is null)
        {
            return NotFound();
        }

        return Ok(contact);
    }

    [HttpPost]
    public async Task<ActionResult<ContactDto>> CreateContact(CreateContactDto contactDto)
    {
        var contact = await contactService.CreateAsync(contactDto);
        return CreatedAtAction(nameof(GetContact), new { id = contact.Id }, contact);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ContactDto>> UpdateContact(int id, UpdateContactDto contactDto)
    {
        var contact = await contactService.UpdateAsync(id, contactDto);

        if (contact is null)
        {
            return NotFound();
        }

        return Ok(contact);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteContact(int id)
    {
        var deleted = await contactService.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}
