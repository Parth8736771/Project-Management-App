using Microsoft.EntityFrameworkCore;
using ReactDotNetApp.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllersWithViews();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        builder => builder.AllowAnyOrigin()   //.WithOrigins("https://localhost:3000")
                          .AllowAnyMethod()
                          .AllowAnyHeader());
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "API v1");
    c.RoutePrefix = "swagger"; // default, but explicit is safer
});

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseSpaStaticFiles();
app.UseRouting();
app.UseCors("AllowReactApp");

app.MapControllers();
app.MapFallbackToFile("index.html");

// Seed data
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<AppDbContext>();
    await SeedDataAsync(context);
}

app.Run();

async System.Threading.Tasks.Task SeedDataAsync(AppDbContext context)
{
    // Seed Question Categories
    if (!context.QuestionCategories.Any())
    {
        var categories = new[]
        {
            new QuestionCategory { QuestionCategoryName = "Array", QuestionCategoryDescription = "Questions related to array manipulation and algorithms" },
            new QuestionCategory { QuestionCategoryName = "Dynamic Programming", QuestionCategoryDescription = "DP problems and optimization techniques" },
            new QuestionCategory { QuestionCategoryName = "Backtracking", QuestionCategoryDescription = "Backtracking algorithms and problems" },
            new QuestionCategory { QuestionCategoryName = "Sliding Window", QuestionCategoryDescription = "Sliding window technique problems" },
            new QuestionCategory { QuestionCategoryName = "Two Pointers", QuestionCategoryDescription = "Two pointer technique problems" },
            new QuestionCategory { QuestionCategoryName = "Binary Search", QuestionCategoryDescription = "Binary search and related algorithms" }
        };

        context.QuestionCategories.AddRange(categories);
        await context.SaveChangesAsync();
    }

    // Seed Question Tags
    if (!context.QuestionTags.Any())
    {
        var tags = new[]
        {
            new QuestionTag { QuestionTagName = "Easy", QuestionTagDescription = "Easy difficulty problems" },
            new QuestionTag { QuestionTagName = "Medium", QuestionTagDescription = "Medium difficulty problems" },
            new QuestionTag { QuestionTagName = "Hard", QuestionTagDescription = "Hard difficulty problems" },
            new QuestionTag { QuestionTagName = "Array", QuestionTagDescription = "Array-related problems" },
            new QuestionTag { QuestionTagName = "String", QuestionTagDescription = "String manipulation problems" },
            new QuestionTag { QuestionTagName = "Math", QuestionTagDescription = "Mathematical problems" }
        };

        context.QuestionTags.AddRange(tags);
        await context.SaveChangesAsync();
    }

    // Seed Questions
    if (!context.Questions.Any())
    {
        var arrayCategory = context.QuestionCategories.First(c => c.QuestionCategoryName == "Array");
        var easyTag = context.QuestionTags.First(t => t.QuestionTagName == "Easy");

        var questions = new[]
        {
            new Question
            {
                QuestionDescription = "Given an array of integers, find the maximum sum of a contiguous subarray.",
                QuestionCategoryId = arrayCategory.QuestionCategoryId,
                QuestionTagId = easyTag.QuestionTagId,
                QuestionExample1 = "Input: [-2,1,-3,4,-1,2,1,-5,4], Output: 6 (subarray [4,-1,2,1])",
                QuestionExample2 = "Input: [1], Output: 1",
                QuestionOption1 = "Use dynamic programming with O(n) time",
                QuestionOption2 = "Use brute force with O(n²) time",
                QuestionOption3 = "Use divide and conquer approach",
                QuestionOption4 = "Use sorting first",
                QuestionAnswerId = 1,
                QuestionAnswerDescription = "The maximum subarray sum can be found using Kadane's algorithm with dynamic programming in O(n) time.",
                QuestionAnswerProgrammingLanguage1 = @"public int MaxSubArray(int[] nums) {
    int maxSoFar = nums[0];
    int maxEndingHere = nums[0];
    
    for (int i = 1; i < nums.Length; i++) {
        maxEndingHere = Math.Max(nums[i], maxEndingHere + nums[i]);
        maxSoFar = Math.Max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}"
            },
            new Question
            {
                QuestionDescription = "Given an array, rotate it to the right by k steps.",
                QuestionCategoryId = arrayCategory.QuestionCategoryId,
                QuestionTagId = easyTag.QuestionTagId,
                QuestionExample1 = "Input: [1,2,3,4,5,6,7], k=3, Output: [5,6,7,1,2,3,4]",
                QuestionExample2 = "Input: [-1,-100,3,99], k=2, Output: [3,99,-1,-100]",
                QuestionOption1 = "Use extra space with O(n) time",
                QuestionOption2 = "Rotate one element at a time",
                QuestionOption3 = "Use reversal algorithm",
                QuestionOption4 = "Use modular arithmetic",
                QuestionAnswerId = 3,
                QuestionAnswerDescription = "The reversal algorithm rotates the array in O(n) time and O(1) space by reversing parts of the array.",
                QuestionAnswerProgrammingLanguage1 = @"public void Rotate(int[] nums, int k) {
    k %= nums.Length;
    Reverse(nums, 0, nums.Length - 1);
    Reverse(nums, 0, k - 1);
    Reverse(nums, k, nums.Length - 1);
}

private void Reverse(int[] nums, int start, int end) {
    while (start < end) {
        int temp = nums[start];
        nums[start] = nums[end];
        nums[end] = temp;
        start++;
        end--;
    }
}"
            }
        };

        context.Questions.AddRange(questions);
        await context.SaveChangesAsync();
    }
}
