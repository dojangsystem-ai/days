Add-Type -AssemblyName System.Drawing

$imgPath = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\carousel_slide_solution_1792320759502.jpg"
$img = [System.Drawing.Image]::FromFile($imgPath)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

Write-Output "Dimensions: $($bmp.Width) x $($bmp.Height)"

$minX = 9999
$maxX = -1
$minY = 9999
$maxY = -1

for ($y = 880; $y -lt 990; $y++) {
    for ($x = 800; $x -lt 990; $x++) {
        $c = $bmp.GetPixel($x, $y)
        # Teal chevron color: G and B high, R lower
        if ($c.G -gt 130 -and $c.B -gt 130 -and $c.R -lt 120) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Output "Teal chevron bounding box: X = $minX to $maxX (width: $($maxX - $minX)), Y = $minY to $maxY (height: $($maxY - $minY))"

# Also find white text "DAYS"
$minDaysX = 9999
$maxDaysX = -1
$minDaysY = 9999
$maxDaysY = -1

for ($y = 880; $y -lt 990; $y++) {
    for ($x = 860; $x -lt 990; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -gt 200 -and $c.G -gt 200 -and $c.B -gt 200) {
            if ($x -lt $minDaysX) { $minDaysX = $x }
            if ($x -gt $maxDaysX) { $maxDaysX = $x }
            if ($y -lt $minDaysY) { $minDaysY = $y }
            if ($y -gt $maxDaysY) { $maxDaysY = $y }
        }
    }
}

Write-Output "DAYS text bounding box: X = $minDaysX to $maxDaysX (width: $($maxDaysX - $minDaysX)), Y = $minDaysY to $maxDaysY (height: $($maxDaysY - $minDaysY))"

$bmp.Dispose()
