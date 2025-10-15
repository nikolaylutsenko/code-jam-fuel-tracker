using System.Reflection;
using Microsoft.Extensions.Configuration;

var builder = DistributedApplication.CreateBuilder(args);

var username = builder.AddParameter("username", "fueluser", secret: true);
var password = builder.AddParameter("password", "fuelpassword", secret: true);

var fuelTrackerDbName = "fueltrackerdb";

var postgres = builder
    .AddPostgres("postgres", username, password, 5432)
    // .WithHostPort(5432)
    .WithBindMount("../DatabaseContainers.ApiService/data/postgres", "/docker-entrypoint-initdb.d")
    .WithDataVolume()
    .WithPgWeb()
    .WithLifetime(ContainerLifetime.Persistent);

var fuelTrackerDb = postgres.AddDatabase(fuelTrackerDbName);

var apiService = builder
    .AddProject<Projects.FuelTracker_ApiService>("apiservice")
    .WithReference(fuelTrackerDb)
    .WaitFor(fuelTrackerDb)
    .WithHttpHealthCheck("/health")
    .WithExternalHttpEndpoints();

builder
    .AddNpmApp("angular", "../FuelTracker.Angular")
    .WithReference(apiService)
    .WaitFor(apiService)
    .WithHttpEndpoint(env: "PORT")
    .WithEnvironment("PORT", "4200")
    .WithExternalHttpEndpoints()
    .PublishAsDockerFile();

builder.Build().Run();
