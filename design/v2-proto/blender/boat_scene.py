# Solace hero render: a paper boat folded from a ruled page, floating on a monsoon river at blue hour,
# lit by Jugnu, a single firefly. Run: blender -b --factory-startup --python boat_scene.py -- <paper.png> <out.png> [samples]
import sys
import math
import bpy
import bmesh
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
PAPER = argv[0] if len(argv) > 0 else "paper-ruled.png"
OUT = argv[1] if len(argv) > 1 else "boat.png"
SAMPLES = int(argv[2]) if len(argv) > 2 else 160

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.render.resolution_x = 1080
scene.render.resolution_y = 1350
scene.render.resolution_percentage = 100
scene.render.film_transparent = False
try:
    scene.view_settings.view_transform = "AgX"
    for look in ("AgX - Medium High Contrast", "Medium High Contrast"):
        try:
            scene.view_settings.look = look
            break
        except TypeError:
            pass
except TypeError:
    pass


def hexrgb(h, a=1.0):
    h = h.lstrip("#")
    srgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    return (*lin, a)


def B(x, y_up, z_depth):
    """Y-up design coordinates to Blender (Z up, camera looking along +Y)."""
    return Vector((x, -z_depth, y_up))


# ---------- The boat ----------
P = {
    "L": (-2.1, 1.02, 0), "R": (2.1, 1.02, 0), "Fm": (0, 0.8, 0.6), "Bm": (0, 0.8, -0.6),
    "Bf1": (-1.0, 0.02, 0.24), "Bf2": (1.0, 0.02, 0.24), "Bb1": (-1.0, 0.02, -0.24), "Bb2": (1.0, 0.02, -0.24),
    "S": (0.04, 2.42, 0), "SL": (-0.9, 0.82, 0.07), "SR": (0.9, 0.82, 0.07), "SLb": (-0.9, 0.82, -0.07), "SRb": (0.9, 0.82, -0.07),
}
FACES = [
    ("L", "Fm", "Bf1"), ("Fm", "Bf2", "Bf1"), ("Fm", "R", "Bf2"),
    ("Bm", "L", "Bb1"), ("Bb2", "Bm", "Bb1"), ("R", "Bm", "Bb2"),
    ("Bf1", "Bf2", "Bb2"), ("Bf1", "Bb2", "Bb1"), ("L", "Bf1", "Bb1"), ("R", "Bb2", "Bf2"),
    ("S", "SL", "SR"), ("S", "SRb", "SLb"),
    ("L", "SL", "Fm"), ("SL", "SR", "Fm"), ("SR", "R", "Fm"),
    ("SLb", "L", "Bm"), ("SRb", "SLb", "Bm"), ("R", "SRb", "Bm"),
]
mesh = bpy.data.meshes.new("Boat")
bm = bmesh.new()
verts = {k: bm.verts.new(B(*v)) for k, v in P.items()}
for f in FACES:
    try:
        bm.faces.new([verts[k] for k in f])
    except ValueError:
        pass
uv = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    for loop in face.loops:
        co = loop.vert.co
        loop[uv].uv = (co.x * 0.21 + 0.5, co.z * 0.36 + 0.05)
bm.to_mesh(mesh)
bm.free()
boat = bpy.data.objects.new("Boat", mesh)
scene.collection.objects.link(boat)
for poly in mesh.polygons:
    poly.use_smooth = True

sub = boat.modifiers.new("Density", "SUBSURF")
sub.subdivision_type = "SIMPLE"
sub.levels = sub.render_levels = 5
warp_tex = bpy.data.textures.new("PaperWarp", "CLOUDS")
warp_tex.noise_scale = 0.7
disp = boat.modifiers.new("Warp", "DISPLACE")
disp.texture = warp_tex
disp.texture_coords = "LOCAL"
disp.strength = 0.03
disp.mid_level = 0.5
split = boat.modifiers.new("Creases", "EDGE_SPLIT")
split.split_angle = math.radians(28)
solid = boat.modifiers.new("Thickness", "SOLIDIFY")
solid.thickness = 0.006
solid.offset = 0.0

boat.location = Vector((0.15, 0.0, -0.11))
boat.rotation_euler = (0.0, math.radians(1.4), math.radians(-20))

