from PIL import Image, ImageDraw, ImageFilter
import numpy as np

def overlay_logo(base_image_path, logo_path, output_path, position, size, perspective_points=None, opacity=255):
    base_img = Image.open(base_image_path).convert("RGBA")
    logo_img = Image.open(logo_path).convert("RGBA")
    
    # Resize logo
    logo_img = logo_img.resize(size, Image.Resampling.LANCZOS)
    
    # Apply opacity
    if opacity < 255:
        alpha = logo_img.split()[3]
        alpha = alpha.point(lambda p: p * opacity / 255)
        logo_img.putalpha(alpha)
    
    # Apply perspective transform if points provided
    if perspective_points:
        width, height = logo_img.size
        coeffs = find_coeffs(
            [(0, 0), (width, 0), (width, height), (0, height)],
            perspective_points
        )
        logo_img = logo_img.transform(base_img.size, Image.PERSPECTIVE, coeffs, Image.Resampling.BICUBIC)
        base_img.alpha_composite(logo_img)
    else:
        base_img.paste(logo_img, position, logo_img)
        
    base_img = base_img.convert("RGB")
    base_img.save(output_path, quality=95)
    print(f"Saved composite image to {output_path}")

def find_coeffs(pa, pb):
    matrix = []
    for p1, p2 in zip(pa, pb):
        matrix.append([p1[0], p1[1], 1, 0, 0, 0, -p2[0]*p1[0], -p2[0]*p1[1]])
        matrix.append([0, 0, 0, p1[0], p1[1], 1, -p2[1]*p1[0], -p2[1]*p1[1]])

    A = np.matrix(matrix, dtype=float)
    B = np.array(pb).reshape(8)

    res = np.dot(np.linalg.inv(A.T * A) * A.T, B)
    return np.array(res).reshape(8)

# 1. Hero Image (Container) - Adjusted perspective to be more centered and visible
overlay_logo(
    "/home/ubuntu/tam_logistic/base_hero.jpg",
    "/home/ubuntu/tam_logistic/logo_white.png",
    "/home/ubuntu/tam_logistic/client/public/images/hero-logistics.jpg",
    position=(0,0),
    size=(1000, 300),
    perspective_points=[(450, 420), (980, 380), (980, 680), (450, 780)],
    opacity=240
)

# 2. Freight Image (Truck) - Adjusted to be larger on the trailer
overlay_logo(
    "/home/ubuntu/tam_logistic/base_freight.jpg",
    "/home/ubuntu/tam_logistic/logo_blue.png",
    "/home/ubuntu/tam_logistic/client/public/images/service-freight.jpg",
    position=(0,0),
    size=(800, 240),
    perspective_points=[(320, 280), (900, 300), (900, 520), (320, 540)],
    opacity=230
)

# 3. Warehouse Image (Wall) - Larger and more prominent
overlay_logo(
    "/home/ubuntu/tam_logistic/base_warehouse.jpg",
    "/home/ubuntu/tam_logistic/logo_blue.png",
    "/home/ubuntu/tam_logistic/client/public/images/service-warehousing.jpg",
    position=(0,0),
    size=(900, 270),
    perspective_points=[(150, 250), (650, 250), (650, 550), (150, 850)],
    opacity=220
)
