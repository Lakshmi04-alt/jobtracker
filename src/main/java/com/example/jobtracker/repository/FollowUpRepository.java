package com.example.jobtracker.repository;

import com.example.jobtracker.entity.FollowUp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface FollowUpRepository extends JpaRepository<FollowUp, Long> {
    List<FollowUp> findByApplicationId(Long applicationId);
    List<FollowUp> findByApplicationUserIdAndCompletedFalseAndFollowUpDateLessThanEqual(Long userId, LocalDate date);
}