# Paper material: printed ruled page, fibre bump, light passes through thin paper.
paper = bpy.data.materials.new("Paper")
paper.use_nodes = True
nt = paper.node_tree
nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputMaterial")
img = nt.nodes.new("ShaderNodeTexImage")
img.image = bpy.data.images.load(PAPER)
img.interpolation = "Cubic"
bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
bsdf.inputs["Roughness"].default_value = 0.74
noise = nt.nodes.new("ShaderNodeTexNoise")
noise.inputs["Scale"].default_value = 420.0
noise.inputs["Detail"].default_value = 8.0
bump = nt.nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.12
bump.inputs["Distance"].default_value = 0.002
trans = nt.nodes.new("ShaderNodeBsdfTranslucent")
mix = nt.nodes.new("ShaderNodeMixShader")
mix.inputs["Fac"].default_value = 0.2
nt.links.new(img.outputs["Color"], bsdf.inputs["Base Color"])
nt.links.new(img.outputs["Color"], trans.inputs["Color"])
nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
nt.links.new(bsdf.outputs[0], mix.inputs[1])
nt.links.new(trans.outputs[0], mix.inputs[2])
nt.links.new(mix.outputs[0], out.inputs["Surface"])
boat.data.materials.append(paper)

# ---------- The river ----------
bpy.ops.mesh.primitive_plane_add(size=300, location=(0, 0, 0))
water = bpy.context.active_object
water.name = "River"
wm = bpy.data.materials.new("Water")
wm.use_nodes = True
wn = wm.node_tree
wn.nodes.clear()
wout = wn.nodes.new("ShaderNodeOutputMaterial")
wb = wn.nodes.new("ShaderNodeBsdfPrincipled")
wb.inputs["Base Color"].default_value = hexrgb("#0B2428")
wb.inputs["Roughness"].default_value = 0.07
wb.inputs["IOR"].default_value = 1.333
tc = wn.nodes.new("ShaderNodeTexCoord")
wave = wn.nodes.new("ShaderNodeTexWave")
wave.wave_type = "BANDS"
wave.bands_direction = "Y"
wave.inputs["Scale"].default_value = 0.9
wave.inputs["Distortion"].default_value = 7.0
wave.inputs["Detail"].default_value = 3.0
wn2 = wn.nodes.new("ShaderNodeTexNoise")
wn2.inputs["Scale"].default_value = 3.0
wn2.inputs["Detail"].default_value = 6.0
madd = wn.nodes.new("ShaderNodeMath")
madd.operation = "ADD"
wbump = wn.nodes.new("ShaderNodeBump")
wbump.inputs["Strength"].default_value = 0.22
wbump.inputs["Distance"].default_value = 0.02
wn.links.new(tc.outputs["Object"], wave.inputs["Vector"])
wn.links.new(tc.outputs["Object"], wn2.inputs["Vector"])
wn.links.new(wave.outputs["Fac"], madd.inputs[0])
wn.links.new(wn2.outputs["Fac"], madd.inputs[1])
wn.links.new(madd.outputs[0], wbump.inputs["Height"])
wn.links.new(wbump.outputs["Normal"], wb.inputs["Normal"])
wn.links.new(wb.outputs[0], wout.inputs["Surface"])
water.data.materials.append(wm)

# ---------- Blue-hour sky ----------
world = bpy.data.worlds.new("BlueHour")
scene.world = world
world.use_nodes = True
gn = world.node_tree
gn.nodes.clear()
gout = gn.nodes.new("ShaderNodeOutputWorld")
bg = gn.nodes.new("ShaderNodeBackground")
bg.inputs["Strength"].default_value = 1.0
gtc = gn.nodes.new("ShaderNodeTexCoord")
sep = gn.nodes.new("ShaderNodeSeparateXYZ")
ramp = gn.nodes.new("ShaderNodeValToRGB")
cr = ramp.color_ramp
cr.elements[0].position = 0.0
cr.elements[0].color = hexrgb("#C8B49A")
cr.elements[1].position = 1.0
cr.elements[1].color = hexrgb("#08202B")
for pos, col in ((0.03, "#93A69C"), (0.12, "#4F7A7A"), (0.4, "#183F4B")):
    e = cr.elements.new(pos)
    e.color = hexrgb(col)
mr = gn.nodes.new("ShaderNodeMapRange")
mr.inputs["From Min"].default_value = 0.0
mr.inputs["From Max"].default_value = 0.85
gn.links.new(gtc.outputs["Generated"], sep.inputs[0])
gn.links.new(sep.outputs["Z"], mr.inputs["Value"])
gn.links.new(mr.outputs["Result"], ramp.inputs["Fac"])
gn.links.new(ramp.outputs["Color"], bg.inputs["Color"])
gn.links.new(bg.outputs[0], gout.inputs["Surface"])

