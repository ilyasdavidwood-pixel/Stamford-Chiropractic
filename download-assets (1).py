"""Download the three original Stamford assets as local PNGs. Run with internet access.
Requires Pillow: python -m pip install Pillow
"""
from pathlib import Path
from urllib.request import Request, urlopen
from io import BytesIO
from PIL import Image
assets = {
    'logo.png': 'https://stamfordchiropractic.co.uk/wp-content/uploads/2026/01/cropped-1-scaled-1.png',
    'stamford.png': 'https://stamfordchiropractic.co.uk/wp-content/uploads/2025/12/stamford-1024x682.jpeg',
    'vin.png': 'https://stamfordchiropractic.co.uk/wp-content/uploads/2025/12/VinImage-1024x729.jpeg',
}
folder = Path(__file__).resolve().parent / 'assets'
folder.mkdir(exist_ok=True)
failed = []
for filename, url in assets.items():
    try:
        request = Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urlopen(request, timeout=30) as response:
            image = Image.open(BytesIO(response.read()))
            image.load()
            image.convert('RGBA' if 'A' in image.getbands() or 'transparency' in image.info else 'RGB').save(folder / filename, optimize=True)
        print('Saved', filename)
    except Exception as exc:
        failed.append(filename)
        print('Could not download', filename, ':', exc, '\nOpen manually:', url)
if failed:
    raise SystemExit('Some images could not be downloaded. Save the original images manually and export as PNG with the names listed above.')
