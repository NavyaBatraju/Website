$srcDir = "C:\Users\navya\.gemini\antigravity\brain\3a6f7cfd-7368-466c-8c73-db0b7c6b37e5"
$destDir = "C:\Users\navya\.gemini\antigravity\scratch\scientific-beauty\public\assets\images"

if (!(Test-Path $destDir)) {
    New-Item -ItemType Directory -Force -Path $destDir
}

# Define mappings of search pattern to target file name
$mappings = @{
    "face_serum_*.png" = "face_serum.png"
    "skin_care_*.png"  = "skin_care.png"
    "sunscreen_*.png"  = "sunscreen.png"
    "hair_care_*.png"  = "hair_care.png"
}

Get-ChildItem -Path $srcDir -Filter *.png | ForEach-Object {
    $fileName = $_.Name
    foreach ($pattern in $mappings.Keys) {
        if ($fileName -like $pattern) {
            $destName = $mappings[$pattern]
            $destPath = Join-Path $destDir $destName
            Copy-Item -Path $_.FullName -Destination $destPath -Force
            Write-Host "Copied $_.Name to $destName"
        }
    }
}

# Duplicate images for other product slots to make them look beautiful
$dupeSource1 = Join-Path $destDir "face_serum.png"
$dupeSource2 = Join-Path $destDir "skin_care.png"
$dupeSource3 = Join-Path $destDir "hair_care.png"

if (Test-Path $dupeSource1) {
    Copy-Item -Path $dupeSource1 -Destination (Join-Path $destDir "anti_acne.png") -Force
    Write-Host "Duplicated face_serum.png to anti_acne.png"
}
if (Test-Path $dupeSource2) {
    Copy-Item -Path $dupeSource2 -Destination (Join-Path $destDir "night_cream.png") -Force
    Write-Host "Duplicated skin_care.png to night_cream.png"
}
if (Test-Path $dupeSource3) {
    Copy-Item -Path $dupeSource3 -Destination (Join-Path $destDir "face_wash.png") -Force
    Copy-Item -Path $dupeSource3 -Destination (Join-Path $destDir "herbal_beauty.png") -Force
    Write-Host "Duplicated hair_care.png to face_wash.png and herbal_beauty.png"
}
