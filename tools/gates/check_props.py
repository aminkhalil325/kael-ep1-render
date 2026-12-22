#!/usr/bin/env python3
"""Gate 2: the Episode must pass each scene the props that scene's own standalone composition passes.

Scene 1 rendered a different, poorer performance inside the film than outside it, because the standalone
composition passed a cast table and the Episode did not. This gate reads every place a scene component is
mounted in the tree, takes the props the standalone mounts give it, and fails if the Episode gives fewer.
"""
import re, sys, pathlib

SRC = pathlib.Path('src')
episode = (SRC / 'episode' / 'Episode.tsx').read_text(encoding='utf-8')

# scene number -> the component the Episode mounts (from its BUILT table)
built = dict(re.findall(r'(\d+):\s*\{\s*comp:\s*(\w+)', episode))
if not built:
    print('GATE 2 FAILED: could not read the Episode BUILT table')
    sys.exit(1)

# props the Episode gives each component: <built.comp t=... frame=... /> plus any spread literal
ep_tail = episode[episode.index('{built ? ('):]
ep_spread = set()
for spread in re.findall(r'\.\.\.\(\{([^}]*)\}', ep_tail):
    ep_spread |= set(re.findall(r'(\w+):', spread))
ep_common = {'t', 'frame'}

# alias map: Root.tsx imports scene components under local names (VillageSceneB as VillageScene1)
aliases = {}
for f in sorted(SRC.rglob('*.tsx')):
    for block in re.findall(r'import\s*\{([^}]*)\}\s*from', f.read_text(encoding='utf-8')):
        for item in block.split(','):
            bits = item.split(' as ')
            if len(bits) == 2:
                aliases.setdefault(bits[0].strip(), set()).add(bits[1].strip())

fail, report = [], []
for n, comp in sorted(built.items()):
    standalone = {}
    origin = comp
    for o, locs in aliases.items():
        if comp in locs:
            origin = o
            break
    names = {comp, origin} | aliases.get(origin, set())
    for f in sorted(SRC.rglob('*.tsx')):
        text = f.read_text(encoding='utf-8')
        for nm in names:
          for m in re.finditer(r'<%s\b([^>]*?)/>' % nm, text, re.S):
            attrs = set(re.findall(r'\b(\w+)=\{', m.group(1)))
            head = text[:m.start()]
            seen = re.findall(r'^\s*(?:export )?const (\w+)\s*:\s*React\.FC', head, re.M)
            name = seen[-1] if seen else '?'
            standalone.setdefault(name, set()).update(attrs)
    need = set().union(*standalone.values()) if standalone else set()
    need -= ep_common
    have = ep_common | (ep_spread if n == '1' else set())
    missing = need - have
    report.append(f'scene {n} ({comp}): standalone {sorted(standalone)} pass {sorted(need) or "only t/frame"}; Episode passes {sorted(have)}')
    if missing:
        fail.append(f'scene {n} ({comp}): Episode does not pass {sorted(missing)}')
    if not standalone:
        fail.append(f'scene {n} ({comp}): no standalone mount found, so parity cannot be checked')
    if set(standalone) <= {'frame', '?'}:
        fail.append(f'scene {n} ({comp}): could not resolve which composition mounts it, so parity cannot be checked')

for r in report:
    print(r)
if fail:
    print('\nGATE 2 FAILED')
    for f in fail:
        print('  ' + f)
    sys.exit(1)
print('\nGATE 2 PASSED: the Episode passes every prop the standalone compositions pass')
