# Shreeji Infotech — Windows Task Scheduler Installer for Read-Only TallyPrime Sync
# Runs `node sync.mjs` silently every 10 minutes (outbound-only, zero Tally writes).

$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$nodeExe = (Get-Command node -ErrorAction Stop).Source
$taskName = "ShreejiInfotech-TallyReadOnlySync"

$action = New-ScheduledTaskAction -Execute $nodeExe -Argument "`"$scriptDir\sync.mjs`"" -WorkingDirectory $scriptDir
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 10)
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -Hidden

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Description "Read-only outbound TallyPrime inventory sync for Shreeji Infotech website (never alters Tally)." -Force | Out-Null

Write-Host "Scheduled Task '$taskName' installed! It will sync your allowed Tally stock groups every 10 minutes." -ForegroundColor Green
Write-Host "To remove anytime: Unregister-ScheduledTask -TaskName '$taskName' -Confirm:`$false" -ForegroundColor Cyan
