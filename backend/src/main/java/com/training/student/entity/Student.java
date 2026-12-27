package com.training.student.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "student")
public class Student {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@NotBlank(message = "Full name is required")
	@Column(name = "full_name", nullable = false, length = 100)
	private String fullName;

	@NotBlank(message = "Email is required")
	@Email(message = "Enter a valid email")
	@Column(nullable = false, unique = true, length = 150)
	private String email;

	@NotBlank(message = "Course is required")
	@Column(nullable = false, length = 100)
	private String course;

	@NotNull(message = "Age is required")
	@Min(value = 16, message = "Age must be at least 16")
	@Max(value = 100, message = "Age cannot exceed 100")
	@Column(nullable = false)
	private Integer age;

    public Student() {
    }

    public Student(String fullName, String email, String course, Integer age) {
        this.fullName = fullName;
        this.email = email;
        this.course = course;
        this.age = age;
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }
}