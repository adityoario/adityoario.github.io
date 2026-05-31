$pdfPath = 'C:\Users\muham\OneDrive\Dokumen\Portofolio Adit\CV Adityo Ario Nugroho.pdf'
$bytes = [System.IO.File]::ReadAllBytes($pdfPath)
$text = [System.Text.Encoding]::ASCII.GetString($bytes)
$pattern = '\(([^)]{2,100})\)'
$allMatches = [regex]::Matches($text, $pattern)
$result = @()
foreach ($m in $allMatches) {
    $val = $m.Groups[1].Value.Trim()
    if ($val -match '[a-zA-Z]' -and $val.Length -gt 2) {
        $result += $val
    }
}
$unique = $result | Where-Object { $_ -match '[a-zA-Z]' -and $_.Length -gt 2 } | Select-Object -Unique
$unique | Out-File 'C:\Users\muham\OneDrive\Dokumen\Portofolio Adit\cv_strings.txt' -Encoding UTF8
Write-Host ("Done. Count: " + $result.Count)
