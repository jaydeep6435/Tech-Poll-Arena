param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$Args
)

$ErrorActionPreference = 'Stop'

$projectRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$venvPython = Join-Path $projectRoot '..\.venv\Scripts\python.exe'

if (-not (Test-Path $venvPython)) {
  throw "Virtualenv python not found at: $venvPython`nExpected .venv at workspace parent (D:\jay_pro\.venv)."
}

Push-Location $projectRoot
try {
  & $venvPython manage.py @Args
  exit $LASTEXITCODE
}
finally {
  Pop-Location
}
