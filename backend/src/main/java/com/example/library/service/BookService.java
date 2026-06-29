package com.example.library.service;

import com.example.library.dto.BookRequest;
import com.example.library.dto.BookResponse;
import com.example.library.exception.ApiException;
import com.example.library.model.Book;
import com.example.library.repository.BookRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookService {
    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public List<BookResponse> all() {
        return bookRepository.findAll().stream().map(Mapper::book).toList();
    }

    public BookResponse get(Long id) {
        return Mapper.book(find(id));
    }

    public List<BookResponse> search(String query) {
        String q = query == null ? "" : query;
        return bookRepository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrIsbnContainingIgnoreCase(q, q, q)
                .stream().map(Mapper::book).toList();
    }

    @Transactional
    public BookResponse create(BookRequest request) {
        String isbn = normalize(request.isbn());
        if (bookRepository.existsByIsbn(isbn)) {
            throw new ApiException(HttpStatus.CONFLICT, "ISBN already exists");
        }
        Book book = new Book();
        apply(book, request, isbn);
        return Mapper.book(bookRepository.save(book));
    }

    @Transactional
    public BookResponse update(Long id, BookRequest request) {
        Book book = find(id);
        String isbn = normalize(request.isbn());
        if (!book.getIsbn().equals(isbn) && bookRepository.existsByIsbn(isbn)) {
            throw new ApiException(HttpStatus.CONFLICT, "ISBN already exists");
        }
        apply(book, request, isbn);
        return Mapper.book(book);
    }

    @Transactional
    public void delete(Long id) {
        bookRepository.delete(find(id));
    }

    Book find(Long id) {
        return bookRepository.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Book not found"));
    }

    private void apply(Book book, BookRequest request, String isbn) {
        book.setIsbn(isbn);
        book.setTitle(request.title());
        book.setAuthor(request.author());
        book.setPublisher(request.publisher());
        book.setYearPublished(request.yearPublished());
        book.setAvailableCopies(request.availableCopies());
        book.setGenre(request.genre());
        book.setSummary(request.summary());
        book.setCoverImageUrl(request.coverImageUrl());
    }

    private String normalize(String isbn) {
        return isbn.replace("-", "").replace(" ", "").toUpperCase();
    }
}
