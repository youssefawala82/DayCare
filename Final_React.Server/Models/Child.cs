using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Final_React.Server.Models
{
    public class Child
    {
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [Range(1, 12)]
        public int Age { get; set; }

        public int ParentId { get; set; }

        [ForeignKey("ParentId")]
        public User? Parent { get; set; }
    }
}
