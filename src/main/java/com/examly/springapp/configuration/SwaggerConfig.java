package com.examly.springapp.configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Retail Store Inventory Management API")
                        .version("1.0")
                        .description("API for managing retail store inventory including categories, products, warehouses, and stock operations")
                        .contact(new Contact()
                                .name("Inventory Management Team")
                                .email("support@inventory.com")));
    }
}
