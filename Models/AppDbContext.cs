using Microsoft.EntityFrameworkCore;

namespace ReactDotNetApp.Models;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Workspace> Workspaces { get; set; }
    public DbSet<Project> Projects { get; set; }
    public DbSet<Task> Tasks { get; set; }
    public DbSet<QuestionCategory> QuestionCategories { get; set; }
    public DbSet<QuestionTag> QuestionTags { get; set; }
    public DbSet<Question> Questions { get; set; }
}