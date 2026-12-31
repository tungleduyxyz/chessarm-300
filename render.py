import bpy as b, mathutils as m, os
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.fps=30
b.ops.import_scene.gltf(filepath=os.path.abspath('Mechanics.glb'))
s.frame_set(322)
s.render.engine='CYCLES';s.cycles.samples=10;s.cycles.use_denoising=True
s.world=b.data.worlds.new('sky');s.world.color=(.58,.62,.7)
b.ops.mesh.primitive_plane_add(size=10,location=(0,0,-.0301))
floor=b.context.object;mat=b.data.materials.new('surface');mat.diffuse_color=(.54,.61,.66,1);floor.data.materials.append(mat)
b.ops.object.light_add(type='AREA',location=(.3,-.5,1.2));l=b.context.object;l.data.energy=22;l.data.shape='DISK';l.data.size=.65
b.ops.object.camera_add(location=(1.15,-1.48,1.7));c=b.context.object;s.camera=c;c.data.type='ORTHO';c.data.ortho_scale=.84
c.rotation_euler=(m.Vector((.018,-.090,.141))-c.location).to_track_quat('-Z','Y').to_euler()
s.render.resolution_x=1152;s.render.resolution_y=960;s.render.resolution_percentage=100
s.render.filepath=os.path.abspath('Review.png')
b.ops.render.render(write_still=True)
