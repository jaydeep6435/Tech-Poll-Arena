import os


def get_supabase_client():
    """Create a Supabase client using env vars.

    Requires:
      - SUPABASE_URL
      - SUPABASE_ANON_KEY (or SUPABASE_SERVICE_ROLE_KEY for admin/server-side)

    Notes:
      - Service role key must never be exposed to the browser.
    """
    try:
        from supabase import create_client  # type: ignore
    except Exception as exc:  # pragma: no cover
        raise RuntimeError(
            "Supabase client not installed. Add 'supabase' to requirements.txt and install dependencies."
        ) from exc

    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_ANON_KEY") or os.getenv("SUPABASE_SERVICE_ROLE_KEY")

    if not url:
        raise RuntimeError("Missing SUPABASE_URL environment variable")
    if not key:
        raise RuntimeError(
            "Missing SUPABASE_ANON_KEY (or SUPABASE_SERVICE_ROLE_KEY) environment variable"
        )

    return create_client(url, key)
