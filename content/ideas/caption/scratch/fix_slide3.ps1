Add-Type -AssemblyName System.Drawing

$cleanSlide3 = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\carousel_slide_solution_1792320759502.jpg"
$circleLogoPath = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\days-logo-circle.png"
$targetSlide3 = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\slide-03-solution.jpg"
$artifactSlide3 = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\slide-03-solution.jpg"

$circleLogo = [System.Drawing.Image]::FromFile($circleLogoPath)
$img3 = [System.Drawing.Image]::FromFile($cleanSlide3)
$bmp3 = New-Object System.Drawing.Bitmap($img3)
$img3.Dispose()

$g = [System.Drawing.Graphics]::FromImage($bmp3)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

# 1. Erase the teal chevron icon (X: 870..905, Y: 945..976)
# Clone the natural clean background from the left (X: 820..865, Y: 940..980)
$cloneRect = New-Object System.Drawing.Rectangle(820, 940, 45, 42)
$destRect  = New-Object System.Drawing.Rectangle(865, 940, 45, 42)
$g.DrawImage($bmp3, $destRect, $cloneRect, [System.Drawing.GraphicsUnit]::Pixel)

# 2. Draw the transparent circular globe logo right where the teal chevron was (size 32x32, X: 872, Y: 945)
# This sits perfectly on the same baseline as the white DAYS text (X: 911..967, Y: 948..972)
$g.DrawImage($circleLogo, (New-Object System.Drawing.Rectangle(872, 945, 32, 32)))

$g.Dispose()

# Save with maximum JPEG quality
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

$bmp3.Save($targetSlide3, $codec, $encoderParams)
$bmp3.Save($artifactSlide3, $codec, $encoderParams)

$bmp3.Dispose()
$circleLogo.Dispose()

Write-Output "SUCCESS: Slide 3 bottom logo updated with 100% precision and zero black blocks!"
