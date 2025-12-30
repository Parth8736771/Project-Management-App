using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ReactDotNetApp.Models;
using ReactDotNetApp.Models.Dtos;

namespace ReactDotNetApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly AppDbContext _context;

    public TasksController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskDto>>> GetTasks()
    {
        return Ok(await _context.Tasks.Include(t => t.Project)
            .Select(t => new TaskDto
            {
                Id = t.Id,
                Name = t.Name,
                Description = t.Description,
                CategoryId = t.CategoryId,
                Priority = t.Priority,
                Tag = t.Tag,
                CreatedDate = t.CreatedDate,
                Status = t.Status,
                ProjectId = t.ProjectId,
                WorkspaceId = t.WorkspaceId,
            }).ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TaskDto>> GetTask(int id)
    {
        var task = await _context.Tasks.Include(t => t.Project).FirstOrDefaultAsync(t => t.Id == id);
        if (task == null) return NotFound();

        var taskDto = new TaskDto
        {
            Id = task.Id,
            Name = task.Name,
            Description = task.Description,
            CategoryId = task.CategoryId,
            Priority = task.Priority,
            Tag = task.Tag,
            CreatedDate = task.CreatedDate,
            Status = task.Status,
            ProjectId = task.ProjectId,
            WorkspaceId = task.WorkspaceId,
        };
        return taskDto;
    }

    [HttpPost]
    public async Task<ActionResult<TaskDto>> CreateTask(TaskDto taskDto)
    {
        var task = new ReactDotNetApp.Models.Task
        {
            Id = taskDto.Id,
            Name = taskDto.Name,
            Description = taskDto.Description,
            CategoryId = taskDto.CategoryId,
            Priority = taskDto.Priority,
            Tag = taskDto.Tag,
            CreatedDate = taskDto.CreatedDate,
            ProjectId = taskDto.ProjectId,
            WorkspaceId = taskDto.WorkspaceId,
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetTask), new { id = task.Id }, task);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(int id, TaskDto taskDto)
    {
        if (id != taskDto.Id) return BadRequest();
        var task = new ReactDotNetApp.Models.Task
        {
            Id = taskDto.Id,
            Name = taskDto.Name,
            Description = taskDto.Description,
            CategoryId = taskDto.CategoryId,
            Priority = taskDto.Priority,
            Tag = taskDto.Tag,
            CreatedDate = taskDto.CreatedDate,
            ProjectId = taskDto.ProjectId,
            WorkspaceId = taskDto.WorkspaceId,
        };

        _context.Entry(task).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var task = await _context.Tasks.FindAsync(id);
        if (task == null) return NotFound();
        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}