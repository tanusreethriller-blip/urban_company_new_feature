# Urban Company

A responsive Urban Company-style home-services application with personalized repeat
booking, preferred professionals, availability fallbacks, and an AI recommendation
assistant.

## Run locally

```bash
python -m pip install -r requirements.txt
streamlit run streamlit_app.py
```

Open the URL printed by Streamlit (normally `http://localhost:8501`).

## Deploy to Streamlit Community Cloud

1. Push this directory to a GitHub repository.
2. Open [Streamlit Community Cloud](https://share.streamlit.io/) and choose **New app**.
3. Select the repository and branch.
4. Set the main file path to `streamlit_app.py`.
5. Deploy.

The app uses the existing `index.html`, `styles.css`, and `app.js` files. The
Streamlit entry point safely embeds those files into a component, preserving the
same UI and browser-side functionality in local and cloud environments.
