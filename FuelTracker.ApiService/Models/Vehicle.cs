using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Identity;

namespace FuelTracker.ApiService.Models;

public class Vehicle
{
    [Key]
    public int Id { get; set; }

    [Required]
    [ForeignKey("User")]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [StringLength(50)]
    public string? Make { get; set; }

    [StringLength(50)]
    public string? Model { get; set; }

    public int? Year { get; set; }

    [StringLength(20)]
    public string? FuelType { get; set; }

    // Navigation property
    public virtual IdentityUser User { get; set; } = null!;
}
