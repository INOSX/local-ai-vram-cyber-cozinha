param(
  [string]$SegmentsPath = "work\video_segments.json",
  [string]$VideoDir = "outputs\video\local-ai-vram-cyber-cozinha",
  [string]$FinalName = "vram-bancada-cozinha-ptbr-1280x720.mp4"
)

$ErrorActionPreference = "Stop"

function Format-SrtTime([double]$seconds) {
  $ts = [TimeSpan]::FromSeconds([Math]::Max(0, $seconds))
  return "{0:00}:{1:00}:{2:00},{3:000}" -f [Math]::Floor($ts.TotalHours), $ts.Minutes, $ts.Seconds, $ts.Milliseconds
}

function Get-MediaDuration([string]$path) {
  $value = & ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $path
  if (-not $value) { throw "Não foi possível medir duração de $path" }
  return [double]::Parse($value.Trim(), [System.Globalization.CultureInfo]::InvariantCulture)
}

function Split-Sentences([string]$text) {
  $parts = [regex]::Split($text.Trim(), '(?<=[\.\!\?])\s+')
  return @($parts | Where-Object { $_.Trim().Length -gt 0 })
}

$segments = Get-Content -LiteralPath $SegmentsPath -Raw | ConvertFrom-Json
$framesDir = Join-Path $VideoDir "frames"
$audioDir = Join-Path $VideoDir "audio"
$clipsDir = Join-Path $VideoDir "clips"
$tempDir = Join-Path $VideoDir "temp"

New-Item -ItemType Directory -Force -Path $clipsDir | Out-Null
New-Item -ItemType Directory -Force -Path $tempDir | Out-Null

$srtPath = Join-Path $VideoDir "vram-bancada-cozinha-ptbr.srt"
$concatPath = Join-Path $tempDir "concat.txt"
$tempVideo = Join-Path $tempDir "video-sem-legendas.mp4"
$finalPath = Join-Path $VideoDir $FinalName
$metadataPath = Join-Path $VideoDir "production-metadata.json"

$srtLines = New-Object System.Collections.Generic.List[string]
$concatLines = New-Object System.Collections.Generic.List[string]
$cursor = 0.0
$captionIndex = 1
$productionSegments = @()

foreach ($segment in $segments) {
  $index = "{0:D2}" -f [int]$segment.slide
  $frame = Join-Path $framesDir "slide-$index.png"
  $audio = Join-Path $audioDir "slide-$index.wav"
  $clip = Join-Path $clipsDir "slide-$index.mp4"

  if (-not (Test-Path -LiteralPath $frame)) { throw "Frame ausente: $frame" }
  if (-not (Test-Path -LiteralPath $audio)) { throw "Áudio ausente: $audio" }

  $duration = Get-MediaDuration $audio
  $durationText = $duration.ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)

  if (-not (Test-Path -LiteralPath $clip)) {
    & ffmpeg -hide_banner -loglevel error -y -loop 1 -framerate 30 -i $frame -i $audio `
      -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,format=yuv420p" `
      -c:v libx264 -preset veryfast -crf 24 -tune stillimage `
      -c:a aac -b:a 160k -shortest -movflags +faststart $clip | Out-Null

    if ($LASTEXITCODE -ne 0) { throw "ffmpeg falhou ao criar $clip" }
  }

  $clipAbs = (Resolve-Path -LiteralPath $clip).Path.Replace('\', '/')
  $concatLines.Add("file '$clipAbs'")

  $sentences = @(Split-Sentences ([string]$segment.narration))
  $wordsPerSentence = @($sentences | ForEach-Object { ([regex]::Matches($_, '\S+')).Count })
  $totalWords = ($wordsPerSentence | Measure-Object -Sum).Sum
  if (-not $totalWords -or $totalWords -lt 1) { $totalWords = 1 }
  $sentenceCursor = $cursor

  for ($i = 0; $i -lt $sentences.Count; $i++) {
    $pieceDuration = if ($i -eq $sentences.Count - 1) {
      ($cursor + $duration) - $sentenceCursor
    } else {
      [Math]::Max(1.2, $duration * ($wordsPerSentence[$i] / $totalWords))
    }
    $start = $sentenceCursor
    $end = [Math]::Min($cursor + $duration, $sentenceCursor + $pieceDuration)
    $sentenceCursor = $end

    $srtLines.Add([string]$captionIndex)
    $srtLines.Add("$(Format-SrtTime $start) --> $(Format-SrtTime $end)")
    $srtLines.Add($sentences[$i].Trim())
    $srtLines.Add("")
    $captionIndex++
  }

  $productionSegments += [ordered]@{
    slide = [int]$segment.slide
    title = [string]$segment.title
    durationSeconds = [Math]::Round($duration, 3)
    frame = "frames/slide-$index.png"
    audio = "audio/slide-$index.wav"
    clip = "clips/slide-$index.mp4"
  }

  $cursor += $duration
  Write-Output "Clip $index, $durationText s"
}

[System.IO.File]::WriteAllLines((Resolve-Path -LiteralPath $VideoDir).Path + "\vram-bancada-cozinha-ptbr.srt", $srtLines, [System.Text.UTF8Encoding]::new($false))
[System.IO.File]::WriteAllLines((Resolve-Path -LiteralPath $tempDir).Path + "\concat.txt", $concatLines, [System.Text.UTF8Encoding]::new($false))

& ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i $concatPath -c copy -movflags +faststart $tempVideo | Out-Null
if ($LASTEXITCODE -ne 0) { throw "ffmpeg concat falhou" }

& ffmpeg -hide_banner -loglevel error -y -i $tempVideo -i $srtPath -c:v copy -c:a copy -c:s mov_text -metadata:s:s:0 language=por -movflags +faststart $finalPath | Out-Null
if ($LASTEXITCODE -ne 0) { throw "ffmpeg mux de legendas falhou" }

$metadata = [ordered]@{
  title = "VRAM é a Bancada da Cozinha"
  language = "pt-BR"
  resolution = "1280x720"
  generatedAt = (Get-Date).ToUniversalTime().ToString("o")
  durationSeconds = [Math]::Round($cursor, 3)
  finalVideo = $FinalName
  subtitles = "vram-bancada-cozinha-ptbr.srt"
  segments = $productionSegments
}

[System.IO.File]::WriteAllText((Resolve-Path -LiteralPath $VideoDir).Path + "\production-metadata.json", ($metadata | ConvertTo-Json -Depth 10), [System.Text.UTF8Encoding]::new($false))

Write-Output "FINAL=$finalPath"
Write-Output "DURATION_SECONDS=$([Math]::Round($cursor, 3))"
