package com.example.jobtracker.controller;

import com.example.jobtracker.dto.FollowUpRequest;
import com.example.jobtracker.dto.FollowUpResponse;
import com.example.jobtracker.service.FollowUpService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/followups")
public class FollowUpController {

    private final FollowUpService followUpService;

    public FollowUpController(FollowUpService followUpService) {
        this.followUpService = followUpService;
    }

    // POST /api/followups — Create follow-up
    @PostMapping
    public ResponseEntity<FollowUpResponse> createFollowUp(
            @Valid @RequestBody FollowUpRequest request) {
        return ResponseEntity.ok(followUpService.createFollowUp(request));
    }

    // GET /api/followups/application/{applicationId} — Get all for an application
    @GetMapping("/application/{applicationId}")
    public ResponseEntity<List<FollowUpResponse>> getFollowUpsByApplication(
            @PathVariable Long applicationId) {
        return ResponseEntity.ok(followUpService.getFollowUpsByApplication(applicationId));
    }

    // GET /api/followups/{id} — Get one follow-up
    @GetMapping("/{id}")
    public ResponseEntity<FollowUpResponse> getFollowUpById(@PathVariable Long id) {
        return ResponseEntity.ok(followUpService.getFollowUpById(id));
    }

    // PUT /api/followups/{id} — Update follow-up
    @PutMapping("/{id}")
    public ResponseEntity<FollowUpResponse> updateFollowUp(
            @PathVariable Long id,
            @Valid @RequestBody FollowUpRequest request) {
        return ResponseEntity.ok(followUpService.updateFollowUp(id, request));
    }

    // PATCH /api/followups/{id}/complete — Mark as completed
    @PatchMapping("/{id}/complete")
    public ResponseEntity<FollowUpResponse> markCompleted(@PathVariable Long id) {
        return ResponseEntity.ok(followUpService.markCompleted(id));
    }

    // DELETE /api/followups/{id} — Delete follow-up
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFollowUp(@PathVariable Long id) {
        followUpService.deleteFollowUp(id);
        return ResponseEntity.ok("Follow-up deleted successfully");
    }

    // GET /api/followups/upcoming — Get pending follow-ups due today or earlier
    @GetMapping("/upcoming")
    public ResponseEntity<List<FollowUpResponse>> getUpcomingFollowUps() {
        return ResponseEntity.ok(followUpService.getUpcomingFollowUps());
    }
}
