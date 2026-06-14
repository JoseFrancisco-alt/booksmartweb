package com.booksmart.BookSmartweb;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"booksmart"})
@EnableJpaRepositories(basePackages = {"booksmart.repository"})
@EntityScan(basePackages = {"booksmart.model"})
public class BookSmartwebApplication {

    public static void main(String[] args) {
        SpringApplication.run(BookSmartwebApplication.class, args);
    }
}