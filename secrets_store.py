"""API keys: kept in the operating system's own store (Windows Credential Manager, macOS Keychain, Secret Service)
when the optional `keyring` package works, so config.json holds no keys. Without it, keys stay in config.json,
which is then made readable by you only."""
import os

SERVICE = "Clapboard"
PATHS = [("llm", "gemini", "api_key"), ("llm", "openai", "api_key"), ("cloud", "fal_key"), ("cloud", "ideogram_key")]
_cache = {}
FAILURES = []  # names of keys that could not be removed from the system store
_state = {"ok": None}


def _keyring():
    if os.environ.get("CLAPBOARD_NO_KEYRING"):
        return None
    try:
        import keyring
        from keyring.backends import fail
        if isinstance(keyring.get_keyring(), fail.Keyring):
            return None
        return keyring
    except Exception:
        return None


def available():
    if _state["ok"] is None:
        _state["ok"] = _keyring() is not None
    return _state["ok"]


def _name(path):
    return ".".join(path)


def _dig(c, path):
    for k in path[:-1]:
        c = c.get(k) if isinstance(c, dict) else None
        if c is None:
            return None
    return c if isinstance(c, dict) else None


def fill(c):
    """Put stored keys back into a loaded config (only where the file has none)."""
    if not available():
        return c
    kr = _keyring()
    for path in PATHS:
        sec = _dig(c, path)
        if sec is None or sec.get(path[-1]):
            continue
        n = _name(path)
        if n not in _cache:
            try:
                _cache[n] = kr.get_password(SERVICE, n) or ""
            except Exception:
                _cache[n] = ""
        if _cache[n]:
            sec[path[-1]] = _cache[n]
    return c


def strip(c):
    """A copy of the config that is safe to write to disk: keys moved to the OS store (or kept if that fails)."""
    import copy
    out = copy.deepcopy(c)
    if not available():
        return out
    kr = _keyring()
    for path in PATHS:
        sec = _dig(out, path)
        if sec is None:
            continue
        n, val = _name(path), str(sec.get(path[-1]) or "")
        try:
            if val:
                if _cache.get(n) != val:
                    kr.set_password(SERVICE, n, val)
                    _cache[n] = val
                sec[path[-1]] = ""
            elif n in _cache and _cache[n]:  # the key was removed in settings
                try:
                    kr.delete_password(SERVICE, n)
                except Exception:
                    pass  # "no such entry" also lands here, so ask the store what is really left
                try:
                    left = kr.get_password(SERVICE, n)
                except Exception:
                    left = _cache[n]  # cannot tell: assume it is still there
                if left:
                    # keep the cached key so the next start does not look as if it was removed; say so
                    FAILURES.append(n)
                else:
                    _cache[n] = ""
        except Exception:
            _state["ok"] = False  # cannot reach the store: fall back to the file for everything
            return copy.deepcopy(c)
    return out


def take_failures():
    """The keys that could not be removed from the system store since the last call (and forget them)."""
    out = list(dict.fromkeys(FAILURES))
    FAILURES.clear()
    return out


def redact(text, c):
    """Hide any saved key that ended up inside a message."""
    text = str(text)
    for path in PATHS:
        sec = _dig(c, path)
        v = str((sec or {}).get(path[-1]) or "")
        if len(v) >= 8:
            text = text.replace(v, "••••")
    return text


def lock_file(path):
    try:
        os.chmod(path, 0o600)
    except OSError:
        pass
