Get-ChildItem -Path "e:/My Profile" -Recurse -Include *.png | ForEach-Object {
    $name = $_.Name
    $size = [math]::Round($_.Length/1KB, 2)
    Write-Output "$name - $size KB"
}
