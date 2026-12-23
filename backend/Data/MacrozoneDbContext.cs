using Macrozone.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Macrozone.Data;

public class MacrozoneDbContext : IdentityDbContext<ApplicationUser>
{
    public MacrozoneDbContext(DbContextOptions<MacrozoneDbContext> options)
        : base(options)
    {
    
}
    public DbSet<Meal> Meals => Set<Meal>();
}