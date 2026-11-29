Bahamut Cat sprite folder
=========================

Copy this folder into the BattleCats repository at Cats/Bahamut-Cat/.

Sprite groups:
- moving/: 5 walk frames plus the shared final-idle transition pose at the start
- idle/: 5 idle frames plus the shared first-walk transition pose at the end
- The shared poses are referenced by both animation lists; the PNGs are not duplicated.
- attack/: Attack 1 through Attack 7, in page order and left-to-right / top-to-bottom
- damaged/: Hurt frame from page 11
- slot.png and UpgradeSlot.png: UI art from page 1

Counts:
- 5 unique walk PNGs + 5 unique idle PNGs; 2 boundary frames are shared between cycles
- 21 attack PNGs
- 1 hurt PNG
- 20 FPS for all Bahamut animations because the full set exceeds 20 unique sprites; 21-frame attack sequence (1.05 seconds at 20 FPS)
- Bahamut upgrade XP total: 500,000 XP to Level 20
- Level 20 target: 30,000 HP and 30,000 damage
