using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ReactDotNetApp.Migrations
{
    /// <inheritdoc />
    public partial class AddLeetcodeProject : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "QuestionCategories",
                columns: table => new
                {
                    QuestionCategoryId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    QuestionCategoryName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    QuestionCategoryDescription = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_QuestionCategories", x => x.QuestionCategoryId);
                });

            migrationBuilder.CreateTable(
                name: "QuestionTags",
                columns: table => new
                {
                    QuestionTagId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    QuestionTagName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    QuestionTagDescription = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_QuestionTags", x => x.QuestionTagId);
                });

            migrationBuilder.CreateTable(
                name: "Questions",
                columns: table => new
                {
                    QuestionId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    QuestionDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    QuestionCategoryId = table.Column<int>(type: "int", nullable: false),
                    QuestionTagId = table.Column<int>(type: "int", nullable: false),
                    QuestionExample1 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionExample2 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionExample3 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionExample4 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionExample5 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionOption1 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionOption2 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionOption3 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionOption4 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionOption5 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionAnswerId = table.Column<int>(type: "int", nullable: true),
                    QuestionAnswerDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionAnswerProgrammingLanguage1 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionAnswerProgrammingLanguage2 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionAnswerProgrammingLanguage3 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionAnswerProgrammingLanguage4 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    QuestionAnswerProgrammingLanguage5 = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Questions", x => x.QuestionId);
                    table.ForeignKey(
                        name: "FK_Questions_QuestionCategories_QuestionCategoryId",
                        column: x => x.QuestionCategoryId,
                        principalTable: "QuestionCategories",
                        principalColumn: "QuestionCategoryId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Questions_QuestionTags_QuestionTagId",
                        column: x => x.QuestionTagId,
                        principalTable: "QuestionTags",
                        principalColumn: "QuestionTagId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Questions_QuestionCategoryId",
                table: "Questions",
                column: "QuestionCategoryId");

            migrationBuilder.CreateIndex(
                name: "IX_Questions_QuestionTagId",
                table: "Questions",
                column: "QuestionTagId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Questions");

            migrationBuilder.DropTable(
                name: "QuestionCategories");

            migrationBuilder.DropTable(
                name: "QuestionTags");
        }
    }
}
