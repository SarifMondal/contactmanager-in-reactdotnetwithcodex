using ContactManager.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ContactManager.Api.Data;

public class ContactDbContext(DbContextOptions<ContactDbContext> options) : DbContext(options)
{
    public DbSet<Contact> Contacts => Set<Contact>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Contact>(entity =>
        {
            entity.Property(contact => contact.Name).HasMaxLength(120).IsRequired();
            entity.Property(contact => contact.Phone).HasMaxLength(40).IsRequired();
            entity.Property(contact => contact.Email).HasMaxLength(160).IsRequired();
            entity.Property(contact => contact.Company).HasMaxLength(120);
        });
    }
}
