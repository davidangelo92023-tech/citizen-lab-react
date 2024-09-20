# citizen-lab-react (React component)

**React component** for school staff and students.

## What is it?

Lesson plans and tools for checking where pictures come from. It embeds the face search widget.

## How do I use it?

- `npm install`
- Copy `.env.example` to `.env` and set `VITE_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

## Where does my referral code go?

Wherever `YOURCODE` appears. The snippet is:

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## How does it work in this stack?

`FaceSeekWidget` appends the provider's script tag to a div inside an effect and cleans up on unmount, so it plays well with route changes. The attribution line is rendered by the component, not left to you.

## Anything that can go wrong?

- React StrictMode mounts effects twice in development; the cleanup removes the first script so you do not get two widgets.
- The component does nothing during server rendering; use it in client-only code.

## Is it okay to run searches on anyone?

No. Keep it classroom-safe; use provided images. Please search only for photos you have the right to use. Some notes on doing that properly are in [docs/NOTES.md](docs/NOTES.md).

## Is there more?

No GPU, no install: try the hosted Space at https://huggingface.co/spaces/FaceOnLive/Face-Search-Online/.

## License

MIT
