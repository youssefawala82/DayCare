using Final_React.Server.Data;
using Final_React.Server.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Final_React.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChildrenController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChildrenController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/children — Admin gets all children
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetChildren()
        {
            try
            {
                var children = await _context.Children
                    .Include(c => c.Parent)
                    .ToListAsync();
                return Ok(children);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/children/parent/{parentId}
        [Authorize]
        [HttpGet("parent/{parentId}")]
        public async Task<IActionResult> GetChildrenByParent(int parentId)
        {
            try
            {
                var children = await _context.Children
                    .Where(c => c.ParentId == parentId)
                    .ToListAsync();
                return Ok(children);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // GET: api/children/{id}
        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetChild(int id)
        {
            try
            {
                var child = await _context.Children
                    .Include(c => c.Parent)
                    .FirstOrDefaultAsync(c => c.Id == id);

                if (child == null)
                    return NotFound("Child not found.");

                return Ok(child);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // POST: api/children
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateChild(Child child)
        {
            try
            {
                child.Parent = null;

                await _context.Children.AddAsync(child);
                await _context.SaveChangesAsync();
                return Ok(child);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // PUT: api/children/{id}
        [Authorize]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateChild(int id, Child updated)
        {
            try
            {
                var child = await _context.Children.FindAsync(id);
                if (child == null)
                    return NotFound("Child not found.");

                child.FullName = updated.FullName;
                child.Age = updated.Age;

                await _context.SaveChangesAsync();
                return Ok(child);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        // DELETE: api/children/{id}
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteChild(int id)
        {
            try
            {
                var child = await _context.Children.FindAsync(id);
                if (child == null)
                    return NotFound("Child not found.");

                _context.Children.Remove(child);
                await _context.SaveChangesAsync();
                return Ok("Child deleted successfully.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}