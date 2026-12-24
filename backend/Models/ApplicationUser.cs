using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace Macrozone.Models;

public class ApplicationUser : IdentityUser
{
    [MaxLength(100)]
    public string FullName { get; set; } = "";
    public int CalorieGoal { get; set; }
    public int ProteinGoal { get; set; }
    public int CarbsGoal { get; set; }
    public int FatGoal { get; set; }
}
