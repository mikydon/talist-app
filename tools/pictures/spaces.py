"""The spaces around the case pictures: what you see when you look to the side, up or down.
One function per case. It builds the scene from scenes.py and adds the rest of the room or street.
Nothing here may contradict the case or give its answer away."""
import bpy, math, random
from kit import *
import scenes
from houses import cityhouse
from scenes import candle, wall, frame

def facing(objs, x, y, z, side): return group(objs, (x, y, z), {'back': 0, 'left': 90, 'right': -90, 'front': 180}[side]) # built facing -y, then turned to hang on that wall
def door(x, y, side, c='#5d6f63', w=.9, h=2.05, fr='#39463f', hinge=1, plate=True):
    """A plain solid door: 90 cm wide, the handle 1.02 m above the floor."""
    with grab() as G:
        box(0, -.012, 0, w, .045, h, c, .006); [box(sx * (w / 2 + .045), -.02, 0, .09, .07, h, fr, .012) for sx in (-1, 1)]; box(0, -.0205, h, w + .181, .071, .09, fr, .012)
        k = hinge * (w / 2 - .085); m = mat('#b9c0bd', .3, .8); box(k, -.042, .92, .045, .012, .22, m, .004); cyl(k, -.065, 1.02, .011, .05, m, 8, rot=(90, 0, 0)); box(k - hinge * .055, -.092, 1.035, .135, .02, .022, m, .006)
        [box(-hinge * (w / 2 + .004), -.040, z, .016, .02, .1, m) for z in (.22, 1.0, 1.75)]
        if plate: box(0, -.036, 0, w, .012, .16, m)
    return facing(G.objs, x, y, 0, side)
def ceiling(x0, x1, y0, y1, z, c='#dfe2da', step=.6, panels=(), on=0): # suspended ceiling: 60 cm tiles in a thin grid
    box((x0 + x1) / 2, (y0 + y1) / 2, z, x1 - x0, y1 - y0, .05, c); g = '#c3c8c0'
    for i in range(1, int((x1 - x0) / step) + 1): box(x0 + i * step, (y0 + y1) / 2, z - .006, .024, y1 - y0, .008, g)
    for i in range(1, int((y1 - y0) / step) + 1): box((x0 + x1) / 2, y0 + i * step, z - .0075, x1 - x0, .024, .008, g)
    for i, j in panels: box(x0 + (i + .5) * step, y0 + (j + .5) * step, z - .010, step - .05, step - .05, .01, mat('#f4f3ea', .5, emit=on) if on else '#f1f1ea')
def clock(x, y, z, side, hour, minute, r=.15, rim='#2b3638', face='#f2efe4'):
    with grab() as G:
        cyl(0, -.02, -r, r, .04, rim, 24, rot=(90, 0, 0)).location = (0, -.02, 0); o = cyl(0, 0, 0, r * .9, .01, face, 24, rot=(90, 0, 0)); o.location = (0, -.043, 0)
        for i in range(12): a = math.radians(30 * i); box(r * .76 * math.sin(a), -.050, r * .76 * math.cos(a) - .012, .008, .003, .024, rim, rot=None)
        for a, l, w in ((30 * hour + minute / 2, .5, .014), (6 * minute, .74, .009)):
            t = math.radians(a); d = (math.sin(t), math.cos(t)); n = (d[1], -d[0]); raw([(d[0] * q * r + n[0] * s * w / 2, -.053, d[1] * q * r + n[1] * s * w / 2) for q, s in ((-.12, -1), (-.12, 1), (l, 1), (l, -1))], [(0, 1, 2, 3)], rim)
        cyl(0, 0, 0, .012, .008, rim, 10, rot=(90, 0, 0)).location = (0, -.055, 0)
    return facing(G.objs, x, y, z, side)
def switch(x, y, side, z=1.1):
    with grab() as G: box(0, -.006, 0, .085, .012, .085, '#e9e7dc', .003); box(0, -.014, .018, .045, .008, .05, '#f6f4ea', .003)
    return facing(G.objs, x, y, z, side)
def socket(x, y, side, z=.3):
    with grab() as G: box(0, -.006, 0, .085, .012, .085, '#e9e7dc', .003); cyl(0, 0, 0, .028, .004, '#c9c7bc', 14, rot=(90, 0, 0)).location = (0, -.013, .043)
    return facing(G.objs, x, y, z, side)
def camera(x, y, z, look, c='#e6e6de'): # security camera under the ceiling, 12 cm across
    cyl(x, y, z - .02, .055, .02, c, 16); cyl(x, y, z - .055, .045, .036, c, 16); ico(x, y, z - .062, .042, mat('#11181a', .1, spec=1), (1, 1, .85), 2, 0)
def bin_(x, y, c='#3b4a47'): lathe([(.10, 0), (.125, .30), (.118, .30), (.095, .012), (0, .012)], c, (x, y, 0), 12)

def nervous_witness():
    """Interview room as the training firm Reid describes it: small, calm colours, no window, a solid door that does not look like a cell,
    the clock behind the person questioned, a third chair for an observer. The camera sees the whole person."""
    ex = scenes.nervous_witness(); L, R, N, S, H = -2.1, 2.3, 1.7, -2.6, 2.7
    for x, s in ((L, -1), (R, 1)): box(x + s * .05, (N + S) / 2, 0, .1, N - S, H, '#83a093'); box(x - s * .02, (N + S) / 2, 0, .04, N - S, 1.1, '#5f8173'); box(x - s * .03, (N + S) / 2, 0, .05, N - S, .09, '#39463f'); box(x - s * .025, (N + S) / 2, 1.1, .045, N - S, .025, '#4d6b5f')
    box(0, S - .05, 0, 6, .1, H, '#83a093'); box(0, 1.625, 0, 6, .03, .09, '#39463f'); box(0, 1.632, 1.1, 6, .035, .025, '#4d6b5f'); ceiling(L, R, S, N, H, panels=((1, 2), (5, 2), (1, 5), (5, 5)))
    door(L + .04, -.55, 'left', hinge=-1); switch(L, .22, 'left', 1.24); socket(L + .04, 1.1, 'left')
    # soft panels that swallow the echo
    for i, c in enumerate(('#3f6a5a', '#4b7a68', '#3f6a5a')):
        with grab() as G: box(0, -.025, 0, .78, .05, 1.0, c, .018)
        facing(G.objs, R, .95 - i * .84, 1.32, 'right')
    clock(1.62, 1.7, 2.12, 'back', 10, 20)
    with grab() as G: # the chair for an observer, like the other two
        box(0, 0, .44, .44, .42, .04, '#3f5a52', .012); box(0, .22, .62, .44, .035, .36, '#3f5a52', .012); [tube([(sx * .19, .22, .96), (sx * .19, .21, .44), (sx * .21, .25, 0)], .012, '#2b3634') or tube([(sx * .19, -.18, .45), (sx * .21, -.21, 0)], .012, '#2b3634') for sx in (-1, 1)]
    group(G.objs, (1.86, -.35, 0), -78)
    with grab() as G: # small table with water
        box(0, 0, .56, .5, .42, .03, '#a8a99f', .008); [box(sx * .21, sy * .17, 0, .035, .035, .56, '#3a4543') for sx in (-1, 1) for sy in (-1, 1)]
        lathe([(.05, 0), (.06, .05), (.055, .17), (.038, .22), (.043, .235)], mat('#cfe6e4', .05, alpha=.32, spec=1), (-.08, .04, .59), 14); lathe([(.046, .004), (.055, .05), (.053, .13), (0, .13)], mat('#bfe0e0', .05, alpha=.5, spec=1), (-.08, .04, .59), 14)
        for i in range(3): lathe([(.026, 0), (.035, .085), (.032, .085), (.023, .006), (0, .006)], '#ece7d8', (.12, -.02, .59 + i * .012), 12)
        box(.13, .11, .59, .11, .11, .04, '#efe8d6', .006)
    group(G.objs, (1.95, .55, 0), -90); bin_(1.98, 1.25); camera(-1.82, 1.42, H, 0)
    with grab() as G: box(0, -.012, 0, .085, .024, .12, '#e9e7dc', .006); box(0, -.026, .065, .055, .004, .03, mat('#9fc7b4', .4, emit=.5))
    facing(G.objs, L, -1.35, 1.45, 'left'); area((.1, -1.0, 2.6), (.1, -1.0, 0), 2.2, 24, '#e6ebe4'); area((0, -.3, .9), (0, -.3, 2.7), 2.0, 4, '#ffe9c8')
    return ex

def cloud(x, y, z, s, seed, c=('#cdd7d9', '#c3ced2', '#d6dedf')): # flat underneath, heaped on top
    r = random.Random(seed)
    for i in range(6): t = (i - 2.5) / 2.5; ico(x + t * s * 1.5, y + r.uniform(-.3, .3) * s, z + r.uniform(0, .16) * s, s * (.62 - .28 * abs(t)) * r.uniform(.85, 1.15), c[i % 3], (1.25, 1, .55), 1, .08, seed * 7 + i)
def lamp_post(x, y, h=6.5, rz=0, c='#59676a', two=False):
    with grab() as G:
        cyl(0, 0, 0, .10, .5, c, 8); cyl(0, 0, .5, .065, h - .5, c, 8, .045)
        for s in ((-1, 1) if two else (1,)): tube([(0, 0, h - .05), (s * .5, 0, h + .16), (s * 1.1, 0, h + .2)], .032, c); box(s * 1.35, 0, h + .16, .6, .22, .09, '#46545a', .02); box(s * 1.38, 0, h + .148, .44, .16, .012, '#e9ecdf')
    return group(G.objs, (x, y, 0), rz)
def car(name, x, y, rz, l, paint): return scenes.rear(model('veh', name, x, y, 0, rz, l=l, col=paint), name)

def dry_rectangle():
    """You stand at a first-floor window above the car park. It has stopped raining, so all the tarmac is wet, and there is only one dry bay.
    Seen on polyhaven.com: urban_street_01, beach_parking."""
    ex = scenes.dry_rectangle(); wet = [mat(c, .16, spec=.6) for c in ('#2b3438', '#2f393d', '#283135')]; line = mat('#dfe4dd', .4)
    ground(-29, -14, -8.9, 3.0, 1.3, wet, jit=.28, seed=5); ground(14, 27, -8.9, 3.0, 1.3, wet, jit=.28, seed=6); ground(-14, 14, -8.9, -8, .9, wet, jit=.2, seed=7); box(0, -9.0, -.12, 90, .2, .135, '#9aa39f', .02)
    for x in (9.45, 12.15, 14.85, 17.55, -9.45, -12.15, -14.85, -17.55): box(x, 0, .001, .11, 5.2, .006, line)
    for x in (-21, 21): box(x, 3.05, 0, 14, .22, .14, '#9aa39f', .02); hedge(x - .3 * (x > 0), 4.1, .05, 13.4, 1.1, 1.0, int(x))
    car('Sedan', -8.15, .1, 0, 4.6, {'body grey': '#3f6a5a'}); car('Hatchback', -13.5, .2, 180, 4.1, {'body dark yellow': '#e4e5de'}); car('SUV', 10.8, .1, 180, 4.6, {'body dark purple': '#3d5f7d'}); car('Hatchback', 16.2, .1, 0, 4.1, {'body dark yellow': '#8d3a30'})
    for x, y, a in ((-9.5, -5.2, 1.5), (-15.5, -3.4, 1.2), (9.8, -5.4, 1.6), (15.6, -4.2, 1.1), (-2.6, -7.4, 1.2), (5.2, -7.6, .8), (-21, -6, 1.3), (20.6, -6.4, 1.2)): poly([(a * math.cos(i * math.pi / 5) * (1 + .2 * math.sin(i * 2.3 + x)), a * .5 * math.sin(i * math.pi / 5) * (1 + .2 * math.cos(i * 3.1 + x))) for i in range(10)], .003, mat('#9db4bc', .03, spec=1), (x, y, .005))
    poly([(-.09, -1.1), (.09, -1.1), (.09, .3), (.26, .3), (0, 1.0), (-.26, .3), (-.09, .3)], .004, line, (-7.6, -5.0, .004), (0, 0, 90)); poly([(-.09, -1.1), (.09, -1.1), (.09, .3), (.26, .3), (0, 1.0), (-.26, .3), (-.09, .3)], .004, line, (8.2, -6.6, .004), (0, 0, -90))
    # pavement under the window, a bench, a tree, the pay machine and a bin
    ground(-45, 45, -13, -9.1, 1.2, [mat(c, .3, spec=.5) for c in ('#7d8580', '#767e7a', '#848c86')], lambda x, y: .015, 0, 8)
    with grab() as G: box(0, 0, 0, .46, .34, 1.62, '#2f7a63', .02); box(0, -.175, 1.16, .30, .012, .18, mat('#12201c', .2, spec=1)); box(.0, -.176, .92, .3, .012, .14, '#e6e2d3'); box(.10, -.182, .60, .1, .012, .16, '#1d2a28'); box(0, 0, 1.62, .52, .40, .05, '#24443a', .01); cyl(0, 0, 1.67, .025, .5, '#59676a', 8); box(0, 0, 2.1, .46, .04, .46, '#2b5c9e', .02); text('P', 0, -.024, 2.33, .40, '#f2f4ee')
    group(G.objs, (-6.4, -9.7, .02), 180 - 20); lathe([(.20, 0), (.24, .8), (.26, .8), (.26, .86), (.12, .95), (0, .95)], '#2f5548', (8.4, -9.8, .02), 10)
    for x in (-12.5, 11.4): lamp_post(x, -9.6, rz=90); 
    for x, s in ((-20, 41), (19.5, 42)): tree(x, -9.9, 0, 5.2, s)
    # a street on both sides with old town houses, one after another
    asph = [mat(c, .2, spec=.55) for c in ('#363f43', '#3a4448', '#323b3f')]; ground(-45, 45, -46, -13, 3, asph, lambda x, y: -.05, seed=9)
    for s in (-1, 1): ground(s * 36 - 7 if s < 0 else 29, -29 if s < 0 else 43, -9, 60, 2, asph, lambda x, y: -.02, seed=11 + s); box(s * 28, 24, -.05, 2.4, 66, .09, '#8b938d'); [box(s * 36, y, -.015, .12, 2.2, .006, line) for y in range(-6, 50, 5)]; ground(s * 46 - 3, s * 46 + 3, -9, 60, 2, '#8b938d', lambda x, y: .06, 0)
    P = [('brick', '#9a5640', 3, ('BAKERY', '#7d3b2c')), ('plaster', '#d9c9a2', 4, None), ('plaster', '#c4cfc4', 3, ('FLOWERS', '#2f5d4c')), ('brick', '#a7604a', 4, None), ('plaster', '#d8b9a0', 3, None), ('plaster', '#cfd3c8', 4, ('BOOKS', '#35506a'))]
    for s in (-1, 1):
        for k in range(6): st, c, f, shop = P[(k + (2 if s > 0 else 0)) % 6]; cityhouse(s * 44, -4 + k * 9.6, .06, -90 if s > 0 else 90, 9.4, 9, f, st, c, seed=70 + k + 10 * s, shop=shop, lit=.12)
        for y in (6, 25, 44): lamp_post(s * 28, y, 6.5, 0 if s > 0 else 180)
        for i, y in enumerate((8, 15, 22, 31)): tree(s * (23.6 + i % 2), y, 0, (4.4, 5.2, 4.0, 5.0)[i], 50 + i + 10 * s)
        ground(s * 22 if s > 0 else -27, 27 if s > 0 else -22, 3.2, 40, 1.6, ['#7ba65e', '#6f9a55', '#86ae68'], lambda x, y: .03, seed=12 + s)
    car('Van', -37.8, 14, 180, 5.0, {'body dark blue': '#c98a2b'}); car('Sedan', 34.2, 9, 0, 4.6, {'body grey': '#e4e5de'}); car('Hatchback', -34.0, 30, 0, 4.1, {'body dark yellow': '#7f97a3'})
    for x, y, h, s in ((-13, 22, 5.4, 21), (-18, 15, 4.6, 22), (13.5, 21, 5, 23), (17.5, 14, 4.4, 24), (2, 25, 5.6, 25), (-5, 28, 6, 26), (9, 28, 5.4, 27)): tree(x, y, 0, h, s)
    # behind the park: the lawn goes on to a cross street with a row of houses, and there is land as far as the horizon
    ground(-27, 27, 22, 58, 1.8, ['#7ba65e', '#6f9a55', '#86ae68'], lambda x, y: -.03, seed=15); box(0, 59.2, -.05, 58.4, 2.4, .10, '#8b938d')
    ground(-75, 75, 60.4, 68.4, 2, asph, lambda x, y: -.03, seed=16); box(0, 69.6, -.05, 150, 2.4, .11, '#8b938d'); [box(-60 + i * 5, 64.4, -.02, 2.2, .12, .006, line) for i in range(25)]
    for k in range(13): st, c, f, shop = P[(k * 5 + 3) % 6]; cityhouse(-57 + k * 9.5, 70.8, .06, 0, 9.4, 9, f, st, c, seed=130 + k, shop=shop, lit=.12)
    for i, (x, y) in enumerate(((-21, 40), (-14, 47), (-7.5, 38), (-1, 49), (6, 41), (12, 50), (19, 43), (23, 52), (-24, 53))): tree(x, y, -.03, 4.6 + i % 3 * .6, 70 + i)
    for x in (-18, 0, 18): lamp_post(x, 59.2, 6.5, 90)
    poly([(-420, -120), (420, -120), (420, 620), (-420, 620)], .01, '#74806f', (0, 0, -.35))
    # the wall you look out of
    B = [('plaster', '#d9c9a2', 3), ('brick', '#9a5640', 4), ('plaster', '#c4cfc4', 4)]
    for s in (-1, 1):
        for k in range(3): cityhouse(s * (9.5 + k * 10), -12.6, 0, 180, 9.8, 9, B[k][2], B[k][0], B[k][1], seed=90 + k + 5 * s, shop=(('CAFÉ', '#2f5d4c'), None, ('SHOES', '#7d3b2c'))[k], lit=.15)
    for x, y, z, s, q in ((-52, 60, 34, 13, 1), (-14, 95, 44, 17, 2), (30, 88, 36, 14, 3), (66, 50, 42, 15, 4), (-85, 14, 40, 14, 5), (90, 2, 46, 16, 6), (4, 62, 62, 10, 7), (-40, 30, 64, 9, 8)): cloud(x, y, z, s, q)
    return ex

