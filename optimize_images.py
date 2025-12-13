from PIL import Image
import os

IMAGE_DIR = '/home/ubuntu/tam_logistic/client/public/images/'
MAX_WIDTH = 1920
QUALITY = 80

def optimize_images():
    for filename in os.listdir(IMAGE_DIR):
        if filename.lower().endswith(('.jpg', '.jpeg', '.png')):
            filepath = os.path.join(IMAGE_DIR, filename)
            try:
                with Image.open(filepath) as img:
                    # Convert to RGB if necessary (e.g. for PNGs with transparency)
                    if img.mode in ('RGBA', 'P'):
                        img = img.convert('RGB')
                    
                    # Resize if width exceeds MAX_WIDTH
                    if img.width > MAX_WIDTH:
                        ratio = MAX_WIDTH / img.width
                        new_height = int(img.height * ratio)
                        img = img.resize((MAX_WIDTH, new_height), Image.Resampling.LANCZOS)
                        print(f"Resized {filename} to {MAX_WIDTH}x{new_height}")
                    
                    # Save with optimization
                    img.save(filepath, 'JPEG', quality=QUALITY, optimize=True)
                    print(f"Optimized {filename}")
            except Exception as e:
                print(f"Error processing {filename}: {e}")

if __name__ == '__main__':
    optimize_images()
