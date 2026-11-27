# Construye el JAR con Maven y Java 17 (compatible con el pom.xml).
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -B clean package -DskipTests
# Ejecuta únicamente el artefacto compilado.
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/estudiantes-semana14-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8082
ENTRYPOINT ["java", "-jar", "app.jar"]
