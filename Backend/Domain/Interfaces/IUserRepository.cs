using Backend.Domain.Entities;

namespace Backend.Domain.Interfaces;

/// <summary>
/// Repository interface - defined in Domain layer (Dependency Inversion Principle)
/// Implementation will be in Infrastructure layer
/// </summary>
public interface IUserRepository
{
    Task<User?> GetByIdAsync(int id);
    Task<IEnumerable<User>> GetAllAsync();
    Task<User> AddAsync(User user);
    Task<bool> ExistsAsync(int id);
}
