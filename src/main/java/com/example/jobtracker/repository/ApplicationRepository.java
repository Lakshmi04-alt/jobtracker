package com.example.jobtracker.repository;

import com.example.jobtracker.entity.Application;
import com.example.jobtracker.enums.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByUserId(Long userId);
    List<Application> findByUserIdAndStatus(Long userId, ApplicationStatus status);
    List<Application> findByUserIdAndCompanyNameContainingIgnoreCase(Long userId, String companyName);
    List<Application> findByUserIdAndJobRoleContainingIgnoreCase(Long userId, String jobRole);
}
