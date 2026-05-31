Add-Type -AssemblyName System.IO.Compression

$pdfPath = 'C:\Users\muham\OneDrive\Dokumen\Portofolio Adit\CV Adityo Ario Nugroho.pdf'
$bytes = [System.IO.File]::ReadAllBytes($pdfPath)
$pdfText = [System.Text.Encoding]::Latin1.GetString($bytes)

$output = New-Object System.Text.StringBuilder

# Find all FlateDecode streams
$streamPattern = '(?s)stream\r?\n(.*?)\r?\nendstream'
$streamMatches = [regex]::Matches($pdfText, $streamPattern)

Write-Host ("Found " + $streamMatches.Count + " streams")

foreach ($sm in $streamMatches) {
    $rawContent = $sm.Groups[1].Value
    $rawBytes = [System.Text.Encoding]::Latin1.GetBytes($rawContent)
    
    try {
        $ms = New-Object System.IO.MemoryStream(,$rawBytes)
        # Skip zlib header (2 bytes)
        $ms.ReadByte() | Out-Null
        $ms.ReadByte() | Out-Null
        $deflate = New-Object System.IO.Compression.DeflateStream($ms, [System.IO.Compression.CompressionMode]::Decompress)
        $reader = New-Object System.IO.StreamReader($deflate, [System.Text.Encoding]::Latin1)
        $decompressed = $reader.ReadToEnd()
        
        # Extract text between BT and ET (PDF text blocks)
        $textBlocks = [regex]::Matches($decompressed, '(?s)BT\s*(.*?)\s*ET')
        foreach ($tb in $textBlocks) {
            $block = $tb.Groups[1].Value
            # Extract strings in parentheses
            $strings = [regex]::Matches($block, '\(([^)]+)\)')
            foreach ($s in $strings) {
                $val = $s.Groups[1].Value
                if ($val -match '[a-zA-Z0-9]') {
                    $output.AppendLine($val) | Out-Null
                }
            }
        }
    } catch {
        # Skip non-deflate streams
    }
}

$result = $output.ToString()
[System.IO.File]::WriteAllText('C:\Users\muham\OneDrive\Dokumen\Portofolio Adit\cv_decoded.txt', $result, [System.Text.Encoding]::UTF8)
Write-Host ("Done. Output length: " + $result.Length)
Write-Host "--- PREVIEW ---"
Write-Host ($result.Substring(0, [Math]::Min(2000, $result.Length)))