def star(r, k=.45, n=5): return [((r if i % 2 == 0 else r * k) * math.sin(math.pi * i / n), (r if i % 2 == 0 else r * k) * math.cos(math.pi * i / n)) for i in range(2 * n)]
def the_reading():
    """The rest of the striped tent. You stand behind the friend's shoulder; on your left the flap is tied back and the fair goes on in the evening."""
    ex = scenes.the_reading(); A, C = '#2d6654', '#cfc3a4'; top = 2.25; n = 22; gold = mat('#d8a93f', .35, .6); dark = '#6b4a30'
    def at(i): a = math.pi * (-.08 + 1.16 * i / n); return (2.5 * math.cos(a), .2 + 1.875 * math.sin(a))
    ridge = lambda y: (0, max(-2.9, min(.4, y)), 3.9)
    for s, start in ((1, at(0)), (-1, at(n))): # the two long sides and the round back of the tent
        P = [start] + [(s * x, y) for x, y in ((2.52, -.65), (2.58, -1.0), (2.62, -1.4), (2.64, -1.8), (2.64, -2.2), (2.62, -2.6), (2.58, -3.0), (2.45, -3.4), (2.2, -3.8), (1.8, -4.1), (1.3, -4.35), (.7, -4.5), (0, -4.55))]
        for i in range(len(P) - 1):
            p, q = P[i], P[i + 1]; c = A if i % 2 else C; opening = s < 0 and 2 <= i <= 4
            if not opening: raw([(*p, 0), (*q, 0), (*q, top), (*p, top)], [(0, 1, 2, 3)], c)
            raw([(*p, top), (*q, top), ridge(q[1]), ridge(p[1]) if i else (0, .4, 3.9)], [(0, 1, 2, 3)], c) if ridge(q[1]) != ridge(p[1]) else raw([(*p, top), (*q, top), ridge(p[1])], [(0, 1, 2)], c)
            k = .985; m = ((p[0] + q[0]) / 2 * k, (p[1] + q[1]) / 2); raw([(p[0] * k, p[1], 2.27), (q[0] * k, q[1], 2.27), (m[0], m[1], 2.05)], [(0, 1, 2)], '#d8a93f')
            if i % 2 == 0 and i < 11: ico(m[0] * .975, m[1], 2.12, .035, mat('#ffd88a', emit=5), sub=0, jit=0)
    # the flap: a heavy cloth gathered and tied to the post on each side
    for y, d in ((-1.0, -1), (-2.20, 1)):
        cyl(-2.60, y, 0, .035, top, dark, 8)
        for j in range(5): w = .055 * j; raw([(-2.56 + .03 * (j % 2), y + d * -w * 1.5, 2.22), (-2.56 + .03 * ((j + 1) % 2), y + d * -(w + .055) * 1.5, 2.22), (-2.55 + .03 * ((j + 1) % 2), y + d * -(w + .055) * .35, 1.12), (-2.55 + .03 * (j % 2), y + d * -w * .35, 1.12)], [(0, 1, 2, 3)], '#2d6654' if j % 2 else '#27594a'); raw([(-2.55 + .03 * (j % 2), y + d * -w * .35, 1.12), (-2.55 + .03 * ((j + 1) % 2), y + d * -(w + .055) * .35, 1.12), (-2.55 + .04 * ((j + 1) % 2), y + d * -(w + .055) * .9, .03), (-2.55 + .04 * (j % 2), y + d * -w * .9, .03)], [(0, 1, 2, 3)], '#2d6654' if j % 2 else '#27594a')
        box(-2.535, y - d * .05, 1.09, .06, .16, .06, '#d8a93f', .01)
    ground(-3, 3, -4.7, -2, .6, ['#5d6b48', '#667550', '#556242'], seed=4)
    for y in (.4, -2.9): cyl(0, y, 0, .045, 3.86, dark, 10) if y < 0 else None
    # carpet, a chest, a shelf with bottles and cards, a coat stand, hanging stars
    poly([(1.25 * math.cos(2 * math.pi * i / 24), 1.05 * math.sin(2 * math.pi * i / 24)) for i in range(24)], .012, '#7b2f4a', (0, 0, .03)); poly([(1.1 * math.cos(2 * math.pi * i / 24), .92 * math.sin(2 * math.pi * i / 24)) for i in range(24)], .004, '#c79a45', (0, 0, .043)); poly([(1.04 * math.cos(2 * math.pi * i / 24), .87 * math.sin(2 * math.pi * i / 24)) for i in range(24)], .004, '#5a2340', (0, 0, .048))
    with grab() as G:
        box(0, 0, 0, .95, .52, .42, '#5b3a24', .02); o = lathe([(.26, -.475), (.26, .475)], '#6b4630', (0, 0, .42), 14, (0, 90, 0)); [box(x, 0, .0, .05, .535, .43, gold, .005) for x in (-.33, .33)]; box(0, -.27, .30, .11, .02, .14, gold, .01)
    group(G.objs, (2.05, -1.75, .02), -82)
    with grab() as G: # folding shelf
        for x in (-.5, .5): box(x, 0, 0, .04, .3, 1.25, dark, .005)
        for z in (.12, .52, .92, 1.22): box(0, 0, z, 1.0, .3, .03, dark, .004)
        r = random.Random(3); B_ = ('#3f8a70', '#7b2f4a', '#3f5f8a', '#c79a45', '#5a4a7a')
        for z in (.15, .55): 
            x = -.42
            while x < .42: w = r.uniform(.035, .055); h = r.uniform(.12, .24); lathe([(w, 0), (w, h * .6), (w * .4, h * .75), (w * .4, h)], mat(B_[r.randrange(5)], .12, alpha=.8, spec=.8), (x, r.uniform(-.05, .05), z), 9); cyl(x, 0, z + h, w * .42, .02, '#a98a5f', 8); x += w * 2 + r.uniform(.02, .07)
        for i in range(7): box(-.36 + i * .034, .02, .95, .026, .17, .21 + .02 * (i % 3), ('#7b2f4a', '#2f6f5c', '#c79a45', '#35506a')[i % 4])
        candle(.12, 0, .95, .14); candle(.24, .04, .95, .09); lathe([(.05, 0), (.05, .012), (.012, .03), (.012, .10), (.07, .16), (.065, .16), (0, .11)], gold, (-.3, 0, 1.25), 12); ico(.16, 0, 1.33, .075, mat('#e8dcc0', .6), (1, 1.15, 1), 1, .03)
    group(G.objs, (2.22, -.55, .02), -84); point((1.95, -.6, 1.2), 3, '#ffbf78', .05)
    with grab() as G: cyl(0, 0, 0, .19, .03, dark, 12); cyl(0, 0, .03, .022, 1.62, dark, 8); [tube([(0, 0, 1.55), (.13 * math.cos(a), .13 * math.sin(a), 1.58), (.17 * math.cos(a), .17 * math.sin(a), 1.68)], .012, dark) for a in (0, 1.57, 3.14, 4.71)]; lathe([(.10, 1.52), (.13, 1.2), (.19, .72), (.17, .72), (.09, 1.5)], '#7a3f2c', (.06, 0, 0), 9)
    group(G.objs, (-2.2, -3.25, .02), 20)
    for x, y, z, q in ((-1.1, -.9, 2.55, .14), (1.2, -1.1, 2.75, .12), (.55, -2.0, 2.6, .10), (-.75, -2.2, 2.8, .13), (1.55, -2.7, 2.5, .11)): tube([(x, y, z + q), (x, y, 3.9 - abs(x) * .62)], .004, '#8c7a52', 4); poly(star(q), .02, mat('#d8a93f', .35, .5), (x, y + .01, z), (90, 0, 30 * x))
    poly([(.17 * math.cos(math.radians(a)), .17 * math.sin(math.radians(a))) for a in range(40, 321, 20)] + [(.06 + .125 * math.cos(math.radians(a)), .125 * math.sin(math.radians(a))) for a in range(300, 59, -20)], .02, mat('#d8a93f', .35, .5), (-.15, -1.3, 2.75), (90, 0, 0)); tube([(-.15, -1.3, 2.9), (-.15, -1.3, 3.86)], .004, '#8c7a52', 4)
    # outside: grass, stalls with lights, a big wheel, evening sky
    ground(-60, -2.75, -40, 34, 2.2, ['#33452f', '#2f402c', '#384b33'], lambda x, y: -.03, seed=6)
    for i, (x, y, rz, c) in enumerate(((-9.5, -1.4, 70, '#b5483a'), (-10.5, -6.2, 105, '#d8a93f'), (-9, 3.6, 40, '#3f7fa0'), (-17, -2.5, 90, '#2f7a63'))):
        with grab() as G:
            box(0, .5, 0, 2.6, .9, .95, '#e6dcc3', .02); [box(q * .37 - 1.11, .04, .06, .18, .02, .83, c) for q in range(0, 7, 2)]; [cyl(sx * 1.25, sy, 0, .035, 2.35, dark, 6) for sx in (-1, 1) for sy in (0, 1.8)]; box(0, 1.8, 0, 2.6, .05, 2.3, '#a9563f' if i % 2 else '#3a5c50')
            for q in range(8): raw([(-1.4 + q * .35, -.25, 2.15), (-1.05 + q * .35, -.25, 2.15), (-1.05 + q * .35, .9, 2.95), (-1.4 + q * .35, .9, 2.95)], [(0, 1, 2, 3)], c if q % 2 else '#eee6d0'); raw([(-1.4 + q * .35, 2.05, 2.15), (-1.05 + q * .35, 2.05, 2.15), (-1.05 + q * .35, .9, 2.95), (-1.4 + q * .35, .9, 2.95)], [(0, 1, 2, 3)], c if q % 2 else '#eee6d0'); ico(-1.22 + q * .35, -.27, 2.10, .04, mat('#ffd88a', emit=7), sub=0, jit=0)
            r = random.Random(i); [ico(-1.0 + q * .28, .5, 1.08, .10, r.choice(('#d8a93f', '#b5483a', '#3f8a70', '#e6dcc3', '#7a5aa0')), sub=0, jit=.05, seed=q) for q in range(8)]
        group(G.objs, (x, y, 0), rz); point((x + .8, y, 1.9), 26, '#ffc27a', .2)
    R = 8.5
    with grab() as G: # the wheel: 17 m across, twelve cabins, two leaning legs on each side
        for y in (-.7, .7): tube([(R * math.cos(2 * math.pi * i / 36), y, R * math.sin(2 * math.pi * i / 36)) for i in range(36)], .07, '#c9d2cc', 6, True); [tube([(0, y, 0), (R * math.cos(math.pi * i / 6), y, R * math.sin(math.pi * i / 6))], .035, '#c9d2cc', 4) for i in range(12)]; [tube([(0, y * 1.25, 0), (s * 4.2, y * 1.9, -10.2)], .13, '#7f8f8a', 6) for s in (-1, 1)]
        for i in range(12): a = math.pi * i / 6; x, z = R * math.cos(a), R * math.sin(a); col = ('#d8a93f', '#b5483a', '#3f8a70', '#3f7fa0')[i % 4]; box(x, 0, z - 1.5, 1.2, 1.1, .7, col, .06); box(x, 0, z - .42, 1.4, 1.3, .12, col, .05); [box(x + sx * .52, sy * .48, z - .85, .05, .05, .45, '#dfe4dd') for sx in (-1, 1) for sy in (-1, 1)]
        for i in range(36): a = 2 * math.pi * i / 36; ico(R * math.cos(a), -.8, R * math.sin(a), .10, mat(('#ffd88a', '#ff9a6a', '#9fe0c4')[i % 3], emit=9), sub=0, jit=0)
        cyl(0, 0, -.35, .6, 1.8, '#d8a93f', 14, rot=(90, 0, 0))
    group(G.objs, (-60, 13, 10.2), 72)
    for k in range(3): [ico(-6.2 - q * .9, -4.5 + k * 4.2, 3.0 + .35 * math.cos(q * math.pi / 3), .05, mat('#ffd88a', emit=8), sub=0, jit=0) for q in range(9)]
    area((0, -2.6, 2.0), (0, -4, 1.2), 1.2, 16, '#ffd9a8'); point((1.6, -2.4, 2.2), 12, '#ffbf78', .25); point((-1.5, -1.0, 2.2), 10, '#ffbf78', .25); world('#26364f', .5, '#121c30')
    return ex

