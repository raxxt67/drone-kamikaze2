# pakai: python3 tools/extract_soldier.py atlas_tentara.png   (foto wajah sengaja tidak diambil)
from PIL import Image,ImageChops
import os,sys
A=Image.open(sys.argv[1]).convert('RGBA');sx,sy=A.width/1536,A.height/1024
ITEMS='''hands/neck_skin 830 168 884 204
hands/hands_skin 1150 82 1192 124
head/head_back 764 10 950 212
hair/hair_black 990 40 1070 140
eyes/eyes_brown 1394 129 1433 167 a
uniforms/uniform_olive 52 236 160 412
uniforms/uniform_camo 250 236 356 412
uniforms/uniform_beige 442 236 548 412
uniforms/uniform_black 632 236 738 412
uniforms/uniform_camo2 820 236 928 412
uniforms/uniform_olive_fabric 70 340 140 395
uniforms/uniform_camo_fabric 268 340 338 395
uniforms/uniform_beige_fabric 460 340 530 395
uniforms/uniform_black_fabric 650 340 720 395
uniforms/uniform_camo2_fabric 840 340 910 395
tactical_vests/vest_olive 978 232 1160 440 a
tactical_vests/vest_tan 1174 232 1360 440 a
tactical_vests/vest_black 1376 230 1529 443 a
pants/pants_olive 28 560 70 640
pants/pants_camo 195 500 240 565
pants/pants_black 368 500 415 565
pants/pants_tan 542 560 590 640
pants/pants_dark 705 600 752 670
backpacks/backpack_olive 868 456 1012 676 a
backpacks/backpack_tan 1012 458 1138 678 a
backpacks/backpack_camo 1145 464 1280 656 a
pouches/pouch 1424 520 1486 578
helmets/helmet_olive 50 735 92 772
helmets/helmet_tan 180 735 215 765
helmets/helmet_camo 330 735 375 775
helmets/helmet_black 490 728 550 750
helmets/helmet_camo2 660 740 690 775
helmets/helmet_mixed 750 740 820 775
balaclavas/balaclava_black 895 790 945 828
balaclavas/neck_gaiter 1005 745 1065 815
gloves/gloves_black 1128 772 1168 806
gloves/gloves_camo 1205 775 1245 808
gloves/gloves_olive 1285 775 1320 810
boots/boots_black 92 885 132 935
boots/boots_tan 318 885 350 935
boots/boots_olive 522 890 560 945
knee_pads/knee_pad 1006 868 1078 972 a
belts/tactical_belt 1250 875 1340 896'''
for line in ITEMS.split('\n'):
    n,*v=line.split();x0,y0,x1,y1=map(int,v[:4])
    im=A.crop((int(x0*sx),int(y0*sy),int(x1*sx),int(y1*sy)))
    if len(v)>4:
        r,g,b,_=im.split();im.putalpha(ImageChops.darker(ImageChops.darker(r,g),b).point(lambda p:0 if p>236 else 255))
    f=f'public/assets/characters/soldier/textures/{n}.png';os.makedirs(os.path.dirname(f),exist_ok=True);im.save(f)
