Add-Type -AssemblyName System.Drawing

$imgPath = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\slide-05-cta.jpg"
$img = [System.Drawing.Image]::FromFile($imgPath)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

Write-Output "Dimensions: $($bmp.Width) x $($bmp.Height)"

# Scan bottom right area for white text "+1 234 567 890"
# Usually located around X: 560..800, Y: 910..950
for ($y = 890; $y -lt 960; $y += 2) {
    $rowWhite = @()
    for ($x = 550; $x -lt 850; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -gt 210 -and $c.G -gt 210 -and $c.B -gt 210) {
            $rowWhite += $x
        }
    }
    if ($rowWhite.Count -gt 0) {
        Write-Output "Y=$y : White pixels from X=$($rowWhite[0]) to X=$($rowWhite[-1]) (Count: $($rowWhite.Count))"
    }
}

$bmp.Dispose()
