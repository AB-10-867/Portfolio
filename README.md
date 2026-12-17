# Coast · Muhammad Abubakar Hussain

A personal portfolio for my Operating Systems Lab at Muhammad Ali Jinnah University. It covers five C# desktop applications, 3D graphics, games and an 8-bit von Neumann computer built in Multisim.

## Explore

Open **index.html** in a modern browser. The sunset switches to moonlight and the clock follows Karachi time. **Sound off** starts an original synthesized instrumental with a volume slider. Choose **Light & form** under **Work** and move over the sculpture to change its angle. The play button enables motion if your device requests reduced motion. Press Escape to close a project.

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
- **landscape.js** draws the mountains, water, boat and birds on two canvas layers.
- **gallery.js** draws the project illustrations and controls the project viewer.
- **studio.js** renders the interwoven 3D surface using triangle rasterization and a depth buffer. It also synthesizes the music using Web Audio.

The project illustrations are interpretations of student work. The site was built with AI assistance for design, code and writing. It uses system fonts and local JavaScript, with no external media, trackers, build tools or API keys.

[GitHub profile](https://github.com/AB-10-867)
