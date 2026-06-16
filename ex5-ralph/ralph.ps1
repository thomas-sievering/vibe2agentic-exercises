# Minimal Ralph loop (Windows). Runs pi against PROMPT.md until TODO.md is fully checked.
# Safety cap: 6 iterations. The check (node --test) is the metric; TODO.md is the state.
Set-Location $PSScriptRoot
$prompt = Get-Content -Raw PROMPT.md

for ($i = 1; $i -le 6; $i++) {
  Write-Host "-- Ralph iteration $i ---------------------------------"

  # >>> Adjust this line to your pi version's headless / prompt flag. <<<
  pi -p $prompt

  if (-not (Select-String -Path TODO.md -SimpleMatch '[ ]' -Quiet)) {
    Write-Host "All TODO items checked. Ralph finished after $i iteration(s)."
    node --test
    exit 0
  }
}

Write-Host "Hit the 6-iteration safety cap. Open TODO.md and see what's left."
