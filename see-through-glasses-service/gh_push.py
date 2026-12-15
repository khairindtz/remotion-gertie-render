#!/usr/bin/env python3
"""Push Video 364 see-through-glasses-service ke khairindtz/remotion-gertie-render (Git Data API,
surrogate credential, tanpa token di file). Path unik see-through-glasses-service/."""
import base64, json, os, sys, urllib.request, urllib.error
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request
OWNER, CONN = "khairindtz", "custom.github-3"
BASE = f"https://api.github.com/repos/{OWNER}/remotion-gertie-render"
D = os.path.dirname(os.path.abspath(__file__))
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a): raise RuntimeError("redirect refused")
def call(method, url, body=None, timeout=600):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Accept", "application/vnd.github+json")
    if data is not None: req.add_header("Content-Type", "application/json")
    add_surrogate_to_request(req, CONN, allowed_hosts=["api.github.com"])
    try:
        with urllib.request.build_opener(NoRedirect()).open(req, timeout=timeout) as r:
            raw = r.read(); return r.status, json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        print(f"HTTP {e.code} {method} {url}: {e.read().decode('utf-8','replace')[:500]}", file=sys.stderr, flush=True); raise
def manifest():
    files = [(f"{D}/see-through-glasses-service-probe.yml", ".github/workflows/see-through-glasses-service-probe.yml"),
             (f"{D}/see-through-glasses-service.yml", ".github/workflows/see-through-glasses-service.yml"),
             (f"{D}/render.mjs", "see-through-glasses-service/render.mjs"),
             (f"{D}/Anton.ttf", "see-through-glasses-service/Anton.ttf"),
             (f"{D}/script.json", "see-through-glasses-service/script.json"),
             (f"{D}/audio.py", "see-through-glasses-service/audio.py"),
             (f"{D}/setup364.py", "see-through-glasses-service/setup364.py"),
             (f"{D}/glasses_scene.js", "see-through-glasses-service/glasses_scene.js"),
             (f"{D}/make_thumbnail.py", "see-through-glasses-service/make_thumbnail.py"),
             (f"{D}/gh_push.py", "see-through-glasses-service/gh_push.py"),
             (f"{D}/see-through-glasses-service.yml", "see-through-glasses-service/see-through-glasses-service.yml"),
             (f"{D}/see-through-glasses-service-probe.yml", "see-through-glasses-service/see-through-glasses-service-probe.yml"),
             (f"{D}/tools/voice_multi.py", "see-through-glasses-service/tools/voice_multi.py"),
             (f"{D}/tools/captions_big.py", "see-through-glasses-service/tools/captions_big.py")]
    for name in ["index.html", "main.js", "paint.js", "rick.js", "story.js", "toon.js"]:
        files.append((os.path.join(D, "web", name), f"see-through-glasses-service/web/{name}"))
    files.append((os.path.join(D, "web/lib/three.module.js"), "see-through-glasses-service/web/lib/three.module.js"))
    return files
def main():
    files = manifest()
    print(f"manifest {len(files)} files {sum(os.path.getsize(p) for p,_ in files)/1048576:.1f} MB", flush=True)
    _, ref = call("GET", f"{BASE}/git/ref/heads/main"); base_commit = ref["object"]["sha"]; print("base", base_commit, flush=True)
    _, commit = call("GET", f"{BASE}/git/commits/{base_commit}"); base_tree = commit["tree"]["sha"]
    entries = []
    for i, (local, repo_path) in enumerate(files, 1):
        data = open(local, "rb").read()
        body = {"content": base64.b64encode(data).decode(), "encoding": "base64"}
        _, blob = call("POST", f"{BASE}/git/blobs", body)
        entries.append({"path": repo_path, "mode": "100644", "type": "blob", "sha": blob["sha"]})
        print(f"[{i}/{len(files)}] {repo_path} ({len(data)} B)", flush=True)
    _, tree = call("POST", f"{BASE}/git/trees", {"base_tree": base_tree, "tree": entries})
    _, nc = call("POST", f"{BASE}/git/commits", {"message": "Video 364 see-through-glasses-service flagship Ricks kit (probe+render, no music)", "tree": tree["sha"], "parents": [base_commit]})
    _, upd = call("PATCH", f"{BASE}/git/refs/heads/main", {"sha": nc["sha"], "force": False})
    print("PUSH OK commit", nc["sha"], flush=True)
if __name__ == "__main__":
    main()
