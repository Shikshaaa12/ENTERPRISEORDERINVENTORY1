using AuthService.Data;
using AuthService.Models;
using AuthService.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
 
namespace AuthService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthDbContext _context;
        private readonly JwtService _jwtService;
 
        public AuthController(AuthDbContext context, JwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }
 
        [HttpGet]
        public IActionResult Get()
        {
            return Ok("AuthService is running...");
        }
 
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Name) ||
                string.IsNullOrWhiteSpace(request.Email) ||
                string.IsNullOrWhiteSpace(request.Password))
            {
                return BadRequest(new { message = "Name, email and password are required." });
            }
 
            var normalizedEmail = request.Email.Trim().ToLower();
 
            var existingUser = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == normalizedEmail);
 
            if (existingUser != null)
            {
                return BadRequest(new { message = "User already exists." });
            }
 
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(request.Password);
 
            var user = new User
            {
                Name = request.Name.Trim(),
                Email = normalizedEmail,
                PasswordHash = hashedPassword,
                Role = string.IsNullOrWhiteSpace(request.Role) ? "User" : request.Role
            };
 
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
 
            return Ok(new
            {
                message = "User registered successfully.",
                name = user.Name,
                email = user.Email,
                role = user.Role
            });
        }
 
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) ||
                string.IsNullOrWhiteSpace(request.Password))
            {
                return BadRequest(new { message = "Email and password are required." });
            }
 
            var normalizedEmail = request.Email.Trim().ToLower();
 
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == normalizedEmail);
 
            if (user == null)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }
 
            var passwordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash);
 
            if (!passwordValid)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }
 
            var token = _jwtService.GenerateToken(user);
 
            return Ok(new AuthResponse
            {
                Token = token,
                Email = user.Email,
                Name = user.Name,
                Role = user.Role,
                Message = "Login successful."
            });
        }
 
        [Authorize]
        [HttpGet("me")]
        public IActionResult Me()
        {
            return Ok(new
            {
                email = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Email)?.Value,
                role = User.Claims.FirstOrDefault(c => c.Type == System.Security.Claims.ClaimTypes.Role)?.Value
            });
        }
    }
}
 