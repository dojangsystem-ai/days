Add-Type -AssemblyName System.Drawing

$slide5Path = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\slide-05-cta.jpg"
$artifactSlide5 = "C:\Users\susen\.gemini\antigravity-ide\brain\d79580a5-790d-49a8-ae7b-818946cde97c\slide-05-cta.jpg"

$img = [System.Drawing.Image]::FromFile($slide5Path)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# 1. Erase old phone number "+1 234 567 890" (X: 576..860, Y: 942..964)
# Card background color is dark near-black: RGB(9, 13, 16)
$brushBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 9, 13, 16))
$g.FillRectangle($brushBg, 576, 942, 280, 24)
$brushBg.Dispose()

# 2. Draw new WhatsApp number "+62 815 9164 543"
$font = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$brushText = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 247, 250))

# X=578 aligns with WHATSAPP DIRECT CHAT header text
$g.DrawString("+62 815 9164 543", $font, $brushText, 578.0, 945.0)

$brushText.Dispose()
$font.Dispose()
$g.Dispose()

# Save with maximum quality JPEG
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

$bmp.Save($slide5Path, $codec, $encoderParams)
$bmp.Save($artifactSlide5, $codec, $encoderParams)
$bmp.Dispose()

Write-Output "SUCCESS: Slide 5 WhatsApp number updated to +62 815 9164 543!"
