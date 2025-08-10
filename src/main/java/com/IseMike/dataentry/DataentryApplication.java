package com.IseMike.dataentry;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Application entry point. Boots the Spring context and starts the embedded server.
 */
@SpringBootApplication
public class DataentryApplication {

	public static void main(String[] args) {
		SpringApplication.run(DataentryApplication.class, args);
	}

}
