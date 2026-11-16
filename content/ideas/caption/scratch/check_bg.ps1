Add-Type -AssemblyName System.Drawing

$imgPath = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\slide-05-cta.jpg"
$img = [System.Drawing.Image]::FromFile($imgPath)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

for ($x = 560; $x -le 600; $x += 2) {
    $c = $bmp.GetPixel($x, 952)
    Write-Output "X=${x} - R=$($c.R), G=$($c.G), B=$($c.B)"
}

$bmp.Dispose()
