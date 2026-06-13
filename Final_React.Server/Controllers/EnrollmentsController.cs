using Final_React.Server.Data;
using Final_React.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Final_React.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EnrollmentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EnrollmentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/enrollments — Admin gets all
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetEnrollments()
        {
            try
            {
                var enrollments = await _context.Enrollments
                    .Include(e => e.Child)
                    .ThenInclude(c => c.Parent)
                    .ToListAsync();
                return Ok(enrollments);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/enrollments/child/{childId}
        [Authorize]
        [HttpGet("child/{childId}")]
        public async Task<IActionResult> GetEnrollmentsByChild(int childId)
        {
            try
            {
                var enrollments = await _context.Enrollments
                    .Include(e => e.Child)
                    .Where(e => e.ChildId == childId)
                    .ToListAsync();
                return Ok(enrollments);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/enrollments/{id}
        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetEnrollment(int id)
        {
            try
            {
                var enrollment = await _context.Enrollments
                    .Include(e => e.Child)
                    .FirstOrDefaultAsync(e => e.Id == id);

                if (enrollment == null)
                    return NotFound("Enrollment not found.");

                return Ok(enrollment);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // POST: api/enrollments
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateEnrollment(Enrollment enrollment)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                enrollment.Child = null;
                enrollment.Status = "Pending";
                enrollment.EnrollDate = DateTime.Now;

                await _context.Enrollments.AddAsync(enrollment);
                await _context.SaveChangesAsync();
                return Ok(enrollment);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // PUT: api/enrollments/{id} — Admin updates status only
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEnrollment(int id, Enrollment updated)
        {
            try
            {
                var enrollment = await _context.Enrollments.FindAsync(id);
                if (enrollment == null)
                    return NotFound("Enrollment not found.");

                enrollment.Status = updated.Status;

                await _context.SaveChangesAsync();
                return Ok(enrollment);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // DELETE: api/enrollments/{id}
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEnrollment(int id)
        {
            try
            {
                var enrollment = await _context.Enrollments.FindAsync(id);
                if (enrollment == null)
                    return NotFound("Enrollment not found.");

                _context.Enrollments.Remove(enrollment);
                await _context.SaveChangesAsync();
                return Ok("Enrollment deleted successfully.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}