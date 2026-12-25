"""Generate optimized, responsive web assets from the source masters.

Sources (never modified):
  assets-src/photos/*.jpg   Unsplash License photography (see CREDITS.md)
  assets-src/brand/*.png    Official AUS Foundation logo and icon mark

Outputs:
  public/images/photos/<name>-<width>.webp
  public/images/brand/...   logo + icon sizes
  public/favicon.ico, public/favicon-32.png, public/apple-touch-icon.png,
  public/icon-192.png, public/icon-512.png

Run with: npm run images
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC_PHOTOS = ROOT / "assets-src" / "photos"
SRC_BRAND = ROOT / "assets-src" / "brand"
OUT_PHOTOS = ROOT / "public" / "images" / "photos"
OUT_BRAND = ROOT / "public" / "images" / "brand"
PUBLIC = ROOT / "public"

PHOTO_WIDTHS = [480, 640, 800, 1200, 1600]

FULL = (0.0, 0.0, 1.0, 1.0)
# Crop boxes as fractions of the source (left, top, right, bottom), optionally
# paired with a different source file: "name": ("source", box). Most photos
# keep their full frame and are positioned with CSS object-position; only the
# ones shown in a fixed shape are cropped here.
PHOTOS = {
    "hero-volunteers": FULL,
    "hero-canada-day": FULL,  # social share image
    "hero-hands": (0.17, 0.0, 0.83, 1.0),  # 1:1 for the circular chip
    "action-sorting": FULL,
    "action-tent": FULL,
    "action-circle": FULL,
    "about-drawing": FULL,
    "community-parachute": FULL,
    "focus-learning": FULL,
    "focus-partners": FULL,
    "why-family": FULL,
    "belonging-play": FULL,
    "involve-cleanup": FULL,
    "together-family": FULL,
    "together-educator": FULL,
    "together-volunteers": FULL,
}


def crop_fraction(im, box):
    w, h = im.size
    l, t, r, b = box
    return im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))


def trim_alpha(im, threshold=8):
    """Trim fully transparent margins, ignoring near-invisible stray pixels."""
    alpha = im.getchannel("A").point(lambda a: 255 if a > threshold else 0)
    return im.crop(alpha.getbbox())


def resize_to_width(im, width):
    ratio = width / im.width
    return im.resize((width, round(im.height * ratio)), Image.LANCZOS)


def photos():
    OUT_PHOTOS.mkdir(parents=True, exist_ok=True)
    for name, spec in PHOTOS.items():
        source, box = spec if isinstance(spec[0], str) else (name, spec)
        src = Image.open(SRC_PHOTOS / f"{source}.jpg").convert("RGB")
        cropped = crop_fraction(src, box)
        for width in PHOTO_WIDTHS:
            if width > cropped.width:
                continue
            out = OUT_PHOTOS / f"{name}-{width}.webp"
            resize_to_width(cropped, width).save(out, "WEBP", quality=78, method=6)
            print(f"{out.relative_to(ROOT)}  {out.stat().st_size // 1024} KB")
        print(f"  {name}: {cropped.width}x{cropped.height}")


def square(im, pad_ratio=0.0, background=(0, 0, 0, 0)):
    side = round(max(im.size) * (1 + pad_ratio * 2))
    canvas = Image.new("RGBA", (side, side), background)
    canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2), im)
    return canvas


def brand():
    OUT_BRAND.mkdir(parents=True, exist_ok=True)

    logo = trim_alpha(Image.open(SRC_BRAND / "aus-foundation-logo.png").convert("RGBA"))
    print(f"logo trimmed: {logo.size}")
    for width in (240, 480, 720):
        resize_to_width(logo, width).save(OUT_BRAND / f"aus-foundation-logo-{width}.webp", "WEBP", quality=90, method=6)
    resize_to_width(logo, 720).save(OUT_BRAND / "aus-foundation-logo-720.png", optimize=True)

    mark = square(trim_alpha(Image.open(SRC_BRAND / "aus-foundation-icon.png").convert("RGBA")))
    print(f"icon mark squared: {mark.size}")
    for size in (160, 320):
        mark.resize((size, size), Image.LANCZOS).save(OUT_BRAND / f"aus-foundation-icon-{size}.webp", "WEBP", quality=90, method=6)

    # Favicons keep the transparent background of the supplied icon.
    mark.resize((32, 32), Image.LANCZOS).save(PUBLIC / "favicon-32.png", optimize=True)
    mark.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    for size in (192, 512):
        mark.resize((size, size), Image.LANCZOS).save(PUBLIC / f"icon-{size}.png", optimize=True)

    # iOS fills transparency with black, so the touch icon sits on white.
    touch = square(mark, pad_ratio=0.06, background=(255, 255, 255, 255))
    touch.resize((180, 180), Image.LANCZOS).convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)
    print("brand assets written")


if __name__ == "__main__":
    photos()
    brand()
