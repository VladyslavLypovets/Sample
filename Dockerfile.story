FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf

COPY storybook-static/index.html /usr/share/nginx/html/
COPY storybook-static /usr/share/nginx/html/storybook/

ENTRYPOINT ["nginx", "-g", "daemon off;"]