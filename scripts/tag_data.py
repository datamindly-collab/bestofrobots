#!/usr/bin/env python3
"""Auto-tag BestOfRobots data with body-part and joint-layer ids.

Tags: fej torzs kar kez lab agy biztonsag (body parts, see data.anatomy)
      motor transmission screw bearings sensing electronics (joint layers, see data.joints)
Collections tagged: events, glossary, csemege, careers, courses, videos.
Existing tags are kept (manual tags win); keyword hits are added.
Run: python3 scripts/tag_data.py [data/bor-data.json]
"""
import json, re, sys

TAGKW = {
 'fej': ['camera', 'stereo vision', 'computer vision', 'lidar', 'head', 'face', 'facial'],
 'torzs': ['battery', 'batteries', 'torso', 'battery swap', 'power system'],
 'kar': ['arm', 'arms', 'manipulation', 'manipulator', 'shoulder', 'elbow', 'wrist'],
 'kez': ['hand', 'hands', 'dexterous', 'dexterity', 'gripper', 'grippers', 'finger', 'fingers', 'fingertip'],
 'lab': ['leg', 'legs', 'walking', 'locomotion', 'balance', 'knee', 'gait', 'biped', 'bipedal', 'ankle'],
 'agy': ['vla', 'foundation model', 'jetson', 'brain', 'ai model', 'world model', 'neural network',
         'reinforcement learning', 'robot learning', 'llm', 'gr00t', 'embodied ai', 'physical ai'],
 'biztonsag': ['safety', 'iso 10218', 'iso 13482', 'iso/ts 15066', 'functional safety', 'certification', 'certified'],
 'motor': ['frameless motor', 'torque motor', 'bldc', 'motor', 'motors', 'actuator', 'actuators', 'rare earth',
           'rare-earth', 'magnet', 'magnets'],
 'transmission': ['harmonic drive', 'strain wave', 'strain-wave', 'planetary gear', 'planetary gearbox', 'cycloidal',
                  'reducer', 'reducers', 'gearbox', 'gearboxes', 'quasi-direct', 'transmission'],
 'screw': ['roller screw', 'roller screws', 'planetary roller screw', 'linear actuator', 'linear actuators',
           'ball screw', 'ball screws'],
 'bearings': ['bearing', 'bearings', 'crossed roller', 'thin section', 'thin-section'],
 'sensing': ['encoder', 'encoders', 'torque sensor', 'torque sensors', 'force-torque', 'force torque', 'tactile',
             'force sensor', 'imu', 'e-skin', 'electronic skin'],
 'electronics': ['motor driver', 'motor drivers', 'servo drive', 'servo drives', 'gan', 'sic', 'ethercat', 'inverter',
                 'power electronics', 'chip', 'chips', 'semiconductor'],
}
FIELDS = {'events': ['title', 'summary'], 'glossary': ['term', 'short', 'long'], 'csemege': ['title', 'summary'],
          'careers': ['title', 'summary'], 'courses': ['title', 'desc'], 'videos': ['title', 'summary']}
RES = {t: re.compile(r'(?<![a-z0-9])(' + '|'.join(re.escape(k) for k in kws) + r')(?![a-z0-9])', re.I)
       for t, kws in TAGKW.items()}
ORDER = list(TAGKW)

def text(o, fields):
    parts = [str(o.get(f) or '') for f in fields]
    en = (o.get('tr') or {}).get('en') or {}
    parts += [str(en.get(f) or '') for f in fields]
    return ' '.join(parts)

def main(path):
    d = json.load(open(path, encoding='utf-8'))
    d.setdefault('videos', [])
    stats = {}
    for coll, fields in FIELDS.items():
        n = 0
        for o in d.get(coll) or []:
            tx = text(o, fields)
            auto = {t for t, r in RES.items() if r.search(tx)}
            tags = set(o.get('tags') or []) | auto
            tags = [t for t in ORDER if t in tags]
            if tags:
                o['tags'] = tags; n += 1
            elif 'tags' in o:
                del o['tags']
        stats[coll] = n
    json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    open(path, 'a').write('\n')
    print('tagged:', stats)

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'data/bor-data.json')
