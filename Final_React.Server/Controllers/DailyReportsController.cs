using Final_React.Server.Data;
using Final_React.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Final_React.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DailyReportsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DailyReportsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/dailyreports — Admin gets all
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetReports()
        {
            try
            {
                var reports = await _context.DailyReports
                    .Include(r => r.Child)
                    .ToListAsync();
                return Ok(reports);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/dailyreports/child/{childId}
        [Authorize]
        [HttpGet("child/{childId}")]
        public async Task<IActionResult> GetReportsByChild(int childId)
        {
            try
            {
                var reports = await _context.DailyReports
                    .Include(r => r.Child)
                    .Where(r => r.ChildId == childId)
                    .ToListAsync();
                return Ok(reports);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/dailyreports/{id}
        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetReport(int id)
        {
            try
            {
                var report = await _context.DailyReports
                    .Include(r => r.Child)
                    .FirstOrDefaultAsync(r => r.Id == id);

                if (report == null)
                    return NotFound("Report not found.");

                return Ok(report);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // POST: api/dailyreports — Admin adds a report
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> CreateReport(DailyReport report)
        {
            try
            {
                report.Child = null;
                report.Date = DateTime.Now;

                await _context.DailyReports.AddAsync(report);
                await _context.SaveChangesAsync();
                return Ok(report);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // PUT: api/dailyreports/{id}
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateReport(int id, DailyReport updated)
        {
            try
            {
                var report = await _context.DailyReports.FindAsync(id);
                if (report == null)
                    return NotFound("Report not found.");

                report.Notes = updated.Notes;
                report.Date = DateTime.Now;

                await _context.SaveChangesAsync();
                return Ok(report);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // DELETE: api/dailyreports/{id}
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteReport(int id)
        {
            try
            {
                var report = await _context.DailyReports.FindAsync(id);
                if (report == null)
                    return NotFound("Report not found.");

                _context.DailyReports.Remove(report);
                await _context.SaveChangesAsync();
                return Ok("Report deleted successfully.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}