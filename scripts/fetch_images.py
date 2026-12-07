import io, os, urllib.request
from PIL import Image

UA = {'User-Agent': 'ShowroomDemo/1.0 (demo site build)'}
IMAGES = {
    "a4-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2015_Audi_A4_B9_3.0_TDI_quattro_V6_200_kW_S_line_Tangorot_Vorderansicht.jpg/1280px-2015_Audi_A4_B9_3.0_TDI_quattro_V6_200_kW_S_line_Tangorot_Vorderansicht.jpg",
    "a4-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Audi_A4_S_line_Package_%28B9%29_front.JPG/1280px-Audi_A4_S_line_Package_%28B9%29_front.JPG",
    "a4-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/2015_Audi_A4_B9_3.0_TDI_quattro_V6_200_kW_S_line_Tangorot_Vorderansicht_%28cropped%29.jpg/1280px-2015_Audi_A4_B9_3.0_TDI_quattro_V6_200_kW_S_line_Tangorot_Vorderansicht_%28cropped%29.jpg",
    "bmw-320i-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/BMW_G20_330e_M_Sport_Black_Sapphire_Metallic_%281%29.jpg/1280px-BMW_G20_330e_M_Sport_Black_Sapphire_Metallic_%281%29.jpg",
    "bmw-320i-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/BMW_G20_330e_M_Sport_Black_Sapphire_Metallic_%2812%29.jpg/1280px-BMW_G20_330e_M_Sport_Black_Sapphire_Metallic_%2812%29.jpg",
    "bmw-320i-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/BMW_G20_330e_M_Sport_Black_Sapphire_Metallic_%282%29.jpg/1280px-BMW_G20_330e_M_Sport_Black_Sapphire_Metallic_%282%29.jpg",
    "c180-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mercedes-Benz_C_200_4MATIC_AVANTGARDE_%28W206%29_front.jpg/1280px-Mercedes-Benz_C_200_4MATIC_AVANTGARDE_%28W206%29_front.jpg",
    "c180-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Mercedes-Benz_C200_AVANTGARDE_%28W206%29_front.jpg/1280px-Mercedes-Benz_C200_AVANTGARDE_%28W206%29_front.jpg",
    "c180-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Mercedes-Benz_C200_4MATIC_AVANTGARDE_%28W206%29_front.jpg/1280px-Mercedes-Benz_C200_4MATIC_AVANTGARDE_%28W206%29_front.jpg",
    "corolla-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/TOYOTA_COROLLA_SEDAN_%28E210%29_China.jpg/1280px-TOYOTA_COROLLA_SEDAN_%28E210%29_China.jpg",
    "corolla-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/TOYOTA_COROLLA_SEDAN_%28E210%29_China_%287%29.jpg/1280px-TOYOTA_COROLLA_SEDAN_%28E210%29_China_%287%29.jpg",
    "corolla-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/TOYOTA_COROLLA_SEDAN_HYBRID_%28E210%29_China_%282%29.jpg/1280px-TOYOTA_COROLLA_SEDAN_HYBRID_%28E210%29_China_%282%29.jpg",
    "elantra-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/HYUNDAI_ELANTRA_CN7_China.jpg/1280px-HYUNDAI_ELANTRA_CN7_China.jpg",
    "elantra-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/2022_White_Hyundai_ELANTRA_%28CN7%29_GLX_1.5_MPi_China_001.jpg/1280px-2022_White_Hyundai_ELANTRA_%28CN7%29_GLX_1.5_MPi_China_001.jpg",
    "elantra-3": "https://upload.wikimedia.org/wikipedia/commons/f/f5/2020_Hyundai_Avante_%28Elantra%29_CN7.jpg",
    "glc-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Mercedes-Benz_GLC_220d_4MATIC_%28X254%29_front.jpg/1280px-Mercedes-Benz_GLC_220d_4MATIC_%28X254%29_front.jpg",
    "glc-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Mercedes-Benz_GLC_220_d_4MATIC_Core_%28X254%29_rear.jpg/1280px-Mercedes-Benz_GLC_220_d_4MATIC_Core_%28X254%29_rear.jpg",
    "glc-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Mercedes-Benz_GLC_220_d_4MATIC_Core_%28X254%29_front.jpg/1280px-Mercedes-Benz_GLC_220_d_4MATIC_Core_%28X254%29_front.jpg",
    "mgzs-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/MG_ZS_EV_Facelift_1X7A5867.jpg/1280px-MG_ZS_EV_Facelift_1X7A5867.jpg",
    "mgzs-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/MG_ZS_%28crossover%2C_second_generation%29_Automesse_Ludwigsburg_2025_DSC_2618.jpg/1280px-MG_ZS_%28crossover%2C_second_generation%29_Automesse_Ludwigsburg_2025_DSC_2618.jpg",
    "mgzs-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/MG_ZS_%28crossover%2C_second_generation%29_Automesse_Ludwigsburg_2025_DSC_2617.jpg/1280px-MG_ZS_%28crossover%2C_second_generation%29_Automesse_Ludwigsburg_2025_DSC_2617.jpg",
    "octavia-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Skoda_Octavia_IV_liftback.jpg/1280px-Skoda_Octavia_IV_liftback.jpg",
    "octavia-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Skoda_Octavia_IV_liftback_1.jpg/1280px-Skoda_Octavia_IV_liftback_1.jpg",
    "octavia-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Skoda_Octavia_IV_liftback_3.jpg/1280px-Skoda_Octavia_IV_liftback_3.jpg",
    "p2008-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2020_Peugeot_2008_GT-Line.jpg/1280px-2020_Peugeot_2008_GT-Line.jpg",
    "p2008-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Peugeot_2008_II_002.jpg/1280px-Peugeot_2008_II_002.jpg",
    "p2008-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Peugeot_2008_II_001.jpg/1280px-Peugeot_2008_II_001.jpg",
    "sportage-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/2023_Kia_Sportage_%28NQ5%29_in_White%2C_front_left.jpg/1280px-2023_Kia_Sportage_%28NQ5%29_in_White%2C_front_left.jpg",
    "sportage-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Kia_Sportage_%28NQ5%29_in_White%2C_front_left.jpg/1280px-Kia_Sportage_%28NQ5%29_in_White%2C_front_left.jpg",
    "sportage-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Kia_Sportage_Plug-in-Hybrid_%28NQ5%29_IAA_2021_1X7A0113.jpg/1280px-Kia_Sportage_Plug-in-Hybrid_%28NQ5%29_IAA_2021_1X7A0113.jpg",
    "sunny-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Nissan_Almera_N18_1.0_VL_Turbo_N-Sport_Gun_Metallic_01.jpg/1280px-Nissan_Almera_N18_1.0_VL_Turbo_N-Sport_Gun_Metallic_01.jpg",
    "sunny-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Nissan_Almera_N18_1.0_VL_Turbo_Gun_Metallic.jpg/1280px-Nissan_Almera_N18_1.0_VL_Turbo_Gun_Metallic.jpg",
    "sunny-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Nissan_Almera_N18_1.0_VL_Turbo_N-Sport_Gun_Metallic_02.jpg/1280px-Nissan_Almera_N18_1.0_VL_Turbo_N-Sport_Gun_Metallic_02.jpg",
    "tiggo8-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Chery_Tiggo_8_Pro%2C_front_20221028.jpg/1280px-Chery_Tiggo_8_Pro%2C_front_20221028.jpg",
    "tiggo8-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Moscow%2C_Sadovnicheskaya%2C_Chery_Tiggo_8pro_black_Sept_2025_02.jpg/1280px-Moscow%2C_Sadovnicheskaya%2C_Chery_Tiggo_8pro_black_Sept_2025_02.jpg",
    "tiggo8-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2023_Chery_Tiggo_8_Pro%2C_Pakuwon_Mall%2C_West_Surabaya.jpg/1280px-2023_Chery_Tiggo_8_Pro%2C_Pakuwon_Mall%2C_West_Surabaya.jpg",
    "tucson-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Hyundai_Tucson_%28NX4%2C_South_Korea%29_front_view.png/1280px-Hyundai_Tucson_%28NX4%2C_South_Korea%29_front_view.png",
    "tucson-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Hyundai_Tucson_%28NX4%2C_South_Korea%29_front_view.png/1280px-Hyundai_Tucson_%28NX4%2C_South_Korea%29_front_view.png",
    "tucson-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/2025_Hyundai_Tucson_XRT_%28United_States%29_front_view.jpg/1280px-2025_Hyundai_Tucson_XRT_%28United_States%29_front_view.jpg",
    "x1-1": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/BMW_U11_1X7A6826.jpg/1280px-BMW_U11_1X7A6826.jpg",
    "x1-2": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/BMW_U11_1X7A7235.jpg/1280px-BMW_U11_1X7A7235.jpg",
    "x1-3": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/BMW_U11_1X7A6760.jpg/1280px-BMW_U11_1X7A6760.jpg",
}

