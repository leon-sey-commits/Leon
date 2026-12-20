# Little Talk

Little Talk is a small, installable iPhone web app for private English conversation practice. It runs locally in Safari, works offline after its first load, and does not send chat messages to a server.

The practice buddy uses built-in conversation prompts and a small set of common English corrections. It is not a generative AI service and does not connect to HelloTalk. It can respond to greetings, feelings, names, travel, food, work, questions, and everyday conversation entirely on-device.

## Run locally

Serve this directory over HTTP (service workers require a secure context):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. To install on an iPhone, host the files over HTTPS, open the URL in Safari, tap **Share**, then **Add to Home Screen**.
