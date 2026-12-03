Add-Type -AssemblyName System.Drawing

$slide5Path = "c:\Users\susen\Documents\githublab\days\content\ideas\caption\assets\slide-05-cta.jpg"

$img = [System.Drawing.Image]::FromFile($slide5Path)
$bmp = New-Object System.Drawing.Bitmap($img)
$img.Dispose()

$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# 1. Erase old "+1 234 567 890" (X: 594..754, Y: 947..964)
# Clone clean background from X: 765..875, Y: 940..970 (stays well clear of green icon at X<=578 and header at Y<=935)
$patch1Src = New-Object System.Drawing.Rectangle(765, 940, 95, 31)
$patch1Dst = New-Object System.Drawing.Rectangle(588, 940, 95, 31)
$g.DrawImage($bmp, $patch1Dst, $patch1Src, [System.Drawing.GraphicsUnit]::Pixel)

$patch2Src = New-Object System.Drawing.Rectangle(765, 940, 95, 31)
$patch2Dst = New-Object System.Drawing.Rectangle(683, 940, 95, 31)
$g.DrawImage($bmp, $patch2Dst, $patch2Src, [System.Drawing.GraphicsUnit]::Pixel)

# 2. Draw new WhatsApp number "08159164543" aligned with "WHATSAPP DIRECT CHAT" (X=593, cap Y=947..964)
$font = New-Object System.Drawing.Font("Segoe UI", 24, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$brushText = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 240, 243, 246))
$sf = [System.Drawing.StringFormat]::GenericTypographic

# In Segoe UI 24px GenericTypographic, Y=941 places cap top around Y=947 and baseline around Y=964
$g.DrawString("08159164543", $font, $brushText, 593.0, 941.0, $sf)

$sf.Dispose()
$brushText.Dispose()
$font.Dispose()
$g.Dispose()

# Save with high-quality JPEG
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

$bmp.Save($slide5Path, $codec, $encoderParams)
$bmp.Dispose()

Write-Output "SUCCESS: Slide 5 WhatsApp number updated to 08159164543"