def side_walls(x0, x1, y0, y1, h, c, skirt=None, back=True, ceil=None):
    for x, s in ((x0, -1), (x1, 1)):
        box(x + s * .05, (y0 + y1) / 2, 0, .1, y1 - y0, h, c)
        if skirt: box(x - s * .012, (y0 + y1) / 2, 0, .024, y1 - y0, .11, skirt)
    if back: box((x0 + x1) / 2, y0 - .05, 0, x1 - x0 + .2, .1, h, c)
    if ceil: box((x0 + x1) / 2, (y0 + y1) / 2, h, x1 - x0 + .2, y1 - y0 + .2, .06, ceil)
def framed(x, y, z, w, h, side, paint, fr='#8a6243', mount='#f1ead9'): # a framed picture; paint(w, h) draws inside, facing -y
    with grab() as G:
        box(0, -.011, -h / 2, w, .022, h, fr, .004); box(0, -.024, -h / 2 + .03, w - .06, .004, h - .06, mount)
        with grab() as P: paint(w - .16, h - .16)
        group(P.objs, (0, -.0275, 0))
    return facing(G.objs, x, y, z, side)
def flat(pts, c, y=0): return raw([(x, y, z) for x, z in pts], [tuple(range(len(pts)))], c)
def hills(a, b, c, sky='#cfe0e2'):
    def f(w, h):
        q = lambda *p: [(u * w - w / 2, v * h - h / 2) for u, v in p]
        flat(q((0, 0), (1, 0), (1, 1), (0, 1)), sky); flat(q((0, 0), (1, 0), (1, .55), (.72, .78), (.45, .5), (.2, .68), (0, .45)), a, -.0006); flat(q((0, 0), (1, 0), (1, .40), (.6, .30), (.3, .42), (0, .28)), b, -.0012); flat(q((0, 0), (1, 0), (1, .16), (.5, .24), (0, .12)), c, -.0018)
    return f

def flashing_clock():
    """A room in a holiday cottage: boarded ceiling with beams, wardrobe, rug, your bag just put down. No second clock anywhere.
    Seen on polyhaven.com: lythwood_room, hotel_room, cabin."""
    ex = scenes.flashing_clock(); L, R, N, S, H = -2.2, 2.2, .9, -2.6, 2.7; wall_, trim, wood = '#cfd6c4', '#f1ead9', '#8a5f3d'
    side_walls(L, R, S, N, H, wall_, trim); ground(L, R, S, -2, .5, ['#8a6243', '#7e5839', '#946a49'], jit=0, seed=2)
    box(0, (N + S) / 2, H + .03, R - L + .3, N - S + .5, .05, '#5b3a24')
    for i in range(24): box(L + .0925 + i * .185, (N + S) / 2, H - .02, .175, N - S, .05, ('#c09a6e', '#b68f63', '#c6a279')[i % 3])
    for y in (-2.0, -.85, .3): box(0, y, H - .19, R - L, .15, .17, '#7d5537', .012)
    # by the bed on the left: two pictures and a row of pegs
    framed(L, -.35, 1.72, .72, .54, 'left', hills('#8fb0b4', '#5f8f7b', '#3f6d5a')); framed(L, -1.35, 1.72, .46, .54, 'left', hills('#a9b98f', '#7f9a62', '#5b7a4c', '#ecdcb8'))
    with grab() as G: box(0, -.012, 0, .85, .024, .09, wood, .005); [cyl(-.32 + i * .213, 0, 0, .011, .07, '#5b3a24', 8, rot=(90, 0, 0)).__setattr__('location', (-.32 + i * .213, -.055, .045)) for i in range(4)]
    facing(G.objs, L, -2.08, 1.62, 'left')
    # wardrobe and door on the right
    with grab() as G:
        box(0, -.28, .06, 1.05, .56, 1.98, '#9b6d47', .012); box(0, -.28, 0, .98, .5, .07, '#5b3a24'); box(0, -.29, 2.04, 1.13, .62, .06, '#8a5f3d', .012)
        for s in (-1, 1): box(s * .262, -.567, .13, .49, .02, 1.84, '#a87a52', .008); [box(s * .262, -.580, z, .36, .012, h, '#9b6d47', .006) for z, h in ((.24, .62), (.98, .88))]; ico(s * .055, -.60, 1.02, .018, '#d8b160')
    facing(G.objs, R, .16, 0, 'right'); door(R, -1.25, 'right', '#a87a52', fr=trim, hinge=1, plate=False); switch(R, -.62, 'right')
    rug = [(1.0 * math.cos(2 * math.pi * i / 20), .72 * math.sin(2 * math.pi * i / 20)) for i in range(20)]; poly(rug, .014, '#d9cdb2', (.75, -1.05, .001)); poly([(x * .84, y * .84) for x, y in rug], .004, '#3f7d6c', (.75, -1.05, .014)); poly([(x * .66, y * .66) for x, y in rug], .004, '#d9cdb2', (.75, -1.05, .0175))
    with grab() as G: # your suitcase, still closed
        box(0, 0, .04, .42, .24, .62, '#b5583f', .035); [box(x, -.123, .08, .03, .008, .54, '#94452f', .003) for x in (-.13, 0, .13)]; box(0, 0, .345, .425, .245, .012, '#2b3638'); [cyl(sx * .16, sy * .08, 0, .025, .05, '#1f2628', 10) for sx in (-1, 1) for sy in (-1, 1)]; tube([(-.07, .06, .66), (-.07, .06, .94), (.07, .06, .94), (.07, .06, .66)], .010, '#59676a'); tube([(-.06, -.03, .66), (-.05, -.03, .69), (.05, -.03, .69), (.06, -.03, .66)], .011, '#2b3638')
    group(G.objs, (1.72, -.62, 0), -64)
    with grab() as G: lathe([(.02, .03), (.17, .07), (.19, .09), (.17, .10), (.0, .11)], '#efe6cf', (0, 0, 0), 12); cyl(0, 0, .10, .05, .02, '#c9a052', 12)
    o = group(G.objs, (.4, -1.42, H - .11), 0)
    area((-.3, -1.2, 2.3), (-.2, -.6, 0), 1.6, 20, '#fff0dc'); area((-.3, -1.0, 1.2), (-.3, -1.0, 2.7), 1.8, 7, '#ffe9cf'); return ex

def pale_band():
    """A compartment for six, as in European express coaches: two benches of three facing each other, racks above them, a glass sliding door to the corridor, windows on its other side."""
    ex = scenes.pale_band(); sc, sd, grey, pale = mat('#2f6d5a', .95), mat('#285d4d', .95), '#59676a', '#c4c8bd'; D, L, H = -1.12, -1.38, 2.3
    def seat(y, s): # one place; s = 1 looks to -x like his, -1 the other way
        with grab() as G:
            box(.70, 0, .36, .56, .52, .14, sc, .045); box(1.05, 0, .42, .16, .52, .78, sc, .05, (0, 9, 0)); box(1.135, 0, 1.12, .13, .46, .26, sd, .05, (0, 9, 0)); [box(1.05, q * .235, 1.13, .20, .055, .24, sd, .02, (0, 9, 0)) for q in (-1, 1)]; box(1.115, 0, 1.17, .012, .34, .17, '#efe8d6', 0, (0, 9, 0)).location.x -= .085; box(.70, 0, .05, .5, .46, .31, grey)
            box(.72, -.29, .62, .46, .055, .045, '#3a4548', .015); box(.92, -.29, .36, .06, .05, .27, '#3a4548', .01)
        return group(G.objs, (0, y, 0) if s > 0 else (-.08, y, 0), 0 if s > 0 else 180)
    seat(.04, 1); seat(-.54, 1); [seat(y, -1) for y in (.62, .04, -.54)]
    ground(-1.5, 1.4, -2.3, -1.4, .6, ['#5d6664', '#59615f'], jit=0, seed=2)
    box(L - .03, -.05, 0, .06, 2.3, H, pale); box(L + .01, -.05, 0, .03, 2.3, .95, '#9fb0a6'); box(0, -.05, H, 2.9, 2.3, .06, '#dcdfd6'); wall(-1.4, 1.35, 1.8, H, .99, .1, '#d5d3c8')
    box(0, -.05, H - .035, .34, 1.7, .035, '#cfd3c9', .01); box(0, -.05, H - .042, .24, 1.55, .01, mat('#fff6e2', .5, emit=2.2)); box(1.25, -.05, 1.52, .02, 2.2, .02, '#8f9795')
    for s, x in ((1, 1.28), (-1, L)): # luggage racks with bars, a mirror and a coat hook under them
        for q in (.03, .13, .23, .33): tube([(x - s * q, .95, 1.86 + q * .10), (x - s * q, D + .05, 1.86 + q * .10)], .011, mat('#b9c0bd', .3, .8))
        for y in (.9, .33, -.25, -.83): tube([(x, y, 1.80), (x - s * .34, y, 1.89), (x - s * .36, y, 1.96)], .013, mat('#8f9795', .35, .7))
    box(L + .032, .33, 1.42, .008, .40, .26, mat('#a9bcc0', .04, .9)); 
    with grab() as G: box(0, 0, 0, .55, .24, .30, '#7d3f35', .04); [box(x, 0, 0, .035, .245, .305, '#5c2d26', .005) for x in (-.16, .16)]; tube([(-.08, 0, .30), (-.07, 0, .35), (.07, 0, .35), (.08, 0, .30)], .012, '#5c2d26')
    group(G.objs, (1.09, -.35, 1.90), 88)
    with grab() as G: ico(0, 0, .17, .19, '#3f6f8f', (.85, 1.25, .85), 1, .06, 5); tube([(-.1, .15, .3), (-.22, .2, .16), (-.12, .15, .02)], .014, '#2b4d63')
    group(G.objs, (L + .20, .45, 1.89), 0)
    # sliding door and glass partition, then the corridor and its windows with the country on the other side
    al = mat('#8f9a9b', .4, .5)
    for x0, x1 in ((-1.35, -.42), (-.42, .42), (.42, 1.28)): box((x0 + x1) / 2, D, 0, x1 - x0, .045, .55, pale, .004); [box(x, D, .55, .05, .05, 1.50, al, .006) for x in (x0 + .025, x1 - .025)]; box((x0 + x1) / 2, D, 2.05, x1 - x0, .05, .25, pale, .004); pane((x0 + x1) / 2, D, .55, x1 - x0 - .1, 1.5, col='#cfe3e0', a=.10)
    box(-.33, D + .04, 1.0, .025, .035, .26, '#2b3638', .008); [curtain_side(x, D + .055, .60, 2.03) for x in (-1.2, 1.12)]
    wall(-4, 4, 0, H, -2.05, .1, '#d5d3c8', [(-3.3, -1.75, .95, 1.85), (-.85, .85, .95, 1.85), (1.75, 3.3, .95, 1.85)]); [frame(a - .04, b + .04, .91, 1.89, -1.99, grey, .06, .1) for a, b in ((-3.3, -1.75), (-.85, .85), (1.75, 3.3))]; tube([(-4, -1.93, .92), (4, -1.93, .92)], .016, al); box(0, -1.7, H, 8, 1.0, .06, '#dcdfd6'); ground(-4, 4, -2.05, -1.0, .6, ['#5d6664', '#59615f'], lambda x, y: -.004, 0, 3)
    gr = ['#7fa65a', '#8fb362', '#729a52', '#a3b765']; ground(-60, 60, -80, -3.2, 3, gr, lambda x, y: -.9 + 1.2 * math.sin(x * .13 + y * .08), seed=18)
    for i, (x, y, h) in enumerate(((-7, -16, 4), (-3, -22, 4.6), (3, -15, 3.8), (7, -21, 5), (12, -27, 5), (-13, -25, 5))): (pine if i % 2 else tree)(x, y, -.6, h, i + 30)
    for i in range(7): ico(-42 + i * 14, -78, -2, 9 + 3 * (i % 3), ['#6d96a0', '#7ea5ab', '#638c97'][i % 3], (1.3, .5, 1), 1, .12, i + 9)
    area((0, -.2, 2.15), (0, -.2, 0), 1.0, 13, '#fff4e2'); area((0, -.3, 1.0), (0, -.3, 2.3), 1.2, 3, '#fff0da'); return ex
def curtain_side(x, y, z0, z1, c='#8d9b8b', w=.26, n=5):
    vs = []; fs = []
    for i in range(n + 1): u = x - w / 2 + w * i / n; q = y + (.018 if i % 2 else -.018); vs += [(u, q, z0), (u, q, z1)]
    raw(vs, [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)], c)

def gable(x0, x1, y0, y1, z, rise, c='#8f4a38', over=.4, trim='#efe6d0', dark='#7d3f2e'): # tiled roof, the ridge runs along x; rows of tiles, gutter in front
    m = (y0 + y1) / 2; a, b = x0 - over, x1 + over; n = 9
    for s, ye in ((-1, y0 - over), (1, y1 + over)):
        for i in range(n):
            t0, t1 = i / n, (i + 1) / n; p = lambda t, up=0: (ye + (m - ye) * t, z - over * rise / (m - y0) + (rise + over * rise / (m - y0)) * t + up); (ya, za), (yb, zb) = p(t0, .07), p(t1, .015)
            raw([(a, ya, za), (b, ya, za), (b, yb, zb), (a, yb, zb), (a, ya, za - .09), (b, ya, za - .09)], [(0, 1, 2, 3), (4, 5, 1, 0)], c if i % 2 else vary(c, .05, random.Random(i)))
        (ya, za), (yb, zb) = p(0), p(1)
        for x, w in ((a, -.035), (b, .035)): raw([(x + k * w, y, q) for k in (0, 1) for y, q in ((ya, za - .07), (yb, zb - .07), (yb, zb + .06), (ya, za + .085))], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], dark, fix=True) # verge board: closes the rows at the gable
    for x in (x0, x1): raw([(x, y0, z), (x, y1, z), (x, m, z + rise)], [(0, 1, 2)], trim)
    cyl((a + b) / 2, m, z + rise + .02 - (b - a) / 2, .085, b - a, dark, 8, rot=(0, 90, 0)); cyl((a + b) / 2, y0 - over - .05, z - over * rise / (m - y0) - (b - a) / 2 - .02, .06, b - a, '#7f8f8a', 8, rot=(0, 90, 0))
