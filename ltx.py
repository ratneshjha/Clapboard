"""LTX 2.5 prompt builder: one flowing, present-tense paragraph (shot and action first, then the place, the camera,
the spoken lines and, last, the sound), as the LTX 2.5 prompting guide asks. The start picture already shows who is
there and what they wear, so clothes and faces are not described again: only what changes."""
import re

import h3
import staging

WORDS_PER_SECOND = 2.5
CAMERA = {  # one movement, said relative to the subject, with how it ends
    "static": "The camera holds steady, locked off.",
    "push in": "The camera pushes in slowly and settles on the face.",
    "pull out": "The camera pulls back slowly and settles on a wider view.",
    "pan left": "The camera pans left slowly and settles.",
    "pan right": "The camera pans right slowly and settles.",
    "tilt up": "The camera tilts up slowly and settles.",
    "tilt down": "The camera tilts down slowly and settles.",
    "tracking": "The camera tracks alongside the subject at walking pace and settles.",
    "handheld": "The camera is handheld, with a gentle natural sway.",
    "crane up": "The camera rises slowly on a crane and settles.",
    "orbit": "The camera orbits slowly around the subject and settles.",
}
SIDE = {"left": "on the left", "centre": "in the centre", "right": "on the right"}


def _role_map(proj, beat):
    """name -> 'the woman' (or 'the woman on the left' when two people are alike)."""
    people = [r for r in h3.selected_refs(proj, beat) if r.get("kind") != "place"]
    blk = beat.get("blocking") or {}
    side_of = {staging.bn(k): v.get("side") for k, v in blk.items()}
    whos = [(r.get("who") or "").strip().lower() for r in people]
    out = {}
    for r, who in zip(people, whos):
        base = f"the {who}" if who else r["name"]
        if who and whos.count(who) > 1:
            side = side_of.get(staging.bn(r["name"]))
            base += f" {SIDE[side]}" if side in SIDE else f" ({r['name'].split()[0]})"
        out[r["name"]] = base
    return out


def _swap_names(text, roles):
    if not roles or not text:
        return text
    names = {}
    for n, role in roles.items():
        names[n] = role
        first = n.split()[0] if n.split() else ""
        if first and sum(1 for m in roles if m.split()[:1] == [first]) == 1:
            names.setdefault(first, role)
    pat = "|".join(re.escape(n) for n in sorted(names, key=len, reverse=True))
    low = {n.lower(): r for n, r in names.items()}
    return re.sub(rf"(?<!\w)(?:{pat})(?!\w)", lambda m: low[m.group(0).lower()], text, flags=re.I)


def _caps(text):
    """Capital letter at the start of every sentence (a name swapped for 'the woman' is lower case)."""
    return re.sub(r"(^|[.!?]\s+)([a-z])", lambda m: m.group(1) + m.group(2).upper(), text)


def _then(action):
    """Action stages joined with 'then': 'A sits. B stands.' -> 'A sits. Then B stands.'"""
    sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", action.strip()) if s.strip()]
    out = []
    for i, s in enumerate(sents):
        out.append(s if i == 0 else "Then " + s[0].lower() + s[1:])
    return " ".join(x if re.search(r"[.!?]$", x) else x + "." for x in out)


def compose(proj, beat, seconds=None):
    """Returns (prompt, warnings)."""
    warnings = []
    seconds = seconds or h3.clip_seconds(proj, beat)
    roles = _role_map(proj, beat)
    lang = proj.get("language") or "Hindi"
    has_speech = bool(h3.parse_dialogue(beat.get("dialogue", "")))
    clean = (lambda t: h3.single_clip(h3.without_speech(t))) if has_speech else h3.single_clip
    plain = lambda t: "" if h3.looks_like_image_prompt(t) else t
    action = clean(plain(beat.get("action")) or plain(beat.get("summary")) or beat.get("title") or "")
    action = action.replace("speaks the line given in the dialogue", "speaks")  # the words are added below, in quotes
    action = _caps(_swap_names(action, roles).strip())
    if not action:
        raise RuntimeError("This scene has no action description yet. Write the script first.")
    parts = []
    scale = staging.shot_text(beat) if (beat.get("shot_size") or beat.get("angle")) else (beat.get("shot") or "").rstrip(". ")
    lead = (scale[0].upper() + scale[1:] + ". ") if scale else ""
    parts.append(lead + _then(action))
    blk = beat.get("blocking") or {}
    visible = [str(c) for c in beat.get("characters", []) or []]
    seen = []
    for who, p in blk.items():
        if (not visible or any(h3.same_person(who, c) for c in visible)) and p.get("side") in SIDE:
            role = next((r for n, r in roles.items() if h3.same_person(who, n)), who)
            seen.append(f"{role} stays {SIDE[p['side']]} of the frame")
    if len(seen) > 1:
        parts.append(_caps("; ".join(seen)) + ".")
    if beat.get("location"):
        parts.append(f"The location is {_swap_names(beat['location'].rstrip('. '), roles)}.")
    cam = h3.single_clip(beat.get("camera") or "")
    parts.append(_swap_names(cam, roles).rstrip(".") + "." if cam else CAMERA.get(beat.get("move") or "static", CAMERA["static"]))
    for speaker, note, words in h3.parse_dialogue(beat.get("dialogue", "")):
        who = next((r for n, r in roles.items() if h3.same_person(speaker, n)), speaker)
        manner = f" {_swap_names(note, roles).strip().rstrip('.')}" if note else ""
        parts.append(f'{who[0].upper() + who[1:]} says{manner} in {lang}, "{h3.apply_say_as(words.strip().strip(chr(34) + chr(8220) + chr(8221)), proj.get("say_as"))}"')
    ambience = (beat.get("sound") or "quiet natural ambience matching the location").rstrip(". ")
    parts.append(("Apart from the spoken words, the soundscape is close and natural: " if has_speech else
                  "The soundscape is close and natural: ") + ambience[0].lower() + ambience[1:] + ".")
    prompt = " ".join(x.strip() for x in parts if x and x.strip())
    prompt = re.sub(r"\s{2,}", " ", prompt)

    total = sum(len(w.split()) for _, _, w in h3.parse_dialogue(beat.get("dialogue", "")))
    if total > seconds * WORDS_PER_SECOND:
        warnings.append(f"The dialogue is about {total} words. LTX fits about {int(seconds * WORDS_PER_SECOND)} in {seconds} seconds: "
                        f"shorten it or make the clip longer.")
    if len(roles) > 2:
        warnings.append("LTX keeps people apart best with two in the frame. This scene has " + str(len(roles)) + ".")
    return prompt, warnings
