package com.example.jobtracker.service;

import com.example.jobtracker.dto.ApplicationResponse;
import com.example.jobtracker.dto.DashboardResponse;
import com.example.jobtracker.dto.InterviewResponse;
import com.example.jobtracker.entity.Application;
import com.example.jobtracker.entity.Interview;
import com.example.jobtracker.entity.User;
import com.example.jobtracker.enums.ApplicationStatus;
import com.example.jobtracker.repository.ApplicationRepository;
import com.example.jobtracker.repository.InterviewRepository;
import com.example.jobtracker.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final ApplicationRepository applicationRepository;
    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;

    public DashboardService(ApplicationRepository applicationRepository,
                            InterviewRepository interviewRepository,
                            UserRepository userRepository) {
        this.applicationRepository = applicationRepository;
        this.interviewRepository = interviewRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public DashboardResponse getDashboard() {
        User user = getCurrentUser();
        Long userId = user.getId();

        List<Application> allApps = applicationRepository.findByUserId(userId);

        // Count by status
        long applied      = countByStatus(allApps, ApplicationStatus.APPLIED);
        long underReview  = countByStatus(allApps, ApplicationStatus.UNDER_REVIEW);
        long shortlisted  = countByStatus(allApps, ApplicationStatus.SHORTLISTED);
        long interviews   = countByStatus(allApps, ApplicationStatus.INTERVIEW);
        long selected     = countByStatus(allApps, ApplicationStatus.SELECTED);
        long rejected     = countByStatus(allApps, ApplicationStatus.REJECTED);
        long withdrawn    = countByStatus(allApps, ApplicationStatus.WITHDRAWN);

        // Recent 5 applications
        List<ApplicationResponse> recentApplications = allApps.stream()
                .sorted((a, b) -> {
                    if (a.getApplicationDate() == null) return 1;
                    if (b.getApplicationDate() == null) return -1;
                    return b.getApplicationDate().compareTo(a.getApplicationDate());
                })
                .limit(5)
                .map(this::toApplicationResponse)
                .collect(Collectors.toList());

        // Upcoming interviews (from now)
        List<InterviewResponse> upcomingInterviews = interviewRepository
                .findUpcomingInterviewsByUser(userId, LocalDateTime.now())
                .stream()
                .limit(5)
                .map(this::toInterviewResponse)
                .collect(Collectors.toList());

        // Build response
        DashboardResponse response = new DashboardResponse();
        response.setTotalApplications(allApps.size());
        response.setApplied(applied);
        response.setUnderReview(underReview);
        response.setShortlisted(shortlisted);
        response.setInterviews(interviews);
        response.setSelected(selected);
        response.setRejected(rejected);
        response.setWithdrawn(withdrawn);
        response.setRecentApplications(recentApplications);
        response.setUpcomingInterviews(upcomingInterviews);

        return response;
    }

    private long countByStatus(List<Application> apps, ApplicationStatus status) {
        return apps.stream().filter(a -> a.getStatus() == status).count();
    }

    private ApplicationResponse toApplicationResponse(Application app) {
        ApplicationResponse r = new ApplicationResponse();
        r.setId(app.getId());
        r.setCompanyName(app.getCompanyName());
        r.setJobRole(app.getJobRole());
        r.setJobLink(app.getJobLink());
        r.setLocation(app.getLocation());
        r.setApplicationDate(app.getApplicationDate());
        r.setStatus(app.getStatus());
        r.setNotes(app.getNotes());
        return r;
    }

    private InterviewResponse toInterviewResponse(Interview interview) {
        InterviewResponse r = new InterviewResponse();
        r.setId(interview.getId());
        r.setApplicationId(interview.getApplication().getId());
        r.setCompanyName(interview.getApplication().getCompanyName());
        r.setJobRole(interview.getApplication().getJobRole());
        r.setInterviewDate(interview.getInterviewDate());
        r.setInterviewRound(interview.getInterviewRound());
        r.setInterviewType(interview.getInterviewType());
        r.setMeetingLink(interview.getMeetingLink());
        r.setNotes(interview.getNotes());
        return r;
    }
}
