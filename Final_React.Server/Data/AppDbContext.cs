using Final_React.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace Final_React.Server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Child> Children { get; set; }
        public DbSet<Enrollment> Enrollments { get; set; }
        public DbSet<DailyReport> DailyReports { get; set; }
        public DbSet<Attendance> Attendances { get; set; }
        public DbSet<Announcement> Announcements { get; set; }
    }
}