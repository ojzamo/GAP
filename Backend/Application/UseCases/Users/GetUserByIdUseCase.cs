using Backend.Application.DTOs;
using Backend.Domain.Common;
using Backend.Domain.Interfaces;

namespace Backend.Application.UseCases.Users;

/// <summary>
/// Use Case: Get user by ID
/// </summary>
public class GetUserByIdUseCase
{
    private readonly IUserRepository _userRepository;

    public GetUserByIdUseCase(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<Result<UserDto>> ExecuteAsync(int id)
    {
        try
        {
            var user = await _userRepository.GetByIdAsync(id);

            if (user == null)
                return Result.Failure<UserDto>($"User with ID {id} not found");

            var userDto = new UserDto
            {
                Id = user.Id,
                Name = user.Name,
                LastName = user.LastName,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                CreatedAt = user.CreatedAt
            };

            return Result.Success(userDto);
        }
        catch (Exception ex)
        {
            return Result.Failure<UserDto>($"Failed to retrieve user: {ex.Message}");
        }
    }
}
