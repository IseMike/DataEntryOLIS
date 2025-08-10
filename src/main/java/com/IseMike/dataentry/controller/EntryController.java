package com.IseMike.dataentry.controller;

import com.IseMike.dataentry.model.Entry;
import com.IseMike.dataentry.repository.EntryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Sort;

import java.time.LocalDateTime;
import java.util.List;

/**
 * REST API for creating and listing entries. CORS allows the React app on port 3000.
 */
@RestController
@RequestMapping("/api/entries")
@CrossOrigin(origins = "http://localhost:3000")
public class EntryController {

    @Autowired
    private EntryRepository entryRepository;

    /**
     * Create a new entry. Validates required fields and stamps submission time.
     */
    @PostMapping
    public Entry createEntry(@RequestBody Entry entry) {
        if (entry.getName() == null || entry.getName().isBlank() ||
            entry.getTitle() == null || entry.getTitle().isBlank()) {
            throw new IllegalArgumentException("Name and Title are required");
        }
        entry.setSubmittedAt(LocalDateTime.now());
        return entryRepository.save(entry);
    }

    /**
     * Return all entries sorted by most recent submission first.
     */
    @GetMapping
    public List<Entry> getAllEntries() {
        return entryRepository.findAll(Sort.by(Sort.Direction.DESC, "submittedAt"));
    }
}
