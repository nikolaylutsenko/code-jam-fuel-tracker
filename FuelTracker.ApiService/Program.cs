using System.Security.Claims;
using FuelTracker.ApiService;
using FuelTracker.ApiService.Contexts;
using FuelTracker.ApiService.Models;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add service defaults & Aspire client integrations.
builder.AddServiceDefaults();

// Add services to the container.
builder.Services.AddProblemDetails();

// Add Swagger/OpenAPI services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi

//get connecction sring into variable
var connectionString = builder.Configuration.GetConnectionString("fueltrackerdb");
Console.WriteLine($"Connection string: {connectionString}");

builder.Services.AddOpenApi();

builder.AddNpgsqlDataSource(connectionName: "fueltrackerdb");

// Register DbContext and Identity
builder.Services.AddDbContext<AppDbContext>(
    (sp, options) =>
    {
        var dataSource = sp.GetRequiredService<Npgsql.NpgsqlDataSource>();
        options.UseNpgsql(dataSource);
    }
);
builder
    .Services.AddIdentity<IdentityUser, IdentityRole>(options =>
    {
        options.Password.RequireDigit = true;
        options.Password.RequiredLength = 8;
        options.Password.RequireNonAlphanumeric = false;
        options.Password.RequireUppercase = false;
        options.Password.RequireLowercase = true;
    })
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

// Add authentication and authorization
builder
    .Services.AddAuthentication("Cookies")
    .AddCookie(
        "Cookies",
        options =>
        {
            options.LoginPath = "/auth/login";
            options.LogoutPath = "/auth/logout";
            options.Cookie.HttpOnly = true;
            options.Cookie.SameSite = SameSiteMode.Lax;
            options.Cookie.SecurePolicy = CookieSecurePolicy.SameAsRequest;
        }
    );
builder.Services.AddAuthorization();

// Add Antiforgery for CSRF protection
builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "X-XSRF-TOKEN";
    options.Cookie.HttpOnly = false;
    options.Cookie.SameSite = SameSiteMode.Lax;
});

// Add CORS for Angular frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy(
        "AllowAngular",
        policy =>
        {
            policy
                .WithOrigins("http://localhost:4200")
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        }
    );
});

var app = builder.Build();

// Apply EF Core migrations at startup
// using (var scope = app.Services.CreateScope())
// {
//     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
//     db.Database.Migrate();
// }

// Configure the HTTP request pipeline.
// Use custom error handling middleware
app.UseMiddleware<FuelTracker.ApiService.Middleware.ErrorHandlingMiddleware>();

// Enable CORS
app.UseCors("AllowAngular");

app.UseAuthentication();
app.UseAuthorization();

app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "FuelTracker API V1");
    c.RoutePrefix = "swagger"; // UI at /swagger
});

if (app.Environment.IsDevelopment())
{
    await app.ConfigureDatabaseAsync();
    // Optionally, add any dev-only endpoints or config here
}

// Add Antiforgery token endpoint for frontend
app.MapGet(
    "/auth/csrf",
    (IAntiforgery antiforgery, HttpContext context) =>
    {
        var tokens = antiforgery.GetAndStoreTokens(context);
        return Results.Ok(new { token = tokens.RequestToken });
    }
);

// Check authentication status endpoint
app.MapGet(
    "/auth/status",
    (HttpContext context) =>
    {
        var isAuthenticated = context.User?.Identity?.IsAuthenticated ?? false;
        return Results.Ok(new { isAuthenticated });
    }
);

string[] summaries =
[
    "Freezing",
    "Bracing",
    "Chilly",
    "Cool",
    "Mild",
    "Warm",
    "Balmy",
    "Hot",
    "Sweltering",
    "Scorching",
];

app.MapGet(
        "/weatherforecast",
        (HttpContext context) =>
        {
            var forecast = Enumerable
                .Range(1, 5)
                .Select(index => new WeatherForecast(
                    DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                    Random.Shared.Next(-20, 55),
                    summaries[Random.Shared.Next(summaries.Length)]
                ))
                .ToArray();
            return forecast;
        }
    )
    .WithName("GetWeatherForecast")
    .RequireAuthorization();

