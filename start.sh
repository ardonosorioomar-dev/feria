#!/bin/sh
# Render indica el puerto en la variable PORT; Tomcat debe escuchar ahí.
sed -i "s/port=\"8080\"/port=\"${PORT:-8080}\"/" /usr/local/tomcat/conf/server.xml
exec catalina.sh run
