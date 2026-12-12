from pathlib import Path

import streamlit as st


ROOT = Path(__file__).resolve().parent


def build_component_html() -> str:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    javascript = (ROOT / "app.js").read_text(encoding="utf-8")

    html = html.replace(
        '<link rel="stylesheet" href="styles.css" />',
        f"<style>{css}</style>",
    )
    html = html.replace(
        '<script src="app.js"></script>',
        f"<script>{javascript}</script>",
    )
    return html


st.set_page_config(
    page_title="Urban Company",
    page_icon="U",
    layout="wide",
)

st.markdown(
    """
    <style>
      #MainMenu, footer, header { visibility: hidden; }
      .block-container { padding: 0; max-width: 100%; }
      [data-testid="stAppViewContainer"] { background: #fff; }
      iframe { display: block; border: 0; }
    </style>
    """,
    unsafe_allow_html=True,
)

st.iframe(
    build_component_html(),
    height="content",
    alt="Urban Company home-services application",
)
