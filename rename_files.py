import os

# Get all jpg files in current directory
files = [f for f in os.listdir('.') if f.lower().endswith('.jpg')]
files.sort() # Sort to have a predictable order

for i, filename in enumerate(files):
    new_name = f"book_img_{i+1:02d}.jpg"
    try:
        os.rename(filename, new_name)
        print(f"Renamed {filename} to {new_name}")
    except Exception as e:
        print(f"Error renaming {filename}: {e}")
