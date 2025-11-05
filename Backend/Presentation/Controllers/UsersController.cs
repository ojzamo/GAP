using Backend.Application.DTOs;
using Backend.Application.UseCases.Users;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Presentation.Controllers;

/// <summary>
/// Users Controller - Presentation layer
/// Thin controller - delegates to Use Cases (Single Responsibility)
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly GetAllUsersUseCase _getAllUsersUseCase;
    private readonly GetUserByIdUseCase _getUserByIdUseCase;
    private readonly CreateUserUseCase _createUserUseCase;
    

    public UsersController(
        GetAllUsersUseCase getAllUsersUseCase,
        GetUserByIdUseCase getUserByIdUseCase,
        CreateUserUseCase createUserUseCase)
    {
        _getAllUsersUseCase = getAllUsersUseCase;
        _getUserByIdUseCase = getUserByIdUseCase;
        _createUserUseCase = createUserUseCase;
    }

    /// <summary>
    /// Gets all users
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<UserDto>>> GetAllUsers()
    {
        var result = await _getAllUsersUseCase.ExecuteAsync();

        if (result.IsFailure)
            return BadRequest(new { message = result.Error });

        return Ok(result.Value);
    }

    /// <summary>
    /// Gets a specific user by ID
    /// </summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<UserDto>> GetUser(int id)
    {
        var result = await _getUserByIdUseCase.ExecuteAsync(id);

        if (result.IsFailure)
            return NotFound(new { message = result.Error });

        return Ok(result.Value);
    }

    /// <summary>
    /// Creates a new user
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<UserDto>> CreateUser([FromBody] CreateUserDto userDto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await _createUserUseCase.ExecuteAsync(userDto);

        if (result.IsFailure)
            return BadRequest(new { message = result.Error });

        return CreatedAtAction(nameof(GetUser), new { id = result.Value.Id }, result.Value);
    }    
}
