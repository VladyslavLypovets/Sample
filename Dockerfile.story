FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY storybook-static /usr/share/nginx/html/

ENTRYPOINT ["nginx", "-g", "daemon off;"]