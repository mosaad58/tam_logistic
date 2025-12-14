from PIL import Image, ImageDraw, ImageFont
import os

def create_logo(text, output_path, width=800, height=200, bg_color=(255, 255, 255, 0), text_color=(255, 255, 255, 255)):
    # Create a transparent image
    img = Image.new('RGBA', (width, height), bg_color)
    draw = ImageDraw.Draw(img)
    
    # Load a font (using a default one if custom is not available, but trying to find a bold one)
    try:
        # Try to use a system font that looks professional
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 120)
    except IOError:
        font = ImageFont.load_default()
    
    # Calculate text size to center it
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    x = (width - text_width) / 2
    y = (height - text_height) / 2
    
    # Draw text
    draw.text((x, y), text, font=font, fill=text_color)
    
    # Save
    img.save(output_path)
    print(f"Logo saved to {output_path}")

# Create white text logo for dark backgrounds (containers)
create_logo("TAM LOGISTI", "/home/ubuntu/tam_logistic/logo_white.png", text_color=(255, 255, 255, 255))

# Create blue text logo for light backgrounds (white trucks)
create_logo("TAM LOGISTI", "/home/ubuntu/tam_logistic/logo_blue.png", text_color=(0, 51, 102, 255)) # Navy Blue
