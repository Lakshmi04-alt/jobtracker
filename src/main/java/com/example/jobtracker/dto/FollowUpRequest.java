package com.example.jobtracker.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class FollowUpRequest {

    @NotNull(message = "Application ID is required")
    private Long applicationId;

    @NotNull(message = "Follow-up date is required")
    private LocalDate followUpDate;

    private String notes;
    private Boolean completed = false;

    public Long getApplicationId() { return applicationId; }
    public void setApplicationId(Long applicationId) { this.applicationId = applicationId; }

    public LocalDate getFollowUpDate() { return followUpDate; }
    public void setFollowUpDate(LocalDate followUpDate) { this.followUpDate = followUpDate; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }
}
