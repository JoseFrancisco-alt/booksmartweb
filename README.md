# BookSmart Web · API de Biblioteca

API web para organizar livros, usuários e empréstimos. A versão apresenta a lógica da biblioteca por meio de controladores HTTP e persistência relacional.

## O que demonstrar

Comece pelos controladores de livro, usuário e empréstimo para entender como os recursos se relacionam.

**Tecnologias** · Java 17, Spring Boot, Spring Data JPA, MySQL e Maven

## Executar localmente

Configure uma base MySQL e as propriedades de conexão do Spring Boot para o seu ambiente. Use `./mvnw spring-boot:run` ou `mvnw.cmd spring-boot:run` no Windows. Os diretórios `controller`, `service`, `repository` e `model` separam responsabilidades.
