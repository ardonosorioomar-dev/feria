#!/bin/sh
# Render indica el puerto en la variable PORT; Tomcat debe escuchar ahí.
sed -i "s/port=\"8080\"/port=\"${PORT:-8080}\"/" /usr/local/tomcat/conf/server.xml
# Se desactiva el puerto de apagado (8005) para que Render no lo confunda con el puerto web.
sed -i 's/<Server port="8005"/<Server port="-1"/' /usr/local/tomcat/conf/server.xml
exec catalina.sh run