def cottage(x, y, rz, w=8, d=7, h=2.9, wallc='#e6decb', roofc='#8f4a38', seed=1, rise=2.4): # a neighbour's house, front along x at y
    r = random.Random(seed); trim = '#f4eede'
    with grab() as G:
        box(0, d / 2, 0, w, d, h, wallc); box(0, d / 2, 0, w + .06, d + .06, .35, '#8b8f88'); gable(-w / 2, w / 2, 0, d, h, rise, roofc, trim=wallc); box(w * .25, d * .62, h + .9, .6, .6, rise - .1, '#99634f'); box(w * .25, d * .62, h + .8 + rise, .72, .72, .1, '#b0aa9b')
        def win(px, py, side, ww=1.2):
            with grab() as W: box(0, -.03, 0, ww + .18, .08, 1.38, trim, .01); box(0, -.075, .09, ww, .012, 1.2, mat('#5d7883', .08, spec=1)); box(0, -.0865, .09, .05, .02, 1.2, trim); box(0, -.085, .66, ww, .02, .05, trim); box(0, -.10, -.05, ww + .3, .18, .06, trim)
            group(W.objs, (px, py, 1.0), {'f': 0, 'l': -90, 'r': 90}[side])
        dx = r.choice((-1, 1)) * w * .02; [win(sx * w * .30, 0, 'f', 1.5) for sx in (-1, 1)]; [win(-w / 2, d * q, 'l') for q in (.3, .7)]; [win(w / 2, d * q, 'r') for q in (.3, .7)]
        box(dx, -.03, .12, 1.15, .08, 2.2, trim, .01); box(dx, -.075, .15, .92, .03, 2.05, r.choice(('#2f5d4c', '#7d3b2c', '#35506a')), .01); box(dx, -.5, 0, 1.6, 1.0, .14, '#a7a498', .01)
    return group(G.objs, (x, y, 0), rz)
def fence(x0, y0, x1, y1, h=1.7, c='#a07a55', z=0): # boards on posts
    L = math.hypot(x1 - x0, y1 - y0); n = int(L / .16); rnd = random.Random(int(x0 * 7 + y1))
    with grab() as G:
        for i in range(n): box((i + .5) * L / n, 0, .05, .145, .022, h - .05 + rnd.uniform(-.015, .015), vary(c, .06, rnd))
        for i in range(int(L / 2) + 1): box(i * L / int(L / 2), .06, 0, .09, .09, h + .06, '#7d5a3c', .01)
        for q in (.3, h - .3): box(L / 2, .035, q, L, .035, .08, '#8a6547')
    return group(G.objs, (x0, y0, z), math.degrees(math.atan2(y1 - y0, x1 - x0)))
def bed(x, y, w, d, seed=1, rz=0): # a flower bed
    r = random.Random(seed)
    with grab() as G:
        poly([(w / 2 * math.cos(a * .5236), d / 2 * math.sin(a * .5236)) for a in range(12)], .06, '#6d5540')
        for i in range(int(w * d * 9)):
            a, q = r.uniform(0, 6.28), math.sqrt(r.random()) * .84; px, py, h = w / 2 * q * math.cos(a), d / 2 * q * math.sin(a), r.uniform(.16, .38); ico(px, py, h * .5, h * .55, r.choice(('#3f7d52', '#4a8b5c', '#357048')), (1, 1, 1), 0, .12, i)
            if i % 2: ico(px, py, h * 1.05, .06, r.choice(('#e3b23f', '#c9503f', '#efe6f0', '#8a6bb0', '#e58aa0')), sub=0, jit=.1, seed=i)
    return group(G.objs, (x, y, 0), rz)
GRASS = ['#6f9a55', '#7ba65e', '#658f4e']
def under(c, z=-.09, size=70): box(0, 4, z - .05, size, size, .05, c) # closes the gaps between pieces of ground
def dim(k):
    for o in bpy.data.objects:
        if o.type == 'LIGHT': o.data.energy *= k

def broken_window():
    """The garden behind the house. No ladder, no footprints, no more glass: nothing here decides the case.
    Seen on polyhaven.com: suburban_garden, garden_nook, qwantani_patio."""
    ex = scenes.broken_window(); under('#6f9a55')
    for s in (-1, 1): box(s * 3.95, 3.0, .0, .12, 5.8, 3.3, '#a5705c')
    gable(-4, 4, 0, 6, 3.28, 2.3, over=.45); tube([(-3.85, -.36, 2.96), (-3.85, -.09, 2.80), (-3.85, -.09, .12)], .04, '#7f8f8a', 8)
    ground(-30, -9, -14, 22, 1.5, GRASS, lambda x, y: -.01, seed=12); ground(9, 30, -14, 22, 1.5, GRASS, lambda x, y: -.01, seed=13); ground(-9, 9, -14, -9, 1.2, GRASS, seed=14); ground(-14, 14, 6, 24, 1.6, GRASS, lambda x, y: -.03, seed=15)
    fence(-8.6, 7, -8.6, -9); fence(8.8, -9, 8.8, 7); hedge(-6.3, 5.6, 0, 4.4, .8, 1.5, 4); hedge(6.4, 5.6, 0, 4.6, .8, 1.5, 5)
    cottage(-17.5, -2, 78, 8.5, 7, 2.9, '#e6decb', '#7d4a3a', 4); cottage(18.5, -4.5, -80, 8.5, 7, 2.9, '#cfd8d0', '#5b5f60', 5); cottage(-15, 14, 30, 8, 7, 2.9, '#dcc9a5', '#8f4a38', 6); cottage(16, 13, -28, 8, 7, 2.9, '#e2d3c2', '#7d4a3a', 7)
    with grab() as G: # garden shed
        for i in range(12): box(-1.1 + (i + .5) * 2.2 / 12, 0, 0, .178, .04, 2.0, ('#5d7f6b', '#58785f', '#628672')[i % 3])
        box(0, .9, 0, 2.2, 1.75, 2.0, '#58785f'); raw([(-1.3, -.2, 1.95), (1.3, -.2, 1.95), (1.3, .9, 2.65), (-1.3, .9, 2.65), (1.3, 2.0, 1.95), (-1.3, 2.0, 1.95)], [(0, 1, 2, 3), (3, 2, 4, 5)], '#4b5557')
        box(0, .9, 2.0, 2.2, 1.0, .35, '#58785f', 0, None, .5); box(-.2, -.035, .06, .85, .04, 1.82, '#6d907b', .008); [box(-.2, -.06, z, .85, .02, .10, '#4c6a57') for z in (.35, 1.45)]; box(.14, -.075, .95, .05, .03, .12, '#2b3638', .005); box(.72, -.03, 1.1, .5, .05, .5, '#efe6d0', .008); box(.72, -.06, 1.15, .40, .01, .40, mat('#5d7883', .1, spec=1))
    group(G.objs, (-7.1, -3.4, 0), 62)
    tree(6.6, -2.6, 0, 3.9, 31); tree(-6.7, 1.2, 0, 3.4, 32); bed(5.6, -.7, 1.9, 1.0, 1); bed(-5.4, -.6, 1.7, .9, 2); bed(7.6, -6.2, 1.0, 3.4, 3); bed(-7.7, -6.6, 1.0, 2.0, 4)
    with grab() as G: # table with a parasol
        cyl(0, 0, .70, .48, .035, '#efe6d0', 16); cyl(0, 0, 0, .035, 2.35, '#8a6243', 8); cyl(0, 0, 0, .26, .06, '#59676a', 12)
        for i in range(8): a, b = [2 * math.pi * k / 8 for k in (i, i + 1)]; raw([(0, 0, 2.42), (1.25 * math.cos(a), 1.25 * math.sin(a), 1.98), (1.25 * math.cos(b), 1.25 * math.sin(b), 1.98)], [(0, 1, 2)], '#efe6d0' if i % 2 else '#3f7d6c')
    group(G.objs, (4.7, -3.9, 0)); [model('house', 'Chair_1', 4.7 + .85 * math.cos(a), -3.9 + .85 * math.sin(a), 0, math.degrees(a) - 90, h=.95, col={'Wood': '#9b6d47'}) for a in (2.4, .3)]
    with grab() as G: lathe([(.10, 0), (.13, .02), (.13, .24), (.10, .27)], '#4f8577', n=10); tube([(.10, 0, .10), (.34, 0, .30)], .016, '#4f8577'); lathe([(.03, 0), (.05, .03)], '#4f8577', (.35, 0, .30), 8); tube([(-.12, 0, .06), (-.22, 0, .15), (-.16, 0, .27), (-.02, 0, .30)], .011, '#4f8577')
    group(G.objs, (-3.5, -3.0, .05), 200)
    for x, y, z, s, q in ((-40, 60, 26, 10, 1), (10, 80, 34, 13, 2), (60, 40, 30, 11, 3), (-70, 5, 34, 12, 4), (72, -8, 36, 12, 5)): cloud(x, y, z, s, q, ('#eef2f0', '#e2eaea', '#f4f6f2'))
    return ex

def newspapers():
    """The front garden and the street of small timber houses. No car, no letter box: whether anybody is away has to stay open."""
    ex = scenes.newspapers(); under('#7ba65e'); GR = ['#7ba65e', '#6f9a55', '#86ae68']
    gable(-3.4, 3.4, 0, 6.5, 3.4, 2.3, '#5b5f60', .45, '#dfd6c0', '#474c4e'); [box(s * 3.35, 3.3, 0, .1, 6.4, 3.4, '#dfd6c0') for s in (-1, 1)]; [box(s * 3.42, -.02, .3, .16, .14, 2.9, '#f4eede', .01) for s in (-1, 1)]
    ground(-32, -7, -13, 24, 1.5, GR, seed=12); ground(7, 32, -13, 24, 1.5, GR, seed=13); ground(-7, 7, -13, -7, 1.2, GR, seed=14); ground(-7, 7, 0, 24, 1.6, GR, seed=15)
    cottage(-11.6, .3, 0, 7.4, 6.5, 2.9, '#c9d6d2', '#7d4a3a', 14); cottage(11.8, .3, 0, 7.4, 6.5, 2.9, '#e2c9a8', '#5b5f60', 15); cottage(-21.5, .8, 6, 7.4, 6.5, 2.9, '#e6decb', '#8f4a38', 16); cottage(21.6, .8, -6, 7.4, 6.5, 2.9, '#b9c7b4', '#7d4a3a', 17)
    for s in (-1, 1): # picket fences between the gardens
        for i in range(34): box(s * 6.7, -.2 - i * .24, .06, .025, .10, .92, '#f4eede', .006); 
        [box(s * 6.7 - .02, -4.1, z, .03, 8.2, .07, '#e6dfcd') for z in (.25, .72)]
    tree(-5.4, -3.0, 0, 3.6, 33); tree(5.3, -5.4, 0, 3.2, 34); tree(-8.2, -4.6, 0, 4.2, 35); tree(8.6, -2.4, 0, 4.4, 36); bed(4.6, -2.2, 1.7, 1.1, 5); bed(-4.6, -5.6, 1.6, 1.1, 6); bed(2.6, -5.3, 1.3, .9, 7)
    for i, (x, y) in enumerate(((-15.8, -3.2), (16, -4), (-20, -6.5), (20.5, -7))): tree(x, y, 0, 4.6 + i % 2, 60 + i)
    with grab() as G: box(0, 0, .40, 1.3, .42, .05, '#8a6243', .01); box(0, .2, .62, 1.3, .04, .30, '#8a6243', .01); [box(sx * .52, sy * .15, 0, .06, .06, .42, '#4b5557') for sx in (-1, 1) for sy in (-1, 1)]; [box(sx * .52, .2, .4, .05, .03, .45, '#4b5557') for sx in (-1, 1)]
    group(G.objs, (4.7, -3.75, 0), -72)
    for x, y, z, s, q in ((-46, 60, 26, 10, 1), (16, 84, 34, 13, 2), (62, 40, 30, 11, 3), (-74, 4, 34, 12, 4), (74, -10, 34, 12, 5)): cloud(x, y, z, s, q, ('#eef2f0', '#e2eaea', '#f4f6f2'))
    return ex

def window_wall(x, y0, y1, z0, z1, side, trim='#f1ead9', bars=2): # a bright window with a blind, on a side wall
    with grab() as G:
        w = abs(y1 - y0); box(0, -.02, 0, w + .14, .06, z1 - z0 + .14, trim, .01); box(0, -.055, .07, w, .01, z1 - z0, mat('#dcebea', .3, emit=1.25)); [box(-w / 2 + w * i / bars, -.07, .07, .05, .03, z1 - z0, trim) for i in range(1, bars)]; box(0, -.09, -.05, w + .3, .18, .05, trim, .01)
        for i in range(9): box(0, -.10, z1 - z0 - .02 - i * .055, w, .05, .006, '#e9e4d4', 0, (28, 0, 0))
        box(0, -.10, z1 - z0 + .03, w + .04, .07, .06, trim, .01)
    return facing(G.objs, x, (y0 + y1) / 2, z0, side)
def poster(x, y, z, w, h, side, c, a='#efe6d0'): # a noticeboard with sheets
    with grab() as G:
        box(0, -.012, 0, w, .024, h, '#8a6243', .005); box(0, -.027, .04, w - .08, .006, h - .08, c); r = random.Random(int(x * 10 + z * 7))
        for i in range(int(w / .32)):
            for j in range(int(h / .42)): box(-w / 2 + .20 + i * .31, -.032, .10 + j * .41, .21, .003, .29, r.choice((a, '#dfe8e2', '#f0dcae')), 0, (0, r.uniform(-4, 4), 0)); [box(-w / 2 + .20 + i * .31, -.0345, .30 + j * .41 - q * .035, .15 if q % 3 else .10, .001, .008, '#5c6a78') for q in range(5)]
    return facing(G.objs, x, y, z, side)
def three_colleagues():
    """The front office: windows on the left, a row of chairs, noticeboard and door on the right. Nobody's desk and nobody's bag, so nothing points at one of the three."""
    ex = scenes.three_colleagues(); dim(.2); L, R, N, S, H = -4.0, 4.0, .95, -5.2, 3.0; [bpy.data.objects.remove(o) for o in lights() if o.location.z > H]; old = lights(); side_walls(L, R, S, N, H, '#7fa090', '#e9e0cb'); ground(L, R, S, -2, .7, ['#9a8468', '#927c61'], jit=0, seed=2)
    ceiling(L, R, S, N, H, panels=((3, 3), (9, 3), (3, 6), (9, 6)), on=2.4)
    window_wall(L, -3.4, -1.7, 1.0, 2.35, 'left'); window_wall(L, -1.1, .5, 1.0, 2.35, 'left')
    for i in range(4): # chairs for people who wait
        with grab() as G: box(0, 0, .42, .48, .46, .06, '#2f6d5a', .02); box(0, .22, .56, .46, .05, .36, '#2f6d5a', .02, (-8, 0, 0)); [tube([(sx * .2, .2, .86), (sx * .2, .2, .42), (sx * .22, .24, 0)], .013, '#3a4548') or tube([(sx * .2, -.2, .43), (sx * .22, -.22, 0)], .013, '#3a4548') for sx in (-1, 1)]
        group(G.objs, (-3.55, -3.55 + i * .62, 0), 90)
    with grab() as G: cyl(0, 0, 0, .17, .92, '#e9e6da', 12); box(0, 0, 0, .34, .34, .92, '#e9e6da', .03); lathe([(.07, .92), (.13, .98), (.135, 1.26), (.05, 1.32)], mat('#a9d3e0', .05, alpha=.5, spec=1), n=14); box(0, -.18, .66, .2, .03, .12, '#59676a', .01)
    group(G.objs, (-3.6, -.72, 0), 90); model('house', 'Houseplant_4', -3.5, .45, 0, 20, h=1.35, col={'Black': '#c0c7bd', 'Plant_Green': '#3f7d52'})
    door(R, -2.9, 'right', '#b98d5f', fr='#e9e0cb', plate=False); switch(R, -2.2, 'right'); poster(R, -1.25, 1.15, 1.35, .95, 'right', '#c9ab7c')
    with grab() as G: # copier
        box(0, 0, .08, .62, .60, .82, '#dfe0d8', .02); [box(0, -.305, .16 + k * .22, .54, .012, .19, '#c9cbc2', .006) for k in range(3)]; box(0, .02, .90, .60, .52, .10, '#4b585c', .02); box(.2, -.27, .93, .18, .10, .02, mat('#9fc7b4', .4, emit=.5), .004, (30, 0, 0)); box(-.40, .0, .62, .22, .36, .02, '#c9cbc2')
    group(G.objs, (3.55, .18, 0), -90)
    old.append(area((0, -1.9, 2.9), (0, -1.7, 0), 3.4, 120, '#fff3e2')); spare(old, H - .02); area((0, -2.2, .4), (0, -2.2, 3), 3.4, 9, '#fff0dc'); return ex

