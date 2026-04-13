FROM 10.10.30.37/base/redhat/rhel9/nginx-124

COPY nginx.conf /etc/nginx/nginx.conf
COPY dist/frontend-mobile-approval/browser /opt/app-root/src/

CMD nginx -g "daemon off;"

EXPOSE 4200

