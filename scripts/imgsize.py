# Writes lib/imgsize.json: {"/evidence/x.jpg": [w, h]} so slides can reserve their shape before loading.
import json, os
from PIL import Image
root = os.path.join(os.path.dirname(__file__), '..', 'public')
out = {}
for d, _, fs in os.walk(os.path.join(root, 'evidence')):
    for f in fs:
        if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
            p = os.path.join(d, f)
            with Image.open(p) as im:
                out['/' + os.path.relpath(p, root)] = [im.width, im.height]
json.dump(dict(sorted(out.items())), open(os.path.join(root, '..', 'lib', 'imgsize.json'), 'w'), indent=0)
print(len(out))