FLOOR = -.76 # scenes on a table have their zero on the table top
class lowered: # with lowered(): ... builds on z = 0 and then puts everything on the floor of a scene whose zero is the table top
    def __init__(self, z=None): self.z = FLOOR if z is None else z
    def __enter__(self): self.g = grab().__enter__(); return self
    def __exit__(self, *a): self.g.__exit__(); group(self.g.objs, (0, 0, self.z))
def boards(x0, x1, y0, y1, cs, w=.18, seed=1): # floor boards along y
    r = random.Random(seed); n = max(1, round((x1 - x0) / w)); w = (x1 - x0) / n
    for i in range(n): box(x0 + (i + .5) * w, (y0 + y1) / 2, -.03, w - .004, y1 - y0, .03, vary(r.choice(cs), .04, r))
    box((x0 + x1) / 2, (y0 + y1) / 2, -.06, x1 - x0, y1 - y0, .025, '#3a2a1e')
BOOKS = ['#2f6f5c', '#1f5b48', '#c98a2b', '#7d5a3c', '#a4553f', '#d9cdb2', '#44585a']
def bookcase(x, y, side, w=1.0, h=2.2, n=5, seed=1, wood='#6b4a30', back='#4a3424', cs=BOOKS, d=.32, full=.93):
    r = random.Random(seed); st = (h - .10) / n
    with grab() as G:
        box(0, -.012, 0, w - .06, .024, h - .03, back); [box(s * (w / 2 - .015), -d / 2, 0, .03, d, h - .03, wood) for s in (-1, 1)]; [box(0, -d / 2, .07 + i * st, w - .06, d - .01, .028, wood) for i in range(n)]; box(0, -d / 2, h - .03, w, d, .03, wood); box(0, -d + .02, 0, w - .06, .02, .07, wood)
        for lv in range(n):
            q = -w / 2 + .04
            while q < w / 2 - .075:
                t = r.uniform(.026, .055); hh = min(st - .06, r.uniform(.21, .31)); dd = r.uniform(.15, .20)
                if r.random() < full: box(q + t / 2, -d + .05 + dd / 2, .098 + lv * st, t * .95, dd, hh, r.choice(cs))
                q += t + (r.random() < .06) * .07
    return facing(G.objs, x, y, 0, side)
def cabinet(x, y, side, c='#6f8078', n=4, w=.47, h=1.32, d=.6): # steel filing cabinet
    with grab() as G:
        box(0, -d / 2, .03, w, d, h - .03, c, .008); box(0, -d / 2, 0, w - .04, d - .04, .03, '#20292a'); m = mat('#b9c0bd', .3, .8)
        for i in range(n): z = .06 + i * (h - .08) / n; box(0, -d - .008, z, w - .03, .018, (h - .08) / n - .018, vary(c, .05, random.Random(i)), .006); tube([(-.06, -d - .015, z + .19), (-.06, -d - .04, z + .19), (.06, -d - .04, z + .19), (.06, -d - .015, z + .19)], .006, m); box(0, -d - .019, z + .225, .09, .004, .035, '#efe8d6')
    return facing(G.objs, x, y, 0, side)
def office_chair(x, y, rz, c='#2f6d5a'):
    with grab() as G:
        box(0, 0, .44, .49, .47, .08, c, .035); box(0, .235, .60, .44, .06, .52, c, .035, (-7, 0, 0)); tube([(0, .10, .44), (0, .27, .47), (0, .275, .66)], .018, '#2b3638'); cyl(0, 0, .12, .028, .32, '#59676a', 10); [box(s * .27, .02, .66, .06, .27, .03, '#2b3638', .01) or tube([(s * .2, .02, .47), (s * .28, .02, .50), (s * .27, .02, .66)], .013, '#2b3638') for s in (-1, 1)]
        for i in range(5): a = 2 * math.pi * i / 5 + .3; tube([(0, 0, .13), (.29 * math.cos(a), .29 * math.sin(a), .085)], .018, '#2b3638'); ico(.29 * math.cos(a), .29 * math.sin(a), .032, .032, '#15191a', sub=1, jit=0)
    return group(G.objs, (x, y, 0), rz)
def armchair(x, y, rz, c='#7d3f35', legs='#4a3424'):
    with grab() as G: box(0, -.02, .16, .66, .68, .16, c, .04); box(0, -.05, .31, .54, .58, .12, vary(c, .1, random.Random(3)), .045); box(0, .30, .20, .74, .17, .66, c, .06, (-8, 0, 0)); [box(s * .345, -.02, .16, .15, .68, .42, c, .05) for s in (-1, 1)]; [cyl(sx * .29, sy * .28, 0, .022, .17, legs, 8) for sx in (-1, 1) for sy in (-1, 1)]
    return group(G.objs, (x, y, 0), rz)
def floor_lamp(x, y, h=1.62, shade='#e6cf98', glow=1.1, power=10):
    lathe([(.15, 0), (.15, .02), (.02, .035), (.014, h - .22)], '#b8924a', (x, y, 0), 14); lathe([(.21, h - .28), (.13, h)], mat(shade, .7, emit=glow), (x, y, 0), 12); return (x, y, h - .1)
def coat_stand(x, y, coat='#8a7350', hat=True):
    cyl(x, y, 0, .022, 1.78, '#6b4a30', 8); [tube([(x, y, .12), (x + .24 * math.cos(a), y + .24 * math.sin(a), .015)], .016, '#6b4a30') for a in (0, 1.57, 3.14, 4.71)]
    for a in (.4, 1.97, 3.54, 5.11): tube([(x, y, 1.62), (x + .11 * math.cos(a), y + .11 * math.sin(a), 1.64), (x + .15 * math.cos(a), y + .15 * math.sin(a), 1.72)], .012, '#6b4a30')
    lathe([(.05, 1.60), (.13, 1.50), (.17, 1.2), (.21, .72), (.20, .70), (.03, .72)], coat, (x + .02, y - .10, 0), 9); [lathe([(.035, 0), (.05, .05), (.055, .52), (.045, .56)], coat, (x + .02 + s * .16, y - .11, .92), 8, (0, s * -7, 0)) for s in (-1, 1)]
    if hat: lathe([(.17, 0), (.165, .012), (.10, .02), (.095, .11), (.06, .125), (0, .115)], '#4b3a2b', (x, y, 1.76), 14)
def plaster(L, R, S, N, H, c, skirt, ceil='#dfe2da', back=True, front=None): # walls, skirting and a plain ceiling around the scene; front: also a wall at y = N
    side_walls(L, R, S, N, H, c, skirt, back, ceil)
    if front: a, b, z0 = front; [box((p + q) / 2, N + .05, z, q - p, .1, h, c) for p, q, z, h in ((L, a, 0, H), (b, R, 0, H), (a, b, z0, H - z0)) if q - p > .01 and h > .01]; [box((p + q) / 2, N - .012, 0, q - p, .024, .11, skirt) for p, q in ((L, a), (b, R)) if q - p > .01]

def spare(lights, z): # the lamps of the picture stand just under the new ceiling and would draw hard edges on it: they leave it alone
    bpy.context.view_layer.update(); c = bpy.data.collections.new('ceiling')
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and len(o.data.vertices) and min((o.matrix_world @ v.co).z for v in o.data.vertices) > z: c.objects.link(o)
    for q in c.collection_objects: q.light_linking.link_state = 'EXCLUDE'
    for o in lights: o.light_linking.receiver_collection = c
def lights(): return [o for o in bpy.data.objects if o.type == 'LIGHT']

def left_hand():
    """Reading room: shelves to the ceiling, tall windows, tables with green lamps. Nothing that belongs to the owner, so no further clue about the hand."""
    ex = scenes.left_hand(); L, R, N, S = -4.6, 4.6, 1.72, -4.6; H = 3.7; W = '#6b4a30'
    with lowered():
        boards(L, R, S, 1.8, ['#8a6243', '#7e5839', '#946a49'], .2, 2); side_walls(L, R, S, N + .16, H, '#c9bf9f', W, ceil='#e4dcc4')
        [box(x, (S + N) / 2, H - .2, .2, N - S, .2, '#5b3f29', .015) for x in (-3.2, -1.1, 1.1, 3.2)]
        for i, x in enumerate((-3.95, -2.86, 2.86, 3.95)): bookcase(x, N, 'back', 1.07, 2.75, 7, 20 + i, W)
        for i in range(5): bookcase(R, 1.05 - i * 1.1, 'right', 1.08, 2.75, 7, 30 + i, W)
        box(0, 1.86, 0, R - L + .2, .1, H, '#c9bf9f'); r = random.Random(9)
        for lv in range(3): # the case behind the table goes on up to the top
            z = 1.86 + lv * .36; box(0, 1.6, z - .03, 4.6, .3, .03, W); x = -2.2
            while x < 2.2: w = r.uniform(.03, .065); box(x, 1.6, z, w * .93, .2, r.uniform(.2, .3), r.choice(BOOKS)); x += w + (r.random() < .07) * .09
        box(0, 1.6, 2.92, 4.66, .34, .05, W, .01)
        with grab() as G: [tube([(s * .2, -.62, 0), (s * .2, -.36, 2.5)], .022, '#a87a52') for s in (-1, 1)]; [box(0, -.62 + .26 * z / 2.5, z, .4, .08, .022, '#a87a52') for z in [.28 * k for k in range(1, 9)]]
        facing(G.objs, R, -.2, 0, 'right')
        for y in (.55, -1.15, -2.85): # tall windows with columns of light
            with grab() as G: box(0, -.02, 0, 1.12, .07, 2.35, '#e9dfc4', .012); box(0, -.06, .07, .98, .01, 2.21, mat('#e3ebe4', .3, emit=1.3)); [box(0, -.075, .07 + k * .55, .98, .025, .03, '#e9dfc4') for k in range(1, 4)]; box(0, -.0765, .07, .035, .025, 2.21, '#e9dfc4'); box(0, -.10, -.05, 1.3, .2, .05, '#e9dfc4', .01); [curtain_side(s * .68, -.10, -.35, 2.5, '#2f6d5a', .24, 5) for s in (-1, 1)]; tube([(-.9, -.1, 2.52), (.9, -.1, 2.52)], .016, '#b8924a')
            facing(G.objs, L, y, .95, 'left')
        for x in (-2.95, 2.75): # the next tables, free
            box(x, -.35, .71, 1.5, 2.5, .05, '#7c5d47', .01); [box(x + sx * .66, -.35 + sy * 1.13, 0, .08, .08, .71, '#5b3f29', .01) for sx in (-1, 1) for sy in (-1, 1)]
            for y in (-1.0, .35): lathe([(.075, .76), (.07, .775), (.014, .785), (.012, 1.0)], mat('#c79a45', .35, .6), (x, y, 0), 10); o = raw([(math.cos(math.pi * i / 6) * .06 * k, s_, math.sin(math.pi * i / 6) * .06 * k) for s_, k in ((-.15, 1), (.15, 1)) for i in range(7)], [(i, i + 1, i + 8, i + 7) for i in range(6)], mat('#2a8a66', .25, emit=.45)); o.location = (x, y, 1.0)
            for sx in (-1, 1):
                for y in (-1.0, .35): model('house', 'Chair_1', x + sx * .92, y, 0, -90 * sx, h=.95, col={'Wood': '#7d5537'})
        with grab() as G: cyl(0, 0, .70, .30, .04, '#7c5d47', 14); cyl(0, 0, 0, .04, .7, '#5b3f29', 8); cyl(0, 0, 0, .2, .03, '#5b3f29', 12); ico(0, 0, 1.02, .19, '#5f8f9b', (1, 1, 1), 2, 0); [ico(.10 * math.cos(a), .10 * math.sin(a), 1.02 + z, .11, '#b9a566', (1, 1, 1), 1, .1, i) for i, (a, z) in enumerate(((.4, .05), (2.4, -.03), (4.4, .06)))]; tube([(.225 * math.sin(t / 9 * math.pi) * .92, 0, 1.02 + .225 * math.cos(t / 9 * math.pi)) for t in range(10)], .009, '#c79a45'); cyl(0, 0, .74, .09, .06, '#c79a45', 12, .03)
        group(G.objs, (-3.9, 1.05, 0), 30)
    area((-4.1, -1.0, 1.3), (0, -.9, 1.1), 2.6, 60, '#eef2e6'); area((0, -1.6, 2.7), (0, -1.4, -1), 3.4, 55, '#ffe6bf'); area((.8, -1.6, -.2), (.8, -1.6, 2.8), 3.0, 9, '#ffe3b8'); return ex

def study(L, R, S, N, H, wallc, seed): # shared by the scenes on a detective's desk
    boards(L, R, S, N, ['#7c5d47', '#6f523d', '#866650'], .17, seed); plaster(L, R, S, N, H, wallc, '#efe6cf', '#e2ddcb')
