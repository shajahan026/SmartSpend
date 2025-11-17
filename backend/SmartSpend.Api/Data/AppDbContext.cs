using Microsoft.EntityFrameworkCore;
using SmartSpend.Api.Models;

namespace SmartSpend.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Expense> Expenses { get; set; }
    }
}
