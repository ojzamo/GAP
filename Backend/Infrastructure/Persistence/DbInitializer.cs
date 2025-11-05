using Backend.Domain.Entities;

namespace Backend.Infrastructure.Persistence;

/// <summary>
/// Database initializer with seed data
/// </summary>
public static class DbInitializer
{
    public static void Initialize(ApplicationDbContext context)
    {
        context.Database.EnsureCreated();

        // Check if database is already seeded
        if (context.Users.Any())
        {
            return; // Database has been seeded
        }

        // Seed users using domain factory method
        var users = new[]
        {
            User.Create("John", "Doe", "john@example.com", "+1-555-0101"),
            User.Create("Jane", "Smith", "jane@example.com", "+1-555-0102")
        };

        context.Users.AddRange(users);
        context.SaveChanges();
    }
}