def sunrise_photo():
    """A study by day. The only window has a blind that is closed: the light in the room must not say anything about the sun in the photo."""
    ex = scenes.sunrise_photo(); L, R, N, S, H = -2.3, 2.3, 1.5, -2.8, 2.65
    with lowered():
        study(L, R, S, N, H, '#8fa597', 4); box(0, N + .05, 0, R - L + .2, .1, H, '#8fa597'); box(0, N - .012, 0, R - L - .048, .024, .11, '#efe6cf'); [box(sx * .72, sy * .47, 0, .07, .07, .71, '#5b3f29', .01) for sx in (-1, 1) for sy in (-1, 1)]
        bookcase(-1.15, N, 'back', 1.3, 2.15, 5, 41); bookcase(.2, N, 'back', 1.3, 2.15, 5, 42); cabinet(1.35, N, 'back', '#5f7f73')
        with grab() as G: lathe([(.05, 0), (.075, .05), (.08, .13), (.07, .13), (.06, .02)], '#a4553f', n=10); [ico(.05 * math.cos(a), .05 * math.sin(a), .20 + .03 * (i % 2), .075, '#3f7d52', (1, 1, 1.1), 1, .16, i) for i, a in enumerate((0, 1.6, 3.1, 4.7))]
        group(G.objs, (1.35, N - .3, 1.32))
        with grab() as G: # window with a closed blind
            box(0, -.02, 0, 1.4, .06, 1.35, '#efe6cf', .01); [box(0, -.075, .06 + i * .045, 1.28, .008, .044, mat('#eadfbf', .7, emit=.35), 0, (16, 0, 0)) for i in range(28)]; box(0, -.08, 1.31, 1.32, .07, .06, '#efe6cf', .01); box(0, -.10, -.05, 1.55, .2, .05, '#efe6cf', .01)
        facing(G.objs, L, .1, .95, 'left'); armchair(-1.72, -1.35, 62, '#2f6d5a'); framed(L, -1.75, 1.65, .5, .62, 'left', hills('#b0a27c', '#8a7b56', '#6a5c40', '#e9dcba'))
        door(R, -1.25, 'right', '#8a6243', fr='#efe6cf', plate=False); switch(R, -.6, 'right'); coat_stand(1.95, .45)
        rug = [(1.25 * sx, .85 * sy) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; poly(rug, .010, '#7d3f35', (0, -1.05, 0)); poly([(x * .9, y * .86) for x, y in rug], .003, '#d9cdb2', (0, -1.05, .010)); poly([(x * .84, y * .77) for x, y in rug], .003, '#8f4a3d', (0, -1.05, .013))
    area((0, -.6, 1.8), (0, -.5, -1), 2.4, 60, '#fff0da'); area((-2.0, .1, .8), (0, 0, .5), 1.2, 14, '#fff0d2'); area((0, -.9, -.3), (0, -.9, 2), 2.6, 14, '#ffeeda'); return ex

def fast_drive():
    """Evidence room, evening. No clock, no calendar and no map: the change of the hour has to be read in the text."""
    ex = scenes.fast_drive(); L, R, N, S, H = -2.6, 2.6, .5, -3.6, 2.7
    with lowered():
        ground(L, R, S, .6, .6, ['#4c5a57', '#475451'], jit=0, seed=3); plaster(L, R, S, N, H, '#6d9080', '#32433e', '#c9d0c8'); box(0, N + .045, 0, R - L + .2, .1, H, '#6d9080'); box(0, N - .017, 0, R - L, .024, .11, '#32433e'); [box(sx * 1.1, sy * .45, 0, .06, .06, .71, '#2b3638') for sx in (-1, 1) for sy in (-1, 1)]; box(0, .42, .15, 2.1, .03, .5, '#5a4637')
        for i, y in enumerate((-.25, -1.32)): # shelves with boxes
            with grab() as G:
                r = random.Random(50 + i)
                for z in (.08, .56, 1.04, 1.52): box(0, -.24, z, 1.02, .46, .025, '#7f8f8a')
                [box(sx * .5, -.24 + sy * .22, 0, .035, .035, 2.0, '#59676a') for sx in (-1, 1) for sy in (-1, 1)]
                for z in (.105, .585, 1.065, 1.545):
                    for k in range(3):
                        if r.random() < .86: h = r.uniform(.24, .33); c = r.choice(('#b98d5f', '#a87e52', '#c79f70')); u = -.33 + k * .33; box(u, -.25, z, .29, .38, h, c, .004); box(u, -.25, z + h - .05, .30, .39, .055, vary(c, .1, r), .004); box(u, -.445, z + .09, .13, .003, .075, '#efe8d6')
            facing(G.objs, L, y, 0, 'left')
        with grab() as G: box(0, -.35, 0, .9, .7, .74, '#8a6243', .01); box(0, -.35, .74, 1.0, .76, .035, '#b98d5f', .008); lathe([(.07, .775), (.065, .787), (.012, .80), (.010, 1.05)], '#59676a', (-.33, -.25, 0), 10); lathe([(.03, 1.13), (.09, 1.02), (.085, 1.02), (.02, 1.11)], '#c98a2b', (-.33, -.25, 0), 10); [box(.18, -.3, .775 + k * .022, .24, .31, .02, ('#a4553f', '#2f6f5c', '#c98a2b')[k], .002, (0, 0, k * 5 - 4)) for k in range(3)]
        facing(G.objs, L, -2.65, 0, 'left'); office_chair(-1.45, -2.55, 100)
        cabinet(R, .05, 'right', '#5f7f73'); cabinet(R, -.43, 'right', '#5f7f73'); door(R, -1.24, 'right', '#8d9b95', fr='#32433e'); coat_stand(2.2, -2.75, '#6c7d86', False); ceiling(L, R, S, N, H, '#d3d8d0', panels=((2, 2), (6, 2), (2, 5), (6, 5)), on=1.6)
    area((0, -1.5, 1.85), (0, -1.4, -1), 2.6, 42, '#fff0d8'); area((0, -1.7, -.4), (0, -1.7, 2), 2.8, 7, '#ffeed6'); return ex

def theater_note():
    """The office of a small company: more desks than this one (twelve people work here), coats by the door. No flags, no names, no American things."""
    ex = scenes.theater_note(); L, R, N, S, H = -2.6, 4.2, 1.15, -4.4, 2.7; c, t = '#c9cfbf', '#f1ead9'
    boards(L, R, S, N, ['#9a7a58', '#8f7050', '#a58462'], .2, 6); side_walls(L, R, S, N + .1, H, c, t); [box(x, N + .106, 0, w, .2, H, c) for x, w in ((-2.3, .62), (3.1, 2.22))]; box(.3, N + .012, 0, 5.8, .024, .0001, t); ceiling(L, R, S, N + .02, H, panels=((3, 2), (8, 2), (3, 6), (8, 6)), on=1.8); [box(sx * 1.03, .35 + sy * .58, 0, .06, .06, .70, '#5b3f29') for sx in (-1, 1) for sy in (-1, 1)]
    day = [o for o in lights() if o.location.y > .9]; bpy.context.view_layer.update(); c_ = bpy.data.collections.new('window')
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and len(o.data.vertices):
            q = [o.matrix_world @ v.co for v in o.data.vertices]
            if min(p.y for p in q) > 1.0 and max(p.y for p in q) < 1.3 and min(p.z for p in q) > .855 and max(p.z for p in q) < 2.5: c_.objects.link(o)
    for q in c_.collection_objects: q.light_linking.link_state = 'EXCLUDE'
    for o in day: o.light_linking.receiver_collection = c_
    def desk(x, y, rz, seed):
        r = random.Random(seed)
        with grab() as G:
            box(0, 0, .70, 1.5, .75, .04, '#9b7350', .008); [box(sx * .7, sy * .32, 0, .05, .05, .70, '#59676a') for sx in (-1, 1) for sy in (-1, 1)]; box(.45, .02, .1, .4, .6, .58, '#c9cbc2', .01)
            box(0, .2, .74, .22, .16, .012, '#2b3638', .003); box(0, .22, .75, .04, .03, .13, '#2b3638'); box(0, .20, .84, .55, .03, .34, '#1f2a2c', .008); box(0, .183, .86, .51, .003, .29, mat('#35575a', .3, emit=.25)); box(0, -.08, .74, .42, .13, .014, '#2b3436', .004); box(-.48, .05, .74, .22, .30, .03 + r.random() * .05, r.choice(('#a4553f', '#2f6f5c', '#c98a2b')), .003); lathe([(.03, 0), (.037, .006), (.039, .09), (.036, .09), (.034, .02), (0, .018)], r.choice(('#c98a2b', '#d9d3bf', '#3f7d6c')), (.36, -.1, .74), 12)
        group(G.objs, (x, y, 0), rz); a = math.radians(rz); office_chair(x + .68 * math.sin(a), y - .68 * math.cos(a), rz + 180 + r.uniform(-20, 20), r.choice(('#2f6d5a', '#44585a')))
    desk(-2.15, -1.0, 90, 1); desk(-2.15, -2.75, 90, 2); desk(3.75, -2.35, -90, 3); desk(3.75, -.65, -90, 4); bookcase(2.85, N, 'back', 1.5, 1.5, 4, 61, '#b98d5f', '#a87e52', d=.34); framed(3.0, N, 2.02, .8, .5, 'back', hills('#8fb0b4', '#5f8f7b', '#3f6d5a'))
    with grab() as G: box(0, -.02, 0, 1.2, .03, 1.0, '#59676a', .006); box(0, -.038, .04, 1.12, .006, .92, mat('#f4f4ec', .25, spec=.7)); box(0, -.07, -.02, .5, .07, .02, '#59676a'); [box(-.12 + k * .12, -.075, .0, .09, .018, .018, q) for k, q in enumerate(('#a4553f', '#2f6f5c', '#2b3a57'))]
    facing(G.objs, L, .36, 1.05, 'left'); door(R, .55, 'right', '#8a6243', fr=t, plate=False); model('house', 'Houseplant_4', -2.2, .75, 0, 20, h=1.1, col={'Black': '#c0c7bd', 'Plant_Green': '#3f7d52'}); poster(L, -1.9, 1.35, 1.35, .95, 'left', '#c9ab7c')
    area((.6, -1.4, 2.55), (.6, -1.4, 0), 2.8, 42, '#fff2dc'); area((.6, -1.8, .3), (.6, -1.8, 2.7), 3, 9, '#fff0da'); return ex

def silent_log():
    """The shop. One door, no window, no hatch and no second way out, exactly as the case says."""
    ex = scenes.silent_log(); old = lights(); L, R, N, S, H = -3.0, 3.0, 1.2, -4.2, 2.9; c, t = '#9fb5a6', '#efe8d6'; r = random.Random(8)
    ground(L, R, S, -2.2, .6, ['#9a8468', '#8f795d'], jit=0, seed=2); side_walls(L, R, S, N, H, c, t, ceil='#dfe2da')
    for x in (-1.8, 0, 1.8): box(x, -1.6, H - .05, .09, 4.6, .05, '#59676a', .01); [lathe([(.05, .16), (.075, 0), (.065, .01)], '#2b3638', (x + .02, y, H - .22), 10) and cyl(x + .02, y, H - .215, .055, .008, mat('#fff0cf', .5, emit=5), 10) for y in (-3.2, -1.7, -.3)]
    def rack(y, side, w, seed):
        r = random.Random(seed)
        with grab() as G:
            box(0, -.02, 0, w, .04, 2.05, '#a87e52'); [box(s * (w / 2 - .02), -.2, 0, .04, .4, 2.05, '#b98d5f', .005) for s in (-1, 1)]; box(0, -.2, 2.02, w, .42, .04, '#b98d5f', .005)
            for z in (.12, .60, 1.06, 1.52):
                box(0, -.2, z - .03, w - .06, .4, .03, '#b98d5f'); box(0, -.405, z - .035, w - .06, .008, .045, '#efe8d6'); u = -w / 2 + .14; kind = r.randrange(4)
                while u < w / 2 - .1:
                    q = r.choice(BOOKS[:6]); 
                    if kind == 0: cyl(u, -.24, z, .055, .17, q, 10); cyl(u, -.24, z + .17, .057, .02, '#d8b160', 10); u += .135
                    elif kind == 1: box(u, -.24, z, .13, .16, r.uniform(.22, .30), q, .004); u += .155
                    elif kind == 2: lathe([(.045, 0), (.05, .02), (.05, .16), (.018, .22), (.02, .27)], mat(q, .3, spec=.6), (u, -.24, z), 10); u += .125
                    else: lathe([(.09, 0), (.12, .10), (.115, .10), (.08, .01)], '#c79f70', (u, -.23, z), 10); [ico(u + .05 * math.cos(a), -.23 + .05 * math.sin(a), z + .115, .042, q, sub=1, jit=.05) for a in (0, 1.57, 3.14, 4.71)]; u += .28
        facing(G.objs, L if side == 'left' else R, y, 0, side)
    for i, y in enumerate((-3.25, -1.75)): rack(y, 'left', 1.44, 70 + i); rack(y, 'right', 1.44, 80 + i)
    rack(-.25, 'left', 1.44, 90); framed(R, .0, 1.75, .85, .6, 'right', hills('#c98a2b', '#a4553f', '#7d3f35', '#f0dcae'))
    with grab() as G: # table with crates in the middle of the shop
        for sx in (-1, 1):
            box(sx * .33, 0, .421, .58, .44, .02, '#a87e52'); [box(sx * .33, sy * .23, .42, .58, .02, .20, '#b98d5f') for sy in (-1, 1)]; [box(sx * .33 + k * .30, 0, .42, .02, .46, .20, '#b98d5f') for k in (-1, 1)]
            for k in range(14): ico(sx * .33 + r.uniform(-.23, .23), r.uniform(-.17, .17), .56 + r.uniform(0, .05), .055, '#b5432f' if sx < 0 else '#d8a93f', sub=1, jit=.05, seed=k)
        box(0, 0, .38, 1.45, .7, .04, '#8a6243', .01); [box(sx * .66, sy * .29, 0, .06, .06, .38, '#6b4a30') for sx in (-1, 1) for sy in (-1, 1)]
    group(G.objs, (1.75, -1.35, 0), 90)
    with grab() as G: [tube([(sx * .17, sy * .12, z) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))], .008, '#3f7d6c', 6, True) for z in (0.02, .07, .12, .17, .22, .27, .32, .37)]; [tube([(sx * .17, sy * .12, 0), (sx * .17, sy * .12, .38)], .008, '#3f7d6c') for sx in (-1, 0, 1) for sy in (-1, 1)]
    group(G.objs, (-1.95, -.62, 0), 12)
    spare(old, H - .25); area((0, -1.8, 2.75), (0, -1.8, 0), 2.8, 60, '#fff0d8'); area((0, -2, .2), (0, -2, 2.8), 3, 10, '#ffeed6'); return ex

