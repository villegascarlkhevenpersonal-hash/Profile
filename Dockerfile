# ---------- Build stage ----------
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . .

# Publish the first .csproj found, and remember the app's dll name
RUN dotnet publish "$(find . -name '*.csproj' | head -n 1)" -c Release -o /app/publish \
    && basename /app/publish/*.runtimeconfig.json .runtimeconfig.json > /app/publish/appname.txt

# ---------- Run stage ----------
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .

# Render gives the app a PORT; listen on it (8080 if none is set)
ENTRYPOINT ["sh", "-c", "ASPNETCORE_URLS=http://0.0.0.0:${PORT:-8080} dotnet $(cat appname.txt).dll"]
