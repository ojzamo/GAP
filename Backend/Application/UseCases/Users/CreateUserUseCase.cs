using Backend.Application.DTOs;
using Backend.Domain.Common;
using Backend.Domain.Entities;
using Backend.Domain.Interfaces;

namespace Backend.Application.UseCases.Users;

/// <summary>
/// Use Case: Create new user
/// Demonstrates: Single Responsibility, Dependency Inversion
/// </summary>
public class CreateUserUseCase
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateUserUseCase(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<UserDto>> ExecuteAsync(CreateUserDto dto)
    {
        try
        {            
            // Create user using domain factory method (domain logic)
            var user = User.Create(dto.Name, dto.LastName, dto.Email, dto.PhoneNumber);

            // Add to repository
            var createdUser = await _unitOfWork.Users.AddAsync(user);

            // Save changes (Unit of Work pattern)
            await _unitOfWork.SaveChangesAsync();

            var userDto = new UserDto
            {
                Id = createdUser.Id,
                Name = createdUser.Name,
                LastName = createdUser.LastName,
                Email = createdUser.Email,
                PhoneNumber = createdUser.PhoneNumber,
                CreatedAt = createdUser.CreatedAt
            };

            return Result.Success(userDto);
        }
        catch (ArgumentException ex)
        {
            // Domain validation error
            return Result.Failure<UserDto>(ex.Message);
        }
        catch (Exception ex)
        {
            return Result.Failure<UserDto>($"Failed to create user: {ex.Message}");
        }
    }
}
