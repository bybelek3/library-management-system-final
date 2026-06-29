package com.example.library.service;

import com.example.library.dto.ExternalBookResponse;
import com.fasterxml.jackson.databind.JsonNode;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class ExternalBookService {
    private final RestClient restClient;

    public ExternalBookService(RestClient.Builder builder) {
        this.restClient = builder.baseUrl("https://www.googleapis.com/books/v1").build();
    }

    public List<ExternalBookResponse> search(String query) {
        JsonNode response = restClient.get()
                .uri(uriBuilder -> uriBuilder.path("/volumes").queryParam("q", query).queryParam("maxResults", 10).build())
                .retrieve()
                .body(JsonNode.class);
        List<ExternalBookResponse> books = new ArrayList<>();
        if (response == null || !response.has("items")) {
            return books;
        }
        for (JsonNode item : response.get("items")) {
            JsonNode volume = item.path("volumeInfo");
            books.add(new ExternalBookResponse(
                    isbn(volume),
                    text(volume, "title"),
                    authors(volume),
                    text(volume, "publisher"),
                    year(volume),
                    text(volume, "description"),
                    volume.path("imageLinks").path("thumbnail").asText("")
            ));
        }
        return books;
    }

    private String isbn(JsonNode volume) {
        for (JsonNode identifier : volume.path("industryIdentifiers")) {
            String type = identifier.path("type").asText("");
            if ("ISBN_13".equals(type) || "ISBN_10".equals(type)) {
                return identifier.path("identifier").asText("");
            }
        }
        return "";
    }

    private String authors(JsonNode volume) {
        List<String> authors = new ArrayList<>();
        for (JsonNode author : volume.path("authors")) {
            authors.add(author.asText());
        }
        return String.join(", ", authors);
    }

    private Integer year(JsonNode volume) {
        String date = text(volume, "publishedDate");
        if (date.length() >= 4) {
            try {
                return Integer.parseInt(date.substring(0, 4));
            } catch (NumberFormatException ignored) {
                return null;
            }
        }
        return null;
    }

    private String text(JsonNode node, String field) {
        return node.path(field).asText("");
    }
}
