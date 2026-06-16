param(
  [string]$SegmentsPath = "work\video_segments.json",
  [string]$OutputDir = "outputs\video\local-ai-vram-cyber-cozinha\audio"
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Speech

$segments = Get-Content -LiteralPath $SegmentsPath -Raw | ConvertFrom-Json
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

$probe = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice = $probe.GetInstalledVoices() |
  Where-Object { $_.VoiceInfo.Name -eq "Microsoft Maria Desktop" } |
  Select-Object -First 1

if (-not $voice) {
  $voice = $probe.GetInstalledVoices() |
    Where-Object { $_.VoiceInfo.Culture.Name -eq "pt-BR" } |
    Select-Object -First 1
}

if (-not $voice) {
  throw "Nenhuma voz pt-BR encontrada no Windows Speech API."
}

$probe.Dispose()

foreach ($segment in $segments) {
  $index = "{0:D2}" -f [int]$segment.slide
  $wavPath = Join-Path $OutputDir "slide-$index.wav"

  $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
  $synth.SelectVoice($voice.VoiceInfo.Name)
  $synth.Rate = 0
  $synth.Volume = 100
  $synth.SetOutputToWaveFile((Resolve-Path -LiteralPath $OutputDir).Path + "\slide-$index.wav")
  $synth.Speak([string]$segment.narration)
  $synth.SetOutputToNull()
  $synth.Dispose()

  Write-Output "TTS $index -> $wavPath"
}

Write-Output "Voice: $($voice.VoiceInfo.Name) [$($voice.VoiceInfo.Culture.Name)]"
