Add-Type -AssemblyName System.Drawing

$imgPath = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\carousel_slide_solution_1792320759502.jpg"
$img = [System.Drawing.Image]::FromFile($imgPath)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

for ($y = 910; $y -lt 970; $y += 5) {
    $rowTeal = @()
    for ($x = 840; $x -lt 970; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.G -gt 150 -and $c.B -gt 150 -and $c.R -lt 100) {
            $rowTeal += $x
        }
    }
    if ($rowTeal.Count -gt 0) {
        Write-Output "Y=$y : Teal pixels from X=$($rowTeal[0]) to X=$($rowTeal[-1]) (Count: $($rowTeal.Count))"
    }
}

for ($y = 910; $y -lt 970; $y += 5) {
    $rowWhite = @()
    for ($x = 840; $x -lt 970; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -gt 220 -and $c.G -gt 220 -and $c.B -gt 220) {
            $rowWhite += $x
        }
    }
    if ($rowWhite.Count -gt 0) {
        Write-Output "Y=$y : White DAYS pixels from X=$($rowWhite[0]) to X=$($rowWhite[-1]) (Count: $($rowWhite.Count))"
    }
}

$bmp.Dispose()
