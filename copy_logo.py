import shutil
import os

src = r"C:\Users\HP\.gemini\antigravity-ide\brain\00411044-8e89-4dbb-ae55-60cc28745cc0\media__1781240151574.jpg"
dst = r"c:\Users\HP\Desktop\editing web 2\1\logo.jpg"

try:
    shutil.copy(src, dst)
    print("Logo successfully copied to logo.jpg!")
except Exception as e:
    print(f"Error copying logo: {e}")