# Last warm light low behind the river, so paper edges catch a rim.
rim_data = bpy.data.lights.new("LastLight", "AREA")
rim_data.energy = 900.0
rim_data.size = 14.0
rim_data.color = hexrgb("#FFC89A")[:3]
rim = bpy.data.objects.new("LastLight", rim_data)
rim.location = Vector((7.0, 26.0, 2.2))
scene.collection.objects.link(rim)
target = bpy.data.objects.new("BoatTarget", None)
target.location = Vector((0.15, 0.0, 1.05))
scene.collection.objects.link(target)
for obj in (rim,):
    c = obj.constraints.new("TRACK_TO")
    c.target = target
    c.track_axis = "TRACK_NEGATIVE_Z"
    c.up_axis = "UP_Y"

# ---------- Jugnu ----------
JUGNU = B(-1.05, 2.3, 1.0)
glow = bpy.data.materials.new("Jugnu")
glow.use_nodes = True
gnt = glow.node_tree
gnt.nodes.clear()
emi = gnt.nodes.new("ShaderNodeEmission")
emi.inputs["Color"].default_value = hexrgb("#FFD873")
emi.inputs["Strength"].default_value = 60.0
eo = gnt.nodes.new("ShaderNodeOutputMaterial")
gnt.links.new(emi.outputs[0], eo.inputs["Surface"])


def ember(loc, r, strength):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=24, ring_count=12)
    o = bpy.context.active_object
    m = glow.copy()
    m.node_tree.nodes["Emission"].inputs["Strength"].default_value = strength
    o.data.materials.append(m)
    return o


ember(JUGNU, 0.024, 70.0)
for k in range(1, 6):
    t = k / 6
    ember(JUGNU + Vector((0.32 * k, 0.05 * k, -0.07 * k * k)), 0.012 * (1 - t * 0.6), 18.0 * (1 - t) ** 1.6)
lamp_data = bpy.data.lights.new("JugnuLight", "POINT")
lamp_data.energy = 22.0
lamp_data.shadow_soft_size = 0.03
lamp_data.color = hexrgb("#FFD36A")[:3]
lamp = bpy.data.objects.new("JugnuLight", lamp_data)
lamp.location = JUGNU
scene.collection.objects.link(lamp)

# ---------- Camera: a 55 mm lens at the water's edge, shallow focus ----------
cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 55
cam_data.dof.use_dof = True
cam_data.dof.focus_object = target
cam_data.dof.aperture_fstop = 2.2
cam = bpy.data.objects.new("Cam", cam_data)
cam.location = Vector((-2.5, -9.8, 1.3))
scene.collection.objects.link(cam)
cc = cam.constraints.new("TRACK_TO")
cc.target = target
cc.track_axis = "TRACK_NEGATIVE_Z"
cc.up_axis = "UP_Y"
scene.camera = cam

# Atmosphere: mist pass for depth.
world.mist_settings.start = 9.0
world.mist_settings.depth = 45.0
scene.view_layers[0].use_pass_mist = True

# ---------- Compositor: soft glow around the light, distance haze ----------
def build_comp(tree, use_group_output):
    tree.nodes.clear()
    rl = tree.nodes.new("CompositorNodeRLayers")
    glare = tree.nodes.new("CompositorNodeGlare")
    for name, val in (("glare_type", "FOG_GLOW"), ("quality", "HIGH"), ("threshold", 1.2), ("size", 8)):
        try:
            setattr(glare, name, val)
        except (AttributeError, TypeError):
            pass
    tree.links.new(rl.outputs["Image"], glare.inputs[0])
    if use_group_output:
        go = tree.nodes.new("NodeGroupOutput")
        tree.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
        tree.links.new(glare.outputs[0], go.inputs[0])
    else:
        comp = tree.nodes.new("CompositorNodeComposite")
        tree.links.new(glare.outputs[0], comp.inputs[0])

try:
    if hasattr(scene, "compositing_node_group"):
        ng = bpy.data.node_groups.new("Post", "CompositorNodeTree")
        build_comp(ng, True)
        scene.compositing_node_group = ng
    else:
        scene.use_nodes = True
        build_comp(scene.node_tree, False)
    print("compositor: on")
except Exception as e:  # The render still works without the glow.
    print("compositor skipped:", e)

scene.render.image_settings.file_format = "PNG"
scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print("rendered:", OUT)
