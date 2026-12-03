param(
    [string]$ReleaseDate = (Get-Date -Format "yyyyMMdd"),
    [string]$OutputDir = ""
)

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$ShortSha = (git -C $Root rev-parse --short=12 HEAD).Trim()
$ReleaseName = "cashback-$ReleaseDate-$ShortSha"

if (-not $OutputDir) {
    $OutputDir = Join-Path $Root "dist-release"
}
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

$ArchivePath = Join-Path $OutputDir "$ReleaseName.tar.gz"
$ShaPath = "$ArchivePath.sha256"

$Files = @(
    "package.json",
    "server.js",
    "index.html",
    "style.css",
    "app.js",
    "manifest.json",
    "icon.svg",
    "apple-touch-icon.png",
    "icon-192.png",
    "icon-512.png",
    "sw.js",
    "Dockerfile",
    ".dockerignore",
    "deploy/compose.yml",
    "deploy/Caddyfile.cashback",
    "deploy/backup.sh",
    "deploy/my-cashback-backup.service",
    "deploy/my-cashback-backup.timer",
    "deploy/verify.py"
)

foreach ($rel in $Files) {
    $full = Join-Path $Root $rel
    if (-not (Test-Path $full)) {
        throw "Missing required release file: $rel"
    }
}

if (Test-Path $ArchivePath) {
    Remove-Item -Force $ArchivePath
}

Push-Location $Root
try {
    & tar -czf $ArchivePath @Files
    if ($LASTEXITCODE -ne 0) {
        throw "tar failed with exit code $LASTEXITCODE"
    }
} finally {
    Pop-Location
}

$Hash = (Get-FileHash -Algorithm SHA256 -Path $ArchivePath).Hash.ToLowerInvariant()
"$Hash  $ReleaseName.tar.gz" | Set-Content -Encoding ascii -NoNewline -Path $ShaPath

Write-Host "Release: $ReleaseName"
Write-Host "Archive: $ArchivePath"
Write-Host "SHA256:  $Hash"
