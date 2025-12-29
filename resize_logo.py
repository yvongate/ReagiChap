from PIL import Image
import os

# Ouvrir le logo Reagichap
logo_path = 'front_web/public/reagichap-logo.png'
output_dir = 'front_extension'

if os.path.exists(logo_path):
    img = Image.open(logo_path)

    # Créer les différentes tailles pour Chrome Extension
    sizes = [16, 48, 128]

    for size in sizes:
        resized = img.resize((size, size), Image.Resampling.LANCZOS)
        output_path = os.path.join(output_dir, f'icon{size}.png')
        resized.save(output_path, 'PNG')
        print(f'Cree: {output_path} ({size}x{size})')

    print('\nToutes les icones ont ete creees!')
else:
    print(f'Erreur: {logo_path} introuvable')
