using System.ComponentModel.DataAnnotations;

namespace Final_React.Server.Models
{
    public class User
    {
        public int Id { get; set; }

        public string? FullName { get; set; }

        [Required]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; }

        public string? Role { get; set; } = "Parent";
    }
}