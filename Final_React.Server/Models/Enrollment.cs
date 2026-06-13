using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Final_React.Server.Models
{
    public class Enrollment
    {
        public int Id { get; set; }

        public int ChildId { get; set; }

        [ForeignKey("ChildId")]
        public Child? Child { get; set; }

        [Required]
        public string Status { get; set; } = "Pending";

        public DateTime EnrollDate { get; set; } = DateTime.Now;
    }
}
