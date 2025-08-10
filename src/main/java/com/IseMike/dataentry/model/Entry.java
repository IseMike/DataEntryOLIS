package com.IseMike.dataentry.model;

import jakarta.persistence.*;
import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * JPA entity for a submitted entry. Mapped to table 'entries'.
 */
@Entity
@Table(name = "entries")
public class Entry implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Person's name (required)
    @Column(nullable = false)
    private String name;

    private Integer age;

    // Person's title (required)
    @Column(nullable = false)
    private String title;

    private String homeTown;

    private LocalDateTime submittedAt;

    public Entry() { }

    public Entry(String name, Integer age, String title, String homeTown) {
        this.name = name;
        this.age = age;
        this.title = title;
        this.homeTown = homeTown;
        this.submittedAt = LocalDateTime.now();
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public Integer getAge() {
        return age;
    }

    public String getTitle() {
        return title;
    }

    public String getHomeTown() {
        return homeTown;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    // Setters
    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setHomeTown(String homeTown) {
        this.homeTown = homeTown;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
}
