from PIL import Image, ImageChops
import os,sys
A=Image.open(sys.argv[1]).convert('RGBA'); sx,sy=A.width/1536,A.height/1024
def row(d,y0,y1,items,cut=False):
    os.makedirs('public/assets/textures/'+d,exist_ok=True)
    for s in items.split():
        n,a,b=s.split(':'); im=A.crop((int(int(a)*sx),int(y0*sy),int(int(b)*sx),int(y1*sy)))
        if cut:
            r,g,bl,al=im.split(); m=ImageChops.darker(ImageChops.darker(r,g),bl)
            im.putalpha(m.point(lambda v:0 if v>236 else 255))
        im.save(f'public/assets/textures/{d}/{n}.png')
row('terrain',11,111,'grass:12:123 dirt:139:250 gravel:266:377 asphalt:393:504 concrete:520:631 sand:647:758 snow:774:885')
row('materials',11,111,'brick:902:1005 concrete_wall:1021:1132 rusty_metal:1149:1259 wood:1276:1386 metal_plate:1403:1525')
row('buildings',162,260,'building1:11:131 building2:148:266 building3:283:417 warehouse:433:542 house:559:674')
row('structures',160,262,'container:689:817 watchtower:843:950 radio_tower:975:1018 barrier:1031:1135 fence:1147:1260 rubble:1273:1395 vehicle:1408:1530',True)
row('props',310,388,'crate:9:91 barrel:145:201 pallet:232:366 concrete_block:382:473 pipe:490:630 tire:646:731 cable_reel:755:866 cone:887:960 barrier2:982:1098 sandbag:1116:1294 drum:1319:1397 rock:1416:1527',True)
row('vegetation',436,518,'tree1:15:111 tree2:137:225 bush:238:325 grass_patch:340:449 plant:468:540 plant2:550:620 rock1:634:724 rock2:754:862 debris:878:1055',True)
row('characters',560,648,'human_skin:11:123 face:144:252 hand:273:380')
row('clothing',560,648,'uniform1:400:499 uniform2:521:622 uniform3:643:746 vest_flat:771:873 clothing:1427:1525')
row('equipment',560,648,'vest:901:970 helmet1:1009:1095 helmet2:1117:1187 gloves:1196:1275 boots:1298:1385',True)
row('drone',795,870,'frame:9:125 motor:176:230 propeller:251:345 battery:371:460 camera:516:577 antenna:603:645 esc:667:742 flight_controller:769:861 wires:890:1050 strap:1086:1175',True)
row('ui',798,886,'hud:1199:1528')
row('decals',920,968,'warning:197:256 graffiti:430:492 target:682:740 skull:764:822 biohazard:915:968',True)
row('decals',920,968,'road_marking:281:334 stripes:349:411 star:505:573 arrow:600:658 chevron:982:1026',False)
row('skyboxes',915,975,'sky1:1115:1206 sky2:1218:1310 sky3:1324:1416 sky4:1431:1523')
