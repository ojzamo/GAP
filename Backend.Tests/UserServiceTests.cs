using Backend.Data;
using Backend.Models;
using Backend.Services;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace Backend.Tests;

public class UserServiceTests
{
    private ApplicationDbContext GetInMemoryDbContext()
    {
        var options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        return new ApplicationDbContext(options);
    }

    [Fact]
    public async Task GetAllUsersAsync_ReturnsAllUsers()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var user1 = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = "+1-555-0101"
        };
        var user2 = new User
        {
            Name = "Jane",
            LastName = "Smith",
            Email = "jane@example.com",
            PhoneNumber = "+1-555-0102"
        };

        await context.Users.AddRangeAsync(user1, user2);
        await context.SaveChangesAsync();

        // Act
        var result = await service.GetAllUsersAsync();

        // Assert
        Assert.NotNull(result);
        Assert.Equal(2, result.Count());
    }

    [Fact]
    public async Task GetAllUsersAsync_ReturnsEmptyList_WhenNoUsers()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        // Act
        var result = await service.GetAllUsersAsync();

        // Assert
        Assert.NotNull(result);
        Assert.Empty(result);
    }

    [Fact]
    public async Task GetUserByIdAsync_ReturnsUser_WhenUserExists()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var user = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = "+1-555-0101"
        };

        context.Users.Add(user);
        await context.SaveChangesAsync();

        // Act
        var result = await service.GetUserByIdAsync(user.Id);

        // Assert
        Assert.NotNull(result);
        Assert.Equal("John", result.Name);
        Assert.Equal("Doe", result.LastName);
        Assert.Equal("john@example.com", result.Email);
        Assert.Equal("+1-555-0101", result.PhoneNumber);
    }

    [Fact]
    public async Task GetUserByIdAsync_ReturnsNull_WhenUserDoesNotExist()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        // Act
        var result = await service.GetUserByIdAsync(999);

        // Assert
        Assert.Null(result);
    }

    [Fact]
    public async Task CreateUserAsync_AddsUserToDatabase()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var newUser = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = "+1-555-0101"
        };

        // Act
        var result = await service.CreateUserAsync(newUser);

        // Assert
        Assert.NotNull(result);
        Assert.True(result.Id > 0);
        Assert.Equal("John", result.Name);
        Assert.Equal("Doe", result.LastName);
        Assert.NotEqual(default(DateTime), result.CreatedAt);

        var userInDb = await context.Users.FindAsync(result.Id);
        Assert.NotNull(userInDb);
        Assert.Equal("john@example.com", userInDb.Email);
    }

    [Fact]
    public async Task CreateUserAsync_SetsCreatedAtToCurrentTime()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var newUser = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com"
        };

        var beforeCreate = DateTime.UtcNow.AddSeconds(-1);

        // Act
        var result = await service.CreateUserAsync(newUser);

        // Assert
        var afterCreate = DateTime.UtcNow.AddSeconds(1);
        Assert.True(result.CreatedAt >= beforeCreate && result.CreatedAt <= afterCreate);
    }

    [Fact]
    public async Task UpdateUserAsync_UpdatesExistingUser()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var user = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = "+1-555-0101"
        };

        context.Users.Add(user);
        await context.SaveChangesAsync();

        // Act
        var updatedUser = new User
        {
            Name = "Jane",
            LastName = "Smith",
            Email = "jane@example.com",
            PhoneNumber = "+1-555-9999"
        };

        var result = await service.UpdateUserAsync(user.Id, updatedUser);

        // Assert
        Assert.True(result);

        var userInDb = await context.Users.FindAsync(user.Id);
        Assert.NotNull(userInDb);
        Assert.Equal("Jane", userInDb.Name);
        Assert.Equal("Smith", userInDb.LastName);
        Assert.Equal("jane@example.com", userInDb.Email);
        Assert.Equal("+1-555-9999", userInDb.PhoneNumber);
    }

    [Fact]
    public async Task UpdateUserAsync_ReturnsFalse_WhenUserDoesNotExist()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var updatedUser = new User
        {
            Name = "Jane",
            LastName = "Smith",
            Email = "jane@example.com"
        };

        // Act
        var result = await service.UpdateUserAsync(999, updatedUser);

        // Assert
        Assert.False(result);
    }

    [Fact]
    public async Task DeleteUserAsync_RemovesUserFromDatabase()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var user = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com"
        };

        context.Users.Add(user);
        await context.SaveChangesAsync();

        // Act
        var result = await service.DeleteUserAsync(user.Id);

        // Assert
        Assert.True(result);

        var userInDb = await context.Users.FindAsync(user.Id);
        Assert.Null(userInDb);
    }

    [Fact]
    public async Task DeleteUserAsync_ReturnsFalse_WhenUserDoesNotExist()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        // Act
        var result = await service.DeleteUserAsync(999);

        // Assert
        Assert.False(result);
    }

    [Fact]
    public async Task CreateUserAsync_AllowsNullPhoneNumber()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var newUser = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = null
        };

        // Act
        var result = await service.CreateUserAsync(newUser);

        // Assert
        Assert.NotNull(result);
        Assert.Null(result.PhoneNumber);

        var userInDb = await context.Users.FindAsync(result.Id);
        Assert.NotNull(userInDb);
        Assert.Null(userInDb.PhoneNumber);
    }

    [Fact]
    public async Task UpdateUserAsync_CanClearPhoneNumber()
    {
        // Arrange
        using var context = GetInMemoryDbContext();
        var service = new UserService(context);

        var user = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = "+1-555-0101"
        };

        context.Users.Add(user);
        await context.SaveChangesAsync();

        // Act
        var updatedUser = new User
        {
            Name = "John",
            LastName = "Doe",
            Email = "john@example.com",
            PhoneNumber = null
        };

        var result = await service.UpdateUserAsync(user.Id, updatedUser);

        // Assert
        Assert.True(result);

        var userInDb = await context.Users.FindAsync(user.Id);
        Assert.NotNull(userInDb);
        Assert.Null(userInDb.PhoneNumber);
    }
}
