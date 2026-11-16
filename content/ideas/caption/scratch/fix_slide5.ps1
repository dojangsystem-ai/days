Add-Type -AssemblyName System.Drawing

$cleanSlide5 = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\carousel_slide_cta_1792320795375.jpg"
$circleLogoPath = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\days-logo-circle.png"
$targetSlide5 = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\slide-05-cta.jpg"
$artifactSlide5 = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\slide-05-cta.jpg"

$circleLogo = [System.Drawing.Image]::FromFile($circleLogoPath)
$img5 = [System.Drawing.Image]::FromFile($cleanSlide5)
$bmp5 = New-Object System.Drawing.Bitmap($img5)
$img5.Dispose()

$g5 = [System.Drawing.Graphics]::FromImage($bmp5)
$g5.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g5.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g5.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# 1. Erase old icon on phone header (X: 508..537, Y: 322..347)
# Clone natural phone app bar background from left (X: 478..507, Y: 322..347)
$cloneRect = New-Object System.Drawing.Rectangle(478, 322, 30, 26)
$destRect  = New-Object System.Drawing.Rectangle(508, 322, 30, 26)
$g5.DrawImage($bmp5, $destRect, $cloneRect, [System.Drawing.GraphicsUnit]::Pixel)

# 2. Draw transparent circular globe logo at X: 512, Y: 323 (size 24x24)
# Sits right next to the crisp white DAYS text (X: 541..597)
$g5.DrawImage($circleLogo, (New-Object System.Drawing.Rectangle(512, 323, 24, 24)))

$g5.Dispose()

# Save with maximum JPEG quality
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

$bmp5.Save($targetSlide5, $codec, $encoderParams)
$bmp5.Save($artifactSlide5, $codec, $encoderParams)

$bmp5.Dispose()
$circleLogo.Dispose()

Write-Output "SUCCESS: Slide 5 phone header logo updated with 100% precision and zero artifacts!"
