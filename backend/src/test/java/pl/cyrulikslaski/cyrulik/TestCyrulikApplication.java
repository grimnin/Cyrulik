package pl.cyrulikslaski.cyrulik;

import org.springframework.boot.SpringApplication;

public class TestCyrulikApplication {

	public static void main(String[] args) {
		SpringApplication.from(CyrulikApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
