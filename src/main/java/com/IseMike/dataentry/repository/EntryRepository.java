package com.IseMike.dataentry.repository;

import com.IseMike.dataentry.model.Entry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for CRUD operations on entries.
 */
@Repository
public interface EntryRepository extends JpaRepository<Entry, Long> {

}
