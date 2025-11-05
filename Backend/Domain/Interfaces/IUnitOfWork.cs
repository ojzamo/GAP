namespace Backend.Domain.Interfaces;

/// <summary>
/// Unit of Work pattern - ensures transaction consistency
/// </summary>
public interface IUnitOfWork : IDisposable
{
    IUserRepository Users { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    Task BeginTransactionAsync();
    Task CommitTransactionAsync();
    Task RollbackTransactionAsync();
}
