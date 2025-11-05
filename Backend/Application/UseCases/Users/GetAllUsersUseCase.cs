using Backend.Application.DTOs;
using Backend.Domain.Common;
using Backend.Domain.Interfaces;

namespace Backend.Application.UseCases.Users;

/// <summary>
/// Use Case: Get all users
/// Single Responsibility Principle - one class, one responsibility
/// </summary>
public class GetAllUsersUseCase
{
    private readonly IUserRepository _userRepository;

    public GetAllUsersUseCase(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<Result<IEnumerable<UserDto>>> ExecuteAsync()
    {
        try
        {
            var users = await _userRepository.GetAllAsync();

            var userDtos = users.Select(u => new UserDto
            {
                Id = u.Id,
                Name = u.Name,
                LastName = u.LastName,
                Email = u.Email,
                PhoneNumber = u.PhoneNumber,
                CreatedAt = u.CreatedAt
            });

            return Result.Success(userDtos);
        }
        catch (Exception ex)
        {
            return Result.Failure<IEnumerable<UserDto>>($"Failed to retrieve users: {ex.Message}");
        }
    }
}
