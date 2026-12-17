FROM nginx:alpine
COPY index.html style.css landscape.js gallery.js studio.js /usr/share/nginx/html/
EXPOSE 80
