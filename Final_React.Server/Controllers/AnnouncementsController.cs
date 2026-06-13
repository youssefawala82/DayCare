using Final_React.Server.Data;
using Final_React.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Final_React.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AnnouncementsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AnnouncementsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/announcements
        [HttpGet]
        public async Task<IActionResult> GetAnnouncements()
        {
            try
            {
                var announcements = await _context.Announcements
                    .OrderByDescending(a => a.Date)
                    .ToListAsync();
                return Ok(announcements);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/announcements/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetAnnouncement(int id)
        {
            try
            {
                var announcement = await _context.Announcements.FindAsync(id);
                if (announcement == null)
                    return NotFound("Announcement not found.");

                return Ok(announcement);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // POST: api/announcements — Admin only
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> CreateAnnouncement(Announcement announcement)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                announcement.Date = DateTime.Now;
                await _context.Announcements.AddAsync(announcement);
                await _context.SaveChangesAsync();
                return Ok(announcement);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // PUT: api/announcements/{id} — Admin only
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAnnouncement(int id, Announcement updated)
        {
            try
            {
                var announcement = await _context.Announcements.FindAsync(id);
                if (announcement == null)
                    return NotFound("Announcement not found.");

                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                announcement.Title = updated.Title;
                announcement.Content = updated.Content;

                await _context.SaveChangesAsync();
                return Ok(announcement);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // DELETE: api/announcements/{id} — Admin only
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAnnouncement(int id)
        {
            try
            {
                var announcement = await _context.Announcements.FindAsync(id);
                if (announcement == null)
                    return NotFound("Announcement not found.");

                _context.Announcements.Remove(announcement);
                await _context.SaveChangesAsync();
                return Ok("Announcement deleted successfully.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}