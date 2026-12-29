package com.example.jobtracker.service;

import com.example.jobtracker.dto.FollowUpRequest;
import com.example.jobtracker.dto.FollowUpResponse;
import com.example.jobtracker.entity.Application;
import com.example.jobtracker.entity.FollowUp;
import com.example.jobtracker.entity.User;
import com.example.jobtracker.repository.ApplicationRepository;
import com.example.jobtracker.repository.FollowUpRepository;
import com.example.jobtracker.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FollowUpService {

    private final FollowUpRepository followUpRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public FollowUpService(FollowUpRepository followUpRepository,
                           ApplicationRepository applicationRepository,
                           UserRepository userRepository) {
        this.followUpRepository = followUpRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private Application getApplicationForCurrentUser(Long applicationId) {
        User user = getCurrentUser();
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        if (!app.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        return app;
    }

    // Create a follow-up
    public FollowUpResponse createFollowUp(FollowUpRequest request) {
        Application app = getApplicationForCurrentUser(request.getApplicationId());

        FollowUp followUp = new FollowUp();
        followUp.setApplication(app);
        followUp.setFollowUpDate(request.getFollowUpDate());
        followUp.setNotes(request.getNotes());
        followUp.setCompleted(request.getCompleted() != null ? request.getCompleted() : false);

        return toResponse(followUpRepository.save(followUp));
    }

    // Get all follow-ups for a specific application
    public List<FollowUpResponse> getFollowUpsByApplication(Long applicationId) {
        getApplicationForCurrentUser(applicationId); // security check
        return followUpRepository.findByApplicationId(applicationId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Get one follow-up by ID
    public FollowUpResponse getFollowUpById(Long id) {
        return toResponse(findFollowUpForCurrentUser(id));
    }

    // Update a follow-up
    public FollowUpResponse updateFollowUp(Long id, FollowUpRequest request) {
        FollowUp followUp = findFollowUpForCurrentUser(id);

        followUp.setFollowUpDate(request.getFollowUpDate());
        followUp.setNotes(request.getNotes());
        if (request.getCompleted() != null) {
            followUp.setCompleted(request.getCompleted());
        }

        return toResponse(followUpRepository.save(followUp));
    }

    // Mark a follow-up as completed
    public FollowUpResponse markCompleted(Long id) {
        FollowUp followUp = findFollowUpForCurrentUser(id);
        followUp.setCompleted(true);
        return toResponse(followUpRepository.save(followUp));
    }

    // Delete a follow-up
    public void deleteFollowUp(Long id) {
        FollowUp followUp = findFollowUpForCurrentUser(id);
        followUpRepository.delete(followUp);
    }

    // Get upcoming (pending) follow-ups for today and before
    public List<FollowUpResponse> getUpcomingFollowUps() {
        User user = getCurrentUser();
        return followUpRepository
                .findByApplicationUserIdAndCompletedFalseAndFollowUpDateLessThanEqual(
                        user.getId(), LocalDate.now())
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Helper: find follow-up and verify ownership
    private FollowUp findFollowUpForCurrentUser(Long id) {
        User user = getCurrentUser();
        FollowUp followUp = followUpRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Follow-up not found"));
        if (!followUp.getApplication().getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        return followUp;
    }

    // Helper: convert entity to response DTO
    private FollowUpResponse toResponse(FollowUp followUp) {
        FollowUpResponse response = new FollowUpResponse();
        response.setId(followUp.getId());
        response.setApplicationId(followUp.getApplication().getId());
        response.setCompanyName(followUp.getApplication().getCompanyName());
        response.setJobRole(followUp.getApplication().getJobRole());
        response.setFollowUpDate(followUp.getFollowUpDate());
        response.setNotes(followUp.getNotes());
        response.setCompleted(followUp.getCompleted());
        return response;
    }
}
