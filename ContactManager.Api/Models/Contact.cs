using System.ComponentModel.DataAnnotations;

namespace ContactManager.Api.Models;

public class Contact
{
    public int Id { get; set; }

    [Required]
    [MaxLength(120)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(40)]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(160)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(120)]
    public string Company { get; set; } = string.Empty;

    public bool IsFavourite { get; set; }
}
