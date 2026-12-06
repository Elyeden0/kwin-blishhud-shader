import Clutter from 'gi://Clutter';
import Cogl from 'gi://Cogl';
import GObject from 'gi://GObject';

// Under Wine, Blish HUD's window has no per-pixel alpha: it draws on an opaque
// black canvas. Key out pure black. Colours are premultiplied, so all four
// channels go to zero.
export const BlackKeyEffect = GObject.registerClass(
class BlackKeyEffect extends Clutter.ShaderEffect {
    vfunc_get_static_snippet() {
        return Cogl.Snippet.new(Cogl.SnippetHook.FRAGMENT, '', `
            if (cogl_color_out.rgb == vec3(0.0) && cogl_color_out.a > 0.98)
                cogl_color_out = vec4(0.0);
        `);
    }
});