os.makedirs("assets/img/cars", exist_ok=True)

def load(url):
    req = urllib.request.Request(url, headers=UA)
    return Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=90).read())).convert("RGB")

def crop(im, ratio, top_frac=0.42):
    w, h = im.size
    if w / h > ratio:
        nw = int(h * ratio)
        return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    nh = int(w / ratio)
    top = int((h - nh) * top_frac)
    return im.crop((0, top, w, top + nh))

for key, url in IMAGES.items():
    im = crop(load(url), 4 / 3)
    im.resize((1200, 900), Image.LANCZOS).save("assets/img/cars/" + key + ".webp", "WEBP", quality=78, method=5)
    print("ok", key)

def derive(src, ratio, out, size, top_frac):
    im = crop(Image.open(src).convert("RGB"), ratio, top_frac)
    im.resize(size, Image.LANCZOS).save(out, "WEBP", quality=82, method=5)

derive("assets/img/cars/x1-1.webp", 2.9, "assets/img/hero-wide.webp", (1800, 620), 0.42)
derive("assets/img/cars/x1-1.webp", 0.8, "assets/img/hero-mobile.webp", (900, 1125), 0.35)
derive("assets/img/cars/tiggo8-1.webp", 1.5, "assets/img/showroom.webp", (1200, 800), 0.30)
print("done")
