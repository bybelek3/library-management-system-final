package com.example.library.controller;

import com.example.library.dto.ExternalBookResponse;
import com.example.library.service.ExternalBookService;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/external-books")
public class ExternalBookController {
    private final ExternalBookService externalBookService;

    public ExternalBookController(ExternalBookService externalBookService) {
        this.externalBookService = externalBookService;
    }

    @GetMapping("/search")
    @PreAuthorize("hasRole('LIBRARIAN')")
    public List<ExternalBookResponse> search(@RequestParam String query) {
        return externalBookService.search(query);
    }
}
