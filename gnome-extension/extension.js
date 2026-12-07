import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

import {BlackKeyEffect} from './blackKeyEffect.js';
import {isBlishHudWindow, isGw2Window} from './windowMatch.js';

const EFFECT_NAME = 'blishhud-black-key';
// Below 255 so Mutter blends the window with what is under it instead of
// treating it as opaque. Same trick as the 99% opacity KWin window rule.
const OVERLAY_OPACITY = 254;

export default class BlishHudShaderExtension extends Extension {
    enable() {
        this._windows = new Map();
        this._windowCreatedId = global.display.connect('window-created',
            (_display, window) => this._track(window));
        this._focusId = global.display.connect('notify::focus-window', () => {
            for (const [window, state] of this._windows)
                this._syncAbove(window, state);
        });
        for (const actor of global.get_window_actors())
            this._track(actor.get_meta_window());
    }

    disable() {
        global.display.disconnect(this._windowCreatedId);
        global.display.disconnect(this._focusId);
        for (const [window, state] of this._windows) {
            this._disconnect(window, state);
            this._restore(window, state);
        }
        this._windows = null;
    }

    _track(window) {
        const state = {applied: false, madeAbove: false};
        // The compositor actor only exists once the window is shown, and Wine
        // may set the title after the window is created.
        state.signalIds = [
            window.connect('shown', () => this._update(window, state)),
            window.connect('notify::title', () => this._update(window, state)),
            // Blish toggles its own topmost style and Wine forwards it as
            // _NET_WM_STATE_ABOVE, but it does not reliably set it back when
            // GW2 regains focus, so the extension decides instead.
            window.connect('notify::above', () => this._syncAbove(window, state)),
            window.connect('unmanaged', () => {
                this._disconnect(window, state);
                this._windows.delete(window);
            }),
        ];
        this._windows.set(window, state);
        this._update(window, state);
    }

    _disconnect(window, state) {
        for (const id of state.signalIds)
            window.disconnect(id);
    }

    _update(window, state) {
        const actor = window.get_compositor_private();
        if (!actor)
            return;

        const matches = isBlishHudWindow(window.get_title());
        if (matches && !state.applied)
            this._apply(window, state, actor);
        else if (!matches && state.applied)
            this._restore(window, state);
    }

    // Above everything while playing; behind other apps when they have focus.
    _syncAbove(window, state) {
        if (!state.applied)
            return;

        const focused = global.display.focus_window?.get_title();
        const wantAbove = isGw2Window(focused) || isBlishHudWindow(focused);
        if (wantAbove && !window.is_above()) {
            window.make_above();
            state.madeAbove = true;
        } else if (!wantAbove && window.is_above()) {
            window.unmake_above();
            state.madeAbove = false;
        }
    }

    _apply(window, state, actor) {
        actor.add_effect_with_name(EFFECT_NAME, new BlackKeyEffect());
        actor.opacity = OVERLAY_OPACITY;
        state.applied = true;
        this._syncAbove(window, state);
    }

    _restore(window, state) {
        if (!state.applied)
            return;

        const actor = window.get_compositor_private();
        if (actor) {
            actor.remove_effect_by_name(EFFECT_NAME);
            actor.opacity = 255;
        }
        if (state.madeAbove)
            window.unmake_above();
        state.applied = false;
        state.madeAbove = false;
    }
}
