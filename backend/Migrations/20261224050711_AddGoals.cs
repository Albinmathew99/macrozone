using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Macrozone.Migrations
{
    /// <inheritdoc />
    public partial class AddGoals : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "CalorieGoal",
                table: "AspNetUsers",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "CarbsGoal",
                table: "AspNetUsers",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "FatGoal",
                table: "AspNetUsers",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "ProteinGoal",
                table: "AspNetUsers",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CalorieGoal",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "CarbsGoal",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "FatGoal",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "ProteinGoal",
                table: "AspNetUsers");
        }
    }
}
