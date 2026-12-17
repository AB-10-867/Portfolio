# Coast · Muhammad Abubakar Hussain

A personal portfolio for my Operating Systems Lab at Muhammad Ali Jinnah University. It covers five C# desktop applications, 3D graphics, games and an 8-bit von Neumann computer built in Multisim.

## Explore

Open **index.html** in a modern browser. The clock follows Karachi time. Press Escape to close a project or game.

- **Sunset and moonlight** — Click the sky for a shooting star or the water for ripples. The play button enables motion if your device requests reduced motion.
- **Sound off** — Click the waveform to start an original synthesized instrumental, with a volume slider and musical cues for interactions.
- **The green tide** — Open the sculpture in Work. Drag to rotate it, then tap or press Enter on the sculpture to send a wave through the folds.
- **Lantern Run** — Collect at least 12 lanterns and survive 40 seconds. Line up the hull of the sailboat with the lanterns and steer around the red lights. Tap or drag on the water, or steer with Up and Down or W and S. Press P to pause or resume. Up to 26 lanterns can be collected. Your best score stays in your browser when local storage is available.

## Run on Ubuntu with Docker

With Docker installed and its service active, open a terminal in the directory containing this README.

```sh
sudo docker build -t abubakar-coast:1 .
sudo docker run -d --name abubakar-coast -p 127.0.0.1:8080:80 abubakar-coast:1
curl -I http://127.0.0.1:8080/
```

Visit [the local site](http://127.0.0.1:8080/) on the same computer. To stop and resume this container, use `sudo docker stop abubakar-coast` and `sudo docker start abubakar-coast`. Build a new image and recreate the container after source changes.

## GitHub Pages

Push the files with index.html at the repository root. Under Settings → Pages, choose Deploy from a branch, main and / (root), then Save. Use the URL shown by Pages once the deployment finishes. Pages serves the static files directly. Docker runs the same files locally through Nginx.

## Source

- **index.html** contains the portfolio, links and project dialog.
- **style.css** handles typography, responsive layouts and reduced motion.
- **landscape.js** draws the coast, lighthouse, shooting stars and ripples on canvas layers.
- **gallery.js** draws the illustrations and runs the project viewer and Lantern Run. The game caches the background, updates the positions of moving objects and checks collisions against the hull.
- **studio.js** renders the interwoven 3D surface using triangle rasterization and a depth buffer. It also synthesizes the music using Web Audio.

The project illustrations are interpretations of student work. The site was built with AI assistance for design, code and writing. It uses system fonts and local JavaScript, with no external media, trackers, build tools or API keys.

[GitHub profile](https://github.com/AB-10-867)
