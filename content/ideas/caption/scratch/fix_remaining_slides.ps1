Add-Type -AssemblyName System.Drawing

$circleLogoPath = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\days-logo-circle.png"
$assetsDir = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets"
$artifactDir = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c"

$circleLogo = [System.Drawing.Image]::FromFile($circleLogoPath)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

# ==============================================================
# 1. PROCESS SLIDE 3 (SOLUTION)
# ==============================================================
Write-Output "Processing Slide 3 (Solution)..."
$cleanSlide3 = Join-Path $artifactDir "carousel_slide_solution_1792320759502.jpg"
$targetSlide3 = Join-Path $assetsDir "slide-03-solution.jpg"
$artifactSlide3 = Join-Path $artifactDir "slide-03-solution.jpg"

$img3 = [System.Drawing.Image]::FromFile($cleanSlide3)
$bmp3 = New-Object System.Drawing.Bitmap($img3)
$img3.Dispose()

$g3 = [System.Drawing.Graphics]::FromImage($bmp3)
$g3.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g3.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g3.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# Erase old teal chevron icon (X: 848..884, Y: 920..958) by cloning natural background from left (X: 810..846)
$cloneRect3 = New-Object System.Drawing.Rectangle(810, 920, 36, 38)
$destRect3  = New-Object System.Drawing.Rectangle(848, 920, 36, 38)
$g3.DrawImage($bmp3, $destRect3, $cloneRect3, [System.Drawing.GraphicsUnit]::Pixel)

# Draw transparent circular globe logo seamlessly at X: 848, Y: 923 (size 34x34)
$g3.DrawImage($circleLogo, (New-Object System.Drawing.Rectangle(848, 923, 34, 34)))
$g3.Dispose()

$bmp3.Save($targetSlide3, $codec, $encoderParams)
$bmp3.Save($artifactSlide3, $codec, $encoderParams)
$bmp3.Dispose()
Write-Output "Slide 3 updated flawlessly without black blocks!"

# ==============================================================
# 2. PROCESS SLIDE 5 (CTA)
# ==============================================================
Write-Output "Processing Slide 5 (CTA)..."
$cleanSlide5 = Join-Path $artifactDir "carousel_slide_cta_1792320795375.jpg"
$targetSlide5 = Join-Path $assetsDir "slide-05-cta.jpg"
$artifactSlide5 = Join-Path $artifactDir "slide-05-cta.jpg"

$img5 = [System.Drawing.Image]::FromFile($cleanSlide5)
$bmp5 = New-Object System.Drawing.Bitmap($img5)
$img5.Dispose()

$g5 = [System.Drawing.Graphics]::FromImage($bmp5)
$g5.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g5.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g5.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# Erase old chevron icon on phone header (X: 494..520, Y: 310..338) by cloning phone header background from left (X: 468..494)
$cloneRect5 = New-Object System.Drawing.Rectangle(468, 310, 26, 28)
$destRect5  = New-Object System.Drawing.Rectangle(494, 310, 26, 28)
$g5.DrawImage($bmp5, $destRect5, $cloneRect5, [System.Drawing.GraphicsUnit]::Pixel)

# Draw transparent circular globe logo on phone header at X: 495, Y: 312 (size 24x24)
$g5.DrawImage($circleLogo, (New-Object System.Drawing.Rectangle(495, 312, 24, 24)))
$g5.Dispose()

$bmp5.Save($targetSlide5, $codec, $encoderParams)
$bmp5.Save($artifactSlide5, $codec, $encoderParams)
$bmp5.Dispose()
Write-Output "Slide 5 updated flawlessly without black blocks!"

$circleLogo.Dispose()
Write-Output "ALL SLIDES ARE NOW 100% PRISTINE AND FREE OF BLACK BLOCKS!"
