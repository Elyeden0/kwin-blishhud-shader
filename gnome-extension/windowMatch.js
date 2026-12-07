// WM_CLASS is useless here: Proton sets it to "steam_proton" or "steam_app_<id>".
// Exact title matches avoid catching e.g. a browser tab about Blish HUD or GW2.
export function isBlishHudWindow(title) {
    return title === 'Blish HUD';
}

export function isGw2Window(title) {
    return title === 'Guild Wars 2';
}
