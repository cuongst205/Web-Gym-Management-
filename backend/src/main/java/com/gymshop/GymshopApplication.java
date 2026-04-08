package com.gymshop;

import com.gymshop.model.User;
import com.gymshop.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class GymshopApplication {
    public static void main(String[] args) {
        SpringApplication.run(GymshopApplication.class, args);
    }

    @Bean
    CommandLineRunner resetAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            // Tạo hoặc reset admin với password "admin123"
            User admin = userRepository.findByEmail("admin@gmail.com").orElse(null);
            if (admin == null) {
                admin = User.builder()
                        .username("admin")
                        .email("admin@gmail.com")
                        .phone("0900000000")
                        .address("Admin Office")
                        .role("ADMIN")
                        .build();
            }
            admin.setPassword(passwordEncoder.encode("admin123"));
            userRepository.save(admin);
            System.out.println("===== ADMIN RESET: admin@gmail.com / admin123 =====");
        };
    }
}
