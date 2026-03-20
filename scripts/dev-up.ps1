param(
  [switch]$Recreate = $false
)

Set-Location "$PSScriptRoot/.."

if ($Recreate) {
  docker compose -f docker/docker-compose.yml down -v
}

docker compose -f docker/docker-compose.yml up -d --build

