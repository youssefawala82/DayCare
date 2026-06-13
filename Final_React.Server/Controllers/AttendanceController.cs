using Final_React.Server.Data;
using Final_React.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Final_React.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AttendanceController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AttendanceController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/attendance 
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetAttendances()
        {
            try
            {
                var attendances = await _context.Attendances
                    .Include(a => a.Child)
                    .ToListAsync();
                return Ok(attendances);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/attendance/child/{childId}
        [Authorize]
        [HttpGet("child/{childId}")]
        public async Task<IActionResult> GetAttendanceByChild(int childId)
        {
            try
            {
                var attendances = await _context.Attendances
                    .Include(a => a.Child)
                    .Where(a => a.ChildId == childId)
                    .ToListAsync();
                return Ok(attendances);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/attendance/{id}
        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetAttendance(int id)
        {
            try
            {
                var attendance = await _context.Attendances
                    .Include(a => a.Child)
                    .FirstOrDefaultAsync(a => a.Id == id);

                if (attendance == null)
                    return NotFound("Attendance record not found.");

                return Ok(attendance);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // POST: api/attendance — Admin marks attendance
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> CreateAttendance(Attendance attendance)
        {
            try
            {
                attendance.Child = null;
                attendance.Date = DateTime.Now;

                await _context.Attendances.AddAsync(attendance);
                await _context.SaveChangesAsync();
                return Ok(attendance);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // PUT: api/attendance/{id}
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAttendance(int id, Attendance updated)
        {
            try
            {
                var attendance = await _context.Attendances.FindAsync(id);
                if (attendance == null)
                    return NotFound("Attendance record not found.");

                attendance.IsPresent = updated.IsPresent;
                attendance.Date = DateTime.Now;

                await _context.SaveChangesAsync();
                return Ok(attendance);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // DELETE: api/attendance/{id}
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAttendance(int id)
        {
            try
            {
                var attendance = await _context.Attendances.FindAsync(id);
                if (attendance == null)
                    return NotFound("Attendance record not found.");

                _context.Attendances.Remove(attendance);
                await _context.SaveChangesAsync();
                return Ok("Attendance record deleted successfully.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}