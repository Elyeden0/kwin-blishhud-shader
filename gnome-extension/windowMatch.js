// WM_CLASS is useless here: Proton sets it to "steam_proton" or "steam_app_<id>".
// An exact title match avoids catching e.g. a browser tab about Blish HUD.
export function isBlishHudWindow(title) {
    return title === 'Blish HUD';
}
