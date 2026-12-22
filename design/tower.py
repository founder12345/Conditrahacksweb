"""Run blender -b -t 2 -P design/tower.py -- 1800 12 from the project root."""

import bpy, sys
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
size, samples = map(int, sys.argv[-2:])
scene.render.engine = "CYCLES"
scene.cycles.samples = samples
scene.cycles.max_bounces = 3
scene.cycles.use_denoising = False
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = size
scene.render.filepath = "/tmp/tower.png"
scene.world = bpy.data.worlds.new("Softbox")
scene.world.color = (0.76, 0.78, 0.74)
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"


def metal(name, color, rough):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF").inputs
    p["Base Color"].default_value = (*color, 1)
    p["Metallic"].default_value = 0.82
    p["Roughness"].default_value = rough
    return m


steel = metal("Graphite", (0.13, 0.14, 0.123), 0.32)
edge = metal("Nickel", (0.42, 0.43, 0.38), 0.26)
dark = metal("Oxide", (0.038, 0.041, 0.035), 0.42)
curves = {}


def beam(a, b, r=0.48, m=steel):
    if (r, m) not in curves:
        c = bpy.data.curves.new("Girders", "CURVE")
        c.dimensions = "3D"
        c.bevel_depth = r
        c.bevel_resolution = 1
        c.materials.append(m)
        scene.collection.objects.link(bpy.data.objects.new("Structure", c))
        curves[r, m] = c
    s = curves[r, m].splines.new("POLY")
    s.points.add(1)
    for p, v in zip(s.points, [a, b]):
        p.co = (*v, 1)


def box(x, y, z, w, h, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z))
    o = bpy.context.object
    o.dimensions = (2 * w, 2 * w, h)
    o.data.materials.append(m)


def square(z, w, r, m):
    for i in [-1, 1]:
        beam((-w, w * i, z), (w, w * i, z), r, m)
        beam((w * i, -w, z), (w * i, w, z), r, m)


# Height, distance to leg axis and half width of each lattice column.
levels = [
    (0, 66, 11),
    (12, 59, 10),
    (24, 52.4, 9.3),
    (36, 46, 8.6),
    (47, 40.8, 8),
    (58, 36, 7.4),
    (69, 31.8, 7),
    (82, 27.5, 6.6),
    (95, 23.6, 6),
    (107, 20.6, 5.6),
    (117, 18.3, 5.2),
    (130, 15.8, 4.7),
    (144, 13.4, 4.3),
    (159, 11.4, 3.8),
    (174, 9.8, 3.5),
    (190, 8.5, 3.2),
    (206, 7.5, 3),
    (222, 6.7, 2.7),
    (238, 6, 2.5),
    (254, 5.4, 2.3),
    (270, 5, 2.1),
    (280, 4.8, 2),
]


def point(row, i, j):
    z, d, w = row
    return (d + i * w, d + j * w, z)


for k in range(4):

    def rotate(v):
        x, y, z = v
        return [(x, y, z), (-y, x, z), (-x, -y, z), (y, -x, z)][k]

    def line(a, b, r=0.48, m=steel):
        beam(rotate(a), rotate(b), r, m)

    box(*rotate((66, 66, 2)), 12, 4, dark)
    for lo, hi in zip(levels, levels[1:]):
        z, d, w = lo
        t = max(0.44, w / 9)
        for i in [-1, 1]:
            for j in [-1, 1]:
                a = point(lo, i, j)
                line(a, point(hi, i, j), 1.38 * t, steel)
                line(a, point(lo, -i, j), 0.6 * t, edge)
                line(a, point(lo, i, -j), 0.6 * t, edge)
                line(a, point(hi, -i, j), 0.55 * t)
                line(a, point(hi, i, -j), 0.55 * t)
        if z >= 117:

            def inner(row, sign):
                h, c, s = row
                return (sign * (c - s), c + s, h)

            for i in [-1, 1]:
                line(inner(lo, i), inner(hi, -i), 0.77 * t)
            line(inner(lo, 1), inner(lo, -1), 0.68 * t)

    # Curved arch with vertical spandrels
    def arch(u):
        h = 53 - 37 * (u / 50) ** 2 - 7 * (u / 50) ** 6
        return (u, 69 - 0.48 * h, h)

    for u in range(-50, 50, 2):
        line(arch(u), arch(u + 2), 1.18)
        x, y, z = arch(u)
        line((x, y, z + 2), (x, 43, 56), 0.31)
        line((x, y, z + 2), (u + 2, arch(u + 2)[1], arch(u + 2)[2] + 2), 0.45, edge)
    for h, w in [(58, 46), (117, 26), (281, 12)]:
        for i in range(-w, w, 2):
            line((i, w, h + 1), (i, w, h + 5), 0.3, edge)
        for i in range(-w, w, 4):
            line((i, w, h - 4), (i + 2, w, h - 1), 0.49, edge)
            line((i + 2, w, h - 1), (i + 4, w, h - 4), 0.49, edge)
for h, w in [(58, 46), (117, 26), (281, 12)]:
    box(0, 0, h - 2, w, 5, dark)
    box(0, 0, h + 3, w - 3, 5, steel)
    for dz in [-4, 0, 5]:
        square(h + dz, w, 0.7, edge)
    square(h + 1, w, 0.8, steel)
for z, w, h in [
    (289, 8, 6),
    (293, 6, 3),
    (297, 4, 6),
    (302, 2.4, 5),
    (308, 1.4, 10),
    (318, 0.7, 12),
]:
    box(0, 0, z, w, h, steel)
    square(z + h / 2, w, 0.36, edge)
target = Vector((0, 0, 151))


def aim(o):
    o.rotation_euler = (target - o.location).to_track_quat("-Z", "Y").to_euler()


bpy.ops.object.camera_add(location=(440, -970, 374))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 375
cam.data.clip_end = 2000
aim(cam)
for loc, power, width in [
    ((-240, -320, 460), 490000, 170),
    ((190, 140, 360), 650000, 120),
]:
    bpy.ops.object.light_add(type="AREA", location=loc)
    light = bpy.context.object
    light.data.energy = power
    light.data.size = width
    aim(light)
bpy.ops.render.render(write_still=True)
