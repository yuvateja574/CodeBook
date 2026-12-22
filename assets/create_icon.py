from PIL import Image, ImageDraw
from pathlib import Path

assets = Path("assets")
assets.mkdir(exist_ok=True)

S = 8

image = Image.new("RGBA", (120*S, 120*S))
draw = ImageDraw.Draw(image)

def points(values):
    return [(int(x*S), int(y*S)) for x, y in values]

# Gradient background
for y in range(120*S):
    t = y / (120*S)
    color = (
        int(49 + (17-49)*t),
        int(46 + (24-46)*t),
        int(129 + (39-129)*t),
        255
    )
    draw.line([(0,y),(120*S,y)], fill=color)

mask = Image.new("L", image.size, 0)
ImageDraw.Draw(mask).rounded_rectangle(
    (5*S,5*S,115*S,115*S),
    radius=24*S,
    fill=255
)

image.putalpha(mask)
draw = ImageDraw.Draw(image)

purple = "#a78bfa"
white = "#ffffff"

# Open book
book = [
    (60,37),(48,31),(35,29),(23,32),
    (23,85),(35,82),(48,85),(60,92),
    (72,85),(85,82),(97,85),(97,32),
    (85,29),(72,31),(60,37)
]

draw.line(
    points(book),
    fill=purple,
    width=4*S,
    joint="curve"
)

draw.line(
    points([(60,37),(60,92)]),
    fill=purple,
    width=3*S
)

# Coding brackets
draw.line(
    points([(43,48),(33,59),(43,70)]),
    fill=white,
    width=4*S,
    joint="curve"
)

draw.line(
    points([(77,48),(87,59),(77,70)]),
    fill=white,
    width=4*S,
    joint="curve"
)

image = image.resize(
    (512,512),
    Image.Resampling.LANCZOS
)

image.save(assets / "codebook.png")

image.save(
    assets / "codebook.ico",
    sizes=[
        (16,16),(24,24),(32,32),
        (48,48),(64,64),(128,128),(256,256)
    ]
)

print("CodeBook icons created successfully!")
