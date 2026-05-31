$pdfPath = 'C:\Users\muham\OneDrive\Dokumen\Portofolio Adit\CV Adityo Ario Nugroho.pdf'
$bytes = [System.IO.File]::ReadAllBytes($pdfPath)
$text = [System.Text.Encoding]::ASCII.GetString($bytes)
$outPath = 'C:\Users\muham\OneDrive\Dokumen\Portofolio Adit\cv_ascii.txt'
[System.IO.File]::WriteAllText($outPath, $text, [System.Text.Encoding]::UTF8)
Write-Host "Done. Length=$($text.Length)"
