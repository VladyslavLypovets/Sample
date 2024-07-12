FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf

COPY dist/index.html /usr/share/nginx/html/
COPY dist /usr/share/nginx/html/shared/components/

ENTRYPOINT ["nginx", "-g", "daemon off;"]