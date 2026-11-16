Add-Type -AssemblyName System.Drawing

$imgPath = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\carousel_slide_cta_1792320795375.jpg"
$img = [System.Drawing.Image]::FromFile($imgPath)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

for ($y = 310; $y -lt 345; $y += 3) {
    $rowIcon = @()
    for ($x = 480; $x -lt 540; $x++) {
        $c = $bmp.GetPixel($x, $y)
        # Check non-background pixels (orange, blue, or cyan icon)
        if (($c.R -gt 150 -and $c.G -gt 80) -or ($c.B -gt 150 -and $c.G -gt 100)) {
            $rowIcon += $x
        }
    }
    if ($rowIcon.Count -gt 0) {
        Write-Output "Y=$y : Icon pixels from X=$($rowIcon[0]) to X=$($rowIcon[-1])"
    }
}

for ($y = 310; $y -lt 345; $y += 3) {
    $rowDays = @()
    for ($x = 515; $x -lt 600; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -gt 210 -and $c.G -gt 210 -and $c.B -gt 210) {
            $rowDays += $x
        }
    }
    if ($rowDays.Count -gt 0) {
        Write-Output "Y=$y : White DAYS text from X=$($rowDays[0]) to X=$($rowDays[-1])"
    }
}

$bmp.Dispose()
