package com.example.jobtracker.service;

import com.example.jobtracker.dto.ApplicationRequest;
import com.example.jobtracker.dto.ApplicationResponse;
import com.example.jobtracker.entity.Application;
import com.example.jobtracker.entity.User;
import com.example.jobtracker.enums.ApplicationStatus;
import com.example.jobtracker.repository.ApplicationRepository;
import com.example.jobtracker.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public ApplicationService(ApplicationRepository applicationRepository,
                               UserRepository userRepository) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    // Get the logged-in user from the JWT token
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Add a new application
    public ApplicationResponse addApplication(ApplicationRequest request) {
        User user = getCurrentUser();

        Application app = new Application();
        app.setUser(user);
        app.setCompanyName(request.getCompanyName());
        app.setJobRole(request.getJobRole());
        app.setJobLink(request.getJobLink());
        app.setLocation(request.getLocation());
        app.setApplicationDate(
                request.getApplicationDate() != null ? request.getApplicationDate() : LocalDate.now()
        );
        app.setStatus(
                request.getStatus() != null ? request.getStatus() : ApplicationStatus.APPLIED
        );
        app.setNotes(request.getNotes());

        Application saved = applicationRepository.save(app);
        return toResponse(saved);
    }

    // Get all applications for the logged-in user
    public List<ApplicationResponse> getAllApplications() {
        User user = getCurrentUser();
        return applicationRepository.findByUserId(user.getId())
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Get one application by ID
    public ApplicationResponse getApplicationById(Long id) {
        Application app = findApplicationForCurrentUser(id);
        return toResponse(app);
    }

    // Update an application
    public ApplicationResponse updateApplication(Long id, ApplicationRequest request) {
        Application app = findApplicationForCurrentUser(id);

        app.setCompanyName(request.getCompanyName());
        app.setJobRole(request.getJobRole());
        app.setJobLink(request.getJobLink());
        app.setLocation(request.getLocation());
        if (request.getApplicationDate() != null) {
            app.setApplicationDate(request.getApplicationDate());
        }
        if (request.getStatus() != null) {
            app.setStatus(request.getStatus());
        }
        app.setNotes(request.getNotes());

        Application updated = applicationRepository.save(app);
        return toResponse(updated);
    }

    // Delete an application
    public void deleteApplication(Long id) {
        Application app = findApplicationForCurrentUser(id);
        applicationRepository.delete(app);
    }

    // Update only the status
    public ApplicationResponse updateStatus(Long id, ApplicationStatus status) {
        Application app = findApplicationForCurrentUser(id);
        app.setStatus(status);
        return toResponse(applicationRepository.save(app));
    }

    // Search by company name
    public List<ApplicationResponse> searchByCompany(String companyName) {
        User user = getCurrentUser();
        return applicationRepository
                .findByUserIdAndCompanyNameContainingIgnoreCase(user.getId(), companyName)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Filter by status
    public List<ApplicationResponse> filterByStatus(ApplicationStatus status) {
        User user = getCurrentUser();
        return applicationRepository
                .findByUserIdAndStatus(user.getId(), status)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Helper: find application and verify it belongs to the current user
    private Application findApplicationForCurrentUser(Long id) {
        User user = getCurrentUser();
        Application app = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        if (!app.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        return app;
    }

    // Helper: convert entity to response DTO
    private ApplicationResponse toResponse(Application app) {
        ApplicationResponse response = new ApplicationResponse();
        response.setId(app.getId());
        response.setCompanyName(app.getCompanyName());
        response.setJobRole(app.getJobRole());
        response.setJobLink(app.getJobLink());
        response.setLocation(app.getLocation());
        response.setApplicationDate(app.getApplicationDate());
        response.setStatus(app.getStatus());
        response.setNotes(app.getNotes());
        return response;
    }
}
