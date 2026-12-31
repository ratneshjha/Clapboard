import json

import secrets_store


def test_keys_are_hidden_from_the_api(client, app_mod):
    c = app_mod.cfg()
    c["llm"]["gemini"]["api_key"] = "AIza-secret-key-123456"
    c["cloud"]["fal_key"] = "fal-secret-key-123456"
    app_mod.save_cfg(c)
    body = client.get("/api/config").get_data(as_text=True)
    assert "secret-key" not in body
    assert '"key_set": true' in body.replace('":true', '": true') or "key_set" in body


def test_redact_hides_keys_in_messages():
    c = {"llm": {"gemini": {"api_key": "AIza-secret-key-123456"}}, "cloud": {}}
    out = secrets_store.redact("HTTP 400 for https://x/?key=AIza-secret-key-123456", c)
    assert "secret" not in out and "••••" in out


def test_job_errors_do_not_leak_keys(app_mod):
    c = app_mod.cfg()
    c["cloud"]["fal_key"] = "fal-secret-key-123456"
    app_mod.save_cfg(c)
    def boom(job):
        raise RuntimeError("401 bad key fal-secret-key-123456")
    j = app_mod.submit("llm", "t", "t", boom, None)
    import time
    for _ in range(50):
        if app_mod.JOBS[j["id"]]["status"] != "running" and app_mod.JOBS[j["id"]]["status"] != "queued":
            break
        time.sleep(0.1)
    assert "secret" not in json.dumps(app_mod.job_public(app_mod.JOBS[j["id"]]))


def test_config_file_is_private(app_mod):
    import os, stat, sys
    app_mod.save_cfg(app_mod.cfg())
    if sys.platform != "win32":
        assert stat.S_IMODE(os.stat(app_mod.CONFIG_PATH).st_mode) == 0o600


def test_keys_move_out_of_the_file_when_a_store_exists(monkeypatch):
    store = {}
    class KR:
        def get_password(self, s, n): return store.get(n)
        def set_password(self, s, n, v): store[n] = v
        def delete_password(self, s, n): store.pop(n, None)
    monkeypatch.setattr(secrets_store, "_keyring", lambda: KR())
    monkeypatch.setitem(secrets_store._state, "ok", True)
    secrets_store._cache.clear()
    c = {"llm": {"gemini": {"api_key": "AIza-secret-key-123456"}, "openai": {"api_key": ""}}, "cloud": {"fal_key": "", "ideogram_key": ""}}
    on_disk = secrets_store.strip(c)
    assert on_disk["llm"]["gemini"]["api_key"] == ""
    assert store["llm.gemini.api_key"] == "AIza-secret-key-123456"
    back = secrets_store.fill(json.loads(json.dumps(on_disk)))
    assert back["llm"]["gemini"]["api_key"] == "AIza-secret-key-123456"


def _store(monkeypatch, fail_delete, forget_on_delete=True):
    store = {"llm.gemini.api_key": "AIza-secret-key-123456"}
    class KR:
        def get_password(self, s, n): return store.get(n)
        def set_password(self, s, n, v): store[n] = v
        def delete_password(self, s, n):
            if fail_delete:
                raise RuntimeError("store locked")
            store.pop(n, None)
    monkeypatch.setattr(secrets_store, "_keyring", lambda: KR())
    monkeypatch.setitem(secrets_store._state, "ok", True)
    secrets_store._cache.clear()
    secrets_store._cache["llm.gemini.api_key"] = "AIza-secret-key-123456"
    secrets_store.FAILURES.clear()
    return store


EMPTY = {"llm": {"gemini": {"api_key": ""}, "openai": {"api_key": ""}}, "cloud": {"fal_key": "", "ideogram_key": ""}}


def test_failed_delete_is_reported_and_key_kept(monkeypatch):
    store = _store(monkeypatch, fail_delete=True)
    secrets_store.strip(json.loads(json.dumps(EMPTY)))
    assert secrets_store.take_failures() == ["llm.gemini.api_key"]
    assert store["llm.gemini.api_key"]  # still in the store, so we must not pretend otherwise
    assert secrets_store._cache["llm.gemini.api_key"] == "AIza-secret-key-123456"
    back = secrets_store.fill(json.loads(json.dumps(EMPTY)))
    assert back["llm"]["gemini"]["api_key"]  # consistent with what a restart would show


def test_failed_delete_is_retried_on_next_save(monkeypatch):
    _store(monkeypatch, fail_delete=True)
    secrets_store.strip(json.loads(json.dumps(EMPTY)))
    secrets_store.take_failures()
    store_ok = _store(monkeypatch, fail_delete=False)
    secrets_store.strip(json.loads(json.dumps(EMPTY)))
    assert secrets_store.take_failures() == []
    assert "llm.gemini.api_key" not in store_ok


def test_delete_of_missing_entry_is_not_a_failure(monkeypatch):
    store = _store(monkeypatch, fail_delete=True)
    store.clear()  # already gone: the store says "no such entry"
    secrets_store.strip(json.loads(json.dumps(EMPTY)))
    assert secrets_store.take_failures() == []
    assert secrets_store._cache["llm.gemini.api_key"] == ""


def test_settings_save_reports_failed_delete(client, monkeypatch):
    _store(monkeypatch, fail_delete=True)
    r = client.put("/api/config", json={"llm": {"gemini": {"api_key": "-"}}})
    assert r.status_code == 500 and "key store" in r.get_json()["error"]
