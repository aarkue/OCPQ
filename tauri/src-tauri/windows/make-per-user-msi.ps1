# Copies an MSI to <name>_per-user.msi, which installs per-user when started without
# MSIINSTALLPERUSER. Updaters of NSIS installs run the MSI with fixed arguments, and without UI
# the installation context comes only from the command line or these defaults (see main.wxs).
param([Parameter(Mandatory)][string]$Msi)
$ErrorActionPreference = 'Stop'

$out = $Msi -replace '\.msi$', '_per-user.msi'
Copy-Item $Msi $out -Force

function Invoke-Com($obj, $name, [object[]]$params = @()) {
    $obj.GetType().InvokeMember($name, 'InvokeMethod', $null, $obj, $params)
}
function New-Code { '{' + [guid]::NewGuid().ToString().ToUpper() + '}' }

$installer = New-Object -ComObject WindowsInstaller.Installer
$db = Invoke-Com $installer 'OpenDatabase' @((Resolve-Path $out).Path, 1)
# A separate ProductCode, so the same product is never installed per-user and per-machine
foreach ($sql in "INSERT INTO ``Property`` (``Property``, ``Value``) VALUES ('MSIINSTALLPERUSER', '1')",
                 "UPDATE ``Property`` SET ``Value`` = '$(New-Code)' WHERE ``Property`` = 'ProductCode'") {
    $view = Invoke-Com $db 'OpenView' @($sql)
    [void](Invoke-Com $view 'Execute')
    [void](Invoke-Com $view 'Close')
}
# PID_REVNUMBER (9) is the package code, which has to differ for different packages
$summary = $db.GetType().InvokeMember('SummaryInformation', 'GetProperty', $null, $db, @(1))
[void]$summary.GetType().InvokeMember('Property', 'SetProperty', $null, $summary, @(9, (New-Code)))
[void](Invoke-Com $summary 'Persist')
[void](Invoke-Com $db 'Commit')
[void][Runtime.InteropServices.Marshal]::ReleaseComObject($db)
$out
