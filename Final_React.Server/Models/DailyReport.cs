using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Final_React.Server.Models
{
    public class DailyReport
    {
        public int Id { get; set; }

        public int ChildId { get; set; }

        [ForeignKey("ChildId")]
        public Child? Child { get; set; }

        [Required]
        [StringLength(500)]
        public string Notes { get; set; }

        public DateTime Date { get; set; } = DateTime.Now;
    }
}
