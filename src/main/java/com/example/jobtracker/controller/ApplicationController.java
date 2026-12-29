package com.example.jobtracker.controller;

import com.example.jobtracker.dto.ApplicationRequest;
import com.example.jobtracker.dto.ApplicationResponse;
import com.example.jobtracker.dto.StatusUpdateRequest;
import com.example.jobtracker.enums.ApplicationStatus;
import com.example.jobtracker.service.ApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // POST /api/applications — Add new application
    @PostMapping
    public ResponseEntity<ApplicationResponse> addApplication(
            @Valid @RequestBody ApplicationRequest request) {
        return ResponseEntity.ok(applicationService.addApplication(request));
    }

    // GET /api/applications — Get all applications
    @GetMapping
    public ResponseEntity<List<ApplicationResponse>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    // GET /api/applications/{id} — Get one application
    @GetMapping("/{id}")
    public ResponseEntity<ApplicationResponse> getApplicationById(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.getApplicationById(id));
    }

    // PUT /api/applications/{id} — Update application
    @PutMapping("/{id}")
    public ResponseEntity<ApplicationResponse> updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationRequest request) {
        return ResponseEntity.ok(applicationService.updateApplication(id, request));
    }

    // DELETE /api/applications/{id} — Delete application
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteApplication(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return ResponseEntity.ok("Application deleted successfully");
    }

    // PATCH /api/applications/{id}/status — Update status only
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApplicationResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request) {
        return ResponseEntity.ok(applicationService.updateStatus(id, request.getStatus()));
    }

    // GET /api/applications/search?company=Google — Search by company
    @GetMapping("/search")
    public ResponseEntity<List<ApplicationResponse>> searchByCompany(
            @RequestParam String company) {
        return ResponseEntity.ok(applicationService.searchByCompany(company));
    }

    // GET /api/applications/filter?status=APPLIED — Filter by status
    @GetMapping("/filter")
    public ResponseEntity<List<ApplicationResponse>> filterByStatus(
            @RequestParam ApplicationStatus status) {
        return ResponseEntity.ok(applicationService.filterByStatus(status));
    }
}