// Minimal login/logout endpoints (stub, replace with real logic)
app.MapPost(
    "/auth/login",
    async (
        [FromBody] LoginRequest request,
        [FromServices] SignInManager<IdentityUser> signInManager
    ) =>
    {
        var result = await signInManager.PasswordSignInAsync(
            request.Email,
            request.Password,
            isPersistent: false,
            lockoutOnFailure: false
        );
        if (result.Succeeded)
        {
            return Results.Ok(new { Message = "Login successful" });
        }
        else
        {
            return Results.Unauthorized();
        }
    }
);
app.MapPost(
    "/auth/register",
    async (
        [FromBody] RegisterRequest request,
        [FromServices] UserManager<IdentityUser> userManager
    ) =>
    {
        var user = new IdentityUser { UserName = request.Email, Email = request.Email };
        var result = await userManager.CreateAsync(user, request.Password);
        if (result.Succeeded)
        {
            return Results.Ok(new { Message = "User registered successfully" });
        }
        else
        {
            return Results.BadRequest(result.Errors);
        }
    }
);
app.MapPost(
    "/auth/logout",
    async (HttpContext context) =>
    {
        await context.SignOutAsync("Cookies");
        return Results.Ok();
    }
);

// Add vehicle endpoint
app.MapPost(
        "/vehicles",
        async (
            AddVehicleRequest request,
            HttpContext context,
            [FromServices] UserManager<IdentityUser> userManager,
            [FromServices] AppDbContext db
        ) =>
        {
            var user = await userManager.GetUserAsync(context.User);
            if (user == null)
            {
                return Results.Unauthorized();
            }

            var vehicle = new Vehicle
            {
                UserId = user.Id,
                Name = request.Name,
                Make = request.Make,
                Model = request.Model,
                Year = request.Year,
                FuelType = request.FuelType,
            };

            db.Vehicles.Add(vehicle);
            await db.SaveChangesAsync();

            return Results.Created($"/vehicles/{vehicle.Id}", vehicle);
        }
    )
    .RequireAuthorization();

app.MapPut(
        "/vehicles/{id}",
        async (
            int id,
            UpdateVehicleRequest request,
            HttpContext context,
            [FromServices] UserManager<IdentityUser> userManager,
            [FromServices] AppDbContext db
        ) =>
        {
            var user = await userManager.GetUserAsync(context.User);
            if (user == null)
            {
                return Results.Unauthorized();
            }

            var vehicle = await db.Vehicles.FindAsync(id);
            if (vehicle == null || vehicle.UserId != user.Id)
            {
                return Results.NotFound();
            }

            vehicle.Name = request.Name ?? vehicle.Name;
            vehicle.Make = request.Make ?? vehicle.Make;
            vehicle.Model = request.Model ?? vehicle.Model;
            vehicle.Year = request.Year ?? vehicle.Year;
            vehicle.FuelType = request.FuelType ?? vehicle.FuelType;

            await db.SaveChangesAsync();

            return Results.Ok(vehicle);
        }
    )
    .RequireAuthorization();

app.MapDelete(
        "/vehicles/{id}",
        async (
            int id,
            HttpContext context,
            [FromServices] UserManager<IdentityUser> userManager,
            [FromServices] AppDbContext db
        ) =>
        {
            var user = await userManager.GetUserAsync(context.User);
            if (user == null)
            {
                return Results.Unauthorized();
            }

            var vehicle = await db.Vehicles.FindAsync(id);
            if (vehicle == null || vehicle.UserId != user.Id)
            {
                return Results.NotFound();
            }

            db.Vehicles.Remove(vehicle);
            await db.SaveChangesAsync();

            return Results.NoContent();
        }
    )
    .RequireAuthorization();

app.MapGet(
        "/vehicles",
        async (
            HttpContext context,
            [FromServices] UserManager<IdentityUser> userManager,
            [FromServices] AppDbContext db
        ) =>
        {
            var user = await userManager.GetUserAsync(context.User);
            if (user == null)
            {
                return Results.Unauthorized();
            }

            var vehicles = await db.Vehicles.Where(v => v.UserId == user.Id).ToListAsync();
            return Results.Ok(vehicles);
        }
    )
    .RequireAuthorization();

app.MapDefaultEndpoints();

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}

record RegisterRequest(string Email, string Password);

record LoginRequest(string Email, string Password);

record AddVehicleRequest(string Name, string? Make, string? Model, int? Year, string? FuelType);

record UpdateVehicleRequest(string? Name, string? Make, string? Model, int? Year, string? FuelType);
