package com.example.library;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class LibraryManagementApplicationTests {
    @Autowired
    MockMvc mvc;

    @Autowired
    ObjectMapper objectMapper;

    @Test
    void registerCreatesReaderOnlyAndIgnoresSubmittedRole() throws Exception {
        String body = """
                {"username":"newreader1","password":"reader123","email":"newreader1@example.com","fullName":"New Reader","role":"LIBRARIAN"}
                """;

        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("READER"));
    }

    @Test
    void publicUserCannotRegisterAsLibrarian() throws Exception {
        String body = """
                {"username":"newreader2","password":"reader123","email":"newreader2@example.com","fullName":"New Reader","role":"LIBRARIAN"}
                """;

        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role", not("LIBRARIAN")));
    }

    @Test
    void readerCannotAccessLibrarianBookEndpoint() throws Exception {
        String readerToken = login("reader", "reader123");
        String body = bookJson("9780134494166", 1);

        mvc.perform(post("/api/books")
                        .header("Authorization", bearer(readerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isForbidden());
    }

    @Test
    void unauthenticatedUserGets401ForProtectedEndpoint() throws Exception {
        mvc.perform(get("/api/loans/me"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void readerCannotViewAnotherUsersLoans() throws Exception {
        String librarianToken = login("librarian", "librarian123");
        String readerToken = login("reader", "reader123");

        long otherUserId = createUser(librarianToken, "otherreader1");
        long bookId = createBook(librarianToken, "9780135957059", 2);
        mvc.perform(post("/api/loans/borrow")
                        .header("Authorization", bearer(librarianToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"bookId\":" + bookId + ",\"userId\":" + otherUserId + "}"))
                .andExpect(status().isOk());

        mvc.perform(get("/api/loans/me").header("Authorization", bearer(readerToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].userId", not(hasItem((int) otherUserId))));
    }

    @Test
    void librarianCanProcessReturnsAndCopiesAreRestored() throws Exception {
        String librarianToken = login("librarian", "librarian123");
        String readerToken = login("reader", "reader123");
        long bookId = createBook(librarianToken, "9780321125217", 1);

        String borrowResponse = mvc.perform(post("/api/loans/borrow")
                        .header("Authorization", bearer(readerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"bookId\":" + bookId + "}"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        long loanId = objectMapper.readTree(borrowResponse).get("id").asLong();

        mvc.perform(get("/api/books/" + bookId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.availableCopies").value(0));

        mvc.perform(put("/api/loans/" + loanId + "/return").header("Authorization", bearer(librarianToken)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("RETURNED"));

        mvc.perform(get("/api/books/" + bookId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.availableCopies").value(1));
    }

    @Test
    void invalidIsbnAndNegativeCopiesAreRejected() throws Exception {
        String librarianToken = login("librarian", "librarian123");

        mvc.perform(post("/api/books")
                        .header("Authorization", bearer(librarianToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bookJson("1234567890", 1)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.isbn", containsString("ISBN")));

        mvc.perform(post("/api/books")
                        .header("Authorization", bearer(librarianToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bookJson("9780131103627", -1)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.availableCopies").exists());
    }

    @Test
    void borrowDecreasesCopiesAndSecondBorrowFailsWhenNoCopies() throws Exception {
        String librarianToken = login("librarian", "librarian123");
        String readerToken = login("reader", "reader123");
        long bookId = createBook(librarianToken, "9780137081073", 1);

        mvc.perform(post("/api/loans/borrow")
                        .header("Authorization", bearer(readerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"bookId\":" + bookId + "}"))
                .andExpect(status().isOk());

        mvc.perform(get("/api/books/" + bookId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.availableCopies").value(0));

        mvc.perform(post("/api/loans/borrow")
                        .header("Authorization", bearer(readerToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"bookId\":" + bookId + "}"))
                .andExpect(status().isConflict());
    }

    private String login(String username, String password) throws Exception {
        String response = mvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"" + username + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        return objectMapper.readTree(response).get("token").asText();
    }

    private long createUser(String token, String username) throws Exception {
        String body = "{\"username\":\"" + username + "\",\"password\":\"reader123\",\"email\":\"" + username + "@example.com\",\"fullName\":\"Other Reader\",\"role\":\"READER\"}";
        String response = mvc.perform(post("/api/users")
                        .header("Authorization", bearer(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        return objectMapper.readTree(response).get("id").asLong();
    }

    private long createBook(String token, String isbn, int copies) throws Exception {
        String response = mvc.perform(post("/api/books")
                        .header("Authorization", bearer(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bookJson(isbn, copies)))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        JsonNode json = objectMapper.readTree(response);
        return json.get("id").asLong();
    }

    private String bookJson(String isbn, int copies) {
        return "{\"isbn\":\"" + isbn + "\",\"title\":\"Test Book " + isbn + "\",\"author\":\"Test Author\",\"publisher\":\"Test Publisher\",\"yearPublished\":2020,\"availableCopies\":" + copies + "}";
    }

    private String bearer(String token) {
        return "Bearer " + token;
    }
}