def four_rooms():
    """The end of a guest-house corridor: four doors in a row, and to the sides only a window and the stairs down. No fifth door."""
    ex = scenes.four_rooms(); old = lights(); L, R, N, S, H = -4.5, 4.5, 1.0, -7.2, 3.1; c, t = '#6f9181', '#e9e0cb'
    side_walls(L, R, S, N, H, c, t, ceil='#cfd3c8'); ground(L, R, S, -3, .7, ['#7d5d45', '#73543d'], jit=0, seed=4); [box(s * 4.46, (S + N) / 2, .95, .05, N - S, .05, t) for s in (-1, 1)]; [box(s * 4.46, (S + N) / 2, H - .1, .07, N - S, .1, t) for s in (-1, 1)]
    with grab() as G: # window: night, trees and a moon
        box(0, -.02, 0, 1.7, .08, 1.75, '#efe8d6', .012); box(0, -.065, .09, 1.52, .01, 1.57, mat('#16283a', .15, spec=.8, emit=.35)); flat([(-.76, .09), (.76, .09), (.76, .30)] + [(.70 - i * .056, z) for i, z in enumerate([.27, .50, .26, .39, .24, .33, .25, .58, .27, .36, .22, .30, .21, .42, .24, .53, .28, .37, .25, .46, .27, .62, .30, .41, .28])] + [(-.76, .34)], '#0b171f', -.0715); cyl(.42, -.071, 1.22, .09, .004, mat('#f0ead0', .5, emit=1.6), 20, rot=(90, 0, 0)); box(0, -.0865, .09, .05, .03, 1.57, '#efe8d6'); box(0, -.085, .9, 1.52, .03, .05, '#efe8d6'); box(0, -.12, -.06, 1.95, .26, .06, '#efe8d6', .01); [curtain_side(s * .98, -.12, -.45, 1.9, '#7d3f35', .34, 6) for s in (-1, 1)]; tube([(-1.25, -.12, 1.93), (1.25, -.12, 1.93)], .018, '#c79a45')
    facing(G.objs, L, -2.4, .95, 'left'); armchair(-3.75, -.75, 55, '#2f6d5a'); armchair(-3.75, -4.0, 118, '#2f6d5a')
    cyl(-3.85, -2.4, .50, .36, .035, '#7a5233', 16); cyl(-3.85, -2.4, 0, .035, .5, '#5b3f29', 8); cyl(-3.85, -2.4, 0, .2, .03, '#5b3f29', 12); lathe([(.05, 0), (.075, .09), (.035, .19), (.045, .22)], '#c7a24a', (-3.85, -2.4, .535), 10); [ico(-3.85 + .07 * math.cos(a), -2.4 + .07 * math.sin(a), .84, .06, q, sub=1, jit=.12, seed=i) for i, (a, q) in enumerate(((0, '#efe6d0'), (2.1, '#e58aa0'), (4.2, '#efe6d0')))]
    # staircase down, seen from above behind its rail
    box(3.62, -2.6, .004, 1.55, 2.5, .004, '#171d1f'); 
    for i in range(7): box(3.62, -1.55 - i * .30, .006 + .0005 * i, 1.5, .27, .002, vary('#5b4636', .02) if i < 1 else ['#5b4636', '#4e3c2f', '#41332a', '#352b25', '#2a2421', '#201e1e', '#171a1b'][i])
    P = [(2.82, -1.4), (2.82, -3.88), (4.42, -3.88)]; [cyl(x, y, 0, .045, 1.02, '#7a5233', 8) or ico(x, y, 1.06, .055, '#7a5233', sub=1, jit=0) for x, y in P[:2]]
    for (ax, ay), (bx, by) in zip(P, P[1:]): tube([(ax, ay, .95), (bx, by, .95)], .032, '#7a5233', 8); n = int(math.hypot(bx - ax, by - ay) / .13); [cyl(ax + (bx - ax) * k / n, ay + (by - ay) * k / n, 0, .014, .94, '#e9e0cb', 6) for k in range(1, n)]
    framed(R, -.55, 1.75, 1.0, .72, 'right', hills('#8fb0b4', '#5f8f7b', '#3f6d5a')); framed(R, -4.9, 1.75, 1.0, .72, 'right', hills('#c9a566', '#8f7a48', '#6a5c40', '#ecdcb8'))
    for x, y in ((4.42, -2.3), (-4.42, -5.4)): s = 1 if x > 0 else -1; lathe([(.02, 0), (.09, .14), (.085, .14), (.015, .01)], mat('#f2dfb5', emit=.8), (x - s * .06, y, 2.02), 8); point((x - s * .12, y, 2.25), 7, '#ffd9a0', .05)
    with grab() as G: cyl(0, 0, 0, .14, .03, '#c79a45', 14); lathe([(.24, -.02), (.16, .16), (.15, .16), (.23, -.02)], mat('#f2dfb5', emit=.9), (0, 0, -.32), 14); cyl(0, 0, -.18, .01, .2, '#c79a45', 6)
    group(G.objs, (0, -2.9, H - .03)); point((0, -2.9, 2.62), 9, '#ffd9a0', .1); spare(old, H - .02); area((0, -3.6, 2.95), (0, -3.6, 0), 5, 120, '#e6e6e2'); area((0, -4, .3), (0, -4, 3), 4.5, 16, '#dfe2e2'); return ex

def the_match():
    """A detective's office at night: lamp, files, a door with frosted glass and light behind it."""
    ex = scenes.the_match(); L, R, N, S, H = -2.0, 2.4, .40, -3.2, 2.75
    with lowered():
        study(L, R, S, N + .1, H, '#4a6b5e', 7); box(.2, N - .072, 0, R - L - .048, .024, .11, '#d9cdb2'); box(2.25, N, 0, .5, .12, H, '#4a6b5e'); box(0, N, 0, 4.0, .12, -.05 - FLOOR, '#4a6b5e'); box(0, N, 2 - FLOOR, 4.0, .12, H - 2 + FLOOR, '#4a6b5e'); [box(sx * 1.2, sy * .42, 0, .07, .07, .71, '#4a3424', .01) for sx in (-1, 1) for sy in (-1, 1)]
        for i in range(2): bookcase(L, -.70 - i * 1.06, 'left', 1.04, 2.2, 5, 101 + i, '#6b4a30', cs=['#2f6f5c', '#7d5a3c', '#a4553f', '#44585a', '#d9cdb2'])
        armchair(-1.35, -2.35, 70, '#7d3f35'); cabinet(1.70, N, 'back', '#5f7f73', d=.5); lathe([(.05, 0), (.075, .05), (.08, .13), (.07, .13), (.06, .02)], '#a4553f', (1.7, .14, 1.32), 10); [ico(1.7 + .05 * math.cos(a), .14 + .05 * math.sin(a), 1.52, .075, '#3f7d52', (1, 1, 1.1), 1, .16, i) for i, a in enumerate((0, 1.6, 3.1, 4.7))]
        with grab() as G: # door with frosted glass
            w = '#7a5233'; box(0, -.012, 0, .9, .045, .95, w, .006); [box(s * .39, -.012, .95, .12, .045, 1.10, w) for s in (-1, 1)]; box(0, -.012, 1.93, .66, .045, .12, w); box(0, -.02, .95, .66, .015, .98, mat('#e9d9a8', .6, emit=.75)); box(0, -.04, .16, .62, .012, .62, '#8a5f3d', .008); [box(s * .495, -.02, 0, .09, .07, 2.05, '#d9cdb2', .012) for s in (-1, 1)]; box(0, -.0205, 2.05, 1.08, .071, .09, '#d9cdb2', .012); m = mat('#d8b160', .35, .6); box(.365, -.042, .92, .045, .012, .2, m, .004); cyl(0, 0, 0, .028, .05, m, 12, rot=(90, 0, 0)).location = (.365, -.075, 1.03)
        facing(G.objs, R, -.62, 0, 'right'); coat_stand(1.95, -2.65); a = floor_lamp(-1.70, .12, 1.6)
        rug = [(1.15 * sx, .8 * sy) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; poly(rug, .010, '#2f5d4c', (.2, -1.6, 0)); poly([(x * .9, y * .86) for x, y in rug], .003, '#c9b98a', (.2, -1.6, .010)); poly([(x * .84, y * .77) for x, y in rug], .003, '#386b58', (.2, -1.6, .013))
    r = random.Random(9); cc = ['#8f8270', '#7d5546', '#8b9086', '#9a8b74', '#6f7a80']; k = 0 # the city goes on to both sides, as far as the window shows
    for row in range(5):
        for s, x in ((-1, -31 - row * 11), (1, scenes.CITY_END[row])):
            while abs(x) < 58 + row * 24:
                w = r.choice((7.05, 9.4, 9.4)); k += 1; x += s * w
                scenes.cityhouse(x - s * w / 2, 38 + row * 17, -23.5 + row * 5.4 + r.uniform(-.8, .8), 0, w, 10, r.choice((3, 4, 4)), 'brick' if k % 5 == 1 else 'plaster', cc[k % 5], trim='#a39b8a', frame='#bdb7a8', roof=('#5d352a', '#3a4349')[r.random() < .4], seed=300 + k, lit=.36, glow=1.5)
        for s in (-1, 1): point((s * (38 + row * 14), 34.5 + row * 17, -17 + row * 5.4), 420, '#ffb765', .2)
    point((a[0], a[1], a[2] + FLOOR), 9, '#ffcf8a', .08); area((2.2, -.62, .7), (0, -.6, -.3), .6, 6, '#ffdc9a'); area((.2, -1.4, 1.9), (.2, -1.4, -1), 2.2, 11, '#c9d8ea'); area((.2, -1.6, -.4), (.2, -1.6, 2), 2.4, 2.5, '#ffd9a8'); return ex

def through(lights, objs): # the sun of the picture was set without a roof and without these neighbours: they throw no shadow into the scene
    c = bpy.data.collections.new('through'); [c.objects.link(o) for o in objs if o.type == 'MESH']
    for q in c.collection_objects: q.light_linking.link_state = 'EXCLUDE'
    for o in lights: o.light_linking.blocker_collection = c
def bench(x, y, rz, z=0):
    with grab() as G: [box(0, -.2 + i * .13, .42, 1.6, .11, .04, '#8a6243', .006) for i in range(4)]; [box(0, .27, .55 + i * .14, 1.6, .04, .11, '#8a6243', .006) for i in range(3)]; [tube([(s * .65, -.22, 0), (s * .65, -.2, .42), (s * .65, .24, .42), (s * .65, .30, .95)], .022, '#2c363a') or tube([(s * .65, .20, 0), (s * .65, .24, .42)], .022, '#2c363a') for s in (-1, 1)]
    return group(G.objs, (x, y, z), rz)

def the_screening():
    """The lobby goes on: ceiling, reception and lifts on the left, a seating corner, a wall with pictures on the right. Nobody else is stopped, nobody is searched."""
    ex = scenes.the_screening(); old = lights(); L, R, N, S, H = -13.0, 8.0, 9.0, -11.0, 4.2; w, t = '#d9dcd2', '#5b6663'
    with grab() as NEW:
        ground(L, R, S, -4, 1.0, [mat(c, .35, spec=.5) for c in ('#b9bdb5', '#b3b7af', '#bec2ba')], jit=0, seed=4); side_walls(L, R, S, N + .1, H, w, t)
        ceiling(L, R, S, N + .05, H, '#dfe2da', 1.0, panels=[(i, j) for i in (2, 6, 10, 14, 18) for j in (3, 7, 11, 15)], on=2.2)
        box(R - .06, .6, 0, .12, 6.4, H, '#3f6d5a'); framed(R - .12, 2.4, 2.0, 1.5, 1.05, 'right', hills('#8fb0b4', '#5f8f7b', '#3f6d5a')); framed(R - .12, .4, 2.0, 1.5, 1.05, 'right', hills('#c9a566', '#8f7a48', '#6a5c40', '#ecdcb8')); framed(R - .12, -1.6, 2.0, 1.5, 1.05, 'right', hills('#a9c0cb', '#6f93a5', '#44687c'))
        for y in (2.2, -.6): # benches under the pictures
            box(7.35, y, .36, .55, 2.2, .10, '#2f6d5a', .03); [box(7.35, y + s * .85, 0, .45, .06, .36, '#3a474a') for s in (-1, 1)]
        model('house', 'Houseplant_4', 7.3, .82, 0, 40, h=1.5, col={'Black': '#5b6663', 'Plant_Green': '#3f7d52'}); door(R, 5.7, 'right', '#6f8078', fr='#3a474a')
        # reception and two lifts on the far left
        box(-10.6, 2.4, 0, .75, 4.4, 1.08, '#8a6243', .02); box(-10.55, 2.4, 1.08, 1.0, 4.6, .05, '#e9e6da', .01); [box(-10.21, .6 + i * .6, .12, .02, .54, .86, '#a87e52', .006) for i in range(7)]; box(L + .08, 2.4, 0, .1, 5.4, H, '#3f6d5a')
        with grab() as G: text('RECEPTION', 0, -.02, 0, .42, '#efe6cf', ext=.015)
        facing(G.objs, L + .14, 2.4, 2.6, 'left'); [box(-10.6, y, 1.13, .04, .55, .36, '#1f2a2c', .008) for y in (1.5, 3.3)]; model('house', 'Houseplant_1', -12.2, 5.8, 0, 10, h=1.5, col={'Black': '#5b6663', 'Plant_Green': '#3f7d52'})
        for y in (-2.4, -4.6):
            with grab() as G: box(0, -.03, 0, 1.55, .08, 2.45, '#59676a', .01); [box(s * .335, -.075, .03, .655, .02, 2.25, mat('#aeb7b5', .3, .7), .004) for s in (-1, 1)]; box(1.0, -.02, 1.05, .10, .03, .22, '#59676a', .005); cyl(0, 0, 0, .025, .01, mat('#f2dfb5', emit=1.6), 12, rot=(90, 0, 0)).location = (1.0, -.04, 1.16); box(0, -.08, 2.29, .34, .012, .11, mat('#1f2a2c', .3)); text('1' if y > -3 else '4', 0, -.09, 2.345, .09, mat('#f2c46d', emit=2))
            facing(G.objs, L, y, 0, 'left')
        # seating corner
        poly([(-1.7, -1.3), (1.7, -1.3), (1.7, 1.3), (-1.7, 1.3)], .012, '#3f6d5a', (-6.2, -2.6, .002)); [armchair(x, y, rz, c) for x, y, rz, c in ((-7.3, -2.0, 90, '#c98a2b'), (-7.3, -3.2, 90, '#c98a2b'), (-5.1, -2.6, -90, '#5d7f9a'))]; cyl(-6.25, -2.6, .40, .42, .035, '#8a6243', 16); cyl(-6.25, -2.6, 0, .04, .4, '#3a474a', 8); cyl(-6.25, -2.6, 0, .24, .02, '#3a474a', 14); [box(-6.3 + i * .06, -2.6 + i * .1, .436 + i * .008, .21, .28, .008, q, 0, (0, 0, 20 * i)) for i, q in enumerate(('#efe6d0', '#a4553f'))]
    spare([o for o in old if o.data.type != 'SUN'], H - .1); through([o for o in old if o.data.type == 'SUN'], NEW.objs)
    area((-2, 1, 4.05), (-2, 1, 0), 9, 620, '#fbf4e6'); area((-8, -2.6, 4.05), (-8, -2.6, 0), 6, 260, '#fff1dc'); area((-2, 0, .5), (-2, 0, 4), 9, 60, '#f3efe6'); return ex

def one_way_tracks():
    """The valley around the cabin: the ploughed road goes on, the slope we stand on, forest and mountains. No other track, no car and no other building."""
    ex = scenes.one_way_tracks(); sn = ['#f1f6f8', '#eaf1f5', '#f5f8f8']; import mathutils; nz = mathutils.noise.noise
    land = lambda x, y: .16 + .07 * math.sin(x * .9 + 1) * math.cos(y * .7) + .03 * math.sin(x * 2.1 + y * 1.7) + max(0, y - 7) * .16 + max(0, abs(x) - 7) * .10
    ss = lambda q: (lambda k: k * k * (3 - 2 * k))(min(1, max(0, q)))
    def side(x, y): return land(x, y) * ss((y + 3.0) / 4) + .30 * math.exp(-((y + 2.9) / .5) ** 2) - .06 * ss((-3.0 - y) / .3) + (.03 if abs(x) > 23 else -.06)
    for a, b in ((-95, -24), (24, 95)): ground(a - 1.5 * (a > 0), b + 1.5 * (b < 0), -3.4, 34, .9, sn, side, .15, 21); ground(a, b, -7.5, -3.0, 1.2, [mat(c, .55, spec=.5) for c in ('#6c777c', '#667176', '#727d81')], lambda x, y: 0, .1, 6)
    ground(-95, 95, 33, 60, 3, sn, lambda x, y: land(x, y) - .15, .2, 22); box(0, 10, -.4, 240, 160, .05, '#eaf1f5')
    near = lambda x, y: 2.72 * ss((-7.55 - y) / 3.1) + max(0, -11 - y) * .10 + .28 * math.exp(-((y + 8.0) / .30) ** 2) * (.8 + .5 * nz(mathutils.Vector((x * 1.7, 1, 0)))) + .10 * nz(mathutils.Vector((x * .35, y * .35, 7))) + (-.06 if y > -7.45 else 0) + max(0, abs(x) - 16) * .05 * ss((-8.5 - y) / 3)
    ground(-40, 40, -30, -7.4, .33, sn, near, .16, 23); [ground(a, b, -30, -7.4, 1.4, sn, near, .1, 24) for a, b in ((-95, -39.8), (39.8, 95))]
    r = random.Random(5)
    for i, (x, y, h) in enumerate(((-10.5, -10.6, 5.2), (-14.5, -12.6, 6.6), (-17.5, -9.9, 5.4), (-22, -11.5, 6.8), (-28, -10.2, 6), (-35, -12, 7), (-13, -15.5, 7), (31, -10.6, 6), (37, -11.6, 7), (44, -10.4, 6.4))): pine(x, y, near(x, y) - .15, h, 70 + i, True)
    k = 0
    for x0, x1 in ((-60, -16), (17, 60)):
        for i in range(24):
            x = r.uniform(x0, x1); y = r.uniform(2.5, 27)
            if x > 0 and y < 5: continue
            pine(x, y, land(x, y) - .15, r.uniform(5, 7.6), 100 + k, True); k += 1
    for x in (-12.6, -19.8, -27, 11.8, 19, 26.2, 33.4): box(x, -3.45, -.02, .05, .05, 1.2, '#c98a2b'); box(x, -3.45, .88, .054, .054, .16, '#f4eede')
    for i, (x, y, q, c) in enumerate(((-66, 52, 20, '#afc5d5'), (-84, 30, 22, '#a9c0d3'), (-96, 6, 21, '#b4c9d9'), (-100, -18, 23, '#a9c0d3'), (68, 54, 21, '#a9c0d3'), (88, 32, 22, '#b9cedd'), (100, 8, 21, '#a4bccf'), (104, -18, 23, '#b4c9d9'))): lathe([(q * 1.4, -3), (q * .66, q * .45), (q * .336, q * .72)], c, (x, y, 0), 7, None, i * .37); lathe([(q * .336, q * .72), (0, q)], '#f1f6f8', (x, y, 0), 7, None, i * .37)
    for x, y, z, s, q in ((-70, 60, 44, 9, 1), (74, 62, 48, 10, 2), (96, -4, 46, 9, 3), (-96, -8, 50, 10, 4)): cloud(x, y, z, s, q, ('#f3dccb', '#efe0d6', '#f6e6da'))
    return ex

def two_interviews():
    """The street at night on both sides of us. No second van, blue or green."""
    ex = scenes.two_interviews(); W_ = [('plaster', '#a89482'), ('plaster', '#9fa79a'), ('brick', '#8a4f3c'), ('plaster', '#b9a98a')]
    ground(-3.4, 3.4, -44, -9, 1.3, [mat(c, .45, spec=.5) for c in ('#3a444b', '#353f46', '#3f494f')], jit=.2, seed=9); [box(s * 5.2, -27, 0, 3.6, 34, .15, '#6d757a', .02) for s in (-1, 1)]; [box(0, -9.4 - i * 3.4, .003, .13, 1.7, .006, '#b9c0b8') for i in range(9)]; under('#2c363c', -.05, 160)
    for s, y in ((-1, -4), (1, -1.5)):
        for i, w in enumerate((9.4, 9.4, 11.75)): y -= w; st, c = W_[(i + (s > 0)) % 4]; cityhouse(s * 6.9, y + w / 2, .15, -90 * s, w, 9, (4, 3, 4)[i], st, c, trim='#cfc8b8', frame='#d9d5ca', roof=('#4a5257', '#7a4334')[i % 2], seed=90 + i + 5 * (s > 0), shop=(('CAFE', '#2c4a5e', 1) if s > 0 else ('BOOKS', '#5b3a34', 1)) if i == 0 else None, lit=.22, glow=1.5)
    def lamp(s, y): tube([(s * 3.75, y, 0), (s * 3.75, y, 4.6), (s * 3.5, y, 5.0), (s * 2.8, y, 5.1)], .055, '#2c363a', 8); box(s * 2.75, y, 5.0, .55, .22, .1, '#2c363a'); box(s * 2.75, y, 4.97, .42, .16, .03, mat('#ffdca0', emit=6)); spot((s * 2.75, y, 4.95), (s * 2.3, y, 0), 170, 125, '#ffcf8c', .9, .12)
    lamp(-1, -3.4); lamp(1, -13.5); bench(-6.1, -6.4, 90, .15); bin_(-6.2, -7.8); model('veh', 'Sedan', -2.5, -8.6, 0, 0, l=4.6, col={'body grey': '#6d4a3a'}); tree(-4.6, -1.0, .15, 4.4, 5); tree(4.9, -6.6, .15, 4.2, 6)
    with grab() as G: box(0, 0, 0, .06, .06, 1.1, '#2c363a'); box(0, -.03, 1.0, .42, .28, .55, '#c98a2b', .02); box(0, -.175, 1.38, .30, .01, .035, '#2c363a')
    group(G.objs, (4.05, -1.3, .15), -70); r = random.Random(31)
    for i in range(150): # stars
        a, b = r.uniform(-1.9, 1.9), r.uniform(.42, 1.0); d = 150; ico(2 + d * math.sin(a) * math.cos(b), -4 + d * math.cos(a) * math.cos(b), d * math.sin(b), r.choice((.10, .14, .19)), mat('#e6eefc', emit=1.6), sub=0, jit=0)
    for o in lights(): # the two soft lamps of the picture end in a hard edge on the houses beside us: moonlight along the street instead
        if o.data.type == 'AREA': bpy.data.objects.remove(o)
    for az in (163, 197): sun(38, az, .42, '#a9c4e8', 14)
    return ex

def speed_sign():
    """The crossing from above, with the rest of its blocks: a small square under us, more houses down the streets. No second warning sign."""
    ex = scenes.speed_sign(); old = lights(); q = 6.3; m = mat('#eceee6', .6); ASP = ['#566167', '#515c62', '#5b666c']; P = '#c3c2b4'; under('#b9b8aa', -.06, 260)
    ground(-60, 60, -80, -26, 2, ASP, lambda x, y: 0, .2, 6); [ground(a, b, -80, 70, 4, ASP, lambda x, y: 0, .1, 7) for a, b in ((-110, -60), (60, 110))]
    for sx in (-1, 1): box(sx * (3.3 + 11.4), -52.5, 0, 22.8, 53, .14, P); [box(sx * (26 + 42), sy * 36.65, 0, 84, 66.7, .14, P) for sy in (-1, 1)]
    for i in range(7, 26): box(0, -(7 + i * 2.6), .004, .13, 1.3, .008, m); [box(s * (7 + i * 2.6), 0, .004, 1.3, .13, .008, m) for s in (-1, 1)]
    # the block on our left: a small square with trees, then houses
    cityhouse(-q - 16.5, -q, .14, 180, 11.8, 11.8, 3, 'plaster', '#d9c9a2', trim='#f3ecdb', roof='#a34d33', seed=61, sides='fl', shop=('BOOKS', '#3a4a66'))
    cityhouse(-q - 11.2, -23.2, .14, 90, 9.4, 10, 3, 'brick', '#94503c', seed=69, roof='#4a5257')
    for k in range(4): cityhouse(-q - 27.1 - k * 9.4, -q, .14, 180, 9.4, 10, (4, 3, 4, 3)[k], ('brick', 'plaster', 'plaster', 'brick')[k], ('#94503c', '#c9d3c2', '#e6cdb8', '#a4583f')[k], seed=62 + k)
    for k in range(5): cityhouse(-q, -29 - k * 9.4, .14, 90, 9.4, 10, (3, 4, 3, 4, 3)[k], ('plaster', 'brick', 'plaster', 'plaster', 'brick')[k], ('#c7d0cf', '#9a5a44', '#e3d6b8', '#dfe0d2', '#8d5a48')[k], seed=70 + k, roof=('#4a5257', '#a34d33')[k % 2])
    for k in range(4): cityhouse(-q - 11.8 - 32.9 - k * 9.4, q, .17, 0, 9.4, 10, (3, 4, 3, 4)[k], ('plaster', 'brick')[k % 2], ('#e6d9bd', '#94503c')[k % 2], seed=80 + k); cityhouse(q + 11.8 + 32.9 + k * 9.4, q, .17, 0, 9.4, 10, (4, 3, 4, 3)[k], ('plaster', 'brick')[k % 2], ('#c9d3c2', '#8d5a48')[k % 2], seed=84 + k)
    for k in range(5): cityhouse(34 + k * 9.4, -q, .14, 180, 9.4, 10, (3, 4, 3, 3, 4)[k], ('plaster', 'plaster', 'brick', 'plaster', 'brick')[k], ('#e6d3a8', '#d5dadb', '#94503c', '#e3c9a4', '#9a5a44')[k], seed=90 + k, roof=('#a34d33', '#4a5257')[k % 2])
    for x0, x1, y0, y1 in ((-15.4, -6.2, -20, -6.4), (6.4, 25, -25, -6.4)): poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], .05, '#7ba65e', (0, 0, .14)); poly([(x0 + 2, y0), (x0 + 3.6, y0), (x1 - 2, y1), (x1 - 3.6, y1)], .012, '#cdbf9c', (0, 0, .19))
    for i, (x, y, h) in enumerate(((-13.6, -8.2, 4.6), (-8, -15.8, 4.4), (-14, -17.5, 4.8), (17.5, -8.4, 4.3), (23.6, -9.5, 4.8), (20.5, -14.4, 4.6), (30, -8, 4.4))): tree(x, y, .15, h, 40 + i)
    bench(-9.6, -9.2, 200, .19); bench(15.4, -11.2, 160, .19); bed(-11.8, -11.4, 2.2, 1.5, 11).location.z = .19; bed(19.6, -10.9, 2.2, 1.5, 12).location.z = .19
    lamp_post(-4.3, -13, 5.6, 0); lamp_post(13.5, -4.4, 5.6, 90); model('veh', 'Sedan', 1.65, -22.5, 0, 0, l=4.6, col={'body grey': '#5b7f6d'}); model('veh', 'Hatchback', -25, -1.65, 0, 90, l=4.1, col={'body dark yellow': '#d9d5c8'}); model('veh', 'Hatchback', 27, 1.65, 0, -90, l=4.1, col={'body dark yellow': '#5d7f9a'})
    for x, y, z, s, k in ((-60, 80, 40, 11, 1), (20, 110, 52, 14, 2), (90, 50, 44, 12, 3), (-100, 10, 46, 13, 4), (-80, -60, 44, 12, 5)): cloud(x, y, z, s, k, ('#eef2f0', '#e2eaea', '#f4f6f2'))
    return ex

