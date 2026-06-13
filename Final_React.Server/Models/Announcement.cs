using System.ComponentModel.DataAnnotations;

namespace Final_React.Server.Models
{
    public class Announcement
    {
        public int Id { get; set; }

        [Required]
        [StringLength(200)]
        public string Title { get; set; }

        [Required]
        [StringLength(1000)]
        public string Content { get; set; }

        public DateTime Date { get; set; } = DateTime.Now;
    }
}