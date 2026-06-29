package com.example.library.config;

import com.example.library.dto.BookRequest;
import com.example.library.model.Role;
import com.example.library.model.User;
import com.example.library.repository.BookRepository;
import com.example.library.repository.UserRepository;
import com.example.library.service.BookService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {
    private int seedBookNumber = 1;

    @Bean
    CommandLineRunner seed(UserRepository users, BookRepository books, PasswordEncoder encoder, BookService bookService) {
        return args -> {
            if (!users.existsByUsername("librarian")) {
                User librarian = new User();
                librarian.setUsername("librarian");
                librarian.setPasswordHash(encoder.encode("librarian123"));
                librarian.setEmail("librarian@example.com");
                librarian.setFullName("Library Worker");
                librarian.setRole(Role.LIBRARIAN);
                users.save(librarian);
            }
            if (!users.existsByUsername("reader")) {
                User reader = new User();
                reader.setUsername("reader");
                reader.setPasswordHash(encoder.encode("reader123"));
                reader.setEmail("reader@example.com");
                reader.setFullName("Test Reader");
                reader.setRole(Role.READER);
                users.save(reader);
            }
            if (books.count() == 0) {
                seedBooks(bookService);
            }
        };
    }

    private void seedBooks(BookService bookService) {
        add(bookService, "Effective Java", "Joshua Bloch", "Addison-Wesley", 2018, 4, "Programming", "Best practices for modern Java.");
        add(bookService, "Building Microservices", "Sam Newman", "O'Reilly Media", 2021, 3, "Software Architecture", "Designing fine-grained systems.");
        add(bookService, "Clean Code", "Robert C. Martin", "Prentice Hall", 2008, 5, "Programming", "A handbook of agile software craftsmanship.");
        add(bookService, "Design Patterns", "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides", "Addison-Wesley", 1994, 2, "Software Design", "Reusable object-oriented design patterns.");
        add(bookService, "Refactoring", "Martin Fowler", "Addison-Wesley", 2018, 3, "Software Engineering", "Improving the design of existing code.");
        add(bookService, "The Pragmatic Programmer", "David Thomas, Andrew Hunt", "Addison-Wesley", 2019, 4, "Programming", "Practical software development guidance.");
        add(bookService, "Domain-Driven Design", "Eric Evans", "Addison-Wesley", 2003, 2, "Architecture", "Tackling complexity in software models.");
        add(bookService, "Patterns of Enterprise Application Architecture", "Martin Fowler", "Addison-Wesley", 2002, 2, "Architecture", "Enterprise application architecture patterns.");
        add(bookService, "Spring in Action", "Craig Walls", "Manning", 2022, 5, "Spring", "Spring application development guide.");
        add(bookService, "Java Concurrency in Practice", "Brian Goetz", "Addison-Wesley", 2006, 3, "Java", "Reliable concurrent Java programming.");
        add(bookService, "Head First Design Patterns", "Eric Freeman, Elisabeth Robson", "O'Reilly Media", 2020, 4, "Software Design", "Design patterns with practical examples.");
        add(bookService, "Computer Networking: A Top-Down Approach", "James Kurose, Keith Ross", "Pearson", 2021, 4, "Networking", "Internet architecture and protocols.");
        add(bookService, "TCP/IP Illustrated", "W. Richard Stevens", "Addison-Wesley", 2011, 2, "Networking", "Detailed TCP/IP protocol behavior.");
        add(bookService, "Network Security Essentials", "William Stallings", "Pearson", 2020, 3, "Security", "Network security concepts and tools.");
        add(bookService, "Cryptography and Network Security", "William Stallings", "Pearson", 2022, 2, "Security", "Cryptographic techniques and network protection.");
        add(bookService, "Database System Concepts", "Abraham Silberschatz, Henry Korth, S. Sudarshan", "McGraw Hill", 2019, 4, "Database", "Relational database foundations.");
        add(bookService, "Fundamentals of Database Systems", "Ramez Elmasri, Shamkant Navathe", "Pearson", 2016, 3, "Database", "Database modeling and implementation.");
        add(bookService, "SQL Performance Explained", "Markus Winand", "Independently Published", 2012, 2, "Database", "SQL indexing and performance tuning.");
        add(bookService, "Designing Data-Intensive Applications", "Martin Kleppmann", "O'Reilly Media", 2017, 5, "Distributed Systems", "Reliable and scalable data systems.");
        add(bookService, "Release It!", "Michael Nygard", "Pragmatic Bookshelf", 2018, 2, "Operations", "Production-ready software design.");
        add(bookService, "Site Reliability Engineering", "Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Murphy", "O'Reilly Media", 2016, 3, "Operations", "How Google runs production systems.");
        add(bookService, "The Phoenix Project", "Gene Kim, Kevin Behr, George Spafford", "IT Revolution", 2018, 4, "DevOps", "A novel about IT and DevOps.");
        add(bookService, "Accelerate", "Nicole Forsgren, Jez Humble, Gene Kim", "IT Revolution", 2018, 3, "DevOps", "Software delivery performance research.");
        add(bookService, "Continuous Delivery", "Jez Humble, David Farley", "Addison-Wesley", 2010, 2, "DevOps", "Reliable software release practices.");
        add(bookService, "Kubernetes in Action", "Marko Luksa", "Manning", 2018, 3, "Cloud", "Running applications on Kubernetes.");
        add(bookService, "Docker Deep Dive", "Nigel Poulton", "Leanpub", 2023, 4, "Cloud", "Docker containers and images.");
        add(bookService, "Cloud Native Patterns", "Cornelia Davis", "Manning", 2019, 3, "Cloud", "Designing cloud-native systems.");
        add(bookService, "Microservices Patterns", "Chris Richardson", "Manning", 2018, 4, "Architecture", "Patterns for microservice architecture.");
        add(bookService, "RESTful Web APIs", "Leonard Richardson, Mike Amundsen, Sam Ruby", "O'Reilly Media", 2013, 3, "Web", "REST API design practices.");
        add(bookService, "API Security in Action", "Neil Madden", "Manning", 2020, 3, "Security", "Secure API design and implementation.");
        add(bookService, "Web Security for Developers", "Malcolm McDonald", "No Starch Press", 2020, 2, "Security", "Web application security basics.");
        add(bookService, "Real-World Cryptography", "David Wong", "Manning", 2021, 2, "Security", "Practical cryptography engineering.");
        add(bookService, "Algorithms", "Robert Sedgewick, Kevin Wayne", "Addison-Wesley", 2011, 4, "Algorithms", "Classic algorithms and data structures.");
        add(bookService, "Introduction to Algorithms", "Thomas H. Cormen, Charles Leiserson, Ronald Rivest, Clifford Stein", "MIT Press", 2022, 3, "Algorithms", "Comprehensive algorithms reference.");
        add(bookService, "Grokking Algorithms", "Aditya Bhargava", "Manning", 2016, 5, "Algorithms", "Visual guide to common algorithms.");
        add(bookService, "Artificial Intelligence: A Modern Approach", "Stuart Russell, Peter Norvig", "Pearson", 2020, 3, "Artificial Intelligence", "Foundations of AI.");
        add(bookService, "Hands-On Machine Learning", "Aurelien Geron", "O'Reilly Media", 2022, 4, "Machine Learning", "Machine learning with practical examples.");
        add(bookService, "Deep Learning", "Ian Goodfellow, Yoshua Bengio, Aaron Courville", "MIT Press", 2016, 2, "Machine Learning", "Deep learning foundations.");
        add(bookService, "Clean Architecture", "Robert C. Martin", "Prentice Hall", 2017, 4, "Architecture", "Software structure and boundaries.");
        add(bookService, "Working Effectively with Legacy Code", "Michael Feathers", "Prentice Hall", 2004, 3, "Software Engineering", "Strategies for changing legacy systems.");
        add(bookService, "Test Driven Development", "Kent Beck", "Addison-Wesley", 2002, 2, "Testing", "TDD by example.");
        add(bookService, "xUnit Test Patterns", "Gerard Meszaros", "Addison-Wesley", 2007, 2, "Testing", "Patterns for automated testing.");
        add(bookService, "Software Engineering at Google", "Titus Winters, Tom Manshreck, Hyrum Wright", "O'Reilly Media", 2020, 3, "Software Engineering", "Engineering practices at scale.");
        add(bookService, "The Mythical Man-Month", "Frederick P. Brooks Jr.", "Addison-Wesley", 1995, 2, "Project Management", "Essays on software engineering.");
        add(bookService, "Peopleware", "Tom DeMarco, Timothy Lister", "Addison-Wesley", 2013, 2, "Project Management", "Productive software teams.");
        add(bookService, "Code Complete", "Steve McConnell", "Microsoft Press", 2004, 3, "Programming", "Construction practices for software.");
        add(bookService, "Structure and Interpretation of Computer Programs", "Harold Abelson, Gerald Jay Sussman", "MIT Press", 1996, 2, "Computer Science", "Classic programming concepts.");
        add(bookService, "The C Programming Language", "Brian Kernighan, Dennis Ritchie", "Prentice Hall", 1988, 2, "Programming", "The classic C language text.");
        add(bookService, "You Don't Know JS Yet", "Kyle Simpson", "Independently Published", 2020, 3, "Web", "Deep JavaScript language concepts.");
        add(bookService, "Learning React", "Alex Banks, Eve Porcello", "O'Reilly Media", 2020, 4, "Web", "Modern React application development.");
    }

    private void add(BookService bookService, String title, String author, String publisher, int year, int copies, String genre, String summary) {
        String isbn = isbn13("978000" + String.format("%06d", seedBookNumber++));
        bookService.create(new BookRequest(isbn, title, author, publisher, year, copies, genre, summary, ""));
    }

    private String isbn13(String firstTwelveDigits) {
        int sum = 0;
        for (int i = 0; i < firstTwelveDigits.length(); i++) {
            int digit = firstTwelveDigits.charAt(i) - '0';
            sum += digit * (i % 2 == 0 ? 1 : 3);
        }
        int check = (10 - (sum % 10)) % 10;
        return firstTwelveDigits + check;
    }
}