def two_hospitals():
    """Park, road and town around the two hospitals. Both sides are alike, so that neither of the two looks better."""
    ex = scenes.two_hospitals(); G_ = ['#7ba65e', '#739d57', '#83ad66']; ASP = ['#566167', '#515c62']; under('#7ba65e', -.10, 300)
    ground(-24, 24, -60, -16, 2, G_, jit=.25, seed=5); [ground(a, b, -60, 60, 3, G_, jit=.2, seed=6) for a, b in ((-110, -24), (24, 110))]; ground(-24, 24, 24, 60, 3, G_, jit=.2, seed=7)
    for s in (-1, 1): ground(*sorted((s * 24, s * 110)), -8.6, -4.9, 2, ASP, lambda x, y: .03, 0, 8); [box(s * (25.1 + i * 2.4), -6.75, .035, 1.3, .12, .006, '#eceee6') for i in range(30)]; [box(s * 67, y, 0, 86, .35, .10, '#c3c2b4') for y in (-4.75, -8.75)]
    poly([(-1.1, -60), (1.1, -60), (1.1, -8.9), (-1.1, -8.9)], .012, '#cdbf9c', (0, 0, .004)); poly([(-60, -20.2), (60, -20.2), (60, -18.4), (-60, -18.4)], .012, '#cdbf9c', (0, 0, .002))
    for s in (-1, 1): # car parks left and right, the same on both sides
        box(s * 27, -13.4, 0, 21, 7.2, .035, '#5b666c'); box(s * 27, -9.2, 0, 5, 1.4, .036, '#5b666c'); [box(s * 27 - 10 + i * 2.5, -15, .036, .10, 4.0, .005, '#eceee6') for i in range(9)]
        for i, (n, k, c) in enumerate((('Hatchback', 'body dark yellow', '#5d7f9a'), ('Sedan', 'body grey', '#a4553f'), ('Hatchback', 'body dark yellow', '#d9d5c8'), ('SUV', 'body dark purple', '#4f6d62'), ('Sedan', 'body grey', '#c98a2b'))): model('veh', n, s * 27 - 8.75 + (0, 2, 3, 5, 7)[i] * 2.5, -15, .036, 0, l=(4.1, 4.6)[n != 'Hatchback'], col={k: c})
        for i, (x, y, h) in enumerate(((9.5, -23, 5.4), (15, -26, 6.4), (13.5, -16.6, 4.8), (21, -23, 6), (30, -22.8, 5.8), (40, -14, 6.6), (39, -24, 6.8), (20, -2, 6.6), (24, 1.5, 7.4), (30, -1.6, 6.2), (36, 3, 7.4), (46, -1.5, 6.8), (56, -11, 7), (64, -1.8, 7))): tree(s * x, y, 0, h, 50 + i)
        bench(s * 6, -20.8, 0); bed(s * 4.2, -15.2, 3.2, 1.8, 20 + s)
        for k in range(6): cityhouse(s * (30 + k * 11), 14 + 5 * (k % 2), 0, 0, 10, 9, (3, 2, 3, 2, 3, 2)[k], ('plaster', 'brick')[k % 2], ('#e6d3a8', '#a4583f', '#c9d3c2', '#94503c', '#e6cdb8', '#9a5a44')[k], seed=110 + k, sides='frl', roof=('#a34d33', '#4a5257')[k % 2])
        lamp_post(s * 11.5, -9.4, 6, 90)
    for i in range(11): ico(-120 + i * 24, 120, -6, 18 + 5 * (i % 3), ['#7ea5ab', '#8fb1b3', '#749ca4'][i % 3], (1.4, .5, 1), 1, .1, i + 9)
    for i, (x, y) in enumerate(((-118, 60), (-124, 20), (-120, -24), (118, 60), (124, 20), (120, -24))): ico(x, y, -6, 22, ['#7ea5ab', '#8fb1b3', '#749ca4'][i % 3], (.6, 1.4, .8), 1, .1, i + 40)
    for x, y, z, s, k in ((-46, 90, 38, 11, 1), (24, 120, 52, 15, 2), (80, 50, 42, 12, 3), (-96, 26, 42, 13, 4), (96, -20, 44, 13, 5), (-90, -40, 46, 12, 6)): cloud(x, y, z, s, k, ('#eef2f0', '#e2eaea', '#f4f6f2'))
    return ex
