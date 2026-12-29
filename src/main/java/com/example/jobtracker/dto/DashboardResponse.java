package com.example.jobtracker.dto;

import java.util.List;

public class DashboardResponse {

    private long totalApplications;
    private long applied;
    private long underReview;
    private long shortlisted;
    private long interviews;
    private long selected;
    private long rejected;
    private long withdrawn;

    private List<ApplicationResponse> recentApplications;
    private List<InterviewResponse> upcomingInterviews;

    public long getTotalApplications() { return totalApplications; }
    public void setTotalApplications(long totalApplications) { this.totalApplications = totalApplications; }

    public long getApplied() { return applied; }
    public void setApplied(long applied) { this.applied = applied; }

    public long getUnderReview() { return underReview; }
    public void setUnderReview(long underReview) { this.underReview = underReview; }

    public long getShortlisted() { return shortlisted; }
    public void setShortlisted(long shortlisted) { this.shortlisted = shortlisted; }

    public long getInterviews() { return interviews; }
    public void setInterviews(long interviews) { this.interviews = interviews; }

    public long getSelected() { return selected; }
    public void setSelected(long selected) { this.selected = selected; }

    public long getRejected() { return rejected; }
    public void setRejected(long rejected) { this.rejected = rejected; }

    public long getWithdrawn() { return withdrawn; }
    public void setWithdrawn(long withdrawn) { this.withdrawn = withdrawn; }

    public List<ApplicationResponse> getRecentApplications() { return recentApplications; }
    public void setRecentApplications(List<ApplicationResponse> recentApplications) { this.recentApplications = recentApplications; }

    public List<InterviewResponse> getUpcomingInterviews() { return upcomingInterviews; }
    public void setUpcomingInterviews(List<InterviewResponse> upcomingInterviews) { this.upcomingInterviews = upcomingInterviews; }
}
