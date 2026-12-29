package com.example.jobtracker.service;

import com.example.jobtracker.dto.InterviewRequest;
import com.example.jobtracker.dto.InterviewResponse;
import com.example.jobtracker.entity.Application;
import com.example.jobtracker.entity.Interview;
import com.example.jobtracker.entity.User;
import com.example.jobtracker.repository.ApplicationRepository;
import com.example.jobtracker.repository.InterviewRepository;
import com.example.jobtracker.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public InterviewService(InterviewRepository interviewRepository,
                            ApplicationRepository applicationRepository,
                            UserRepository userRepository) {
        this.interviewRepository = interviewRepository;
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

    // Schedule a new interview
    public InterviewResponse scheduleInterview(InterviewRequest request) {
        Application app = getApplicationForCurrentUser(request.getApplicationId());

        Interview interview = new Interview();
        interview.setApplication(app);
        interview.setInterviewDate(request.getInterviewDate());
        interview.setInterviewRound(request.getInterviewRound());
        interview.setInterviewType(request.getInterviewType());
        interview.setMeetingLink(request.getMeetingLink());
        interview.setNotes(request.getNotes());

        return toResponse(interviewRepository.save(interview));
    }

    // Get all interviews for a specific application
    public List<InterviewResponse> getInterviewsByApplication(Long applicationId) {
        getApplicationForCurrentUser(applicationId); // security check
        return interviewRepository.findByApplicationId(applicationId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Get one interview by ID
    public InterviewResponse getInterviewById(Long id) {
        Interview interview = findInterviewForCurrentUser(id);
        return toResponse(interview);
    }

    // Update an interview
    public InterviewResponse updateInterview(Long id, InterviewRequest request) {
        Interview interview = findInterviewForCurrentUser(id);

        interview.setInterviewDate(request.getInterviewDate());
        interview.setInterviewRound(request.getInterviewRound());
        interview.setInterviewType(request.getInterviewType());
        interview.setMeetingLink(request.getMeetingLink());
        interview.setNotes(request.getNotes());

        return toResponse(interviewRepository.save(interview));
    }

    // Delete an interview
    public void deleteInterview(Long id) {
        Interview interview = findInterviewForCurrentUser(id);
        interviewRepository.delete(interview);
    }

    // Helper: find interview and verify ownership
    private Interview findInterviewForCurrentUser(Long id) {
        User user = getCurrentUser();
        Interview interview = interviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Interview not found"));
        if (!interview.getApplication().getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        return interview;
    }

    // Helper: convert entity to response DTO
    private InterviewResponse toResponse(Interview interview) {
        InterviewResponse response = new InterviewResponse();
        response.setId(interview.getId());
        response.setApplicationId(interview.getApplication().getId());
        response.setCompanyName(interview.getApplication().getCompanyName());
        response.setJobRole(interview.getApplication().getJobRole());
        response.setInterviewDate(interview.getInterviewDate());
        response.setInterviewRound(interview.getInterviewRound());
        response.setInterviewType(interview.getInterviewType());
        response.setMeetingLink(interview.getMeetingLink());
        response.setNotes(interview.getNotes());
        return response;
    }
}
